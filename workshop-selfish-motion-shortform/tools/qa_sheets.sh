#!/usr/bin/env bash
# 본편 MP4 검수 한 번에: 규격 · 디코딩 오류 · 소리 크기 + 프레임 시트(전체 4fps, 전환 구간 30fps)
# 사용: bash qa_sheets.sh <영상.mp4> [전환시작초:길이초 ...]
#   예: bash qa_sheets.sh renders/final.mp4 1.8:0.9 4.35:0.6 8.5:1.3
# 결과는 영상 옆 qa_<이름>/ 폴더에 남는다. 시트는 사람이(또는 Claude가) 직접 열어 봐야 검수 완료다.
set -e
F="$1"; shift || true
OUT="$(dirname "$F")/qa_$(basename "${F%.*}")"; mkdir -p "$OUT"
ffprobe -v error -show_entries format=duration,size:stream=codec_name,width,height,r_frame_rate,nb_frames,pix_fmt,sample_rate,channels -of compact "$F" | tee "$OUT/ffprobe.txt"
ffmpeg -v error -i "$F" -f null - 2> "$OUT/decode_errors.txt" || true
echo "decode errors: $(wc -l < "$OUT/decode_errors.txt" | tr -d " ")"
ffmpeg -i "$F" -af ebur128=peak=true -f null - 2>&1 | grep -E "I:|Peak:" | tail -2 | tee "$OUT/loudness.txt"
ffmpeg -v error -y -i "$F" -vf "fps=4,scale=180:-1,tile=10x6" -frames:v 1 "$OUT/sheet_4fps.png"
# 전환 구간: 장면표(SCENES.md)의 장면 경계 시각을 넘긴다
for r in "$@"; do
  s="${r%%:*}"; d="${r##*:}"
  ffmpeg -v error -y -ss "$s" -t "$d" -i "$F" -vf "fps=30,scale=150:-1,tile=10x4" -frames:v 1 "$OUT/seam_${s}s.png"
done
ls "$OUT"
