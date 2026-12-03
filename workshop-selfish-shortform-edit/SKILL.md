---
name: workshop-selfish-shortform-edit
description: 코어 · 기획 스킬에서 정한 기획안(가설 · 영상 흐름 · 캐릭터성)을 이어받아, 내 얼굴 · 목소리로 학습한 HeyGen 아바타가 말하는 세로 숏폼을 대본부터 편집 MP4까지 만든다. 가치 · 페르소나 · 소구는 다시 묻지 않는다 — 단계마다 확인받고 넘어간다 — 기획안 읽기 + 아바타 등록부터 걸어 두기(학습 영상 점검 → 가입 · 등록 · 목소리 · 동의를 한 단계씩) → 잘된 숏폼 찾기(① 링크로 받기 ② 주제로 리서치 ③ 따라 하고 싶은 계정 주기 ④ 셀피쉬 기본 틀 4개) → 영상 구조 · 대본 스타일 「구조 카드」 → 대본 초안 → 최종 대본 → 옷 · 배경(선택) → 시험 7초 · 본 생성 · 검수 → 레퍼런스 바탕 편집 3안(자막 스타일 · 첫 2초 · 하이라이트 3초 · 레이아웃) → 「나만의 숏폼 편집기」(내 기획 칸 · 레퍼런스 나란히) → 시각 자료(내 사진 먼저, 없으면 만들기) → 모션 고르기 → 효과음 → 다듬기 · 렌더 · 검수. 아바타가 안 되면 직접 찍기로 바꿔 같은 편집을 한다. "아바타 영상 만들자", "디지털 트윈", "헤이젠으로 숏폼", "기획안으로 아바타", "말하는 숏폼", "대본 써 줘", "찍어 온 거 편집해 줘", "잘된 계정처럼 편집", "자막 · 효과음 넣어 줘", "워크숍 PART 3", "워크숍 PART 4", "편집 시뮬레이션"처럼 사람이 말하는 짧은 세로 영상을 만들거나 편집하려는 요청이면 이름을 말하지 않아도 이 스킬을 쓴다. 기획안이 없으면 workshop-selfish-core-plan을 먼저 권한다. 촬영 없이 글자 · 사진 · 코드 효과로 만드는 모션 영상은 workshop-selfish-motion-shortform.
---

# 기획안으로 만드는 아바타 숏폼 — 대본 · 아바타 · 편집 (Claude Code)

PART 1(코어 · 기획 스킬)에서 정한 **기획안 하나**를 이어받아, 내 아바타가 말하는 세로 숏폼을 끝까지 만든다. 모션 스킬과 같은 가설을 다른 형식(말하는 얼굴)으로 보여 준다.

| 파트 | 단계 | 결과 |
|---|---|---|
| **PART 3 · 대본 → 아바타** | 0 기획안 읽기 + 등록 걸어 두기 → 1 잘된 숏폼 찾기 → 2 구조 카드 → 3 대본 초안 → 4 아바타 준비 확인 → 5 최종 대본 → 6 옷 · 배경(선택) → 7 시험 · 생성 · 검수 | `raw/avatar_01.mp4` |
| **PART 4 · 편집** | 8 영상 읽기 · 편집 3안 → 9 편집기 열기 → 10 시각 자료 → 11 모션 → 12 효과음 → 13 다듬기 · 렌더 · 검수 | `renders/final.mp4` |

**왜 등록이 맨 앞인가:** HeyGen 학습 · 동의 처리는 시간이 들쭉날쭉하다(무료 플랜은 대기열 뒤). 레퍼런스 · 대본 뒤에 올리면 PART 3 안에 영상이 안 나올 수 있다. 그래서 0단계에서 학습 영상부터 올려 두고, 처리되는 동안 1~3단계를 한다(다니 12/3 확정).

**입구:**
- 기본: 0단계. 기획안은 폴더 `CLAUDE.md`가 연결한 `@기획/기획안-NN.md` · `@코어/코어.md`.
- 아바타가 이미 있으면 0단계는 기획안만 읽고, 4단계에서 아바타 ID만 확인한다.
- 대본까지 있으면 5단계, 아바타 영상이 이미 있으면 8단계.
- 기획안 없이 영상만 들고 왔으면 8단계 + [quick-brief.md](references/quick-brief.md).

## 진행 원칙

- **모든 단계에서 확인받고 넘어간다.** 결과를 보여 주고 「이대로 갈까요?」를 받은 뒤 다음으로. 참가자가 「알아서 해 줘」라고 직접 말한 단계만 추천안으로 가고 무엇을 골랐는지 알린다. 1단계 「어떻게 찾을까요?」는 건너뛰지 않는다.
- **기획안에서 다시 묻지 않는다.** 가치 · 페르소나 · 소구 · 가설 · 캐릭터성은 기획안 · 코어에 있다. 대본 · 편집에서 「어떻게 말하고 보여 줄지」만 정한다. 기획안과 다른 말을 하고 싶다고 하면 「기획안도 고칠까요?」 한 번 묻는다.
- **한 번에 질문 하나.** 선택지 3~4개 + 추천 1개(이유 한 줄)를 1번에. 번호만 답해도 된다.
- **보여 주고 고르게 한다.** 레이아웃 · 모션 · 효과음은 이름으로 설명하지 않고 편집기의 움직이는 카드 · ▶ 듣기로 보여 주고 누르게 한다.
- **말하지 않은 말을 만들지 않는다.** 대본은 기획안 · 코어 「내가 한 말」의 사실과 참가자 말투로만 쓴다. 근거 없는 숫자 · 후기 · 효과 · 순위는 넣지 않는다. 자막은 받아쓰기 원문에서.
- **효과 문장은 강조하지 않는다.** 효과 · 후기 문장은 자막에 두되 색 · 크기 · 줌 · 효과음 · 훅 · 하이라이트에 쓰지 않는다.
- **레퍼런스에서는 구조와 모양만.** 문장 · 사례 · 얼굴 · 로고 · 음악은 가져오지 않는다. 리서치로 찾은 남의 영상은 링크와 분석만 남긴다.
- **퀄리티가 가장 중요하다.** 시안 · 편집 3안 · 시각 자료는 기준(레퍼런스 나란히 · [visuals.md](references/visuals.md) 품질 기준)에 못 미치면 보여 주지 않고 고친다.
- **아바타는 본인 얼굴 · 목소리로만.** HeyGen 가입 · 로그인 · 결제 · 동의는 본인이 직접. 비밀번호를 받지 않는다. 올릴 때 AI 정보 표시를 켜도록 안내하고, 무료 워터마크는 지우지 않는다.
- **돈이 드는 일은 먼저 알린다.** 룩 · 시험 · 본 생성 · 이미지 생성 전에 예상 크레딧을 말하고 확인받는다.
- **배경 음악은 넣지 않는다.** 말이 주인공이라 효과음만 쓴다(다니 12/3).
- **소리는 사람이 듣는다.** Claude는 소리를 못 듣는다. 수치와 받아쓰기로 본 것만 말하고, 들어 볼 시각을 짚어 부탁한다.
- **단계마다 파일 하나를 남긴다.** 대화가 끊겨도 작업 폴더의 파일을 읽고 첫 빈 단계에서 이어간다.
- **각 단계를 시작할 때 쓰는 도구를 한 줄로 먼저 알린다.** [tools-by-step.md](references/tools-by-step.md)
- **편집 화면은 항상 「나만의 숏폼 편집기」로 연다**(`tools/shortform-editor/`). HyperFrames는 렌더 엔진으로만. [editor.md](references/editor.md)
- **원본은 건드리지 않는다.** 학습 영상 · `raw/`는 읽기만 한다. 손님 얼굴 · 이름 · 연락처는 빼거나 가린다.
- **미리보기를 완성본이라고 부르지 않는다.** 13단계 렌더 · 검수를 마친 MP4만 완성이다. 게시는 하지 않는다.

## 작업 폴더

현재 폴더(PART 1 폴더) 아래 `아바타/<짧은-영어-이름>/`. 저장소면 큰 파일 폴더(`raw/` `renders/` `cuts/` `refs/` `avatar/training/` `avatar/gen/`)를 `.gitignore`에 더한다. 양식은 [templates.md](references/templates.md).

```
아바타/<slug>/
├── SETUP.md          도구 점검 (단계에 들어갈 때 한 줄씩)
├── PLAN_READ.md      0  기획안에서 읽은 것 (편집기 「내 기획」 칸에 그대로 보임)
├── AVATAR.md         0 · 4 · 6 · 7 학습 영상 점검 · 등록 · 목소리 · 동의 · 룩 · 생성 · 검수
├── REFERENCE.md      1  찾은 길 · 고른 숏폼 (+ refs/ · refs/ref-style.json)
├── STRUCTURE.md      2  구조 카드
├── SCRIPT.md         3 · 5 대본 초안 · 최종 대본 (+ avatar/script.txt)
├── FOOTAGE.md        8  영상 읽기 · 대본 대조 · 센 순간
├── EDIT_3.md         8  편집 3안 · 고른 안 · WISHES.md 본인 바람
├── VISUALS.md        10 시각 자료
├── MOTION.md         11 역할별 모션
├── SFX.md            12 효과음
├── QA.md             13 피드백 · 검수
├── SIM_LOG.md        시뮬레이션 모드일 때만
├── avatar/           training/ (원본) · script.txt · gen/
├── raw/              검수 통과한 아바타 영상 (수정하지 않음)
├── transcripts/      받아쓰기
├── cuts/             1차 편집본
├── video/main/       편집기 프로젝트 (edit.json이 원본)
├── editor-inbox/     편집기 「Claude에게 보내기」
└── renders/          시안 · 최종 MP4
```

## 시뮬레이션 모드

"시뮬레이션", "테스트로 돌려 보자", "수업 검증"이면 `SIM_LOG.md`에 단계마다 한 줄: 걸린 시간, 질문 수, 수정 요청 수, 막힌 곳과 원인, 쓴 대안, HeyGen 처리 · 생성 대기 시간과 크레딧, 리서치 · 로그인 막힘, 한글 · 자막 · 렌더 오류, 수업에 반영할 점. 매끄러운 단계도 「막힘 없음」.

## 첫 응답

1. `아바타/`에 진행 중인 작업이 있으면 첫 빈 단계에서 이어갈지 묻는다.
2. 기획안을 찾는다(`CLAUDE.md`의 `@기획/…`, 없으면 `기획/` 폴더의 가장 최근 확정본). 없으면 「먼저 코어 · 기획 스킬로 기획안을 만들면 15분이에요」라고 권하고, 바로 하겠다면 [plan-intake.md](references/plan-intake.md) 「기획안이 없을 때」.
3. 0단계로 간다.

## 단계

### 0. 기획안 읽기 + 아바타 등록 걸어 두기 — **멈춤: 한 단계씩 「됐어요」** (10~15분, 처리 대기 별도)
[plan-intake.md](references/plan-intake.md) · [avatar-track.md](references/avatar-track.md) 「0단계」. 기획안을 읽고 가설 · 누구에게 · 첫 2초 문구 · 끝 행동 · 캐릭터성을 다섯 줄로 보여 준다(묻지 않음, `PLAN_READ.md`). 이어서 바로 「준비해 온 학습 영상을 채팅창에 넣어 주세요」 → 학습 영상 점검(`check_training.sh`) → 가입 · 로그인 → 등록 화면에 업로드 · 이름 → 목소리 A · B · C 듣고 고르기 → 동의 영상. **한 번에 표로 다 보여 주지 않고 한 단계씩** 「지금 할 일 → 다 되면 『됐어요』」. 처리되는 동안 1단계로 간다. 학습 영상이 없거나 다시 찍어야 하면 1~3단계를 먼저 하고 그사이 찍게 한다. 아바타를 원하지 않으면 여기서 [shoot-plan.md](references/shoot-plan.md) 직접 찍기 갈래로 바꾼다(3단계 대본 뒤 촬영 기획안 한 장 → 찍은 파일을 `raw/`에 → 8단계).

### 1. 잘된 숏폼 찾기 — **멈춤: 찾는 길 고르기 → 하나 고르기** (5~8분)
[reference.md](references/reference.md) · [research.md](references/research.md). 먼저 묻는다: 「이 기획안과 비슷한 숏폼을 먼저 볼게요. 어떻게 찾을까요?」
① **링크로 받기** — 보고 싶은 영상 링크 · 파일 · 화면 녹화
② **주제로 리서치** — 기획안에서 낱말 3~5개를 뽑아 **인스타 릴스**에서 잘된 편 3편(조회 · 좋아요 · 계정 평소 대비 배수). 스니핏 → 참가자 브라우저 → 링크 부탁 순, 유튜브 쇼츠는 인스타로 못 찾을 때만
③ **계정 주기** — 따라 하고 싶은 계정에서 평소보다 잘된 편을 골라 줌
④ **기본 틀** — 셀피쉬 기본 편집 틀 4개(전체 · 위 제목 띠 · 반반 · 글자 카드)
섞어도 된다(① + ②). 위 3편은 직접 보고(앞 6초 프레임) 한 줄씩 정리한 뒤 고르게 한다. **흐름용**(첫 3초 · 순서 · 말투)과 **모양용**(자막 · 레이아웃 · 움직임)을 따로 골라도 된다. 결과: `REFERENCE.md`, `refs/`.

### 2. 구조 카드 — **멈춤: 「이 구조로 대본 쓸까요?」** (3분)
[structure.md](references/structure.md). 고른 흐름용 숏폼을 첫 3초 · 문장 길이와 수 · 가운데 짜임 · 끝 · 말투 · 화면 짜임으로 정리하고, 칸마다 「우리 대본에서는」을 붙인다. 문장은 가져오지 않고 구조 · 길이 · 말투 결만. 결과: `STRUCTURE.md`.

### 3. 대본 초안 — **멈춤: 소리 내어 읽어 보고 확인** (5~8분)
[script.md](references/script.md) 「3단계」. 기획안 「영상 흐름」(첫 2초 · 가운데 · 끝)과 「말투 · 분위기」(캐릭터성)를 구조 카드 틀에 넣어 30~45초로. 첫 줄은 기획안 첫 2초 문구 1번. 문장마다 근거(기획안 · 코어 몇 번). 결과: `SCRIPT.md`.

### 4. 아바타 준비 확인 (1분)
[avatar-track.md](references/avatar-track.md) 「4단계」. 처리 끝났는지 확인하고 아바타 ID · 목소리 ID를 `AVATAR.md`에. 아직이면 5 · 6단계를 하며 기다린다. 동의 실패 · 계정 문제 · 너무 늦으면 대안(사진 아바타 / 직접 찍기)을 고르게 한다.

### 5. 최종 대본 — **멈춤: 대본 확정** (3분)
[script.md](references/script.md) 「5단계」. 아바타가 읽기 좋게만 다듬는다: 맨 앞 버리는 문장 하나, 숫자 · 영어는 한글로, 한 문장 한 생각, 발음 걱정 단어 표시. 첫 2초 문장은 바꾸지 않는다. 결과: `avatar/script.txt`(그대로 붙여 넣을 글만).

### 6. 옷 + 배경 (선택) — **멈춤: 그대로 / 바꾸기** (3~5분)
[avatar-track.md](references/avatar-track.md) 「6단계」. 학습 영상 그대로 가도 되고, 룩(옷 · 배경)을 바꿀 수 있다(1회 약 2크레딧, 후보 2장). 기획안 · 캐릭터성으로 2안 + 그대로를 제안하고, 설명문은 Claude가 쓴다. 룩은 영상을 만들 때 들어가므로 **생성 전에** 정한다.

### 7. 시험 7초 → 본 생성 → 검수 — **멈춤: 크레딧 확인 · 다시 만들지** (생성 대기 별도)
[avatar-track.md](references/avatar-track.md) 「7단계」. 시험 7초(약 3크레딧)로 입 모양 · 억양 · 룩 확인 → 본 생성(크레딧 먼저 알림) → 받아쓰기로 대본 대조 · 프레임으로 얼굴 깨짐 확인 → 사람이 들어 보기 → 통과본을 `raw/avatar_01.mp4`로.

## PART 4 · 편집

### 8. 영상 읽기 → 편집 3안 — **멈춤: 바람 한 번 → 3안 중 고르기** (10분)
[footage.md](references/footage.md) · [edit-3.md](references/edit-3.md). 받아쓰기 · 프레임 시트로 영상을 읽고(대본 대조 · 앞부분 굳음 · 센 순간 후보), 「편집에서 꼭 바라는 것 · 싫은 것 있으세요?」 한 번([wishes.md](references/wishes.md)). 그다음 1단계 모양용 레퍼런스를 바탕으로 **서로 다른 3안**을 편집기 탭 A · B · C로 만든다: 자막 스타일 + 흐름(첫 2초 · 하이라이트 3초를 맨 앞에 붙일지 · 레이아웃). 강조 포인트 1순위는 기획안 소구 한마디. 결과: `FOOTAGE.md`, `EDIT_3.md`.

### 9. 편집기 열기 (2분)
[editor.md](references/editor.md). 고른 안으로 편집기를 연다. 왼쪽 **「내 기획」 칸**에 `PLAN_READ.md`(코어 · 기획안) · `STRUCTURE.md`(구조 카드) · `MOTION.md`(고른 모션)가 읽기 전용으로 보이고, 그 아래 레퍼런스가 나란히 재생된다. 「이 장면이 가설의 어느 부분인지」를 보며 고치게 한다. 참가자에게 알려 줄 것 다섯 줄만.

### 10. 시각 자료 — **멈춤: 내 자료 → 만들지 → 레이아웃** (10분)
[visuals.md](references/visuals.md). 묻는 순서가 중요하다. ① 「이 영상에 넣을 내 사진 · 영상 · 화면 캡처 있어요?」 — 있으면 그걸 먼저(기획안 「모아 둘 재료」). ② 없거나 모자라면 「이 부분은 만들어 드릴까요?」 — 자리 3~5곳과 무엇을 만들지 표로. ③ 레이아웃: 자료만 · 반반(위 자료 · 아래 얼굴) · 얼굴 위에 얹기(큰 자료 + 동그라미 얼굴). ④ **진짜 자료처럼**(메뉴판 · 달력 · 메신저 · 체크리스트 · 큰 숫자처럼 보이게, 단 실존 앱 화면 복제 · 없는 숫자 금지). 결과: `VISUALS.md`.

### 11. 모션 고르기 — **멈춤: 역할마다 하나** (5분)
[motion-pick.md](references/motion-pick.md). 자막에 역할(일반 · 강조 · 질문 · 숫자 · 마무리)을 달고 편집기 「모션 한눈에 보기」에서 내 자막 문구로 움직이는 카드를 보고 누른다. 강조 포인트 자막을 가장 먼저. 결과: `MOTION.md`.

### 12. 효과음 — **멈춤: 들어 보고 바꾸기** (3분)
[sfx.md](references/sfx.md). 「어느 정도가 좋으세요?」 먼저, 자리 · 소리 · 이유 표, 본인이 ▶ 들어 보고 켜고 끈다. **배경 음악은 넣지 않는다.** 결과: `SFX.md`.

### 13. 다듬기 → 렌더 · 검수 · 저장 — **멈춤: 「됐어요」 → 소리 듣기**
[editor.md](references/editor.md) · [ref-check.md](references/ref-check.md) · [render.md](references/render.md) · [my-style.md](references/my-style.md). 참가자가 편집기에서 직접 고치고 `F` 메모 · 「Claude에게 보내기」. 원하면 레퍼런스 나란히 대조. 「됐어요」면 렌더 → 휴대폰 호환 저장 → 검수(오타 · 가림 · 금지어 · 효과 문장 강조 없음 · 개인정보 · 음량 · 강조 포인트가 실제로 강조됐나) → 사람이 소리 듣기 → 전달. 끝으로 「인스타에 올릴 때 AI 정보 표시를 켜 주세요」와 「올리고 며칠 뒤 『기획안 결과 적어 줘』라고 하면 가설이 맞았는지 같이 봐요」.

## 기본 규격

세로 9:16, 1080×1920, 30fps, 30~45초(대본에 따라 15~60초). 무료 플랜 아바타는 720p일 수 있어 키우면 조금 흐려진다고 미리 말한다. 최종본은 H.264 · yuv420p · AAC.

## 실제 제작에 쓰는 설치 스킬 · 도구

| 언제 | 쓰는 것 |
|---|---|
| 아바타 (0 · 4 · 6 · 7단계) | claude.ai HeyGen 커넥터 도구(`create_asset_upload_batch` · `create_digital_twin` · `create_avatar_consent` · `get_avatar_group` · `create_video_from_avatar` · `get_video`). 없으면 HeyGen 웹 |
| 잘된 숏폼 찾기 (1단계) | 스니핏 `search_videos`(인스타 릴스, 있으면) · 참가자 브라우저(인스타 로그인) · `ig-viral`(있으면), 인스타로 못 찾으면 `scripts/find_refs.py`(유튜브 쇼츠), `yt-dlp`, 영상 보기는 `watch`, 계정 조회 `ig-viral`(있으면), 로그인이 필요한 곳은 참가자 브라우저(어사이드 등) |
| 편집 화면 · 모션 보드 · 효과음 · 렌더 버튼 | **스킬 안 `tools/shortform-editor/`** ([README](tools/shortform-editor/README.md)) |
| 렌더 오류 고치기 | `hyperframes`, `hyperframes-cli`, `hyperframes-core` (렌더 엔진 규칙만) |
| 시각 자료에 코드 효과가 필요할 때 | `workshop-selfish-motion-shortform`의 `library/` |

## 참조 파일

| 파일 | 읽는 때 |
|---|---|
| [plan-intake.md](references/plan-intake.md) | 0단계 기획안 읽기 · 기획안이 없을 때 |
| [avatar-track.md](references/avatar-track.md) | 0 · 4 · 6 · 7단계 HeyGen (학습 영상 · 등록 · 목소리 · 동의 · 룩 · 생성 · 검수 · 대안) |
| [setup.md](references/setup.md) | 도구가 없을 때 · 설치 오류 |
| [reference.md](references/reference.md) · [research.md](references/research.md) | 1단계 잘된 숏폼 찾기 (네 길 · 받기 · 값 뽑기) |
| [structure.md](references/structure.md) | 2단계 구조 카드 |
| [script.md](references/script.md) | 3단계 대본 초안 · 5단계 최종 대본 |
| [shoot-plan.md](references/shoot-plan.md) · [shoot-guide.md](references/shoot-guide.md) | 아바타 대신 직접 찍을 때 |
| [footage.md](references/footage.md) · [quick-brief.md](references/quick-brief.md) | 8단계 영상 읽기, 영상만 들고 왔을 때 |
| [edit-3.md](references/edit-3.md) · [wishes.md](references/wishes.md) · [hooks.md](references/hooks.md) · [cuts.md](references/cuts.md) · [first-cut.md](references/first-cut.md) | 8단계 편집 3안 (바람 · 하이라이트 3초 · 컷) |
| [edit-card.md](references/edit-card.md) · [core-map.md](references/core-map.md) · [style.md](references/style.md) | 8단계 3안의 스타일 값 정하기 |
| [editor.md](references/editor.md) | 9 · 13단계 편집기 열기 · 피드백 받기 |
| [visuals.md](references/visuals.md) | 10단계 |
| [motion-pick.md](references/motion-pick.md) | 11단계 |
| [sfx.md](references/sfx.md) | 12단계 |
| [ref-check.md](references/ref-check.md) · [render.md](references/render.md) · [my-style.md](references/my-style.md) | 13단계 |
| [tools-by-step.md](references/tools-by-step.md) | 단계 시작할 때 도구 한 줄 · "이건 뭐예요?" |
| [templates.md](references/templates.md) | 단계별 파일 양식 |

## 들어 있는 도구

| 파일 | 하는 일 |
|---|---|
| `scripts/install.sh` · `install.ps1` | 도구 · 글꼴 점검과 설치 (맥 · 리눅스 / 윈도우) |
| `scripts/check_training.sh` | 아바타 학습 영상 점검: 세로 · 화질 · FPS · 길이 · 소리 · 중간 컷 · 음량 · 쉼 |
| `scripts/transcribe.py` | 받아쓰기 (맥 mlx-whisper, 그 밖 faster-whisper). 문장 · 단어 시각 JSON, SRT, TXT |
| `scripts/trim_silence.py` | 긴 쉼만 줄이기 |
| `scripts/contact_sheet.sh` | 영상을 일정 간격 프레임 시트 한 장으로 |
| `scripts/find_refs.py` | 유튜브 쇼츠 조회수 · 구독자 · 배수 · 썸네일 판 (인스타로 못 찾을 때만) |
| `scripts/ref_board.py` | (선택) 레퍼런스 카드 묶음을 장면 캡처가 보이는 HTML 한 장으로 |
| `tools/shortform-editor/` | 나만의 숏폼 편집기: 내 기획 칸 · 레퍼런스 나란히 · 훅 탭 · 자막 스타일 · 모션 보드 · 줌 · 그림판 · 대화 화면 · 효과음 · 「Claude에게 보내기」 · 렌더 |
| `assets/refs/` | 셀피쉬 기본 편집 틀 L1~L4 (장면 · 6초 미리보기 · `library.json` 값) |
