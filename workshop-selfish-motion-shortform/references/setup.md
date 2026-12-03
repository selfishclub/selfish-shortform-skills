# 설치 상세

**언제 무엇을 확인할지는 [tools-by-step.md](tools-by-step.md)가 정한다.** 이 문서는 그때 참고할 명령 · 오류 대처를 모은 것이다. 렌더 도구의 목표는 「설치됐다」가 아니라 **5초짜리 MP4가 실제로 나오는 상태**다. 설치 확인만으로 제작 가능하다고 하지 않는다.

## 워크숍 사전 설치

워크숍 참가자는 PART 2 전에 아래를 설치해 온다(안내문에 넣는다). PART 2 안에서 30명이 처음 설치하면 렌더까지 못 간다.

| 도구 | 맥 | 윈도우 | 확인 |
|---|---|---|---|
| Node.js (LTS) | https://nodejs.org 설치 파일 | 같음 | `node -v` |
| FFmpeg · ffprobe | `brew install ffmpeg` | `winget install Gyan.FFmpeg` | `ffmpeg -version` |
| yt-dlp | `brew install yt-dlp` | `winget install yt-dlp.yt-dlp` | `yt-dlp --version` |
| HyperFrames (강사가 정한 버전) | `npx hyperframes@<버전> --version` 한 번 실행해 받아 두기 | 같음 | 버전이 나옴 |
| Python 3 | 맥 기본(없으면 Xcode 도구 설치 안내가 뜸) | https://python.org | `python3 --version` |

- Pillow(`python3 -m pip install Pillow`)는 선택이다. 없으면 색 뽑기 · 썸네일 판이 FFmpeg로 대신 읽거나 건너뛴다.
- PART 2 시작 때 [tools-by-step.md](tools-by-step.md) 맨 위 한 줄 명령으로 확인하고, 5단계 들어갈 때 아래 「5초 렌더 확인」을 한다.

## 도구별 확인 방법

| 항목 | 확인 방법 | 없을 때 |
|---|---|---|
| Node.js | `node -v` | 공식 안내의 요구 버전을 확인해 설치를 안내한다 |
| FFmpeg · ffprobe | `ffmpeg -version`, `ffprobe -version` | macOS면 `brew install ffmpeg`를 안내한다 |
| Chrome/Chromium | HyperFrames 렌더에 필요한지 현재 문서로 확인 | 문서 안내대로 준비 |
| HyperFrames CLI | 설치된 `hyperframes` 스킬의 안내대로 버전 · 도움말 확인. **버전을 고정한다**: 그냥 `npx hyperframes`를 부르면 캐시에 있는 판이 아니라 최신판 설치가 시작될 수 있다(음식 편: 0.9.7 캐시 → 0.9.37 설치 시작). 정한 버전(`npx hyperframes@<버전>`, 워크숍이면 안내받은 버전)이나 이미 깔린 실행 파일 경로를 SETUP.md에 적고 끝까지 그것만 쓴다 | https://github.com/heygen-com/hyperframes 의 현재 설치 안내 |
| 한글 폰트 | 3단계에서 고른 글꼴 파일(.ttf/.otf/.woff2)이 `assets/fonts/`에 있는지, 라이선스 파일(`OFL-<id>.txt`)이 옆에 있는지. 받기는 `tools/fetch_font.sh`([library/fonts.md](../library/fonts.md)). 영문 글꼴을 섞으면 한글 · 「원」 같은 글자가 다른 글꼴로 튀어나오니 숫자와 한글을 다른 span으로 나눈다 | 스킬 안 Pretendard(`library/code-effects/_lib/fonts/`)로 시작하고 나중에 교체 |
| 레퍼런스 영상 받기 | `yt-dlp --version` (`watch` 스킬이 사용) | 설치를 안내하거나, 참가자가 영상 파일 · 화면 녹화를 직접 넣게 한다 |
| 받아쓰기 (레퍼런스 말 확인용) | 맥(Apple 칩) `python3 -c "import mlx_whisper"` / 그 밖 `python3 -c "import faster_whisper"` | 맥 `pip3 install mlx-whisper`, 그 밖 `pip install faster-whisper`. 말 없는 레퍼런스만 쓰면 건너뛴다 |

이미 동작하는 프로젝트의 버전을 임의로 올리지 않는다. 설치 실패를 무한 반복하지 않는다. 첫 오류와 실행한 명령을 남기고 원인에 맞게 복구한다.

## 5초 렌더 확인

의존성이 갖춰지면 `video/` 안에 빈 프로젝트를 만들고 글자 한 줄이 움직이는 5초 MP4를 렌더해 `bash tools/check_motion.sh <파일> 5`로 크기 · 길이 · fps를 확인한다(글자 한 줄 테스트라 「멈춘 구간」이 나와도 괜찮다). 이게 통과해야 5단계에서 렌더 문제와 연출 문제를 구분할 수 있다.

## 시뮬레이션에서 오래 걸린 것 (2026-11-12 음식 편)

그 단계에 들어갔을 때 이렇게 하면 시간이 준다.

| 도구 | 걸린 일 | 그 단계에서 할 것 |
|---|---|---|
| HyperFrames (5단계) | 버전을 안 정해 최신판 설치가 시작됨 | 버전을 고정해 SETUP.md에 적기. 워크숍이면 사전 설치 |
| 음원 · 효과음 (7 · 8단계) | 참가자가 구할 경로가 없음 | `media-use` 스킬로 CC0를 구해 출처와 함께 저장 |
| 받아쓰기 (1단계) | 첫 실행 때 모델 약 1.5GB | 말 있는 레퍼런스일 때만, 받는 동안 다른 것 보기 |

## 소리 출처

음악 · 효과음은 설치된 `media-use` 스킬로 구하되 **이용 조건이 확인된 것만** 쓴다. CC0(출처 표기 없이 상업 이용 가능)를 우선하고, 받은 파일마다 출처 주소와 조건을 `ASSET_MANIFEST.md`에 적는다. 레퍼런스 영상의 음원, 인기곡, 다른 광고의 소리는 쓰지 않는다. 유행 곡을 원하면 같은 BPM으로 만들고 게시할 때 인스타 앱에서 붙이게 한다([scenes.md](scenes.md)).
