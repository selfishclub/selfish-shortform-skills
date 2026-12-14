#!/usr/bin/env bash
# 한글 글꼴 하나를 받아 작업 폴더에 넣는다 (글꼴 파일 + 라이선스 파일).
# 스킬 폴더가 이미 커서 글꼴 파일은 스킬에 넣지 않고, 쓸 때마다 공식 저장소에서 받는다.
# 목록과 고르는 법: library/fonts.md
#
#   bash tools/fetch_font.sh list                                  # 받을 수 있는 글꼴 이름 보기
#   bash tools/fetch_font.sh <글꼴-id> <넣을 폴더>                   # 예: bash tools/fetch_font.sh gowun-batang work/bakery/assets/fonts
#   bash tools/fetch_font.sh <글꼴-id> <넣을 폴더> 400,700          # 굵기 몇 개만 받기 (굵기가 여러 개인 글꼴)
#   bash tools/fetch_font.sh check <글꼴파일.ttf> "화면에 넣을 문구"  # 이 글꼴에 빠진 글자가 있는지 확인
#
# 이미 받은 파일은 다시 받지 않는다 (여러 번 돌려도 괜찮다).
# 모든 글꼴은 SIL OFL 1.1 (상업용 무료, 영상 · 광고에 써도 됨, 글꼴 파일만 따로 팔면 안 됨).
set -euo pipefail

SKILL="$(cd "$(dirname "$0")/.." && pwd)"
GF="https://raw.githubusercontent.com/google/fonts/main/ofl"
PRETENDARD_RAW="https://raw.githubusercontent.com/orioncactus/pretendard/v1.3.9"
BUNDLED_PRETENDARD="$SKILL/library/code-effects/_lib/fonts"

IDS="pretendard black-han-sans do-hyeon jua gowun-dodum nanum-pen-script nanum-myeongjo gowun-batang hahmlet bagel-fat-one gaegu ibm-plex-sans-kr"

err() { echo "✖ $*" >&2; exit 1; }

# 글꼴 정보: family(CSS 이름) | google/fonts 폴더 | "굵기:원본파일:저장파일" 목록 (항목 사이는 ;)
# 굵기가 "100 900"이면 굵기를 마음대로 고를 수 있는 가변 글꼴
font_info() {
  case "$1" in
    pretendard)        FAMILY="Pretendard";        DIR="";               FILES="100 900:PretendardVariable.ttf:PretendardVariable.ttf" ;;
    black-han-sans)    FAMILY="Black Han Sans";    DIR="blackhansans";   FILES="400:BlackHanSans-Regular.ttf:BlackHanSans-Regular.ttf" ;;
    do-hyeon)          FAMILY="Do Hyeon";          DIR="dohyeon";        FILES="400:DoHyeon-Regular.ttf:DoHyeon-Regular.ttf" ;;
    jua)               FAMILY="Jua";               DIR="jua";            FILES="400:Jua-Regular.ttf:Jua-Regular.ttf" ;;
    gowun-dodum)       FAMILY="Gowun Dodum";       DIR="gowundodum";     FILES="400:GowunDodum-Regular.ttf:GowunDodum-Regular.ttf" ;;
    nanum-pen-script)  FAMILY="Nanum Pen Script";  DIR="nanumpenscript"; FILES="400:NanumPenScript-Regular.ttf:NanumPenScript-Regular.ttf" ;;
    nanum-myeongjo)    FAMILY="Nanum Myeongjo";    DIR="nanummyeongjo";  FILES="400:NanumMyeongjo-Regular.ttf:NanumMyeongjo-Regular.ttf;700:NanumMyeongjo-Bold.ttf:NanumMyeongjo-Bold.ttf;800:NanumMyeongjo-ExtraBold.ttf:NanumMyeongjo-ExtraBold.ttf" ;;
    gowun-batang)      FAMILY="Gowun Batang";      DIR="gowunbatang";    FILES="400:GowunBatang-Regular.ttf:GowunBatang-Regular.ttf;700:GowunBatang-Bold.ttf:GowunBatang-Bold.ttf" ;;
    # 원본 이름의 [wght] 대괄호는 주소에서 %5B %5D 로 쓰고, 저장할 때는 대괄호 없는 이름으로 바꾼다
    hahmlet)           FAMILY="Hahmlet";           DIR="hahmlet";        FILES="100 900:Hahmlet%5Bwght%5D.ttf:HahmletVariable.ttf" ;;
    bagel-fat-one)     FAMILY="Bagel Fat One";     DIR="bagelfatone";    FILES="400:BagelFatOne-Regular.ttf:BagelFatOne-Regular.ttf" ;;
    gaegu)             FAMILY="Gaegu";             DIR="gaegu";          FILES="300:Gaegu-Light.ttf:Gaegu-Light.ttf;400:Gaegu-Regular.ttf:Gaegu-Regular.ttf;700:Gaegu-Bold.ttf:Gaegu-Bold.ttf" ;;
    ibm-plex-sans-kr)  FAMILY="IBM Plex Sans KR";  DIR="ibmplexsanskr";  FILES="100:IBMPlexSansKR-Thin.ttf:IBMPlexSansKR-Thin.ttf;200:IBMPlexSansKR-ExtraLight.ttf:IBMPlexSansKR-ExtraLight.ttf;300:IBMPlexSansKR-Light.ttf:IBMPlexSansKR-Light.ttf;400:IBMPlexSansKR-Regular.ttf:IBMPlexSansKR-Regular.ttf;500:IBMPlexSansKR-Medium.ttf:IBMPlexSansKR-Medium.ttf;600:IBMPlexSansKR-SemiBold.ttf:IBMPlexSansKR-SemiBold.ttf;700:IBMPlexSansKR-Bold.ttf:IBMPlexSansKR-Bold.ttf" ;;
    *) return 1 ;;
  esac
}

# 빠진 글자 확인: 글꼴 파일의 글자표(cmap)를 직접 읽는다. 따로 설치할 것 없음 (파이썬 3만 있으면 됨)
check_glyphs() {
  local file="$1" text="$2"
  [ -f "$file" ] || err "글꼴 파일이 없어요: $file"
  command -v python3 >/dev/null 2>&1 || err "python3 이 없어요. 대신 HyperFrames 미리보기에서 문구를 직접 띄워 네모(□)나 다른 모양 글자가 섞였는지 눈으로 보세요."
  python3 -I - "$file" "$text" <<'PY'
import struct, sys
path, text = sys.argv[1], sys.argv[2]
data = open(path, "rb").read()
# 글꼴 안의 표 목록에서 cmap(글자 → 모양 번호 표)을 찾는다
num = struct.unpack(">H", data[4:6])[0]
cmap_off = None
for i in range(num):
    tag, _, off, _ = struct.unpack(">4sIII", data[12 + 16 * i: 28 + 16 * i])
    if tag == b"cmap":
        cmap_off = off
if cmap_off is None:
    sys.exit("✖ 이 파일에서 글자표를 못 찾았어요 (ttf/otf 인지 확인)")
have = set()
n = struct.unpack(">H", data[cmap_off + 2: cmap_off + 4])[0]
for i in range(n):
    pid, eid, off = struct.unpack(">HHI", data[cmap_off + 4 + 8 * i: cmap_off + 12 + 8 * i])
    t = cmap_off + off
    fmt = struct.unpack(">H", data[t:t + 2])[0]
    if fmt == 4:
        segx2 = struct.unpack(">H", data[t + 6:t + 8])[0]
        seg = segx2 // 2
        ends = struct.unpack(">%dH" % seg, data[t + 14:t + 14 + segx2])
        starts = struct.unpack(">%dH" % seg, data[t + 16 + segx2:t + 16 + 2 * segx2])
        for s, e in zip(starts, ends):
            if s != 0xFFFF:
                have.update(range(s, e + 1))
    elif fmt == 12:
        groups = struct.unpack(">I", data[t + 12:t + 16])[0]
        for g in range(groups):
            s, e, _ = struct.unpack(">III", data[t + 16 + 12 * g:t + 28 + 12 * g])
            have.update(range(s, e + 1))
# 띄어쓰기 · 줄바꿈은 빼고 본다
missing = sorted({ch for ch in text if not ch.isspace() and ord(ch) not in have})
if missing:
    print("✖ 빠진 글자 %d개: %s" % (len(missing), " ".join(missing)))
    print("  → 이 글자가 들어간 줄만 다른 글꼴로 쓰거나, 문구를 바꾸거나, 다른 글꼴을 고르세요.")
    sys.exit(2)
print("✔ 문구의 글자가 모두 들어 있어요 (%d자 확인)" % len({c for c in text if not c.isspace()}))
PY
}

# ---- 인자 처리 ----
[ $# -ge 1 ] || err "사용법: bash tools/fetch_font.sh <글꼴-id> <넣을 폴더> [굵기,굵기]  (글꼴 이름 보기: bash tools/fetch_font.sh list)"

if [ "$1" = "list" ]; then
  echo "받을 수 있는 글꼴 (자세한 설명: library/fonts.md)"
  for id in $IDS; do font_info "$id"; printf "  %-18s %s\n" "$id" "$FAMILY"; done
  exit 0
fi

if [ "$1" = "check" ]; then
  [ $# -ge 3 ] || err "사용법: bash tools/fetch_font.sh check <글꼴파일.ttf> \"확인할 문구\""
  check_glyphs "$2" "$3"
  exit $?
fi

ID="$1"
font_info "$ID" || err "'$ID' 라는 글꼴은 목록에 없어요. 이름 보기: bash tools/fetch_font.sh list"
[ $# -ge 2 ] || err "넣을 폴더를 적어 주세요. 예: bash tools/fetch_font.sh $ID motion/<slug>/assets/fonts"
DEST="$2"
WANT="${3:-}"   # 예: 400,700 (비우면 전부)

# 고른 굵기가 이 글꼴에 있는지 먼저 확인 (없으면 아무것도 받지 않고 멈춤)
if [ -n "$WANT" ]; then
  case "$FILES" in
    *"100 900:"*) ;;   # 가변 글꼴은 굵기를 CSS 에서 고르므로 확인할 필요 없음
    *) okw=0
       for w in $(echo "$WANT" | tr ',' ' '); do
         case ";$FILES" in *";$w:"*) okw=1 ;; esac
       done
       [ "$okw" = 1 ] || err "고른 굵기($WANT)가 이 글꼴에 없어요. 있는 굵기: $(echo "$FILES" | tr ';' '\n' | sed 's/:.*//' | tr '\n' ' ')" ;;
  esac
fi

command -v curl >/dev/null 2>&1 || err "curl 이 없어요. 맥은 기본으로 있고, 윈도우는 Git Bash 에서 돌려 주세요."
mkdir -p "$DEST" || err "폴더를 만들 수 없어요: $DEST"

# 받기: 임시 이름(.part)으로 받은 뒤 끝나면 이름을 바꾼다 → 중간에 끊겨도 깨진 파일이 남지 않음
fetch() {
  local url="$1" out="$2"
  if [ -s "$out" ]; then echo "  · 이미 있음: $(basename "$out")"; return 0; fi
  echo "  ↓ 받는 중: $(basename "$out")"
  if ! curl -fsSL --retry 2 -o "$out.part" "$url"; then
    rm -f "$out.part"
    err "받기 실패: $url
   인터넷 연결을 확인하고 다시 돌려 주세요. 계속 안 되면 저장소 주소가 바뀐 것일 수 있어요 (library/fonts.md 의 출처 확인)."
  fi
  mv "$out.part" "$out"
}

echo "■ $FAMILY ($ID) → $DEST"

# 라이선스 파일
if [ "$ID" = "pretendard" ]; then
  LIC="$DEST/LICENSE-Pretendard-OFL.txt"
  if [ ! -s "$LIC" ] && [ -s "$BUNDLED_PRETENDARD/LICENSE-Pretendard-OFL.txt" ]; then
    cp "$BUNDLED_PRETENDARD/LICENSE-Pretendard-OFL.txt" "$LIC"; echo "  · 스킬에 든 라이선스 복사"
  fi
  fetch "$PRETENDARD_RAW/LICENSE" "$LIC"
else
  fetch "$GF/$DIR/OFL.txt" "$DEST/OFL-$ID.txt"
fi

# 글꼴 파일
CSS=""
GOT=0
FIRST=""
OLDIFS="$IFS"; IFS=';'
set -f   # 파일 이름의 특수문자가 펼쳐지지 않게
for item in $FILES; do
  IFS="$OLDIFS"
  [ -n "$item" ] || continue
  weight="${item%%:*}"; rest="${item#*:}"; src="${rest%%:*}"; save="${rest#*:}"
  if [ -n "$WANT" ] && [ "$weight" != "100 900" ]; then
    case ",$WANT," in *",$weight,"*) ;; *) continue ;; esac
  fi
  out="$DEST/$save"
  if [ "$ID" = "pretendard" ]; then
    # Pretendard 는 스킬 안에 이미 있다 → 복사 (없을 때만 공식 저장소에서 받기)
    if [ ! -s "$out" ] && [ -s "$BUNDLED_PRETENDARD/PretendardVariable.ttf" ]; then
      cp "$BUNDLED_PRETENDARD/PretendardVariable.ttf" "$out"; echo "  · 스킬에 든 글꼴 복사: $save"
    fi
    fetch "$PRETENDARD_RAW/packages/pretendard/dist/public/variable/PretendardVariable.ttf" "$out"
  else
    fetch "$GF/$DIR/$src" "$out"
  fi
  GOT=$((GOT + 1))
  [ -n "$FIRST" ] || FIRST="$save"
  CSS="$CSS@font-face { font-family: \"$FAMILY\"; src: url(\"assets/fonts/$save\") format(\"truetype\"); font-weight: $weight; font-display: block; }
"
done
IFS="$OLDIFS"; set +f

[ "$GOT" -gt 0 ] || err "고른 굵기($WANT)가 이 글꼴에 없어요. 있는 굵기: $(echo "$FILES" | tr ';' '\n' | sed 's/:.*//' | tr '\n' ' ')"

ABS="$(cd "$DEST" && pwd)"
echo ""
echo "✔ 끝. 글꼴 이름(font-family): \"$FAMILY\""
echo "  파일 위치: $ABS"
echo ""
echo "▼ index.html 의 <style> 에 붙이기 (index.html 이 motion/<slug>/ 에 있고 글꼴이 assets/fonts/ 에 있을 때 경로)"
printf "%s" "$CSS"
echo "  쓰는 법: font-family: \"$FAMILY\", \"Pretendard\", sans-serif;"
echo ""
echo "▼ 모션 모음판(board/board.config.js) 에서는 경로 앞에 ../ 를 붙여요"
echo "  font: { family: \"$FAMILY\", src: \"../assets/fonts/$FIRST\" }"
echo ""
echo "※ 큰 제목 글꼴은 실제 문구로 빠진 글자를 꼭 확인: bash tools/fetch_font.sh check \"$ABS/$FIRST\" \"문구\""
