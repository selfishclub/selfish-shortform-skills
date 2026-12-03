#!/usr/bin/env bash
# 렌더한 모션 영상을 한 번에 점검한다 (5단계 시안 · 7단계 본편).
#   1) 규격: 크기 · 초당 장면 수(fps) · 길이 · 코덱 · 픽셀 형식 · 소리 있음/없음
#   2) 멈춘 구간: ffmpeg freezedetect 로 0.5초 넘게 화면이 그대로인 곳을 찾는다
#   3) 디코딩 오류: 끝까지 풀어 보며 깨진 곳이 있는지
#   4) 1초 간격 프레임 시트: 영상 옆에 <이름>_sheet_1s.png (Claude 가 직접 열어 본다)
#
# 사용:
#   bash tools/check_motion.sh renders/draft-v1.mp4          # 기본
#   bash tools/check_motion.sh renders/draft-v1.mp4 20       # 길이가 20초인지도 확인
#
# 멈춘 구간이 있거나 · 디코딩 오류가 있거나 · 길이가 다르면 끝에 「고칠 것」이 나오고 종료 코드 1.
# 기준값 바꾸기(드물게): FREEZE_NOISE=-60dB FREEZE_SEC=0.5 bash tools/check_motion.sh ...
#   - FREEZE_NOISE: 이 정도 차이 안쪽이면 「같은 화면」으로 본다 (-60dB = 아주 작은 변화도 움직임으로 셈)
#   - FREEZE_SEC: 이 초보다 길게 같은 화면이면 멈춘 구간
set -uo pipefail

SRC="${1:-}"
EXPECT="${2:-}"
NOISE="${FREEZE_NOISE:--60dB}"
FSEC="${FREEZE_SEC:-0.5}"
HERE="$(cd "$(dirname "$0")" && pwd)"

[ -n "$SRC" ] || { echo "사용: bash check_motion.sh <영상.mp4> [기대 길이(초)]"; exit 2; }
[ -f "$SRC" ] || { echo "✖ 영상이 없어요: $SRC"; exit 2; }
command -v ffmpeg >/dev/null 2>&1 && command -v ffprobe >/dev/null 2>&1 || { echo "✖ ffmpeg · ffprobe 가 없어요. 맥: brew install ffmpeg"; exit 2; }
command -v python3 >/dev/null 2>&1 || { echo "✖ python3 이 없어요"; exit 2; }

TMP="$(mktemp -d)"; trap 'rm -rf "$TMP"' EXIT
PROBLEMS=0

echo "== 모션 점검: $SRC"

# ---------- 1) 규격 ----------
ffprobe -v error -show_entries format=duration,size:stream=codec_type,codec_name,width,height,r_frame_rate,pix_fmt,nb_frames,sample_rate,channels \
  -of json "$SRC" > "$TMP/probe.json"
python3 -I - "$TMP/probe.json" "$EXPECT" > "$TMP/spec.txt" <<'PY'
import json, sys
d = json.load(open(sys.argv[1]))
expect = sys.argv[2]
fmt = d.get("format", {})
v = next((s for s in d.get("streams", []) if s.get("codec_type") == "video"), {})
a = next((s for s in d.get("streams", []) if s.get("codec_type") == "audio"), None)
dur = float(fmt.get("duration") or 0)
size_mb = int(fmt.get("size") or 0) / 1024 / 1024
num, _, den = (v.get("r_frame_rate") or "0/1").partition("/")
fps = float(num) / float(den or 1) if float(den or 1) else 0
w, h = v.get("width"), v.get("height")
print(f"크기       {w}×{h}" + ("  (세로 9:16 1080×1920 ✔)" if (w, h) == (1080, 1920) else "  ← 세로 1080×1920 이 아니에요 (시안이면 괜찮음)"))
print(f"fps        {fps:g}" + ("" if abs(fps - 30) < 0.01 else "  ← 기본은 30"))
print(f"길이       {dur:.3f}초  (프레임 {v.get('nb_frames', '미확인')}개)")
print(f"코덱       {v.get('codec_name')} · {v.get('pix_fmt')}" + ("" if (v.get('codec_name'), v.get('pix_fmt')) == ("h264", "yuv420p") else "  ← 본편은 h264 · yuv420p"))
print(f"소리       " + (f"있음 ({a.get('codec_name')} · {a.get('sample_rate')}Hz · {a.get('channels')}ch)" if a else "없음  ← 본편이면 음악이 들어가야 해요"))
print(f"파일       {size_mb:.1f}MB")
bad = 0
if expect:
    try:
        e = float(expect)
        if abs(dur - e) > 0.1:
            print(f"!! 길이가 기대({e:g}초)와 {dur - e:+.2f}초 달라요")
            bad = 1
        else:
            print(f"길이 확인  기대 {e:g}초 ✔")
    except ValueError:
        print(f"(기대 길이 「{expect}」를 숫자로 못 읽어서 건너뜀)")
print(f"__DUR__ {dur}")
print(f"__BAD__ {bad}")
PY
grep -v "^__" "$TMP/spec.txt" | sed 's/^/  /'
DUR="$(grep "^__DUR__" "$TMP/spec.txt" | awk '{print $2}')"
[ "$(grep "^__BAD__" "$TMP/spec.txt" | awk '{print $2}')" = "1" ] && PROBLEMS=$((PROBLEMS + 1))

# ---------- 2) 멈춘 구간 ----------
echo "-- 멈춘 구간 (같은 화면 ${FSEC}초 넘게, 기준 ${NOISE})"
ffmpeg -hide_banner -nostats -i "$SRC" -map 0:v:0 -vf "freezedetect=n=${NOISE}:d=${FSEC}" -f null - 2> "$TMP/freeze.log"
FREEZE_OUT="$(python3 -I - "$TMP/freeze.log" "$DUR" "$FSEC" <<'PY'
import re, sys
log, dur, fsec = sys.argv[1], float(sys.argv[2] or 0), float(sys.argv[3])
starts, ends = [], []
for line in open(log, errors="replace"):
    m = re.search(r"freeze_start:\s*([\d.]+)", line)
    if m: starts.append(float(m.group(1)))
    m = re.search(r"freeze_end:\s*([\d.]+)", line)
    if m: ends.append(float(m.group(1)))
# 끝까지 멈춘 채로 영상이 끝나면 freeze_end 가 안 나온다 → 영상 끝으로 본다
while len(ends) < len(starts):
    ends.append(dur)
found = [(s, e) for s, e in zip(starts, ends) if e - s > fsec]
for s, e in found:
    tail = "  (영상 끝까지 멈춤)" if abs(e - dur) < 0.05 else ""
    print(f"  ✖ {s:6.2f}초 ~ {e:6.2f}초  ({e - s:.2f}초 멈춤){tail}")
if not found:
    print("  ✔ 없음 — 화면이 계속 움직여요")
print(f"__N__ {len(found)}")
PY
)"
echo "$FREEZE_OUT" | grep -v "^__"
NFREEZE="$(echo "$FREEZE_OUT" | grep "^__N__" | awk '{print $2}')"
if [ "${NFREEZE:-0}" -gt 0 ]; then
  PROBLEMS=$((PROBLEMS + 1))
  echo "    → 그 구간에 배경 흐름 · 느린 카메라 밀기 · 작은 요소(눈금 · 띠 · 말풍선) 움직임을 넣는다 (references/quality-bar.md)"
fi

# ---------- 3) 디코딩 오류 ----------
ffmpeg -v error -i "$SRC" -f null - 2> "$TMP/decode.txt"
NDEC="$(grep -c . "$TMP/decode.txt" || true)"
if [ "${NDEC:-0}" -gt 0 ]; then
  echo "-- 디코딩 오류: ✖ ${NDEC}줄"; head -5 "$TMP/decode.txt" | sed 's/^/    /'
  PROBLEMS=$((PROBLEMS + 1))
else
  echo "-- 디코딩 오류: ✔ 없음"
fi

# ---------- 4) 1초 프레임 시트 ----------
SHEET="${SRC%.*}_sheet_1s.png"
if bash "$HERE/contact_sheet.sh" "$SRC" 1 "$SHEET" > "$TMP/sheet.txt" 2>&1; then
  echo "-- 프레임 시트: $(cat "$TMP/sheet.txt")"
  echo "    → 시트를 직접 열어 한글 깨짐 · 잘림 · 빈 화면 · 같은 모션 반복을 본다"
else
  echo "-- 프레임 시트: 만들지 못했어요"; sed 's/^/    /' "$TMP/sheet.txt"
fi

# ---------- 결과 ----------
if [ "$PROBLEMS" -gt 0 ]; then
  echo "== 고칠 것 ${PROBLEMS}가지 (위 ✖ · !! 줄)"
  exit 1
fi
echo "== 통과 (시트 눈으로 보기는 따로)"
exit 0
