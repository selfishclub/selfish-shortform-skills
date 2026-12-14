#!/bin/bash
# 코드 효과 미리보기 영상을 모션 모음판 폴더로 복사한다.
# 사용: bash sync_clips.sh <모션 모음판 폴더, 예: motion/<slug>/board>
# library/code-effects/<id>/preview.mp4 · poster.jpg → <board>/clips/<id>.mp4 · <id>.jpg (카드 그리드의 예시 영상)
# library/code-effects/<id>/ 실제 효과 → <board>/fx/<id>/ + 공유 라이브러리 <board>/fx/_lib (장면에 넣으면 내 문구 · 색으로 바로 돌아가는 라이브 미리보기)
set -e
SKILL="$(cd "$(dirname "$0")/../.." && pwd)"
BOARD="${1:?모션 모음판 폴더를 적어 주세요}"
mkdir -p "$BOARD/clips"
n=0
for d in "$SKILL"/library/code-effects/*/; do
  id="$(basename "$d")"; [ "$id" = "_lib" ] && continue
  [ -f "$d/preview.mp4" ] || continue
  cp "$d/preview.mp4" "$BOARD/clips/$id.mp4"
  [ -f "$d/poster.jpg" ] && cp "$d/poster.jpg" "$BOARD/clips/$id.jpg"
  n=$((n+1))
done
# 라이브 미리보기용 실제 효과 (렌더 결과 · 예시 영상은 빼고 복사, _lib 는 한 번만)
mkdir -p "$BOARD/fx"
rsync -a --delete "$SKILL/library/code-effects/_lib/" "$BOARD/fx/_lib/"
for d in "$SKILL"/library/code-effects/*/; do
  id="$(basename "$d")"; [ "$id" = "_lib" ] && continue
  rsync -a --delete --exclude 'renders/' --exclude '.hyperframes/' --exclude 'node_modules/' --exclude '_lib' --exclude 'preview.mp4' --exclude 'sheet.jpg' "$d" "$BOARD/fx/$id/"
  ln -sfn ../_lib "$BOARD/fx/$id/_lib"
done
echo "window.CODE_FX_READY = true;" > "$BOARD/fx/ready.js"
cp "$SKILL/tools/motion-board/code-effects.js" "$BOARD/" 2>/dev/null || true
echo "코드 효과 미리보기 ${n}개를 $BOARD/clips/ 에, 라이브용 실제 효과를 $BOARD/fx/ 에 넣었어요."
