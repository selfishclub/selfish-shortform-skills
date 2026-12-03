#!/usr/bin/env bash
# HeyGen 학습 영상 점검: 규격·세로 여부·컷·소리를 확인하고 결과를 출력한다.
# 사용법: bash check_training.sh avatar/training/영상.mov [>> AVATAR.md]
# 원본은 읽기만 한다.
set -euo pipefail

f="${1:?영상 파일 경로를 넣어주세요}"
[ -f "$f" ] || { echo "파일 없음: $f"; exit 1; }

probe() { ffprobe -v error "$@" -of default=nw=1:nk=1 "$f" | head -1; }

# 기본 정보
dur=$(probe -show_entries format=duration)
w=$(probe -select_streams v:0 -show_entries stream=width)
h=$(probe -select_streams v:0 -show_entries stream=height)
fps=$(probe -select_streams v:0 -show_entries stream=avg_frame_rate)
vcodec=$(probe -select_streams v:0 -show_entries stream=codec_name)
rot=$(ffprobe -v error -select_streams v:0 -show_entries stream_side_data=rotation -of default=nw=1:nk=1 "$f" | head -1 || true)
acodec=$(probe -select_streams a:0 -show_entries stream=codec_name || true)
size=$(du -h "$f" | cut -f1)

# 휴대폰 영상은 회전 정보로 세로를 표시하므로 실제 화면 기준으로 가로·세로를 바꾼다
if [ "${rot#-}" = "90" ] || [ "${rot#-}" = "270" ]; then t=$w; w=$h; h=$t; fi
fps_num=$(awk -F/ '{ if ($2>0) printf "%.2f", $1/$2; else print $1 }' <<<"$fps")

echo "== HeyGen 학습 영상 점검 =="
echo "파일: $f ($size)"
printf "길이: %.1f초 | 화면: %sx%s | FPS: %s | 영상코덱: %s | 소리: %s\n" "$dur" "$w" "$h" "$fps_num" "$vcodec" "${acodec:-없음}"
echo

ok() { echo "  ✅ $1"; }
ng() { echo "  ❌ $1"; }
warn() { echo "  ⚠️  $1"; }

echo "[규격]"
if [ "$h" -gt "$w" ]; then ok "세로 영상"; else ng "세로가 아님"; fi
short=$(( w < h ? w : h ))
if [ "$short" -ge 2160 ]; then ok "4K급 화질"; elif [ "$short" -ge 1080 ]; then ok "1080p 이상"; else ng "1080p 미만 (짧은 변 ${short}px)"; fi
awk -v f="$fps_num" 'BEGIN{exit !(f>=29)}' && ok "30fps 이상" || ng "30fps 미만"
awk -v d="$dur" 'BEGIN{
  if (d>=80) print "  ✅ " int(d) "초 (지난 시험 기준 1분 30초 안팎에 가까움)";
  else if (d>=15) print "  ⚠️  " int(d) "초 — 등록은 가능(HeyGen 안내 15초부터), 짧을수록 덜 자연스러울 수 있음";
  else print "  ❌ " int(d) "초 — 너무 짧음, 다시 찍기 권장";
}'
[ -n "${acodec:-}" ] && ok "소리 있음 (입모양 학습에 필요)" || ng "소리 없음 — 본인 목소리가 꼭 들어가야 함"
echo

echo "[컷 확인] 장면이 크게 바뀌는 지점 (한 번에 찍은 영상이면 없어야 함)"
cuts=$(ffmpeg -hide_banner -nostats -i "$f" -an -vf "scale=320:-2,select='gt(scene,0.35)',showinfo" -f null - 2>&1 \
  | grep -o 'pts_time:[0-9.]*' | cut -d: -f2 || true)
if [ -z "$cuts" ]; then ok "컷 없음"; else ng "컷 의심 지점(초): $(echo $cuts | tr ' ' ', ')"; fi
echo

if [ -n "${acodec:-}" ]; then
  echo "[소리]"
  loud=$(ffmpeg -hide_banner -nostats -i "$f" -vn -af ebur128 -f null - 2>&1 | grep -A1 'Integrated loudness' | grep -o '\-\?[0-9.]* LUFS' | head -1 || true)
  echo "  평균 음량: ${loud:-측정 실패} (−23~−14 LUFS면 무난)"
  sil=$(ffmpeg -hide_banner -nostats -i "$f" -vn -af silencedetect=n=-40dB:d=0.3 -f null - 2>&1 | grep -c 'silence_end' || true)
  echo "  0.3초 넘는 쉼: ${sil}번 (문장 사이 쉼이 있으면 정상)"
  echo
fi

echo "[사람이 볼 것] 정면·밝기·배경 단순함·손이 얼굴을 가리는지·잡음 — 자동 판정 안 함(미확인)"
