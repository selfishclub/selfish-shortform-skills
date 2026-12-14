#!/usr/bin/env python3
"""가게 사진 · 로고 · 간판 또는 레퍼런스 영상에서 색 5개를 뽑아 모션 모음판 색(bg · fg · accent · alt · light)으로 나눠 준다.

쓰는 법 (스킬 폴더에서, 항상 python3 -I 로):
  python3 -I tools/extract_colors.py 사진.jpg                 # 가게 사진 · 로고에서 5색
  python3 -I tools/extract_colors.py 로고.png --n 6           # 6색
  python3 -I tools/extract_colors.py 간판.jpg 로고.png 메뉴판.jpg   # 여러 장을 합쳐서
  python3 -I tools/extract_colors.py 사진.jpg --json          # 모션 모음판 palette 한 줄만 출력 (board.config.js 에 붙이기)
  python3 -I tools/extract_colors.py --video 레퍼런스.mp4      # 영상에서 장면 여러 장을 뽑아 색 고르기 (「레퍼런스 결」 안)
  python3 -I tools/extract_colors.py --contrast "#3b2a20" "#fff6e8"   # 두 색 글자 대비만 확인

필요한 것: Pillow (사진 읽기). 없으면 ffmpeg 로 대신 읽는다. 영상은 ffmpeg 가 꼭 필요하다.
  Pillow 설치: python3 -m pip install Pillow
색 고르는 기준 · 미리 만든 색 묶음: library/palettes.md
"""
import argparse
import json
import math
import os
import random
import shutil
import subprocess
import sys

PIL_HINT = "Pillow 가 없어요. 설치: python3 -m pip install Pillow"


# ---------- 색 계산 ----------
def to_hex(c):
    return "#%02x%02x%02x" % tuple(max(0, min(255, int(round(v)))) for v in c)


def from_hex(h):
    h = h.strip().lstrip("#")
    if len(h) == 3:
        h = "".join(ch * 2 for ch in h)
    if len(h) != 6:
        raise ValueError(h)
    return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))


def luminance(c):
    """밝기 (WCAG 상대 휘도, 0=검정 1=흰색)"""
    def ch(v):
        v = v / 255
        return v / 12.92 if v <= 0.03928 else ((v + 0.055) / 1.055) ** 2.4
    r, g, b = c
    return 0.2126 * ch(r) + 0.7152 * ch(g) + 0.0722 * ch(b)


def contrast(a, b):
    """글자 대비 (1~21). 4.5 이상이면 보통 글자, 3 이상이면 큰 글자만 읽힌다"""
    la, lb = sorted([luminance(a), luminance(b)], reverse=True)
    return (la + 0.05) / (lb + 0.05)


def verdict(r):
    if r >= 4.5:
        return "통과"
    if r >= 3:
        return "큰 글자만"
    return "글자 금지(도형 · 바탕에만)"


def vividness(c):
    """얼마나 쨍한지 (회색 · 흰색 · 검정은 0에 가깝다)"""
    return (max(c) - min(c)) / 255


def dist(a, b):
    return math.sqrt(sum((x - y) ** 2 for x, y in zip(a, b)))


def mix(a, b, t):
    return tuple(x + (y - x) * t for x, y in zip(a, b))


# ---------- 픽셀 읽기 ----------
def pixels_with_pillow(path):
    try:
        from PIL import Image
    except ImportError:
        return None
    img = Image.open(path)
    img.thumbnail((200, 200))
    img = img.convert("RGBA")
    # 투명한 부분(로고 PNG 의 빈 곳)은 빼고 센다
    return [p[:3] for p in img.getdata() if p[3] >= 128]


def pixels_with_ffmpeg(path, video=False, frames=8):
    if not shutil.which("ffmpeg"):
        return None
    w = h = 96 if video else 160
    vf = "scale=%d:%d" % (w, h)
    cmd = ["ffmpeg", "-v", "error"]
    if video:
        dur = video_duration(path)
        # 영상 처음 · 끝 5%는 빼고 고르게 frames 장
        step = max(dur * 0.9 / frames, 0.1)
        vf = "fps=1/%.3f,%s" % (step, vf)
        cmd += ["-ss", "%.2f" % (dur * 0.05)]
    cmd += ["-i", path, "-vf", vf]
    if video:
        cmd += ["-frames:v", str(frames)]
    else:
        cmd += ["-frames:v", "1"]
    cmd += ["-f", "rawvideo", "-pix_fmt", "rgb24", "-"]
    try:
        raw = subprocess.run(cmd, check=True, stdout=subprocess.PIPE, stderr=subprocess.PIPE).stdout
    except subprocess.CalledProcessError as e:
        sys.exit("✖ ffmpeg 로 파일을 못 읽었어요: %s\n  %s" % (path, e.stderr.decode("utf-8", "replace").strip()[:300]))
    return [tuple(raw[i:i + 3]) for i in range(0, len(raw) - 2, 3)]


def video_duration(path):
    if not shutil.which("ffprobe"):
        sys.exit("✖ ffprobe 가 없어요. ffmpeg 를 설치하면 같이 들어와요 (맥: brew install ffmpeg)")
    out = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", path],
                         stdout=subprocess.PIPE, stderr=subprocess.PIPE).stdout.decode().strip()
    try:
        return float(out)
    except ValueError:
        sys.exit("✖ 영상 길이를 못 읽었어요: %s" % path)


# ---------- 색 묶기 (k-means) ----------
def kmeans(pts, k, iters=20, seed=0):
    rnd = random.Random(seed)   # 매번 같은 결과가 나오게 고정
    if len(pts) > 6000:
        pts = rnd.sample(pts, 6000)
    # 시작점: 서로 멀리 떨어진 색부터 고른다 (k-means++)
    cents = [rnd.choice(pts)]
    while len(cents) < k:
        d = [min(dist(p, c) ** 2 for c in cents) for p in pts]
        tot = sum(d)
        if tot == 0:
            break
        r = rnd.random() * tot
        acc = 0
        for p, w in zip(pts, d):
            acc += w
            if acc >= r:
                cents.append(p)
                break
    for _ in range(iters):
        groups = [[] for _ in cents]
        for p in pts:
            i = min(range(len(cents)), key=lambda j: (p[0] - cents[j][0]) ** 2 + (p[1] - cents[j][1]) ** 2 + (p[2] - cents[j][2]) ** 2)
            groups[i].append(p)
        new = [tuple(sum(v[c] for v in g) / len(g) for c in range(3)) if g else cents[i] for i, g in enumerate(groups)]
        if all(dist(a, b) < 0.5 for a, b in zip(new, cents)):
            cents = new
            break
        cents = new
    total = len(pts)
    return [(c, len(g) / total) for c, g in zip(cents, groups) if g]


def pick_colors(pixels, n):
    """많이 쓰인 색 위주로 n개. 단 작게 쓰였어도 가장 쨍한 색(로고 · 포인트)은 넣는다"""
    clusters = kmeans(pixels, max(n * 2, 8))
    # 거의 같은 색은 합친다
    merged = []
    for c, s in sorted(clusters, key=lambda x: -x[1]):
        for m in merged:
            if dist(m[0], c) < 28:
                tot = m[1] + s
                m[0] = mix(m[0], c, s / tot)
                m[1] = tot
                break
        else:
            merged.append([c, s])
    merged.sort(key=lambda x: -x[1])
    chosen = merged[:n]
    rest = merged[n:]
    vivid_rest = [m for m in rest if m[1] >= 0.01]
    if vivid_rest:
        best = max(vivid_rest, key=lambda m: vividness(m[0]))
        if vividness(best[0]) > max(vividness(m[0]) for m in chosen) + 0.1:
            chosen[-1] = best   # 가장 덜 쓰인 색 자리에 쨍한 색을 넣는다
    return [(tuple(c), s) for c, s in chosen]


# ---------- 모션 모음판 자리 나누기 ----------
def fit_text(fg, bg, target=4.5):
    """fg 가 bg 위에서 안 읽히면 흰색 또는 검정 쪽으로 조금씩 옮긴다"""
    if contrast(fg, bg) >= target:
        return fg, False
    goal = (255, 255, 255) if luminance(bg) < 0.18 else (17, 17, 17)
    if contrast(fg, bg) < 1.5:   # 거의 같은 색이면 바로 흰색 · 검정으로
        return goal, True
    for i in range(1, 21):
        c = mix(fg, goal, i / 20)
        if contrast(c, bg) >= target:
            return c, True
    return goal, True


def assign(colors):
    cols = [c for c, _ in colors]
    share = {c: s for c, s in colors}
    # accent: 가장 쨍한 색 (1% 넘게 쓰인 것 중)
    cand = [c for c in cols if share[c] >= 0.01] or cols
    accent = max(cand, key=vividness)
    others = [c for c in cols if c != accent] or [accent]
    # bg: accent 를 뺀 것 중 가장 많이 쓰인 색
    bg = max(others, key=lambda c: share[c])
    # fg: bg 와 가장 대비가 큰 색
    fg = max([c for c in cols if c != bg] or [bg], key=lambda c: contrast(c, bg))
    notes = []
    if vividness(accent) < 0.15:
        # 흑백 로고처럼 쨍한 색이 없을 때: bg · fg 와 가장 다른 색을 accent 자리에 두고 알려 준다
        rest = [c for c in cols if c not in (bg, fg)]
        if rest:
            accent = max(rest, key=lambda c: min(dist(c, bg), dist(c, fg)))
        notes.append("쨍한 색이 없어요(흑백에 가까움). accent 는 레퍼런스 영상이나 캐릭터에서 한 색 골라 바꿔 넣으세요")
    # light: 가장 밝은 색 (bg 가 가장 밝으면 bg 를 흰색 쪽으로 더 밝힘)
    lightest = max(cols, key=luminance)
    light = lightest if lightest != bg else mix(bg, (255, 255, 255), 0.6)
    if luminance(light) < 0.6:
        light = mix(light, (255, 255, 255), 0.7)
    # alt: 남은 색 중 쨍한 색
    left = [c for c in cols if c not in (bg, fg, accent)]
    alt = max(left, key=vividness) if left else mix(accent, light, 0.5)
    new_fg, moved = fit_text(fg, bg)
    if moved:
        notes.append("fg 를 읽히게 조정함 (원래 %s → %s)" % (to_hex(fg), to_hex(new_fg)))
    return {"bg": bg, "fg": new_fg, "accent": accent, "alt": alt, "light": light}, notes


def report_contrasts(p):
    dark = min((p["bg"], p["fg"], p["accent"]), key=luminance)
    rows = [
        ("fg 글자 / bg 바탕 (기본 장면)", p["fg"], p["bg"]),
        ("light 글자 / accent 바탕 (뒤집기 장면)", p["light"], p["accent"]),
        ("어두운 글자 %s / light 바탕 (마지막 장면)" % to_hex(dark), dark, p["light"]),
        ("alt 글자 / bg 바탕 (강조 단어)", p["alt"], p["bg"]),
    ]
    out = []
    for name, a, b in rows:
        r = contrast(a, b)
        out.append("  %-40s %5.1f  %s" % (name, r, verdict(r)))
    r = contrast(p["light"], p["accent"])
    if r < 3:
        r2 = contrast(dark, p["accent"])
        out.append("  → accent 바탕에는 light 대신 어두운 글자(%s)를 쓰세요: %.1f %s" % (to_hex(dark), r2, verdict(r2)))
    return out


# ---------- 실행 ----------
def main():
    ap = argparse.ArgumentParser(description="사진 · 로고 · 영상에서 색 뽑기 (library/palettes.md 참고)")
    ap.add_argument("images", nargs="*", help="사진 · 로고 · 간판 파일 (jpg · png · webp). 여러 장이면 합쳐서 본다")
    ap.add_argument("--n", type=int, default=5, help="뽑을 색 개수 (기본 5)")
    ap.add_argument("--json", action="store_true", help="모션 모음판 palette 객체만 출력")
    ap.add_argument("--video", help="레퍼런스 영상 (mp4 · mov). 장면 여러 장에서 색을 뽑는다")
    ap.add_argument("--frames", type=int, default=8, help="영상에서 뽑을 장면 수 (기본 8)")
    ap.add_argument("--contrast", nargs=2, metavar=("색1", "색2"), help="두 색의 글자 대비만 확인")
    a = ap.parse_args()

    if a.contrast:
        try:
            c1, c2 = from_hex(a.contrast[0]), from_hex(a.contrast[1])
        except ValueError:
            sys.exit("✖ 색은 #3b2a20 처럼 # 뒤 6자리로 적어 주세요")
        r = contrast(c1, c2)
        print("%s / %s  대비 %.2f  %s" % (to_hex(c1), to_hex(c2), r, verdict(r)))
        return

    srcs = [a.video] if a.video else a.images
    if not srcs:
        ap.print_help()
        sys.exit(1)
    for f in srcs:
        if not os.path.isfile(f):
            sys.exit("✖ 파일이 없어요: %s" % f)
    if not 2 <= a.n <= 10:
        sys.exit("✖ --n 은 2~10 사이로 적어 주세요")

    pixels = []
    if a.video:
        if not shutil.which("ffmpeg"):
            sys.exit("✖ 영상에서 색을 뽑으려면 ffmpeg 가 필요해요 (맥: brew install ffmpeg)")
        pixels = pixels_with_ffmpeg(a.video, video=True, frames=a.frames)
        how = "영상 장면 %d장" % a.frames
    else:
        how = "Pillow"
        warned = False
        for f in srcs:
            px = pixels_with_pillow(f)
            if px is None:
                if not warned:
                    print("※ " + PIL_HINT + " — 지금은 ffmpeg 로 대신 읽어요 (투명 PNG 의 빈 곳도 색으로 셀 수 있음)", file=sys.stderr)
                    warned = True
                px = pixels_with_ffmpeg(f)
                how = "ffmpeg"
                if px is None:
                    sys.exit("✖ " + PIL_HINT + "\n  (또는 ffmpeg 를 설치해도 돼요: brew install ffmpeg)")
            pixels += px
    if not pixels:
        sys.exit("✖ 색을 읽을 픽셀이 없어요 (완전히 투명한 그림인지 확인)")
    src = ", ".join(os.path.basename(f) for f in srcs)

    colors = pick_colors(pixels, a.n)
    palette, notes = assign(colors)
    hexed = {k: to_hex(v) for k, v in palette.items()}

    if a.json:
        print(json.dumps(hexed, ensure_ascii=False))
        return

    if len(colors) < 3:
        print("※ 색이 %d개뿐이에요. 로고 하나보다 가게 사진 · 간판 사진을 같이 넣으면 더 쓸 만한 색이 나와요." % len(colors))
        print("  예: python3 -I tools/extract_colors.py 간판.jpg 로고.png\n")

    print("■ %s 에서 뽑은 색 %d개 (%s, 어두운 → 밝은 순)" % (src, len(colors), how))
    for c, s in sorted(colors, key=lambda x: luminance(x[0])):
        print("  %s  %4.1f%%  %s" % (to_hex(c), s * 100, "쨍함" if vividness(c) > 0.45 else ""))
    print("")
    print("■ 모션 모음판 자리 추천 (bg · fg · accent · alt · light)")
    for k in ("bg", "fg", "accent", "alt", "light"):
        print("  %-7s %s" % (k, hexed[k]))
    for n in notes:
        print("  ※ " + n)
    print("")
    print("■ 글자 대비 (4.5 이상 통과 · 3 이상 큰 글자만)")
    print("\n".join(report_contrasts(palette)))
    print("")
    print("■ board.config.js 에 붙이기")
    print("  palette: " + json.dumps(hexed, ensure_ascii=False).replace('":"', '": "').replace('","', '", "') + ",")
    print("")
    print("※ 기계가 고른 추천이에요. 자리는 바꿔도 돼요 (예: accent 와 bg 를 바꿔 쨍한 바탕 안). 대비만 지키면 됩니다.")


if __name__ == "__main__":
    main()
