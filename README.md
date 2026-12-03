# 셀피쉬 숏폼 스킬

셀피쉬클럽 숏폼 워크숍에서 쓰는 Claude Code 스킬 세 개예요. 코어 · 기획 스킬로 「나」와 「이번 영상으로 무엇을 말할지(가설 기획안)」를 먼저 정하고, 모션 · 편집 스킬이 같은 기획안을 각자의 형식으로 영상으로 만들어요. 모두 **내 가게 · 브랜드 · 서비스 · 나 자신을 알리는 세로 숏폼 한 편**을 처음부터 끝까지 만드는 게 목표예요.

| 스킬 | 회차 | 만드는 것 |
|---|---|---|
| [`workshop-selfish-core-plan`](workshop-selfish-core-plan/) | 먼저 | 15분 인터뷰(질문 8개)로 잡은 내 코어(가치 · 페르소나 · 소구포인트 · 캐릭터성) `코어/코어.md` + 가설 기획안 `기획/기획안-01.md` + 한 장 확인 화면 + `CLAUDE.md` 연결 |
| [`workshop-selfish-motion-shortform`](workshop-selfish-motion-shortform/) | 1회차 | 기획안을 이어받아 찍지 않고 글자 · 사진 · 코드 효과로 만드는 20초 안팎 모션 숏폼 MP4 |
| [`workshop-selfish-shortform-edit`](workshop-selfish-shortform-edit/) | 2회차 | 내 코어로 기획 → 직접 찍거나 HeyGen 아바타로 만들기 → 「무엇을 강조할지」 중심으로 편집한 숏폼 MP4 |

## 흐름

**먼저 · 코어 · 기획**
질문 8개(지금 하는 일이 있나 · 준비 중인가 → 무엇을 파나 → 고객이 있나 · 어떤 고객인가 → 그 사람이 가장 막막한 순간 → 나를 만나면 달라지는 것 → 그 사람이 자주 하는 말 → 나 · 우리 가게의 느낌(따뜻함 · 유쾌함 같은 캐릭터성) → 영상을 보고 했으면 하는 것) → 코어와 가설 3개 쓰기 → 한 장으로 보여 주고 「이대로 정할까요?」 → 확정하면 `CLAUDE.md`에 `@코어/코어.md` · `@기획/기획안-01.md` 연결.
가설: 「[누구]에게 [가치]를 「[한마디]」로 보여 주면, [반응]할 것이다.」 기획안에는 영상 흐름(첫 2초 문구 후보 3개 · 가운데 · 끝 · 말투)까지 들어가서, 모션 · 아바타 스킬이 다시 묻지 않고 바로 만들어요. 팔고 있는 사람 · 준비 중인 사람 · 나를 알리고 싶은 사람 모두 쓸 수 있어요. 영상을 올린 뒤 「기획안 결과 적어 줘」로 가설이 맞았는지 기록해요.

**1회차 모션 숏폼**
단계마다 확인받고 넘어가요. 기획안 읽고 장면 문구 확인 → 장면에 넣을 실물 재료(결과물 · 현장 · 후기 캡처 · 로고) 받기 → 「만들고 싶은 모션 레퍼런스 있어요?」(링크 · mp4 / 없으면 유튜브 쇼츠 리서치 · 스니핏 광고 소재 검색 · 직접 링크 찾기) → 레퍼런스 분석과 「우리 장면마다 이렇게 적용」 적용안 · 박 시간표 → 글꼴 · 색 3안(서로 다른 방향) → 우리 모션 라이브러리 시연판에서 버튼으로 고르기 → 퀄 바닥(업종 고유 동작 · 코드 에셋 · 같은 문구도 장면마다 다른 모션)을 깔아 시안 렌더 → 번호로 고치기 → 화면이 정해진 뒤 박에 맞는 음악 넣기 → 본편 · 검수

**2회차 말하는 숏폼 (코어 → 기획 → 촬영 또는 아바타 → 편집)**
1부 기획: 내 코어 확인 → 가진 소스 → 가치 · 페르소나 → 주제 → 소구 → 근거 있는 훅 3개 → 대본
2부 영상 만들기: 7A 촬영 기획안 한 장 들고 찍기 / 7B HeyGen 디지털 트윈 아바타 (HeyGen에서 사람이 꼭 할 일 7가지 안내)
3부 편집: 영상 읽기 → 「레퍼런스 있으세요?」 → 코어로 강조 포인트 · 자막 기본 → 훅 + 하이라이트 3초 → 1차 편집 → 모션 고르기 보드 → 레퍼런스 대조 → 시각 자료 → 효과음 → 편집기에서 다듬기 → 렌더 · 검수 · 내 스타일 저장

이미 있는 영상만 편집하려면 같은 편집 방식의 [customer-eye-contact](https://github.com/selfishclub/customer-eye-contact)(고객 눈맞춤)를 쓰면 돼요.

## 시작하기 (터미널 없이)

1. Claude 앱 → Code 탭에서 작업할 폴더를 열어요.
2. [Releases](../../releases) 또는 아래 「직접 설치」로 받은 `.skill` 파일을 채팅창에 끌어다 놓아요.
3. 이렇게 보내요.

```
이 스킬 설치하고 시작하자.
```

두 번째부터는 「이어서 하자」라고만 하면 남은 단계부터 다시 시작해요.

### 직접 설치

```bash
git clone https://github.com/selfishclub/selfish-shortform-skills.git
cp -R selfish-shortform-skills/workshop-selfish-core-plan selfish-shortform-skills/workshop-selfish-motion-shortform selfish-shortform-skills/workshop-selfish-shortform-edit ~/.claude/skills/
```

## 들어 있는 것

- **소스 창고 (1회차):** SELFISH 모션 라이브러리 29개 효과 목록, 장면 레시피 72개, 바로 렌더되는 코드 효과 10개(입체 글자 · 3D 카메라 · 셰이더 · 입자 · Three.js), 느낌 말 찾아보기표. 효과는 번호 하나로(1~31, C1~C10)
- **시연판 (1회차):** 내 문구 · 스타일 · 박으로 효과를 움직여 보여 주고, 카드의 「N장면에 넣기」 버튼으로 고른 뒤 「고른 것 복사」를 채팅에 붙여요
- **글꼴 · 색 창고 (1회차):** 무료 상업용(OFL) 한글 글꼴 12개(필요할 때 받기) · 분위기별 색 묶음 16개 · 사진 · 로고 · 레퍼런스 영상에서 색 뽑는 도구
- **기준 영상 (1회차):** 우리 워크숍 홍보 영상(줄인 사본)과 장면별 시간표 — 퀄 바닥의 기준
- **나만의 숏폼 편집기 (2회차):** 브라우저에서 여는 로컬 편집기. 훅 A · B · C 탭, 글자 모양 · 자막 모션 보드, 줌 · 카메라 효과, 그림판 · 대화 화면, 효과음, 레퍼런스 나란히 보기. 자막을 끌어 고치고, 재생하다 `F`로 메모하고, 「Claude에게 보내기」로 피드백을 남겨요. Node 24 이상.
- **셀피쉬 기본 편집 틀 4개 (2회차):** 레퍼런스가 없을 때 고르는 전체 화면 · 위 제목 띠 · 반반 컷 · 글자 카드.
- **리서치 기준:** 「잘된 영상」은 그 계정 최근 릴스 조회 중간값 대비 3배, 훅 방식 9가지, 한국어 훅 점검 6가지. 편집 레퍼런스는 비슷한 주제 쇼츠를 조회수 · 채널 대비 배수로 줄 세워 보여 줘요.

## 필요한 것

Claude Code, ffmpeg, Python 3.10+(받아쓰기), Node 24 이상, HyperFrames(렌더 엔진, 스킬이 필요할 때 안내), yt-dlp(선택). 편집 스킬은 `scripts/install.sh`(윈도우 `install.ps1`) 한 번으로 점검 · 설치해요. 아바타는 HeyGen 계정이 필요해요. 로그인 · 결제 · 약관 동의는 본인이 직접 해요.

## 라이선스 · 출처

- 스킬 문서와 직접 작성한 코드: 셀피쉬클럽.
- 함께 들어 있는 외부 자료는 각 원래 라이선스를 따라요. 라이선스 파일이 같은 폴더에 있어요.
  - three.js (MIT), Paper Shaders (Apache-2.0), HyperFrames 셰이더 전환 (Apache-2.0), gl-transitions (MIT), Pretendard (OFL-1.1): `workshop-selfish-motion-shortform/library/code-effects/_lib/`
  - 셰이더 · Three.js · 입자 가이드 (MIT): `workshop-selfish-motion-shortform/vendor/`
  - 편집기 글꼴 Pretendard · Black Han Sans · Jua · Do Hyeon · Gowun Dodum · Nanum Pen Script (OFL-1.1): `workshop-selfish-shortform-edit/tools/shortform-editor/fonts/`
  - 편집기 효과음: ffmpeg로 직접 합성한 소리라 외부 음원 없음 (`sfx/LICENSE-sfx.txt`)
- 재배포 조건이 맞지 않는 자료(Shadertoy, Lygia, The Book of Shaders, React Bits 등)는 넣지 않았어요.
