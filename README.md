# 셀피쉬 숏폼 스킬

내 가게 · 브랜드 · 서비스 · 나 자신을 알리는 **세로 숏폼 한 편**을 처음부터 끝까지 만드는 Claude Code 스킬 세 개예요. 셀피쉬클럽 숏폼 워크숍에서 써요.

| 스킬 | 만드는 것 |
|---|---|
| [`workshop-selfish-core-plan`](workshop-selfish-core-plan/) | 질문 8개 인터뷰로 내 코어(가치 · 고객 · 한마디 · 캐릭터성)와 영상 기획안 한 장 |
| [`workshop-selfish-motion-shortform`](workshop-selfish-motion-shortform/) | 기획안으로, 찍지 않고 글자 · 사진 · 코드 효과로 만드는 20초 모션 숏폼 MP4 |
| [`workshop-selfish-shortform-edit`](workshop-selfish-shortform-edit/) | 기획안으로 대본 → 내 HeyGen 아바타(안 되면 직접 찍기) → 편집한 말하는 숏폼 MP4 |

> **12/14 워크숍 판** · 마지막 업데이트 2026-12-14 · 태그 `workshop-1214`
> 12/4 뒤에 바뀐 것: 편집기는 늘 열리고 3안은 편집기 탭 A · B · C로 골라요. 모션 모음판 효과가 내 문구로 바로 움직이고 글자 효과는 전환과 따로 골라요. 어사이드가 있으면 HeyGen 아바타 등록을 Claude가 대신 열어요. 작업 폴더는 영어 이름으로 만들어요.

코어 · 기획을 먼저 하면, 모션 · 아바타 스킬은 같은 기획안을 읽고 「어떻게 보여 줄지」만 물어요. 단계마다 보여 주고 확인받은 뒤 넘어가요. 레퍼런스가 있으면 그 영상을 분석해 따라가고, 없어도 기본 틀로 끝까지 가요.

## 설치

Claude 앱 → Code 탭에서 작업할 폴더를 열고, 채팅창에 이렇게 보내요.

```
https://github.com/selfishclub/selfish-shortform-skills 에서 스킬 세 개를 내 ~/.claude/skills 에 설치하고 시작하자.
```

업데이트는 「셀피쉬 숏폼 스킬 최신으로 업데이트해 줘」, 이어서 할 때는 「이어서 하자」라고 하면 돼요.

터미널로 설치하려면(이미 받아 둔 분은 지우고 새로 받거나 `git pull`):

```bash
git clone https://github.com/selfishclub/selfish-shortform-skills.git
cp -R selfish-shortform-skills/workshop-selfish-* ~/.claude/skills/
```

## 필요한 것

- Claude Code
- ffmpeg, Python 3.10 이상, Node 24 이상 (없으면 스킬이 설치를 안내해요)
- 아바타 영상은 HeyGen 계정
- 로그인 · 결제 · 약관 동의는 본인이 직접 해요

이미 있는 영상만 편집하려면 [customer-eye-contact](https://github.com/selfishclub/customer-eye-contact)를 쓰면 돼요.

## 라이선스 · 출처

스킬 문서와 직접 작성한 코드는 셀피쉬클럽 것이에요. 함께 들어 있는 외부 자료는 각 원래 라이선스를 따르고, 라이선스 파일이 같은 폴더에 있어요.

- three.js (MIT), Paper Shaders (Apache-2.0), HyperFrames 셰이더 전환 (Apache-2.0), gl-transitions (MIT), Pretendard (OFL-1.1): `workshop-selfish-motion-shortform/library/code-effects/_lib/`
- 셰이더 · Three.js · 입자 가이드 (MIT): `workshop-selfish-motion-shortform/vendor/`
- 편집기 글꼴 Pretendard · Black Han Sans · Jua · Do Hyeon · Gowun Dodum · Nanum Pen Script (OFL-1.1): `workshop-selfish-shortform-edit/tools/shortform-editor/fonts/`
- 편집기 효과음은 ffmpeg로 직접 합성해 외부 음원이 없어요 (`sfx/LICENSE-sfx.txt`)
