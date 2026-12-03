#!/bin/bash
# 코드 효과 하나를 작업 프로젝트로 복사한다 (공유 라이브러리 _lib 포함).
# 사용: bash use_effect.sh <효과 id> <받을 폴더>
#   예: bash use_effect.sh depth-text work/bakery/video/fx-depth-text
# 복사한 폴더 안에서 index.html 맨 위 변수(문구·색·속도)를 바꾸고 npx hyperframes render 로 렌더한다.
set -e
HERE="$(cd "$(dirname "$0")" && pwd)"
ID="${1:?효과 id를 적어 주세요 (README.md 표 참고)}"
DEST="${2:?받을 폴더를 적어 주세요}"
[ -d "$HERE/$ID" ] || { echo "없는 효과: $ID"; exit 1; }
mkdir -p "$DEST"
rsync -a --exclude 'renders/' --exclude '.hyperframes/' --exclude 'node_modules/' --exclude '_lib' "$HERE/$ID/" "$DEST/"
rm -rf "$DEST/_lib" && cp -R "$HERE/_lib" "$DEST/_lib"
# 하위 폴더(예: shader-transition/inkbleed)의 _lib 링크는 받은 폴더의 _lib를 가리키게 다시 만든다
( cd "$HERE/$ID" && find . -mindepth 2 -name _lib -type l ) | while read -r l; do
  d="$(dirname "$l")"; depth="$(printf '%s' "${d#./}" | awk -F/ '{print NF}')"
  prefix=""; for _ in $(seq 1 "$depth"); do prefix="../$prefix"; done
  rm -rf "$DEST/$l"; ln -s "${prefix}_lib" "$DEST/$l"
done
echo "$ID → $DEST (공유 라이브러리 _lib 포함). index.html 맨 위 변수를 바꿔 쓰세요."
