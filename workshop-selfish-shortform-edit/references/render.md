# 13단계: 확정 렌더 · 검수 · 저장 — 멈춤: 소리 듣기

참가자가 13단계에서 「됐어요 / 확정」이라고 한 뒤에만 한다. 미리보기를 완성본이라고 부르지 않는다.

## 1. 렌더

- 편집기 「렌더」를 **표준 화질**로, 또는 직접:
  ```bash
  node <스킬>/tools/shortform-editor/build.ts <작업폴더>/video/main
  cd <작업폴더>/video/main && npx --yes hyperframes@0.9.40 render --quality standard -o ../../renders/final-raw.mp4
  ```
- 휴대폰에서 바로 열리게 다시 저장:
  ```bash
  ffmpeg -y -i renders/final-raw.mp4 -c:v libx264 -pix_fmt yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a aac -b:a 192k -movflags +faststart renders/final.mp4
  ```
- 렌더가 아무 말 없이 실패하면 편집기 README 「렌더가 안 될 때」. 같은 렌더를 그대로 반복하지 않는다.
- **윈도우 · 한글 경로**: 렌더가 「Checking browser...」 뒤 아무 말 없이 멈추면 경로의 한글 때문이다(HyperFrames 0.9.40 · 윈도우, 같은 렌더를 반복해도 안 됨). 편집기 렌더 버튼은 알아서 처리한다. 직접 렌더할 때는 영어 경로로 복사해 렌더하고 결과만 가져온다:
  ```powershell
  robocopy "<작업폴더>\video\main" "C:\hf-render\main" /MIR
  cd C:\hf-render\main; npx --yes hyperframes@0.9.40 render --quality standard -o C:\hf-render\final-raw.mp4
  copy C:\hf-render\final-raw.mp4 "<작업폴더>\renders\final-raw.mp4"
  ```

## 2. 검수 (직접 확인하고 `QA.md`에 적는다)

| 검수 | 방법 |
|---|---|
| 규격 | ffprobe: 1080×1920, 30fps, H.264 · yuv420p, AAC |
| 디코딩 오류 | `ffmpeg -v error -i final.mp4 -f null -` 출력 없음 |
| 음량 | -16 LUFS 안팎, 최대 -1dB 이하 (`-af ebur128`) |
| 자막 | 다시 받아쓴 원문과 대조해 오타 0, 고유명사 · 숫자 표기, 안전 영역(위 220px · 아래 380px · 오른쪽 120px) 안 |
| 가림 | `scripts/contact_sheet.sh renders/final.mp4 1`로 1초 간격 시트: 자막 · 자료가 얼굴(눈 · 입) · 워터마크를 가리는 곳, 겹치는 곳, 검은 프레임 |
| 금지 | 코어 업종 규칙 · `규칙.md` 금지어를 자막 · 훅 · 말풍선 · 끝 화면에서 낱말 검색 → 0개 |
| 효과 문장 | 효과 · 후기 문장이 색 · 크기 · 줌 · 효과음 · 훅 · 하이라이트 · 끝 화면에 쓰이지 않았는지 |
| 개인정보 | `FOOTAGE.md` 「쓰면 안 되는 구간」이 안 들어갔는지 (손님 얼굴 · 이름 · 전화번호 · 주문 내역) |
| 강조 포인트 | 8단계 강조 포인트가 실제로 강조됐는지 ✔/✘ (하이라이트 · 자막 모션 · 줌 · 효과음이 거기 모였나) |
| 코어 반영 | `CORE_MAP.md` 실제 칸 ✔/✘, 본인 바람(`WISHES.md`) ✔/✘. ✘는 렌더 전에 넣거나 왜 뺐는지 적는다 |
| 고친 자리 | 피드백 표의 시각마다 프레임 확인 |
| 아바타 | AI 표시를 켜도록 안내했는지, 무료 워터마크를 가리거나 지우지 않았는지 |
| 소리 | **사람이 들었는지.** 효과음이 목소리를 덮는 곳, 이음매를 시각으로 짚어 부탁한다. 못 했으면 「미확인」 |

## 3. 전달

`renders/final.mp4`, 표지 문구 후보, 수정 가능한 소스(`video/main/edit.json` — 편집기로 다시 열 수 있음), `QA.md`. 스토리텔링 OS 저장소면 완성본을 `영상/<원본이름>_편집.mp4`로도 복사한다. 게시는 참가자가 한다.

## 4. 내 편집 스타일 저장

[my-style.md](my-style.md)대로 `<편집 스타일 파일>`에 남긴다. 다음 영상부터 「지난번처럼 편집해 줘」 한 마디로 9 · 11단계 값을 불러온다. 커밋 · 푸시는 저장소일 때만, 올릴 파일 목록을 보여 주고 본인에게 묻고 한다.

## QA.md

```
# 검수 — <slug>
## 피드백 (13단계 다듬기)
| 시각 | 받은 말 | 고친 것 | 버전 |
## 최종 검수 (13단계)
| 항목 | 결과 | 메모 |
- 소리: 사람이 들음 / 미확인 (들어 볼 시각: …)
```
