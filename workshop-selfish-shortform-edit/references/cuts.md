# 9단계 안: 컷 편집 · 하이라이트 붙이기 (3안 공통)

편집기는 영상 하나(`cuts/main.mp4`)를 받아 그 위에 자막 · 훅 · 효과 · 장면 컷을 얹는다. **자르고 붙이는 일은 이 단계에서 ffmpeg로 끝낸다.** 순서를 지킨다. 앞 단계를 바꾸면 뒤 단계 시각이 전부 틀어진다.

## 순서

| # | 할 일 | 도구 | 남는 파일 |
|---|---|---|---|
| 1 | **대본 순서로 잇기** (직접 찍기 · 파일이나 테이크가 여럿일 때) — `FOOTAGE.md` 쓸 구간 표 순서대로 자르고 이어 붙인다. 훅은 9단계에서 고른 테이크. 아바타 영상은 앞부분 굳음(버리는 문장)만 잘라 낸다 | ffmpeg | `cuts/01_cut.mp4` |
| 2 | **긴 쉼 줄이기** | `scripts/trim_silence.py` (기본: 0.35초 넘는 쉼만, 양쪽 0.09초 남김). 아바타 영상은 쉼이 짧아 거의 안 바뀔 수 있다. 그러면 건너뛴다 | `cuts/02_trim.mp4`, `*.cuts.json` |
| 3 | **말실수 · 반복 빼기** | `FOOTAGE.md` 「잘라낼 곳」을 구간 목록으로 만들어 `trim/atrim + concat`. 문장 중간은 자르지 않는다(입 모양이 튄다) | |
| 4 | **하이라이트 3초 붙이기** (9단계에서 붙이기로 했을 때만) | 그 구간을 맨 앞에 붙인다. 원래 자리에는 그대로 둔다(본인이 빼 달라면 뺀다). 이어지는 곳이 튀면 10단계에서 장면 컷으로 덮는다 | |
| 5 | **배속 · 음량** | ffmpeg `setpts`/`atempo`(1.0~1.15배, 넘으면 목소리가 어색해짐), `loudnorm` 목표 -16 LUFS 안팎 | `cuts/main.mp4` |
| 6 | **다시 받아쓰기** | `scripts/transcribe.py cuts/main.mp4` → 자막 시각의 기준. 원문은 그대로 두고 고친 자막은 따로 | `transcripts/main.json` |

```bash
python3 <스킬>/scripts/trim_silence.py <작업폴더>/cuts/01_cut.mp4 <작업폴더>/cuts/02_trim.mp4 --min 0.35 --pad 0.09
```

## 자주 쓰는 명령

```bash
# 구간 자르기 (다시 인코딩해서 프레임 정확히)
ffmpeg -y -ss 12.40 -to 18.90 -i raw/01_x.mov -c:v libx264 -crf 18 -c:a aac cuts/seg01.mp4

# 이어 붙이기 (목록 파일)
printf "file 'seg01.mp4'\nfile 'seg02.mp4'\n" > cuts/list.txt
ffmpeg -y -f concat -safe 0 -i cuts/list.txt -c copy cuts/01_cut.mp4

# 가로 촬영본 → 세로 가운데 자르기
ffmpeg -y -i in.mp4 -vf "crop=ih*9/16:ih,scale=1080:1920" out.mp4

# 1.1배속
ffmpeg -y -i in.mp4 -filter_complex "[0:v]setpts=PTS/1.1[v];[0:a]atempo=1.1[a]" -map "[v]" -map "[a]" out.mp4

# 음량 맞추기
ffmpeg -y -i in.mp4 -c:v copy -af loudnorm=I=-16:TP=-1.5:LRA=11 out.mp4
```

## 장면 컷 자리 — 멈춤

얼굴만 **4초 넘게** 이어지는 곳, 어색한 곳(`FOOTAGE.md`), 4번에서 튄 곳을 후보로 고른다. 쓸 수 있는 장면 컷을 프레임 한 장씩 보여 주고 어디에 무엇을 끼울지 확인받는다.
- 먼저 **촬영 기획안의 「보여 주는 컷 · 근거 컷」**(`raw/`의 다른 촬영본)을 쓴다. 기획 때 이 자리에 쓰려고 찍은 것이다.
- 그다음 참가자가 가진 사진 · 화면 녹화, 스토리텔링 OS 저장소면 `영상/장면*` · `영상/현장*`.
- 없으면 10단계 시각 자료(그림판 · 대화 화면 · 글자 카드)로 넘긴다.

장면 컷은 소리 없이 덮고 말소리는 계속 들린다. 장면 컷 파일은 10단계에서 편집기 `media/`로 복사해 `insert`로 넣는다.

## CUTS.md

```
- 원본 <길이>초 → cuts/main.mp4 <길이>초 (배속 …배 · -… LUFS)
- 이은 순서: 대본 #1 훅(테이크 2) → #2 … (직접 찍기만)
- 뺀 구간: …
- 하이라이트: 원본 12.4~15.3초 → 0~2.9초에 붙임 (없음)
| 장면 컷 자리 | 시각 | 끼울 영상 · 몇 초부터 | 이유 |
```
