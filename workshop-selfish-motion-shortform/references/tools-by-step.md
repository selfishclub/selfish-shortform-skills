# 단계별 도구: 쓰는 단계에서 확인한다

도구는 처음에 한꺼번에 늘어놓지 않는다. **그 도구가 필요한 단계에 들어갈 때** 있는지 조용히 확인하고, 없을 때만 알린다. 처음부터 「Node, FFmpeg, yt-dlp…」를 늘어놓으면 참가자는 무엇에 쓰는지 모른 채 설치하다 지친다.

## 워크숍이면: 사전 준비물로 미리 설치

30명이 PART 2 안에서 처음 설치하면 크게 밀린다. 워크숍 참가자는 **Node.js · FFmpeg · HyperFrames(정한 버전) · yt-dlp**를 사전 준비물로 설치해 온다([setup.md](setup.md) 「워크숍 사전 설치」). PART 2 시작 때 한 번만 확인한다.

```bash
node -v && ffmpeg -version | head -1 && yt-dlp --version && python3 --version && npx hyperframes@<정한 버전> --version
```
다 나오면 「도구는 다 준비돼 있어요」 한 줄. 빠진 게 있으면 그 도구만 아래 세 줄 안내로. 5초 렌더 확인([setup.md](setup.md) 「5초 렌더 확인」)은 5단계 들어갈 때 한다.

## 단계에 들어갈 때 하는 말 (세 줄)

그 단계 도구가 없을 때만 참가자에게 세 줄로 말한다.

> **이번 단계에서 「yt-dlp」를 써요.**
> 목적: 유튜브 링크의 영상을 받아서 프레임으로 보려고요.
> 설치: 제가 설치할게요(허락 창이 뜰 수 있어요). 끝나면 바로 이어 갈게요.

- 명령으로 설치하는 도구는 참가자가 동의하면 Claude가 대신 설치한다. 로그인 · 결제 · 약관 동의는 참가자가 직접 한다.
- 설치가 막히면 같은 단계의 **대안**으로 바로 넘어간다. 설치 때문에 단계를 멈추지 않는다.
- 결과는 `모션/<slug>/SETUP.md`에 한 줄씩: 단계, 도구, 이미 있음 / 설치함 / 대안 사용, 버전, 걸린 시간.

## 단계별 표

| 단계 | 도구 | 목적 | 설치 | 확인 | 막히면 |
|---|---|---|---|---|---|
| 0 기획안 읽기 | 없음 | 기획안 · 코어 파일 읽기 | — | — | 기획안이 없으면 네 가지만 받기 ([plan-intake.md](plan-intake.md)) |
| 1 레퍼런스 | `watch` 스킬 (yt-dlp + FFmpeg) | 유튜브 · 틱톡 링크 영상을 받아 프레임 보기 | 맥 `brew install yt-dlp ffmpeg` | `yt-dlp --version`, `ffmpeg -version` | 참가자가 화면 녹화 · 파일을 넣음 |
| 2 분석 | `tools/contact_sheet.sh` | 1초 · 0.05~0.1초 프레임 시트 | 스킬 안 (FFmpeg · python3) | 시트 png가 나옴 | `ffmpeg -ss`로 한 장씩 |
| 2 분석 | `tools/transcribe.py` (말 있는 레퍼런스만) | 「무슨 말이 몇 초에」 | 맥(Apple 칩) `pip3 install mlx-whisper`, 그 밖 `pip install faster-whisper`. 첫 실행 때 모델 약 1.5GB | `python3 -c "import mlx_whisper"` | 건너뜀 (말은 가져오지 않으니 없어도 된다) |
| 1 「없어요」 ② | 스니핏 커넥터 `search_videos` (연결돼 있을 때만) | 인스타 · 메타 광고 · 틱톡 영상 소재를 장면 묘사로 찾기 | 커넥터 연결(사람이) | 썸네일 · 링크가 나옴 | 이 길을 보여 주지 않음 |
| 1 「없어요」 ① | 스니핏 `search_videos`(instagram) · 참가자 브라우저(인스타 로그인). 인스타로 못 찾을 때만 `tools/find_refs.py` (yt-dlp, 썸네일 판은 Pillow 있을 때만) | 인스타 릴스 모션 리서치 (유튜브 쇼츠는 보조) | yt-dlp 위와 같음. Pillow `python3 -m pip install Pillow` (선택) | `python3 tools/find_refs.py --help` | 표(`candidates.md`)만 보고 위 3편을 받아 시트로 ([research.md](research.md)) |
| 7 음악 넣기 | `media-use` 스킬 | 박과 같은 빠르기 · 이용 조건 확인된 무료 곡 하나 | 설치된 스킬 | 파일 + 이용 조건 + BPM | 참가자 음원 / 유행 곡이면 게시 때 인스타 앱 ([scenes.md](scenes.md)) |
| 2 박 · 7 음악 | BPM 재기 (python3 + FFmpeg) | 2: 레퍼런스 박 / 7: 곡 박 · 첫 박 · 터지는 곳 | 설치 없음 | 숫자가 나옴 | 출처 표기 BPM, 손뼉으로 15초 세기 × 4 |
| 3 스타일 | `tools/extract_colors.py` | 가게 사진 · 로고 · 레퍼런스에서 색 5개 + 대비 | 설치 없음 (Pillow 있으면 더 정확, 없으면 FFmpeg로 읽음) | 색 5개와 palette 줄이 나옴 | palettes.md 창고 묶음에서 고르기 |
| 3 스타일 | `tools/fetch_font.sh` | 글꼴 창고에서 받기 + 빠진 글자 확인 | 설치 없음 (curl · python3) | 글꼴 파일 + `OFL-<id>.txt` | 스킬 안 Pretendard로 시작하고 나중에 교체 |
| 3 · 4 · 6 모션판 | `tools/motion-board/` + 정적 서버(python3) + 브라우저 | 스타일 비교 · 효과 카드를 내 문구 · 박으로 움직여 보여 주고 버튼으로 고르기 | 설치 없음. Claude 앱이면 브라우저 패널(`preview_start`) | 카드가 움직이고 노란 안내가 없음 | 서버가 막히면 바로 `open board.html`로 기본 브라우저에 열기 (글꼴 · 음악 · 복사가 막힐 수 있음, motion-board.md 「열기」), 장면별 스크린샷 |
| 5 시안 렌더 | Node.js | HyperFrames 실행 | https://nodejs.org 의 LTS | `node -v` | — |
| 5 시안 렌더 | HyperFrames (**버전 고정**) | HTML 모션을 MP4로 | `npx hyperframes@<정한 버전>` — 그냥 `npx hyperframes`는 최신판 설치가 시작될 수 있음 | 5초 MP4가 나옴 ([setup.md](setup.md)) | https://github.com/heygen-com/hyperframes 현재 안내 |
| 5 시안 렌더 | 코드 효과 `library/code-effects/use_effect.sh` | 코드 효과를 프로젝트로 복사 (`_lib` 포함) | 설치 없음 (rsync) | 폴더에 `index.html` · `_lib/` | 시안은 `preview.mp4`를 영상 층으로 |
| 5 · 8 | `tools/check_motion.sh` | 멈춘 구간(freezedetect) · 규격 · 디코딩 오류 · 1초 시트 | 설치 없음 (FFmpeg · python3) | 「통과」 또는 「고칠 것」 줄 | — |
| 8 본편 | `tools/qa_sheets.sh` | 소리 크기 · 전체 4fps 시트 · 전환 구간 30fps 시트 | 설치 없음 (FFmpeg) | `qa_<이름>/` 폴더 | — |
| 8 본편 | 효과음 (CC0) | 착지 · 전환에 쿵 · 휙 · 톡 | `media-use` 스킬로 freesound CC0 등에서 | 파일 + 출처 주소 | 효과음 없이 음악만 |

## 쓰지 않는 것

- 레퍼런스 영상 · 리서치로 받은 남의 영상은 `refs/`에만 두고 결과물에 넣지 않는다.
- 로그인이 필요한 사이트(인스타 등)는 참가자가 직접 로그인한다. 비밀번호를 받거나 대신 입력하지 않는다.
