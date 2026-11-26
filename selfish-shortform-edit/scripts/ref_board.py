"""레퍼런스 후보 카드(JSON)를 캡처가 보이는 HTML 한 장으로 만든다.

입력 JSON 예 (refs/cands.json):
[
  {"no": 1, "name": "@account", "url": "https://...", "views": "138만", "vs_usual": "약 8배",
   "first3": "...", "layout": "...", "middle": "...", "end": "...", "length": "25초",
   "stage": "D", "doable": "된다 — 정면 말하기 컷이 있음",
   "images": ["cand/1_a.png", "cand/1_b.png"]}
]
images 경로는 JSON 파일 기준 상대 경로 또는 http 주소.

사용법: python3 ref_board.py refs/cands.json [refs/board.html]
"""
import html
import json
import sys
from pathlib import Path

FIELDS = [
    ("반응", "views"), ("평소 대비", "vs_usual"), ("처음 3초", "first3"),
    ("화면 배치", "layout"), ("가운데", "middle"), ("끝", "end"),
    ("길이", "length"), ("노출 단계", "stage"), ("내 촬영본으로 되나", "doable"),
]


def card(c: dict) -> str:
    imgs = "".join(
        f'<img src="{html.escape(i)}" alt="">' for i in c.get("images", [])
    )
    rows = "".join(
        f"<tr><th>{k}</th><td>{html.escape(str(c.get(f, '미확인') or '미확인'))}</td></tr>"
        for k, f in FIELDS
    )
    link = html.escape(c.get("url", ""))
    return (
        f'<section class="card"><h2>{c.get("no", "")}. {html.escape(c.get("name", ""))}</h2>'
        f'<a href="{link}" target="_blank">{link}</a><div class="imgs">{imgs}</div>'
        f"<table>{rows}</table></section>"
    )


def main() -> None:
    src = Path(sys.argv[1])
    out = Path(sys.argv[2]) if len(sys.argv) > 2 else src.with_name("board.html")
    cands = json.loads(src.read_text())
    body = "".join(card(c) for c in cands)
    page = f"""<!doctype html><html lang="ko"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>레퍼런스 후보</title>
<style>
body{{font-family:-apple-system,"Pretendard",sans-serif;margin:16px;background:#f6f6f4;color:#111}}
.grid{{display:grid;grid-template-columns:repeat(auto-fill,minmax(320px,1fr));gap:16px}}
.card{{background:#fff;border-radius:12px;padding:14px;box-shadow:0 1px 3px #0002}}
h2{{font-size:17px;margin:0 0 4px}} a{{font-size:12px;word-break:break-all;color:#555}}
.imgs{{display:flex;gap:4px;margin:8px 0;overflow-x:auto}} .imgs img{{height:220px;border-radius:6px}}
table{{border-collapse:collapse;font-size:13px;width:100%}} th{{text-align:left;width:92px;color:#666;vertical-align:top;padding:3px 6px 3px 0}}
td{{padding:3px 0}}
</style></head><body><h1>레퍼런스 후보 {len(cands)}개</h1><div class="grid">{body}</div></body></html>"""
    out.write_text(page)
    print(out)


if __name__ == "__main__":
    main()
