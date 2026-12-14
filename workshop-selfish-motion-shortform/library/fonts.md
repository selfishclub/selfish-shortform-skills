# 글꼴 창고 — 한글 글꼴 12개

참가자에게 **서로 확 다른 글꼴 3안**을 보여 줄 때 쓰는 창고다. 12개 모두 **SIL OFL 1.1** (상업용 무료, 영상 · 광고에 써도 됨,
글꼴 파일만 따로 팔 수는 없음)이고 한글이 들어 있다 (google/fonts 의 METADATA 에서 `license: "OFL"` · `subsets: "korean"` 확인, 2026-12-03).

스킬 폴더가 이미 커서 글꼴 파일은 넣어 두지 않았다. 쓸 때 받는다 (Pretendard 만 스킬 안 `library/code-effects/_lib/fonts/` 에 있어서 복사한다).

```bash
bash tools/fetch_font.sh list                                       # 이름 보기
bash tools/fetch_font.sh gowun-batang motion/<slug>/assets/fonts       # 받기 (글꼴 + 라이선스 파일)
bash tools/fetch_font.sh ibm-plex-sans-kr motion/<slug>/assets/fonts 400,700   # 굵기 몇 개만
bash tools/fetch_font.sh check motion/<slug>/assets/fonts/BagelFatOne-Regular.ttf "실제 문구"   # 빠진 글자 확인
```

받고 나면 화면에 `@font-face` 줄과 `font-family` 이름이 나온다. 그대로 `index.html` 의 `<style>` 에 붙이고,
모션 모음판에는 `font: { family: "...", src: "../assets/fonts/..." }` 로 넣는다. 라이선스 파일(`OFL-<id>.txt`)은 글꼴 옆에 같이 둔다.

## 글꼴 12개

「한글 글자 수」는 완성형 한글 11,172자 중 몇 자가 들어 있는지다. 2,350 언저리면 자주 쓰는 글자만 있어서
드문 글자(예: 똠 · 뷁 · 쀍)나 기호가 빠질 수 있다 → 아래 「빠진 글자 확인」을 꼭 한다.

| id | 이름 | 분위기 | 어울리는 캐릭터 | 굵기 | 잘 쓰는 곳 | 한글 글자 수 · 빠진 기호 |
|---|---|---|---|---|---|---|
| `pretendard` | Pretendard | 반듯하고 요즘스러운 기본 고딕. 아무 데나 잘 붙는다 | 믿음직한 · 깔끔한 · 솔직한 | 100~900 (가변) | 제목 · 보조 · 숫자 전부 | 11,172 · 없음 |
| `black-han-sans` | Black Han Sans (검은고딕) | 아주 굵고 각진 간판 · 전단지 글자. 쾅 박힌다 | 화끈한 · 시끄러운 · 직설적인 | 400 하나 (그 자체로 아주 굵음) | 제목 · 큰 숫자 | 2,581 · 가운뎃점 `·` · `… → ★ ♥ ①` 없음 |
| `do-hyeon` | Do Hyeon (배민 도현체) | 모서리가 둥근 옛날 간판 고딕. 정겹고 살짝 레트로 | 정겨운 · 동네 단골 · 유쾌한 | 400 하나 | 제목 | 2,437 · 가운뎃점 `·` · `…` 없음, 드문 글자 일부 없음(똠) |
| `jua` | Jua (배민 주아체) | 동글동글 말랑한 손그림 고딕. 귀엽다 | 장난스러운 · 귀여운 · 친근한 | 400 하나 | 제목 · 짧은 보조 | 2,367 · 가운뎃점 `·` · `… ‘ ’ ₩ → ①` 없음 |
| `gowun-dodum` | Gowun Dodum (고운돋움) | 가늘고 부드러운 돋움. 손맛이 살짝 있다 | 다정한 · 차분한 · 느긋한 | 400 하나 | 보조 · 긴 문장 (크게 쓰면 제목도) | 11,172 · 없음 |
| `nanum-pen-script` | Nanum Pen Script (나눔손글씨 펜) | 볼펜으로 휘갈긴 메모 | 솔직한 · 감성적인 · 친구 같은 | 400 하나 | 손으로 쓴 한마디 · 보조 | 11,172 · 가운뎃점 `·` · `… → ★ ♥ ①` 없음 |
| `nanum-myeongjo` | Nanum Myeongjo (나눔명조) | 책 · 신문 같은 정통 명조. 굵게 쓰면 간판처럼 단단 | 고급스러운 · 오래된 · 정 많은 | 400 · 700 · 800 | 제목 (800) · 인용 | 11,172 · `①` 없음 |
| `gowun-batang` | Gowun Batang (고운바탕) | 부드러운 손편지 명조 | 다정한 · 섬세한 · 기록하는 | 400 · 700 | 제목 · 보조 | 11,172 · 없음 |
| `hahmlet` | Hahmlet (함렛) | 요즘 잡지 같은 현대 명조. 아주 가늘게도 아주 굵게도 된다 | 깐깐한 · 고집 있는 장인 · 지적인 | 100~900 (가변) | 큰 제목 (800~900) | 2,788 · `★ ♥ ①` 없음 |
| `bagel-fat-one` | Bagel Fat One | 베이글처럼 통통하고 두꺼운 장식 글자 | 장난스러운 · 활발한 · 배짱 있는 | 400 하나 (아주 두꺼움) | 제목 · 큰 숫자 | 2,783 · `★ ♥ ①` 없음 |
| `gaegu` | Gaegu (개구체) | 삐뚤빼뚤 그림일기 손글씨 | 귀여운 · 아이 같은 · 순수한 | 300 · 400 · 700 | 제목 (700) · 말풍선 | 2,350 · 가운뎃점 `·` · `… → ★ ♥ ①` 없음, 드문 글자 없음 |
| `ibm-plex-sans-kr` | IBM Plex Sans KR | 기계처럼 반듯한 고딕. 테크 · 데이터 느낌 | 똑똑한 · 정확한 · 직설적인 | 100 · 200 · 300 · 400 · 500 · 600 · 700 | 숫자 · 보조 · 라벨 | 11,172 · 없음 |

굵기가 하나뿐인 글꼴(Black Han Sans · Do Hyeon · Jua · Bagel Fat One 등)에 `font-weight: 700` 이나 `900` 을 주면
브라우저가 가짜로 두껍게 만들어 글자가 뭉개진다. 그대로 400 으로 둔다.

받는 곳 (fetch_font.sh 가 쓰는 주소, 모두 받아서 확인함 2026-12-03):
- google/fonts: `https://raw.githubusercontent.com/google/fonts/main/ofl/<폴더>/<파일>` 과 같은 폴더의 `OFL.txt`
  (폴더: blackhansans · dohyeon · jua · gowundodum · nanumpenscript · nanummyeongjo · gowunbatang · hahmlet · bagelfatone · gaegu · ibmplexsanskr)
- Pretendard: 스킬 안 사본 → 없으면 공식 저장소 `https://raw.githubusercontent.com/orioncactus/pretendard/v1.3.9/packages/pretendard/dist/public/variable/PretendardVariable.ttf` 와 `LICENSE`
- Hahmlet 원본 파일 이름은 `Hahmlet[wght].ttf` 인데, 받을 때 `HahmletVariable.ttf` 로 이름을 바꿔 저장한다 (대괄호가 경로에서 말썽이라서).

## 느낌 말 → 제목 글꼴 + 보조 글꼴 (참가자가 말로 원할 때만)

3단계 3안은 코어 캐릭터성으로 글꼴을 고르지 않는다(12/4 다니) — 브랜드 글꼴 · 간판 종류와 레퍼런스 글자 종류에서 시작한다. 참가자가 직접 「장난스럽게요」처럼 말로 원할 때만 이 표에서 가장 가까운 줄로 시작한다. 표에 없는 말이면 가장 가까운 줄을 쓰고
「가까운 것으로 골랐어요」라고 말한다.

| 캐릭터 말 (예) | 제목 글꼴 | 보조 글꼴 | 느낌이 어떻게 바뀌나 |
|---|---|---|---|
| 깐깐한 · 고집 있는 장인 | Hahmlet 800 | IBM Plex Sans KR 400 | 굵은 명조가 「오래 고민한 사람」을, 반듯한 보조가 「숫자는 정확하다」를 말한다 |
| 다정한 · 따뜻한 · 동네 사장님 | Gowun Batang 700 | Gowun Dodum | 손편지처럼 따뜻하다. 같은 「고운」 가족이라 섞어도 튀지 않는다 |
| 장난스러운 · 유쾌한 | Bagel Fat One | Jua | 통통한 제목 + 말랑한 보조라 화면 전체가 말랑해진다. 움직임도 튕기는 쪽이 어울린다 |
| 화끈한 · 시끄러운 (할인 · 분식) | Black Han Sans | Pretendard 700 | 전단지 · 간판처럼 쾅 박힌다. 보조는 얌전하게 둬야 제목이 더 세 보인다 |
| 고급스러운 · 말수 적은 | Nanum Myeongjo 800 (크게, 자간 넓게) | Pretendard 300 | 글자를 줄이고 여백을 늘리면 비싸 보인다. 가는 보조가 조용함을 더한다 |
| 믿음직한 전문가 (병원 · 세무 · 학원) | Pretendard 800 | Pretendard 400 | 한 글꼴의 굵기 차이만으로 정리된 느낌. 군더더기가 없어 믿음이 간다 |
| 똑똑한 · 테크 | IBM Plex Sans KR 700 | IBM Plex Sans KR 300 (숫자 · 라벨) | 기계 설명서 같은 정확함. 숫자 · 퍼센트가 많은 영상에 맞다 |
| 귀여운 · 아이 같은 | Gaegu 700 | Gowun Dodum | 그림일기 느낌. 보조는 읽기 쉬운 돋움으로 받쳐 준다 |
| 정겨운 · 레트로 단골집 | Do Hyeon | Gowun Batang | 옛날 간판 + 손편지. 「오래 다닌 집」 느낌이 난다 |
| 감성적인 · 기록하는 (사진관 · 카페) | Gowun Batang 400 | Nanum Pen Script | 일기장에 손으로 메모를 덧붙인 느낌. 느린 움직임과 잘 맞는다 |
| 솔직한 · 친구 같은 (1인 창작자) | Pretendard 900 | Nanum Pen Script (손으로 쓴 한마디) | 반듯한 제목 옆 손글씨 한 줄이 「사람이 직접 말한다」를 보여 준다 |
| 에너지 넘치는 · 직설적 (헬스 · 스포츠) | Black Han Sans | IBM Plex Sans KR 600 (숫자) | 쿵 박히는 제목 + 정확한 숫자. 카운트다운 · 기록 장면에 좋다 |
| 느긋한 · 숨 고르는 (요가 · 향초) | Gowun Dodum (제목도 이걸로 크게) | Gowun Batang | 가는 글자로도 제목이 된다. 굵은 글자가 없어서 속도가 저절로 느려진다 |
| 정 많은 · 손맛 (한식당 · 반찬 가게) | Nanum Myeongjo 800 | Nanum Pen Script | 간판 명조 + 할머니 손 메모. 「나눔」 가족이라 섞어도 어색하지 않다 |

한 영상 안에서 **크기 차이를 크게** 쓰면 같은 글꼴 2개로도 충분히 움직임이 산다
(예: 제목 한 단어 300px + 보조 40px). 글꼴 수를 정해 두지 않는다 — 다만 장면마다 글꼴이 바뀌면 산만해지니
「이 장면만 손글씨」처럼 바뀌는 이유가 있을 때만 바꾼다.

## 3안의 글꼴

| 안 | 글꼴 |
|---|---|
| ① 브랜드 색 — 밝게 | 브랜드가 쓰는 글꼴. 없으면 간판 · 로고와 같은 종류(굵은 고딕 / 명조 / 손글씨) |
| ② 브랜드 색 — 진하게 | ①과 같아도 된다. 크기 · 굵기만 다르게 |
| ③ 레퍼런스 결 그대로 | 레퍼런스 글자와 같은 종류 (아래 표에서) |

| 글자 종류 | 후보 |
|---|---|
| 굵은 고딕 | Black Han Sans · Pretendard 900 · Do Hyeon |
| 명조 (붓 끝이 있는 글자) | Hahmlet · Nanum Myeongjo · Gowun Batang |
| 손글씨 · 장식 | Nanum Pen Script · Gaegu · Bagel Fat One · Jua |

Pretendard · IBM Plex · Do Hyeon 은 참가자 눈에 다 「고딕」이다. ③이 레퍼런스와 다른 종류로 보이면 이 표에서 바꾼다.

## 빠진 글자 확인 (제목 글꼴은 꼭)

한글 글자 수가 2,000자대인 글꼴(Black Han Sans · Do Hyeon · Jua · Hahmlet · Bagel Fat One · Gaegu)과
기호가 빠진 손글씨 글꼴은 참가자의 **실제 문구 전체**로 확인한다. 특히 가운뎃점 `·` 은 한국어 문구에 자주 쓰는데
Black Han Sans · Do Hyeon · Jua · Nanum Pen Script · Gaegu 에 없다. 빠진 글자는 영상에서 네모(□)로 나오거나, 몰래 다른 글꼴로 바뀌어 그 글자만 모양이 튄다.

1. 기본 (따로 설치할 것 없음, 파이썬 3 만 있으면 됨):
   ```bash
   bash tools/fetch_font.sh check motion/<slug>/assets/fonts/BagelFatOne-Regular.ttf "아침 7시 · 갓 구운 크루아상 ★"
   # ✖ 빠진 글자 1개: ★   (모두 있으면 ✔ 문구의 글자가 모두 들어 있어요)
   ```
2. fontTools 가 깔려 있으면 한 줄로도 된다:
   ```bash
   python3 -I -c "import sys;from fontTools.ttLib import TTFont;c=TTFont(sys.argv[1]).getBestCmap();print([x for x in sys.argv[2] if not x.isspace() and ord(x) not in c] or '빠진 글자 없음')" 글꼴.ttf "문구"
   ```
   (fontTools 가 없으면 1번을 쓰면 된다. 설치하려면 `python3 -m pip install fonttools`)
3. 파이썬도 없으면: HyperFrames 미리보기에서 그 장면을 멈추거나 렌더 프레임(`bash tools/contact_sheet.sh 영상.mp4`)을 크게 보고,
   네모(□)나 혼자 다른 모양인 글자가 있는지 눈으로 찾는다.

빠진 글자가 나오면: 그 기호만 빼거나 바꾸고(★ → 도형으로 그리기, `·` → 띄어쓰기), 그래도 필요하면 그 줄만 Pretendard 로 쓴다.
`font-family: "Bagel Fat One", "Pretendard", sans-serif;` 처럼 뒤에 Pretendard 를 적어 두면 네모 대신 Pretendard 로 나온다
(그래도 모양이 튀니 확인은 해야 한다).

## 창고에 없는 글꼴을 쓰고 싶을 때

참가자가 다른 글꼴(예: 브랜드 전용 글꼴, 눈누에서 본 글꼴)을 원하면 쓸 수 있다. 다만 **영상 · 광고에 써도 되는지 약관 원문**을
참가자와 같이 확인하고 `STYLE.md` 에 「약관 확인함 / 못 함」을 적는다. OFL 이 아니면 라이선스 파일을 글꼴 옆에 같이 둔다.
