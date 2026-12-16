#!/usr/bin/env python3
"""DESIGN.md のトークンをワイヤーフレームの主要な画面に当てた見本を作る。

出力:index.html(トップ)・hatodokei.html・makyo.html・vvcore.html・type.html(書体の比較)。
文言の正本は ../ux-motivate/design.md と ../ux-learn/sequence.md で、画面の文は「です・ます」に替えてある。
使い方:python3 gen.py(このディレクトリで)
"""
from pathlib import Path

HERE = Path(__file__).parent
FONTS = ('<link rel="preconnect" href="https://fonts.googleapis.com">'
         '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>'
         '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Zen+Kaku+Gothic+New:wght@400;500;700&display=swap">')
X, YT, GH, TS = ("https://twitter.com/tapoh22334", "https://www.youtube.com/@tapoh",
                 "https://github.com/tapoh22334", "https://www.youtube.com/@teasimulation")

STATE = '<span class="state">現在は利用できない</span>'

CAST = [("hato.png", "鳩時計時報", "hatodokei.html", 496, 424),
        ("beaver.png", "マキョウ", "makyo.html", 844, 1001),
        ("chick.png", "sstimer", "#", 460, 535),
        ("tuiyomi-bird.png", "ついよみ", "#", 504, 627)]

LIST = [("鳩時計時報", "アプリ", "毎正時に、つくよみちゃんなどの合成音声の声で時刻を読み上げる時報アプリ", "hatodokei.html", False),
        ("マキョウ", "ゲーム", "ビーバーになり、2〜4 人が同時にコマンドを選んで読み合う対戦ゲーム", "makyo.html", False),
        ("sstimer", "アプリ", "スライダーを引くと、時間の設定と開始が同時に済むタイマー", "#", False),
        ("ミニポモ", "アプリ", "25 分の作業と 5 分の休憩の区切りを、声でも知らせる小さなタイマー", "#", False),
        ("ゾンビvsずんだもん", "動画", "ずんだもんの球がゾンビの球から逃げる、2D の物理シミュレーションの動画", "#", False),
        ("ずんだもん大戦争", "動画", "ずんだもんの球が戦う、2D の物理シミュレーションの動画", "#", False),
        ("競馬の勝率予測", "研究", "各馬のゴールまでの時間を 1 つの値でなく広がりとして予測し、そこから勝率を出す研究", "#", False),
        ("手書き風に描く AI", "研究", "ペイントソフトの操作を試行錯誤で覚えさせ、単純な図形を線で描き直させる AI", "#", False),
        ("vvcore", "ライブラリ", "Rust から VOICEVOX の音声合成を呼び出す、非公式のライブラリ", "vvcore.html", False),
        ("ついよみ", "アプリ", "X(旧 Twitter)のタイムラインを、音声合成ソフトの声で読み上げるアプリ", "#", True)]


def page(title, body, extra_head=""):
    return f"""<!doctype html>
<html lang="ja"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title>{FONTS}{extra_head}<link rel="stylesheet" href="tokens.css"></head>
<body><div class="wrap">
<header class="head"><a class="site" href="index.html">tapoh</a></header>
{body}
<footer class="foot"><a href="{TS}">Tea / Simulation を YouTube で見る</a></footer>
</div></body></html>
"""


def stage():
    """絵と作品名を 1 つのリンクにする(ux/ia.md)。地面の線は .stage の背景で引く。"""
    figs = "".join(f'<a class="fig" href="{h}"><img src="img/{f}" alt="" width="{w}" height="{hh}"><span>{t}</span></a>'
                   for f, t, h, w, hh in CAST)
    return f'<div class="stage">{figs}</div>'


def top():
    rows = "".join(
        f'<li><p class="name"><a href="{h}">{t}</a><span class="kind">{k}</span>{STATE if off else ""}</p>'
        f'<p class="one">{one}</p></li>'
        for t, k, one, h, off in LIST)
    body = f"""{stage()}
<section class="intro measure">
<p>tapoh は、身近な道具や遊びに、ひとつ仕掛けを入れたものを作っています。</p>
<p>新しい作品ができると <a class="go" href="{X}">X</a> で知らせ、動画は <a class="go" href="{YT}">YouTube</a> に載せています。</p>
</section>
<section class="works" id="works"><h2 class="heading">作品</h2><ul class="list">{rows}</ul></section>"""
    return page("tapoh", body)


def tail(repo):
    src = f'<p><a class="go" href="{repo}">GitHub でソースコードを見る</a></p>' if repo else ""
    return f"""<section class="tail measure">
<p>作者の tapoh は、新しい作品ができると <a class="go" href="{X}">X</a> で知らせ、動画は <a class="go" href="{YT}">YouTube</a> に載せています。</p>
{src}<p><a class="go" href="index.html">tapoh の作品の一覧を見る</a></p>
</section>"""


def hatodokei():
    body = f"""<div class="work-top">
<div>
<h1 class="title">鳩時計時報</h1>
<p class="lede measure">毎正時に、つくよみちゃんなどの合成音声の声で時刻を読み上げる時報アプリ。</p>
<ul class="get">
<li><a class="go" href="https://www.microsoft.com/store/apps/9N65C3J2BSMD">Microsoft Store で入手</a><span class="env">Windows・無料</span></li>
<li><a class="go" href="https://tapoh.booth.pm/items/4187459">BOOTH で入手</a><span class="env">Windows・Mac(Apple シリコン)・無料</span></li>
</ul>
<p class="note measure">BOOTH には、中身が同じで、300 円で作者を応援できる版もあります。</p>
</div>
<figure class="shot"><img src="img/hatodokei-ui-1.png" alt="鳩時計時報の設定画面。0 時から 23 時までの行が並ぶ" width="1081" height="766">
<figcaption>設定の画面。時刻ごとに、声と音量を選べます。</figcaption></figure>
</div>
<section class="body measure">
<p>起動するとタスクトレイに入り、正時ごとに時刻を読み上げます。設定は 0 時から 23 時までの 24 行の表で、時刻ごとに声と音量を変えられます。</p>
<h2 class="heading">機能</h2>
<ul><li>特定の時刻だけ鳴らさない</li><li>声をまとめて変える・ランダムにする</li><li>自分の音声ファイル(ogg・mp3・wav・flac)を使う</li></ul>
</section>
{tail("https://github.com/tapoh22334/hatodokei")}"""
    return page("鳩時計時報 — tapoh", body)


def makyo():
    body = f"""<div class="work-top">
<div>
<h1 class="title">マキョウ</h1>
<p class="lede measure">ビーバーになり、2〜4 人が同時にコマンドを選んで読み合う対戦ゲームです。最後まで生き残った人が勝ちます。</p>
<ul class="get">
<li><a class="go" href="https://makyo.tapoh.net/">ブラウザで遊ぶ</a><span class="env">登録不要・無料・2〜4 人・1 回 5 分ほど</span></li>
</ul>
</div>
<figure class="shot"><img src="img/makyo-play-top.png" alt="マキョウの対戦の画面の上半分" width="826" height="612">
<figcaption>上に 4 人の体力(HP)とエナジー(EN)、下に盤面のエリアがあります。</figcaption></figure>
</div>
<section class="body measure">
<p>西暦200X年、世界は森に包まれた。文明は崩壊し知恵を持ったビーバーたちだけが生き残った。そんな彼らの唯一の希望、それが伝説のニンジン。</p>
<h2 class="heading">遊び方</h2>
<ol><li>ルームを作ります。</li><li>ほかの人は、招待のリンクかルームの番号で入ります。</li>
<li>毎ターン、移動と、チャージ(エナジーを 1 ためる)・攻撃・防御のコマンドを選びます。選べる時間には制限があります。</li>
<li>全員のコマンドが同時に処理され、結果が演出で流れます。</li></ol>
</section>
{tail(None)}"""
    return page("マキョウ — tapoh", body)


CODE = """use std::io::Write;
use vvcore::*;

fn main() {
    let dir = std::ffi::CString::new("open_jtalk_dic_utf_8-1.11").unwrap();
    let vvc = VoicevoxCore::new_from_options(AccelerationMode::Auto, 0, true, dir.as_c_str()).unwrap();

    let text: &str = "こんにちは";
    let speaker: u32 = 1;
    let wav = vvc.tts_simple(text, speaker).unwrap();

    let mut file = std::fs::File::create("audio.wav").unwrap();
    file.write_all(&wav.as_slice()).unwrap();
}"""


def vvcore():
    body = f"""<div class="work-top">
<div>
<h1 class="title">vvcore</h1>
<p class="lede measure">Rust から VOICEVOX CORE を呼び出すための、非公式のライブラリ。</p>
<ul class="get"><li><a class="go" href="https://crates.io/crates/vvcore">crates.io で見る</a><span class="env">Rust・MIT</span></li></ul>
<p class="note measure">VOICEVOX CORE は、無料の音声合成ソフト VOICEVOX の音声合成の部分を、ほかのプログラムから呼び出せるようにしたライブラリです。vvcore は、その初期化と解放を Rust の型で包み、高い水準の API で呼び出せるようにします。</p>
</div>
<figure class="shot"><pre><code>{CODE.replace('&', '&amp;').replace('<', '&lt;')}</code></pre>
<figcaption>README の例。文字列「こんにちは」から WAV を作り、audio.wav に書き出します。</figcaption></figure>
</div>
<section class="body measure">
<h2 class="heading">使うときの注意</h2>
<p>テストは単一のスレッドでしか実行できません。</p>
</section>
{tail("https://github.com/tapoh22334/voicevox-core-rs")}"""
    return page("vvcore — tapoh", body)


def type_compare():
    """Zen Kaku Gothic New と、図録の案の書体(Noto Serif JP)を同じ画面で比べる。"""
    serif = ('<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Serif+JP:wght@400;500;700&display=swap">'
             '<style>.cols{display:grid;gap:56px}@media(min-width:1024px){.cols{grid-template-columns:1fr 1fr}}'
             '.serif{--font-text:"Noto Serif JP",serif;font-family:var(--font-text)}.serif .title,.serif .heading{font-weight:500}'
             '.cap{font-size:13px;color:var(--c-muted);margin-bottom:16px}.cols .list li{grid-template-columns:1fr;row-gap:4px}'
             '.nums{margin-top:24px}</style>')

    def col(cls, cap):
        rows = "".join(f'<li><p class="name"><a href="#">{t}</a><span class="kind">{k}</span></p><p class="one">{one}</p></li>'
                       for t, k, one, h, off in LIST[:3])
        return f"""<div class="{cls}"><p class="cap">{cap}</p>{stage()}
<section class="intro"><p>tapoh は、身近な道具や遊びに、ひとつ仕掛けを入れたものを作っています。</p>
<p>新しい作品ができると <a class="go" href="#">X</a> で知らせ、動画は <a class="go" href="#">YouTube</a> に載せています。</p></section>
<section class="works"><h2 class="heading">作品</h2><ul class="list">{rows}</ul></section>
<section class="works"><h1 class="title">鳩時計時報</h1>
<ul class="get"><li><a class="go" href="#">Microsoft Store で入手</a><span class="env">Windows・無料</span></li>
<li><a class="go" href="#">BOOTH で入手</a><span class="env">Windows・Mac(Apple シリコン)・無料</span></li></ul>
<p class="note">BOOTH には、中身が同じで、300 円で作者を応援できる版もあります。</p>
<p class="nums small">0 時から 23 時 / 2〜4 人 / 25 分・5 分・20 分 / 2010 年 7〜8 月 / Rust・VOICEVOX・GitHub</p></section></div>"""

    body = f"""<div class="cols">{col("", "A. Zen Kaku Gothic New(和文と欧文と数字を 1 系統で組む。採用)")}
{col("serif", "B. Noto Serif JP(teasimulation-site の「図録」の案の書体。比較のため)")}</div>"""
    return page("書体の比較 — tapoh", body, serif)


if __name__ == "__main__":
    for name, fn in [("index", top), ("hatodokei", hatodokei), ("makyo", makyo), ("vvcore", vvcore), ("type", type_compare)]:
        (HERE / f"{name}.html").write_text(fn(), encoding="utf-8")
        print("wrote", name)
