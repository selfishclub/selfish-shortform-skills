# 0단계: 준비 점검

목표는 "설치됐다"가 아니라 **받아쓰기 한 번과 편집기 한 번이 실제로 뜨는 상태**다. 결과를 `<작업폴더>/SETUP.md`에 적는다. **첫 질문을 이 점검으로 늦추지 않는다.** 1~7단계 기획에는 웹 검색과 (있으면) 브라우저만 있으면 된다. 받아쓰기는 영상을 처음 받을 때(1단계 소스 영상, 7B 학습 영상, 8단계 촬영본), 편집기 · 렌더 점검은 8단계 전까지 한다. 기획 인터뷰를 하는 동안 뒤에서 점검한다.

## 설치 스크립트 한 번

맥 · 리눅스 `bash <스킬>/scripts/install.sh`, 윈도우 `powershell -ExecutionPolicy Bypass -File <스킬>\scripts\install.ps1`. 아무 옵션 없이 돌리면 **점검만** 하고, 편집기 글꼴 6종이 빠져 있으면 공개 저장소에서 받아 채운다. 결과 점검표를 그대로 보여 준다.
- ✖가 있으면 「없는 도구를 설치할까요?」 — 동의하면 `--tools`(윈도우 `-Tools`). 맥은 Homebrew가 먼저 있어야 하고, 비밀번호 입력은 본인이 한다.
- 「글꼴을 내 컴퓨터에도 설치할까요? 캡컷 · 키노트 · 피그마에서도 같은 글꼴을 쓸 수 있어요」 — 동의하면 `--system-fonts`(윈도우 `-SystemFonts`).
- 받아쓰기는 점검표에 나온 파이썬(예: 「python3 scripts/transcribe.py」)으로 돌린다.

## 점검 항목

| 항목 | 확인 | 없을 때 |
|---|---|---|
| ffmpeg · ffprobe | `ffmpeg -version` | 맥 `brew install ffmpeg`, 윈도우 `winget install Gyan.FFmpeg` |
| Python 3.10+ | `python3 --version` (윈도우 `py --version`) | python.org |
| 받아쓰기 | 맥(Apple 칩) `python3 -c "import mlx_whisper"`, 그 밖 `python3 -c "import faster_whisper"` | `pip3 install mlx-whisper` / `pip install faster-whisper`. 첫 실행 때 모델(약 1.5GB)을 받으니 미리 알린다 |
| Node 24+ | `node -v` (나만의 숏폼 편집기가 Node 24로 `.ts`를 바로 돌림) | nodejs.org LTS. 22.6~23이면 `node --experimental-strip-types` |
| 렌더(HyperFrames) | 편집기가 `npx --yes hyperframes@0.9.40`으로 부른다. 처음 부를 때 받기가 시작된다 | 인터넷 연결 확인 |
| 레퍼런스 받기 · 리서치(선택) | `yt-dlp --version` | 맥 `brew install yt-dlp`. 없으면 리서치는 못 하고, 본인이 링크 · 화면 녹화를 넣는 경로로 간다 |
| 리서치 브라우저(선택) | 도구 목록에 어사이드(`aside-browser`) · ego 브라우저 · Chrome 도구가 보이는지 | 없으면 참가자가 직접 링크를 주는 경로로 3 · 5 · 9단계를 진행한다. 로그인은 참가자가 한다 |
| HeyGen (7B만) | 도구 목록에 HeyGen 도구(`create_digital_twin` 등)가 보이는지 | 없으면 **웹 경로**: 참가자가 HeyGen 웹에서 만들고 받은 MP4를 넣는다. 정상 경로다. 가입 · 로그인 · 결제는 참가자 |

**렌더가 아무 말 없이 실패하면:** npx 캐시가 반쯤 깔린 경우가 있다. `ls ~/.npm/_npx/*/node_modules/hyperframes` 로 hyperframes가 없는 캐시 폴더를 찾아, 그 폴더 하나만 지워도 되는지 본인에게 묻고 지운 뒤 다시 렌더한다(편집기 README 「렌더가 안 될 때」).

설치는 본인이 동의하면 대신 실행한다. 같은 실패를 반복하지 않는다. 첫 오류와 실행한 명령을 남기고 원인에 맞게 고친다.

## 실제로 돌려 보기

1. 받아쓰기: 영상이 있으면 앞 20초만 잘라 돌려 본다. 첫 모델 받기가 끝났는지 여기서 확인된다.
   ```bash
   ffmpeg -y -i raw/<파일> -t 20 -vn -ac 1 -ar 16000 cuts/_test20.wav
   python3 <스킬>/scripts/transcribe.py cuts/_test20.wav --out transcripts/
   ```
2. 편집기 · 렌더: 영상 5초를 잘라 `tools/shortform-editor/init_project.sh`로 점검용 프로젝트(`edit/_setup-test/`)를 만들고, 편집기를 띄워(http://localhost:4317) 화면이 뜨는지 본 뒤 편집기 「렌더」로 5초 렌더해 `ffprobe`로 크기 · 길이 · FPS를 확인한다. 이게 통과해야 18단계에서 렌더 문제와 편집 문제를 구분할 수 있다.

## SETUP.md

```
# 준비
- 작업 폴더: <경로> (스토리텔링 OS 저장소 / 일반 폴더)
- 도구: ffmpeg ✔ · python ✔ · 받아쓰기 ✔(모델 받음) · node ✔ · yt-dlp ✔/✖ · 브라우저 …
- HeyGen: 커넥터 / 웹 경로 / 해당 없음
- 받아쓰기 20초: …초 · 5초 렌더: 성공 …초 / 막힘(원인)
```
시뮬레이션이면 같은 내용을 `SIM_LOG.md`에도 한 줄 남긴다.
