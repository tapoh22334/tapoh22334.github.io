#!/usr/bin/env python3
"""tapoh.net の見本(スタイルタイル)を生成する。2 回目の選別用。

1 回目(gen.py)は作品を確かめずに作った。2 回目は _design/works/ の記録と作者の回答を前提にする。
- 絵は作者の手描きだけを使う(鳩・紫の鳥・ひよこ・ビーバー)。ずんだもんの画像と Makyo の爆発の絵は使わない。
- 作品は 10 件。マーブルランの 2 本は別の作品で、画像を使わず題と「動画」の印で示す。
出力は _design/tiles/r2-<name>.html。画像は img2/ を参照する。
"""
from pathlib import Path

OUT = Path(__file__).parent
INTRO = "時刻を声で知らせるアプリや、ビーバーになって読み合う対戦ゲームを作っている。"
APPBLUE = "#1565C0"  # 鳩時計時報の設定画面の主色(hatodokei docs/design/settings-screen.md)

W = [
    dict(t="鳩時計時報", k="アプリ", one="毎時、つくよみちゃんたちが時刻を読み上げる。声は 36 種類から選べる。", cta="Microsoft Store で入手", art="hato.png", ui="hato-ui.png", tint="#e6f6df", plat="Windows・macOS"),
    dict(t="マキョウ", k="ゲーム", one="ビーバーになり、2〜4 人で同時にコマンドを選ぶ。最後まで残った人が勝つ。", cta="ブラウザで遊ぶ", art="beaver.png", ui="makyo-charge.png", tint="#ffe6c2", plat="ブラウザ"),
    dict(t="sstimer", k="アプリ", one="スライダーを引くと、時間の設定と開始が同時に済むタイマー。", cta="BOOTH で入手", art="chick.png", ui="sstimer-ui.jpg", tint="#eef7cf", plat="Windows"),
    dict(t="ついよみ", k="アプリ", one="タイムラインを、音声合成ソフトの声で読み上げる。", cta="BOOTH を見る", art="tuiyomi-bird.png", ui="tuiyomi-ui.jpg", tint="#e0f5fd", plat="Windows", note="現在は利用できない"),
    dict(t="ミニポモ", k="アプリ", one="作業と休憩の区切りを、声で知らせるポモドーロタイマー。", cta="BOOTH で入手", art=None, ui="minipomo-ui.jpg", tint="#fde4e0", plat="Windows"),
    dict(t="ゾンビvsずんだもん", k="動画", one="ずんだもんの球がゾンビの球から逃げる、2D の物理シミュレーション。", cta="動画を見る", art=None, ui=None, plat="YouTube"),
    dict(t="ずんだもん大戦争", k="動画", one="ずんだもんの球が戦う、2D の物理シミュレーション。", cta="動画を見る", art=None, ui=None, plat="YouTube"),
    dict(t="競馬の勝率予測", k="研究", one="走破タイムの分布を予測し、各馬の勝率を計算する。", cta="読む", art=None, ui="uma.png", plat="記事"),
    dict(t="手書き風に描く AI", k="研究", one="ペイントソフトの操作を強化学習で習得し、画像を一筆で描き直す。", cta="読む", art=None, ui="jbdrawer.svg", plat="記事"),
    dict(t="vvcore", k="ライブラリ", one="VOICEVOX CORE を Rust から呼び出すライブラリ。", cta="crates.io", art=None, ui=None, plat="Rust"),
]
CAST = [w for w in W if w["art"]]
REST = [w for w in W if not w["art"]]
FONTS = {
    "zenkaku": "Zen+Kaku+Gothic+New:wght@400;500;700",
    "plex": "IBM+Plex+Sans+JP:wght@400;500;700",
    "mplus": "M+PLUS+2:wght@400;600;800",
    "maru": "Zen+Maru+Gothic:wght@500;700",
}
HOUR_JS = """<script>for(const e of document.querySelectorAll('[data-hour]'))e.textContent=new Date().getHours();</script>"""


def page(title, fonts, css, body, script=""):
    fam = "&".join("family=" + FONTS[f] for f in fonts)
    return f"""<!doctype html>
<html lang="ja"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title><link rel="stylesheet" href="https://fonts.googleapis.com/css2?{fam}&display=swap">
<style>*{{box-sizing:border-box;min-width:0}}body{{margin:0}}img{{max-width:100%;display:block}}{css}</style></head>
<body>{body}{script}</body></html>
"""


def note(w):
    return f'<span class="note">{w["note"]}</span>' if w.get("note") else ""


# ---- cast:作者の絵を登場人物として 1 本の線の上に並べる。白地・文字の一覧・リンクはアプリの青 ----
def cast():
    figs = "".join(f'<a class="fig" href="#"><img src="img2/{w["art"]}" alt=""><span>{w["t"]}</span></a>' for w in CAST)
    rows = "".join(f'<li><a class="t" href="#">{w["t"]}</a>{note(w)}<p>{w["one"]}</p><span class="k">{w["k"]}</span></li>' for w in W)
    css = f"""
body{{background:#fff;color:#1d2125;font:16px/1.85 "Zen Kaku Gothic New",sans-serif}}
a{{color:{APPBLUE}}}
.w{{max-width:880px;margin:0 auto;padding:56px 24px 64px}}
.name{{font-weight:700;font-size:17px;margin:0 0 36px;letter-spacing:.04em}}
.stage{{display:flex;align-items:flex-end;gap:clamp(8px,3vw,40px);border-bottom:2.5px solid #1d2125;padding:0 8px;margin-bottom:10px}}
.fig{{display:flex;flex-direction:column;align-items:center;text-decoration:none;flex:1}}
.fig img{{height:clamp(72px,15vw,150px);width:auto;margin-bottom:-3px}}
.fig span{{display:none}}
.labels{{display:flex;gap:clamp(8px,3vw,40px);padding:0 8px;margin-bottom:48px}}
.labels a{{flex:1;text-align:center;font-size:13px;color:#5a6169;text-decoration:none}}
h1{{font-size:clamp(21px,2.6vw,27px);font-weight:400;line-height:1.65;margin:0 0 16px;font-feature-settings:"palt"}}
.me{{color:#5a6169;margin:0 0 56px}}
h2{{font-size:13px;font-weight:500;color:#5a6169;margin:0 0 6px}}
ul{{list-style:none;margin:0;padding:0;border-top:1px solid #dfe2e5}}
li{{display:grid;grid-template-columns:180px 1fr 80px;gap:4px 20px;align-items:baseline;padding:14px 0;border-bottom:1px solid #dfe2e5}}
li p{{margin:0;font-size:14px;color:#5a6169;line-height:1.6}}
.t{{font-weight:500;text-decoration:none;color:#1d2125}}
.k{{font-size:13px;color:#8a9097;text-align:right}}
.note{{font-size:12px;color:#8a9097;grid-column:1;grid-row:2}}
footer{{font-size:13px;color:#8a9097;margin-top:64px}} footer a{{color:inherit}}
@media(max-width:640px){{li{{grid-template-columns:1fr auto}}li p{{grid-column:1/-1}}.note{{grid-row:auto}}}}
"""
    labels = "".join(f'<a href="#">{w["t"]}</a>' for w in CAST)
    body = f"""<div class="w"><p class="name">tapoh</p>
<div class="stage">{figs}</div><div class="labels">{labels}</div>
<h1>{INTRO}</h1>
<p class="me">新しい作品は <a href="#">X</a> と <a href="#">YouTube</a> で知らせている。コードは <a href="#">GitHub</a>、アプリは <a href="#">BOOTH</a> に置いている。</p>
<h2>作品</h2><ul>{rows}</ul>
<footer><a href="#">Tea / Simulation</a>(アプリと映像の活動)<br>© tapoh</footer></div>"""
    return page("cast", ["zenkaku"], css, body)


# ---- ink:絵の太い黒の輪郭線をサイトの線にする。作品ごとに絵の色の地。塗りのボタンも同じ線で囲む ----
def ink():
    cards = "".join(f"""<article class="card" style="--tint:{w['tint']}"><img class="art" src="img2/{w['art']}" alt="">
<div class="txt"><p class="k">{w['k']} ・ {w['plat']}</p><h3>{w['t']}</h3><p>{w['one']}</p>{note(w)}<a class="btn" href="#">{w['cta']}</a></div></article>""" for w in CAST)
    rows = "".join(f'<li><a href="#">{w["t"]}</a><span>{w["k"]}</span></li>' for w in REST)
    css = f"""
body{{background:#fff;color:#161616;font:16px/1.8 "M PLUS 2",sans-serif}}
.w{{max-width:1080px;margin:0 auto;padding:48px 24px 64px}}
.name{{font-weight:800;font-size:18px;margin:0 0 40px}}
h1{{font-size:clamp(28px,4.4vw,48px);font-weight:800;line-height:1.4;margin:0 0 20px;max-width:18em;font-feature-settings:"palt"}}
.me{{margin:0 0 72px;font-size:16px}} .me a{{color:#161616;text-decoration-thickness:2px;text-underline-offset:4px}}
.cards{{display:grid;grid-template-columns:repeat(2,1fr);gap:56px 28px;margin-bottom:56px}}
.card{{position:relative;background:var(--tint);border:2.5px solid #161616;border-radius:14px;padding:24px 24px 24px 40%;min-height:230px}}
.art{{position:absolute;left:12px;bottom:12px;width:34%;height:auto;max-height:118%;object-fit:contain}}
.card h3{{margin:0 0 6px;font-size:24px;font-weight:800}} .card p{{margin:0 0 14px;font-size:14px;line-height:1.7}}
.k{{font-size:12px!important;font-weight:600;margin:0 0 4px!important}}
.note{{display:block;font-size:12px;margin:-8px 0 12px}}
.btn{{display:inline-block;background:{APPBLUE};color:#fff;border:2.5px solid #161616;border-radius:10px;padding:6px 16px;font-weight:600;font-size:14px;text-decoration:none}}
h2{{font-size:18px;font-weight:800;margin:0 0 12px}}
ul{{list-style:none;margin:0;padding:0;border:2.5px solid #161616;border-radius:14px}}
li{{display:flex;justify-content:space-between;padding:14px 20px;border-bottom:1.5px solid #161616}} li:last-child{{border:0}}
li a{{color:#161616;font-weight:600}} li span{{font-size:13px}}
footer{{font-size:13px;margin-top:56px}} footer a{{color:inherit}}
@media(max-width:720px){{.cards{{grid-template-columns:1fr}}.card{{padding:20px 18px 20px 116px}}.art{{width:96px;left:10px}}}}
"""
    body = f"""<div class="w"><p class="name">tapoh</p>
<h1>{INTRO}</h1>
<p class="me">新しい作品は <a href="#">X</a> と <a href="#">YouTube</a> で知らせている。<a href="#">GitHub</a> ・ <a href="#">BOOTH</a></p>
<div class="cards">{cards}</div>
<h2>ほかの作品</h2><ul>{rows}</ul>
<footer><a href="#">Tea / Simulation</a>(アプリと映像の活動) © tapoh</footer></div>"""
    return page("ink", ["mplus"], css, body)


# ---- appblue:アプリの画面の青と部品をサイトに延ばす。実画面が主役、絵は窓の縁に小さく ----
def appblue():
    wins = "".join(f"""<article class="win"><div class="bar"><span>{w['t']}</span></div>
<div class="shot"><img src="img2/{w['ui']}" alt="">{f'<img class="pet" src="img2/{w["art"]}" alt="">' if w['art'] else ''}</div>
<div class="txt"><p>{w['one']}</p>{note(w)}<a class="btn" href="#">{w['cta']}</a></div></article>""" for w in W if w["ui"] and w["k"] in ("アプリ", "ゲーム"))
    rows = "".join(f'<li><a href="#">{w["t"]}</a><span>{w["one"]}</span></li>' for w in W if not (w["ui"] and w["k"] in ("アプリ", "ゲーム")))
    css = f"""
body{{background:#f5f6f8;color:#1c2024;font:15px/1.8 "IBM Plex Sans JP",sans-serif}}
header{{background:{APPBLUE};color:#fff}}
.hw{{max-width:1080px;margin:0 auto;padding:44px 24px 40px}}
.name{{font-weight:700;margin:0 0 20px;font-size:16px}}
h1{{font-size:clamp(22px,3vw,32px);font-weight:500;line-height:1.6;margin:0 0 12px;max-width:22em}}
.me{{margin:0;opacity:.9}} .me a{{color:#fff}}
.w{{max-width:1080px;margin:0 auto;padding:40px 24px 64px}}
.wins{{display:grid;grid-template-columns:repeat(3,1fr);gap:24px;margin-bottom:48px}}
.win{{background:#fff;border:1px solid #d5d9de;border-radius:4px;overflow:hidden}}
.bar{{background:{APPBLUE};color:#fff;font-size:12px;padding:4px 10px}}
.shot{{position:relative;height:180px;background:#eef0f3;overflow:visible}}
.shot img:first-child{{width:100%;height:100%;object-fit:cover;object-position:top}}
.pet{{position:absolute;right:8px;bottom:-18px;height:84px;width:auto}}
.txt{{padding:24px 16px 16px}} .txt p{{margin:0 0 12px;font-size:14px}}
.note{{display:block;font-size:12px;color:#6b737b;margin:-8px 0 10px}}
.btn{{display:inline-block;background:{APPBLUE};color:#fff;border-radius:4px;padding:6px 14px;font-size:13px;font-weight:500;text-decoration:none}}
h2{{font-size:14px;font-weight:700;margin:0 0 8px}}
ul{{list-style:none;margin:0;padding:0;background:#fff;border:1px solid #d5d9de;border-radius:4px}}
li{{display:grid;grid-template-columns:200px 1fr;gap:16px;padding:12px 16px;border-bottom:1px solid #e6e9ec;font-size:14px}} li:last-child{{border:0}}
li a{{color:{APPBLUE};font-weight:500}} li span{{color:#5d656d}}
footer{{font-size:13px;color:#6b737b;margin-top:48px}} footer a{{color:inherit}}
@media(max-width:900px){{.wins{{grid-template-columns:1fr 1fr}}}}
@media(max-width:600px){{.wins{{grid-template-columns:1fr}}li{{grid-template-columns:1fr}}}}
"""
    body = f"""<header><div class="hw"><p class="name">tapoh</p><h1>{INTRO}</h1>
<p class="me"><a href="#">X</a> ・ <a href="#">YouTube</a> ・ <a href="#">GitHub</a> ・ <a href="#">BOOTH</a></p></div></header>
<div class="w"><div class="wins">{wins}</div><h2>研究・動画・ライブラリ</h2><ul>{rows}</ul>
<footer><a href="#">Tea / Simulation</a>(アプリと映像の活動) © tapoh</footer></div>"""
    return page("appblue", ["plex"], css, body)


# ---- quiet:文字の一覧と、絵の小さな切り抜き。墨の青は文字だけ。導線は矢印の文字リンク ----
def quiet():
    def icon(w):
        return f'<img src="img2/{w["art"]}" alt="">' if w["art"] else '<i></i>'
    rows = "".join(f'<li>{icon(w)}<div><a class="t" href="#">{w["t"]}</a>{note(w)}<p>{w["one"]}</p></div><span class="k">{w["k"]}</span></li>' for w in W)
    css = """
body{background:#fff;color:#22262b;font:16px/1.85 "Zen Kaku Gothic New",sans-serif}
a{color:#1f3f6b}
.w{max-width:680px;margin:0 auto;padding:72px 20px 56px}
.name{font-size:15px;font-weight:500;margin:0 0 40px;letter-spacing:.04em}
h1{font-size:clamp(21px,3vw,26px);font-weight:400;line-height:1.65;margin:0 0 20px;font-feature-settings:"palt"}
.me{color:#5b616a;margin:0 0 56px}
h2{font-size:13px;font-weight:500;color:#5b616a;margin:0 0 8px}
ul{list-style:none;margin:0 0 40px;padding:0;border-top:1px solid #e6e8eb}
li{display:grid;grid-template-columns:48px 1fr auto;gap:16px;align-items:center;padding:14px 0;border-bottom:1px solid #e6e8eb}
li img{width:48px;height:48px;object-fit:contain} li i{width:48px}
li p{margin:0;font-size:14px;color:#5b616a;line-height:1.6}
.t{font-weight:500;text-decoration:none;color:#22262b}
.note{font-size:12px;color:#8a9099;margin-left:8px}
.k{font-size:13px;color:#8a9099}
.more{font-size:15px;text-decoration:none}
footer{font-size:13px;color:#8a9099;margin-top:72px} footer a{color:inherit}
"""
    body = f"""<div class="w"><p class="name">tapoh</p>
<h1>{INTRO}</h1>
<p class="me">新しい作品は <a href="#">X</a> と <a href="#">YouTube</a> で知らせている。コードは <a href="#">GitHub</a>、アプリは <a href="#">BOOTH</a> に置いている。</p>
<h2>作品</h2><ul>{rows}</ul>
<a class="more" href="#">作品ごとの説明 →</a>
<footer><a href="#">Tea / Simulation</a>(アプリと映像の活動)<br>© tapoh</footer></div>"""
    return page("quiet", ["zenkaku"], css, body)


# ---- hour:最初の画面で時報の文を言い切る(声の主題を機能で示す)。作品は大小の差をつけて並べる ----
def hour():
    h, m = W[0], W[1]
    rest = "".join(f'<li><a href="#">{w["t"]}</a>{note(w)}<span>{w["k"]}</span></li>' for w in W[2:])
    css = f"""
body{{background:#f7f9fb;color:#1b2026;font:16px/1.85 "Zen Kaku Gothic New",sans-serif}}
a{{color:{APPBLUE}}}
.w{{max-width:1120px;margin:0 auto;padding:40px 28px 64px}}
.top{{display:flex;justify-content:space-between;font-size:14px;margin-bottom:9vh}} .top b{{font-weight:700}}
.hero{{display:grid;grid-template-columns:1.6fr 1fr;align-items:end;gap:24px;margin-bottom:10vh}}
.say{{white-space:nowrap;font-size:clamp(34px,6.2vw,90px);font-weight:400;line-height:1.2;margin:0;letter-spacing:-.01em}}
.cap{{font-size:13px;color:#68717a;margin:16px 0 0}}
.hero img{{width:min(100%,380px);justify-self:end}}
h1{{font-size:clamp(19px,2.2vw,23px);font-weight:400;line-height:1.7;margin:0 0 12px;max-width:26em}}
.me{{color:#5a636c;margin:0 0 72px}}
.big{{display:grid;grid-template-columns:1.5fr 1fr;gap:28px;margin-bottom:40px}}
.big figure{{margin:0}} .big img{{width:100%;aspect-ratio:16/10;object-fit:cover;object-position:top;border-radius:6px;background:#fff;box-shadow:0 0 0 1px #e1e5ea}}
.big h3{{font-size:20px;font-weight:500;margin:14px 0 4px}} .big p{{margin:0 0 6px;font-size:14px;color:#5a636c}}
.go{{font-size:14px;text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:4px}}
ul{{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(4,1fr);gap:0 28px}}
li{{border-top:1px solid #dfe3e8;padding:12px 0;display:flex;justify-content:space-between;gap:8px;font-size:15px}}
li a{{color:#1b2026;text-decoration:none;font-weight:500}} li span{{font-size:12px;color:#8a929b}}
.note{{font-size:11px!important}}
footer{{font-size:13px;color:#8a929b;margin-top:64px}} footer a{{color:inherit}}
@media(max-width:760px){{.hero,.big{{grid-template-columns:1fr}}.hero img{{width:60%}}ul{{grid-template-columns:1fr 1fr}}}}
"""
    body = f"""<div class="w"><div class="top"><b>tapoh</b><span><a href="#">X</a> ・ <a href="#">YouTube</a> ・ <a href="#">GitHub</a></span></div>
<div class="hero"><div><p class="say">いまは <span data-hour>14</span> 時です。</p><p class="cap">鳩時計時報が、毎時この文を読み上げる。</p></div><img src="img2/hato.png" alt=""></div>
<h1>{INTRO}</h1>
<p class="me">新しい作品は X と YouTube で知らせている。</p>
<div class="big"><figure><img src="img2/{h['ui']}" alt=""><h3>{h['t']}</h3><p>{h['one']}</p><a class="go" href="#">{h['cta']}</a></figure>
<figure><img src="img2/{m['ui']}" alt=""><h3>{m['t']}</h3><p>{m['one']}</p><a class="go" href="#">{m['cta']}</a></figure></div>
<ul>{rest}</ul>
<footer><a href="#">Tea / Simulation</a>(アプリと映像の活動) © tapoh</footer></div>"""
    return page("hour", ["zenkaku"], css, body, HOUR_JS)


# ---- bluefield:深い青の面に絵を載せる(絵と強い色面の衝突を、意図して確かめる) ----
def bluefield():
    figs = "".join(f'<img src="img2/{w["art"]}" alt="">' for w in CAST)
    tiles = "".join(f"""<a class="tile" href="#"><div class="pic">{f'<img src="img2/{w["ui"]}" alt="">' if w['ui'] else f'<b>{w["k"]}</b>'}</div><h3>{w['t']}</h3><p>{w['one']}</p>{note(w)}</a>""" for w in W[:6])
    rows = "".join(f'<li><a href="#">{w["t"]}</a><span>{w["k"]}</span></li>' for w in W[6:])
    css = """
body{background:#fff;color:#14202e;font:16px/1.8 "IBM Plex Sans JP",sans-serif}
.field{background:#12345e;color:#fff;position:relative;overflow:hidden}
.fw{max-width:1120px;margin:0 auto;padding:48px 28px 0}
.name{font-weight:700;margin:0 0 56px}
h1{font-size:clamp(26px,4vw,46px);font-weight:400;line-height:1.5;margin:0 0 16px;max-width:17em}
.me{margin:0 0 40px;color:#c9d6e6} .me a{color:#fff}
.figs{display:flex;gap:clamp(8px,3vw,48px);align-items:flex-end;justify-content:flex-end}
.figs img{height:clamp(64px,13vw,150px);width:auto;margin-bottom:-6px}
.w{max-width:1120px;margin:0 auto;padding:56px 28px 64px}
.tiles{display:grid;grid-template-columns:repeat(3,1fr);gap:36px 28px;margin-bottom:40px}
.tile{color:inherit;text-decoration:none}
.pic{aspect-ratio:16/10;background:#eef2f7;border-radius:4px;overflow:hidden;display:grid;place-items:center}
.pic img{width:100%;height:100%;object-fit:cover;object-position:top} .pic b{font-weight:500;color:#12345e}
.tile h3{font-size:18px;font-weight:500;margin:12px 0 2px} .tile p{margin:0;font-size:14px;color:#55606c}
.note{font-size:12px;color:#8a95a1}
ul{list-style:none;margin:0;padding:0;border-top:1px solid #dde3ea}
li{display:flex;justify-content:space-between;padding:12px 0;border-bottom:1px solid #dde3ea}
li a{color:#12345e;font-weight:500} li span{font-size:13px;color:#7b8794}
footer{font-size:13px;color:#7b8794;margin-top:56px} footer a{color:inherit}
@media(max-width:800px){.tiles{grid-template-columns:1fr 1fr}}
@media(max-width:520px){.tiles{grid-template-columns:1fr}}
"""
    body = f"""<section class="field"><div class="fw"><p class="name">tapoh</p><h1>{INTRO}</h1>
<p class="me">新しい作品は <a href="#">X</a> と <a href="#">YouTube</a> で知らせている。</p><div class="figs">{figs}</div></div></section>
<div class="w"><div class="tiles">{tiles}</div><ul>{rows}</ul>
<footer><a href="#">Tea / Simulation</a>(アプリと映像の活動) © tapoh</footer></div>"""
    return page("bluefield", ["plex"], css, body)


# ---- maru:丸ゴシック・大きな丸み・影・ピル形の塗り(やわらかさの上限の対照) ----
def maru():
    cards = "".join(f"""<article class="card"><div class="pic">{f'<img src="img2/{w["art"]}" alt="">' if w['art'] else f'<b>{w["k"]}</b>'}</div>
<h3>{w['t']}</h3><p>{w['one']}</p>{note(w)}<a class="btn" href="#">{w['cta']}</a></article>""" for w in W[:6])
    css = """
body{background:#eef5fc;color:#22303f;font:16px/1.8 "Zen Maru Gothic",sans-serif}
.w{max-width:1040px;margin:0 auto;padding:56px 24px 64px;text-align:center}
.name{font-weight:700;font-size:20px;margin:0 0 24px}
h1{font-size:clamp(22px,3vw,30px);font-weight:700;line-height:1.6;margin:0 auto 16px;max-width:20em}
.sns{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-bottom:56px}
.sns a{background:#fff;border-radius:999px;padding:6px 18px;color:#3b82f6;text-decoration:none;box-shadow:0 4px 14px rgba(59,130,246,.15)}
.cards{display:grid;grid-template-columns:repeat(3,1fr);gap:24px;text-align:left}
.card{background:#fff;border-radius:24px;padding:20px;box-shadow:0 10px 30px rgba(30,60,120,.10)}
.pic{height:150px;border-radius:18px;background:#f3f8fd;display:grid;place-items:center;margin-bottom:12px}
.pic img{max-height:130px;width:auto} .pic b{color:#3b82f6}
.card h3{margin:0 0 4px;font-size:19px} .card p{margin:0 0 14px;font-size:14px;color:#5a6878}
.note{display:block;font-size:12px;color:#8a97a5;margin:-8px 0 10px}
.btn{display:inline-block;background:#3b82f6;color:#fff;border-radius:999px;padding:8px 20px;font-weight:700;font-size:14px;text-decoration:none}
footer{font-size:13px;color:#8a97a5;margin-top:56px} footer a{color:inherit}
@media(max-width:800px){.cards{grid-template-columns:1fr 1fr}} @media(max-width:520px){.cards{grid-template-columns:1fr}}
"""
    body = f"""<div class="w"><p class="name">tapoh</p><h1>{INTRO}</h1>
<div class="sns"><a href="#">X</a><a href="#">YouTube</a><a href="#">GitHub</a><a href="#">BOOTH</a></div>
<div class="cards">{cards}</div>
<footer><a href="#">Tea / Simulation</a>(アプリと映像の活動) © tapoh</footer></div>"""
    return page("maru", ["maru"], css, body)


if __name__ == "__main__":
    for f in (cast, ink, appblue, quiet, hour, bluefield, maru):
        (OUT / f"r2-{f.__name__}.html").write_text(f(), encoding="utf-8")
        print("wrote", f"r2-{f.__name__}.html")
