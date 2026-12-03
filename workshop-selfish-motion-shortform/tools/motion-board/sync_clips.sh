#!/bin/bash
# 코드 효과 미리보기 영상을 시연판 폴더로 복사한다.
# 사용: bash sync_clips.sh <시연판 폴더, 예: work/<slug>/board>
# library/code-effects/<id>/preview.mp4 · poster.jpg → <board>/clips/<id>.mp4 · <id>.jpg
set -e
SKILL="$(cd "$(dirname "$0")/../.." && pwd)"
BOARD="${1:?시연판 폴더를 적어 주세요}"
mkdir -p "$BOARD/clips"
n=0
for d in "$SKILL"/library/code-effects/*/; do
  id="$(basename "$d")"; [ "$id" = "_lib" ] && continue
  [ -f "$d/preview.mp4" ] || continue
  cp "$d/preview.mp4" "$BOARD/clips/$id.mp4"
  [ -f "$d/poster.jpg" ] && cp "$d/poster.jpg" "$BOARD/clips/$id.jpg"
  n=$((n+1))
done
cp "$SKILL/tools/motion-board/code-effects.js" "$BOARD/" 2>/dev/null || true
echo "코드 효과 미리보기 ${n}개를 $BOARD/clips/ 에 넣었어요."
