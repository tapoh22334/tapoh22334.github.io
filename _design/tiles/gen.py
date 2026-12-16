#!/usr/bin/env python3
"""tapoh.net の見本(スタイルタイル)を生成する。1 回目の選別用。

各見本は、同じ文言・同じ作品で、軸(30-coverage-map.md)の値だけを変える。
出力は _design/tiles/<name>.html。画像は img/ を参照する。
"""
from pathlib import Path

OUT = Path(__file__).parent
INTRO = "時刻を毎時、声で知らせるアプリや、ビーバーが伝説のニンジンを奪い合うゲームを作っている。"
SNS = [("X", "#"), ("YouTube", "#"), ("GitHub", "https://github.com/tapoh22334"), ("BOOTH", "https://tapoh.booth.pm/")]
TEA = '<a href="#">Tea / Simulation</a>(アプリと映像の活動)'
WORKS = [
    dict(t="鳩時計時報", k="使う", one="一時間ごとに、つくよみちゃんたちが時刻を読み上げる。", cta="Microsoft Store で入手", thumb="time-signal-thumbnail.jpg", crop="hato-crop.jpg", plat="Windows / Mac"),
    dict(t="ついよみ", k="使う", one="タイムラインを音声合成で読み上げる。", cta="BOOTH で入手", thumb="tuiyomi-thmbnail.jpg", crop="tuiyomi-crop.jpg", plat="Windows"),
    dict(t="Makyo", k="遊ぶ", one="伝説のニンジンを奪い合う、4 人対戦のターン制バトルロイヤル。", cta="ブラウザで遊ぶ", thumb="makyo-thumbnail.jpg", crop="makyo-crop.jpg", plat="ブラウザ"),
    dict(t="sstimer", k="使う", one="スライダーを引くと、時間の設定と開始が同時に済むタイマー。", cta="BOOTH で入手", thumb="sstimer-window-capture.jpg", crop="sstimer-crop.jpg", plat="Windows"),
    dict(t="minipomo", k="使う", one="常に最前面に出ている、小さなポモドーロタイマー。", cta="BOOTH で入手", thumb="minipomo-window-capture.png", crop="minipomo-window-capture.png", plat="Windows"),
    dict(t="競馬の勝率予測", k="読む", one="走破タイムの分布を予測し、各馬の勝率を計算する。", cta="読む", thumb="uma-screenshot.png", crop="uma-screenshot.png", plat="記事"),
    dict(t="手書き風に描く AI", k="読む", one="ペイントソフトの操作を強化学習で覚え、画像を一筆で描き直す。", cta="読む", thumb="jbdrawer-result.svg", crop="jbdrawer-result.svg", plat="記事"),
]
FONTS = {
    "zenkaku": "Zen+Kaku+Gothic+New:wght@400;500;700",
    "plex": "IBM+Plex+Sans+JP:wght@400;500;700",
    "mplus": "M+PLUS+2:wght@400;600;800",
    "maru": "Zen+Maru+Gothic:wght@500;700",
}


def page(title, fonts, css, body, script=""):
    link = ""
    if fonts:
        fam = "&".join("family=" + FONTS[f] for f in fonts)
        link = f'<link rel="stylesheet" href="https://fonts.googleapis.com/css2?{fam}&display=swap">'
    return f"""<!doctype html>
<html lang="ja"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title>{link}
<style>*{{box-sizing:border-box;min-width:0}}body{{margin:0}}img{{max-width:100%;display:block}}{css}</style></head>
<body>{body}{script}</body></html>
"""


def sns_links(sep=""):
    return sep.join(f'<a href="{u}">{n}</a>' for n, u in SNS)


# ---- quiet: 人が主役・純白・墨の青・文字の一覧+小さなアイコン・角なし・SNS は文中 ----
def quiet():
    rows = "".join(
        f'<li><img src="img/{w["thumb"]}" alt=""><div><a class="t" href="#">{w["t"]}</a><p>{w["one"]}</p></div><span class="k">{w["k"]}</span></li>'
        for w in WORKS)
    css = """
body{background:#fff;color:#22262b;font:16px/1.85 "Zen Kaku Gothic New",sans-serif}
a{color:#1f3f6b}
.w{max-width:680px;margin:0 auto;padding:72px 20px 56px}
.name{font-size:15px;font-weight:500;margin:0 0 40px;letter-spacing:.04em}
h1{font-size:clamp(22px,3vw,28px);font-weight:400;line-height:1.6;margin:0 0 20px;font-feature-settings:"palt"}
.me{color:#5b616a;margin:0 0 56px}
.me a{text-decoration-thickness:1px;text-underline-offset:3px}
h2{font-size:13px;font-weight:500;color:#5b616a;margin:0 0 8px}
ul{list-style:none;margin:0 0 48px;padding:0;border-top:1px solid #e6e8eb}
li{display:grid;grid-template-columns:44px 1fr auto;gap:16px;align-items:center;padding:14px 0;border-bottom:1px solid #e6e8eb}
li img{width:44px;height:44px;object-fit:cover}
li p{margin:0;font-size:14px;color:#5b616a;line-height:1.6}
.t{font-weight:500;text-decoration:none;color:#22262b}
.k{font-size:13px;color:#8a9099}
.more{font-size:15px;text-decoration:none}
footer{font-size:13px;color:#8a9099;margin-top:72px}
footer a{color:inherit}
"""
    body = f"""<div class="w"><p class="name">tapoh</p>
<h1>{INTRO}</h1>
<p class="me">新しい作品は <a href="#">X</a> と <a href="#">YouTube</a> で知らせている。コードは <a href="#">GitHub</a>、アプリは <a href="#">BOOTH</a> に置いている。</p>
<h2>作品</h2><ul>{rows}</ul>
<a class="more" href="#">すべての作品 →</a>
<footer>{TEA}<br>© tapoh</footer></div>"""
    return page("quiet", ["zenkaku"], css, body)


# ---- bluefield: 人が主役・深い青の面・Plex・サムネイルそのまま・縁取りの導線・小さな丸み ----
def bluefield():
    big, *rest = WORKS[:4]
    cards = "".join(
        f'<a class="c" href="#"><img src="img/{w["thumb"]}" alt=""><b>{w["t"]}</b><span>{w["one"]}</span></a>' for w in rest)
    css = """
body{background:#fff;color:#152235;font:16px/1.8 "IBM Plex Sans JP",sans-serif}
.top{background:#17375e;color:#fff;padding:28px max(5vw,20px) 96px}
nav{display:flex;justify-content:space-between;font-size:14px;margin-bottom:96px}
nav a{color:#fff;text-decoration:none;margin-left:24px}
h1{font-size:clamp(30px,5vw,56px);font-weight:400;line-height:1.35;margin:0 0 28px;max-width:16em;font-feature-settings:"palt";letter-spacing:-.01em}
.sns{display:flex;gap:10px;flex-wrap:wrap}
.sns a{color:#fff;border:1px solid rgba(255,255,255,.55);padding:8px 16px;border-radius:4px;text-decoration:none;font-size:14px}
main{padding:0 max(5vw,20px) 64px;margin-top:-56px}
.feat{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:40px;align-items:center;background:#fff;padding:0 0 48px}
.feat img{border-radius:4px}
.feat h2{font-size:28px;font-weight:500;margin:0 0 8px}
.feat p{margin:0 0 24px;color:#45526a}
.btn{display:inline-block;border:1.5px solid #17375e;color:#17375e;padding:10px 20px;border-radius:4px;text-decoration:none;font-weight:500}
.row{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px}
.c{color:inherit;text-decoration:none;font-size:14px}
.c img{border-radius:4px;margin-bottom:10px;aspect-ratio:1;object-fit:cover}
.c b{display:block;font-size:16px;font-weight:500}
.c span{color:#45526a}
footer{border-top:1px solid #dfe4ea;padding:24px max(5vw,20px);font-size:13px;color:#5f6b7d}
footer a{color:inherit}
@media(max-width:600px){.feat,.row{grid-template-columns:1fr}nav{margin-bottom:56px}}
"""
    body = f"""<div class="top"><nav><b>tapoh</b><span><a href="#">作品</a><a href="#">About</a></span></nav>
<h1>{INTRO}</h1><div class="sns">{sns_links()}</div></div>
<main><section class="feat"><img src="img/{big['thumb']}" alt=""><div><h2>{big['t']}</h2><p>{big['one']}</p><a class="btn" href="#">{big['cta']}</a></div></section>
<div class="row">{cards}</div></main><footer>{TEA} · © tapoh</footer>"""
    return page("bluefield", ["plex"], css, body)


# ---- workhero: 作品 1 つが主役・絵を全幅で・寒色の白・塗りは 1 つで説明の直下・SNS は問いかけ ----
def workhero():
    rest = WORKS[1:5]
    strip = "".join(f'<a href="#"><img src="img/{w["crop"]}" alt=""><b>{w["t"]}</b></a>' for w in rest)
    css = """
body{background:#f7f9fb;color:#1d2530;font:16px/1.8 "Zen Kaku Gothic New",sans-serif}
header{display:flex;justify-content:space-between;align-items:center;padding:18px max(4vw,20px);font-size:14px}
header a{color:inherit;text-decoration:none;margin-left:22px}
.hero{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);background:#d7fad2;min-height:540px}
.hero img{width:100%;height:100%;object-fit:cover}
.copy{padding:56px max(4vw,24px);align-self:end}
.copy small{font-size:13px;color:#3e5a3a}
.copy h1{font-size:clamp(30px,4vw,44px);font-weight:500;margin:4px 0 8px;font-feature-settings:"palt"}
.copy p{margin:0 0 24px}
.btn{display:inline-block;background:#1d4f86;color:#fff;padding:12px 22px;border-radius:6px;text-decoration:none;font-weight:500}
.copy .sub{font-size:14px;margin-top:14px;color:#3e5a3a}
.copy .sub a{color:inherit}
.me{padding:48px max(4vw,20px) 24px;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:40px}
.me p{margin:0}
.me .q a{color:#1d4f86}
.strip{display:flex;gap:16px;padding:0 0 0 max(4vw,20px);overflow:hidden}
.strip a{flex:0 0 300px;color:inherit;text-decoration:none;font-size:14px}
.strip img{aspect-ratio:4/3;object-fit:cover;border-radius:6px;margin-bottom:6px}
footer{padding:40px max(4vw,20px);font-size:13px;color:#667180}
footer a{color:inherit}
@media(max-width:700px){.hero,.me{grid-template-columns:1fr}.hero{min-height:0}.copy{padding:28px 20px}.strip a{flex-basis:220px}}
"""
    w = WORKS[0]
    body = f"""<header><b>tapoh</b><span><a href="#">作品</a><a href="#">About</a></span></header>
<section class="hero"><img src="img/{w['crop']}" alt=""><div class="copy"><small>新しい作品 · {w['plat']}</small><h1>{w['t']}</h1><p>{w['one']}</p>
<a class="btn" href="#">{w['cta']}</a><p class="sub"><a href="#">詳しく見る →</a></p></div></section>
<section class="me"><p>tapoh は、{INTRO}</p><p class="q">次の作品は <a href="#">X</a> と <a href="#">YouTube</a> で知らせている。フォローして待っていてほしい。</p></section>
<div class="strip">{strip}</div><footer>{TEA} · © tapoh</footer>"""
    return page("workhero", ["zenkaku"], css, body)


# ---- drawn: サイトを絵に寄せる・空色の面(ついよみ由来)・太い縁取りの見出しを一度・鳩の印・種類ごとの見せ方・時刻の細部 ----
def drawn():
    css = """
body{background:#fbfdfe;color:#1c2430;font:16px/1.8 "M PLUS 2",sans-serif}
a{color:#0e5a87}
.top{background:#9ae8ff;padding:24px max(5vw,20px) 0;overflow:hidden}
nav{display:flex;justify-content:space-between;align-items:center;font-weight:600}
nav span a{color:inherit;text-decoration:none;margin-left:20px}
.mark{display:flex;align-items:center;gap:10px}
.mark img{width:44px;height:44px;object-fit:cover;object-position:60% 30%;border-radius:50%;border:2.5px solid #1c2430}
.hero{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr);gap:24px;align-items:end;max-width:1180px;margin:0 auto}
h1{font-size:clamp(40px,7vw,84px);font-weight:800;line-height:1.1;margin:56px 0 20px;color:#fff;-webkit-text-stroke:3px #1c2430;paint-order:stroke fill;letter-spacing:.02em}
.lead{font-size:18px;font-weight:600;margin:0 0 20px;max-width:24em}
.clock{display:inline-block;background:#fff;border:2.5px solid #1c2430;border-radius:999px;padding:6px 16px;font-size:14px;font-weight:600;margin-bottom:48px}
.hero img{border:3px solid #1c2430;border-bottom:0;border-radius:14px 14px 0 0}
.sns{max-width:1180px;margin:0 auto;padding:20px max(5vw,20px);display:flex;gap:18px;flex-wrap:wrap;font-weight:600}
main{max-width:1180px;margin:0 auto;padding:24px max(5vw,20px) 48px;display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:28px}
.app{grid-column:span 7;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:20px;align-items:center}
.app img,.game img{border:2.5px solid #1c2430;border-radius:14px}
.game{grid-column:span 5}
h3{font-size:22px;font-weight:800;margin:0}
.k{font-size:13px;font-weight:600;color:#0e5a87}
p{margin:4px 0 12px}
.btn{display:inline-block;background:#1c2430;color:#fff;padding:9px 18px;border-radius:999px;text-decoration:none;font-weight:600;font-size:15px}
.read{grid-column:span 12;border-top:2.5px solid #1c2430;padding-top:16px;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:28px}
.read a{font-weight:600}
footer{max-width:1180px;margin:0 auto;padding:24px max(5vw,20px);font-size:13px;color:#59636e}
footer a{color:inherit}
@media(max-width:700px){.hero,.app,.read{grid-template-columns:1fr}.app,.game{grid-column:span 12}h1{margin-top:36px;-webkit-text-stroke:2px #1c2430}}
"""
    w0, w1, w2 = WORKS[0], WORKS[1], WORKS[2]
    body = f"""<div class="top"><nav><span class="mark"><img src="img/hato-crop.jpg" alt="">tapoh</span><span><a href="#">作品</a><a href="#">About</a></span></nav>
<div class="hero"><div><h1>声と時間と<br>ビーバー</h1><p class="lead">{INTRO}</p><span class="clock" id="clk">いまは 11 時台。次の時報まで 23 分</span></div>
<img src="img/tuiyomi-crop.jpg" alt=""></div></div>
<div class="sns">新しい作品は {sns_links(" · ")} で知らせている</div>
<main>
<section class="app"><img src="img/{w0['thumb']}" alt=""><div><span class="k">アプリ · {w0['plat']}</span><h3>{w0['t']}</h3><p>{w0['one']}</p><a class="btn" href="#">{w0['cta']}</a></div></section>
<section class="game"><img src="img/{w2['crop']}" alt=""><span class="k">ゲーム · ブラウザ</span><h3>{w2['t']}</h3><p>{w2['one']} <a href="#">遊ぶ →</a></p></section>
<section class="read"><div><span class="k">読みもの</span><p><a href="#">{WORKS[5]['t']}</a> — {WORKS[5]['one']}</p></div><div><span class="k">読みもの</span><p><a href="#">{WORKS[6]['t']}</a> — {WORKS[6]['one']}</p></div></section>
</main><footer>{TEA} · © tapoh</footer>"""
    js = """<script>{const d=new Date(),h=d.getHours(),m=60-d.getMinutes();document.getElementById('clk').textContent=`いまは ${h} 時台。次の時報まで ${m} 分`}</script>"""
    return page("drawn", ["mplus"], css, body, js)


# ---- darkindex: 暗い地・Plex・罫線の索引・種類ごとの列・角なし・SNS は小さなリンク ----
def darkindex():
    groups = [("使う", [w for w in WORKS if w["k"] == "使う"]), ("遊ぶ", [w for w in WORKS if w["k"] == "遊ぶ"]), ("読む", [w for w in WORKS if w["k"] == "読む"])]
    sec = ""
    for g, ws in groups:
        rows = "".join(f'<tr><td><img src="img/{w["thumb"]}" alt=""></td><td><a href="#">{w["t"]}</a></td><td>{w["one"]}</td><td>{w["plat"]}</td><td><a class="go" href="#">{w["cta"]} →</a></td></tr>' for w in ws)
        sec += f'<h2>{g}</h2><table>{rows}</table>'
    css = """
body{background:#11151a;color:#dfe5ec;font:15px/1.75 "IBM Plex Sans JP",sans-serif}
a{color:#e9eef4}
.w{max-width:1120px;margin:0 auto;padding:40px max(4vw,20px) 56px}
header{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:24px;align-items:end;border-bottom:1px solid #2b333d;padding-bottom:36px;margin-bottom:12px}
h1{font-size:clamp(24px,3.4vw,36px);font-weight:400;line-height:1.5;margin:24px 0 0;max-width:22em;font-feature-settings:"palt"}
.sns{font-size:14px;display:flex;gap:16px}
.sns a{color:#8fb8e8}
h2{font-size:13px;font-weight:500;color:#8b96a3;margin:36px 0 4px}
table{width:100%;border-collapse:collapse}
td{border-top:1px solid #2b333d;padding:12px 12px 12px 0;vertical-align:middle}
td:first-child{width:56px}
td img{width:40px;height:40px;object-fit:cover}
td:nth-child(2) a{text-decoration:none;font-weight:500;white-space:nowrap}
td:nth-child(3){color:#a4afbb}
td:nth-child(4){color:#8b96a3;font-size:13px;white-space:nowrap}
.go{color:#8fb8e8;text-decoration:none;white-space:nowrap}
footer{margin-top:48px;font-size:13px;color:#8b96a3}
footer a{color:inherit}
@media(max-width:700px){header{grid-template-columns:1fr}td:nth-child(3),td:nth-child(4){display:none}}
"""
    body = f"""<div class="w"><header><div><b>tapoh</b><h1>{INTRO}</h1></div><div class="sns">{sns_links()}</div></header>{sec}<footer>{TEA} · © tapoh</footer></div>"""
    return page("darkindex", ["plex"], css, body)


# ---- maru: 丸ゴシック・淡い青・大きな丸み・ピル形・切り抜いた絵のカード(やわらかさの上限の対照) ----
def maru():
    cards = "".join(
        f'<article><img src="img/{w["crop"]}" alt=""><div><span>{w["k"]}</span><h3>{w["t"]}</h3><p>{w["one"]}</p><a href="#">{w["cta"]}</a></div></article>' for w in WORKS[:3])
    css = """
body{background:#eef5fc;color:#2a3442;font:16px/1.85 "Zen Maru Gothic",sans-serif}
.w{max-width:1100px;margin:0 auto;padding:32px max(4vw,20px) 56px}
nav{display:flex;justify-content:space-between;font-weight:700;margin-bottom:64px}
nav a{color:inherit;text-decoration:none;margin-left:20px}
.hero{text-align:center;margin-bottom:56px}
h1{font-size:clamp(24px,3.4vw,34px);font-weight:700;line-height:1.6;margin:0 auto 24px;max-width:20em}
.sns{display:flex;justify-content:center;gap:10px;flex-wrap:wrap}
.sns a{background:#fff;color:#2f6fb2;padding:8px 20px;border-radius:999px;text-decoration:none;font-weight:700;box-shadow:0 4px 14px rgba(47,111,178,.12)}
.cards{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px}
article{background:#fff;border-radius:24px;overflow:hidden;box-shadow:0 8px 28px rgba(47,111,178,.10)}
article img{aspect-ratio:4/3;object-fit:cover}
article div{padding:18px 22px 24px}
article span{font-size:13px;color:#2f6fb2;font-weight:700}
h3{margin:2px 0 4px;font-size:20px}
article p{margin:0 0 16px;font-size:15px;color:#55606e}
article a{display:inline-block;background:#5b9be0;color:#fff;padding:9px 20px;border-radius:999px;text-decoration:none;font-weight:700}
footer{text-align:center;margin-top:48px;font-size:13px;color:#6b7684}
footer a{color:inherit}
@media(max-width:700px){.cards{grid-template-columns:1fr}}
"""
    body = f"""<div class="w"><nav><span>tapoh</span><span><a href="#">作品</a><a href="#">About</a></span></nav>
<section class="hero"><h1>{INTRO}</h1><div class="sns">{sns_links()}</div></section><div class="cards">{cards}</div><footer>{TEA} · © tapoh</footer></div>"""
    return page("maru", ["maru"], css, body)


# ---- mist: 04 の第一候補「霧と墨」・人が主役・淡い青灰・くすんだ青・1 つ大+一覧・小さな丸み ----
def mist():
    rows = "".join(f'<li><a href="#">{w["t"]}</a><span>{w["one"]}</span></li>' for w in WORKS[1:6])
    w = WORKS[0]
    css = """
body{background:#f6f8fa;color:#1b2430;font:16px/1.8 "Zen Kaku Gothic New",sans-serif;letter-spacing:.02em}
a{color:#3a5f8a}
.w{max-width:1040px;margin:0 auto;padding:36px max(4vw,20px) 56px}
nav{display:flex;justify-content:space-between;margin-bottom:72px;font-size:15px}
nav a{color:inherit;text-decoration:none;margin-left:20px}
h1{font-size:clamp(26px,3.6vw,38px);font-weight:400;line-height:1.55;margin:0 0 18px;max-width:20em;font-feature-settings:"palt";letter-spacing:0}
.sns{display:flex;gap:18px;margin-bottom:72px;font-size:15px}
.feat{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:40px;align-items:center;background:#eaeff4;border-radius:6px;padding:28px;margin-bottom:40px}
.feat img{border-radius:4px}
.feat h2{font-size:26px;font-weight:500;margin:0 0 6px}
.feat p{margin:0 0 20px;color:#4a5564}
.btn{display:inline-block;background:#3a5f8a;color:#fff;padding:10px 20px;border-radius:4px;text-decoration:none}
ul{list-style:none;padding:0;margin:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:4px 40px}
li{padding:12px 0;border-bottom:1px solid #dde3ea}
li a{font-weight:500;margin-right:12px}
li span{font-size:14px;color:#5b6573}
footer{margin-top:56px;font-size:13px;color:#6b7684}
footer a{color:inherit}
@media(max-width:700px){.feat,ul{grid-template-columns:1fr}}
"""
    body = f"""<div class="w"><nav><span>tapoh</span><span><a href="#">作品</a><a href="#">About</a></span></nav>
<h1>{INTRO}</h1><div class="sns">{sns_links()}</div>
<section class="feat"><img src="img/{w['thumb']}" alt=""><div><h2>{w['t']}</h2><p>{w['one']}</p><a class="btn" href="#">{w['cta']}</a></div></section>
<ul>{rows}</ul><footer>{TEA} · © tapoh</footer></div>"""
    return page("mist", ["zenkaku"], css, body)


TILES = dict(quiet=quiet, bluefield=bluefield, workhero=workhero, drawn=drawn, darkindex=darkindex, maru=maru, mist=mist)

if __name__ == "__main__":
    for name, f in TILES.items():
        (OUT / f"{name}.html").write_text(f())
    print("wrote", ", ".join(TILES))
