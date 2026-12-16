# tapoh.net のワイヤーフレーム 9 枚と、経路・情報設計(2026-12-16)

2 人が独立に評価した。1 人はこのセッション、もう 1 人は設計の文書を見ていない別のサブエージェントである。サブエージェントは、Nielsen の 10 のヒューリスティクスと、代表の課題 3 つ(① X のプロフィールから来て作者をフォローする ② 検索で sstimer のページに来て入手する ③ 旧 URL /works/ から来て鳩時計時報を入手する)の認知的ウォークスルーで点検した。
どちらも LLM による評価であり、人による課題の試験はしていない(R-USE-21)。課題の成功率と時間は、公開後に依頼者の観察で確かめる。
各指摘の末尾に、直したかどうかを書く。

## Anti-Pattern Verdict

Minor Issues。等分のカード・塗りのボタン・全ページのメニューは使っていない。状態の印の枠が、小さなボタンに見える形になっていた(下の指摘 7。直した)。

## Priority Issues

### Critical (blocks core task completion or violates regulations)

なし。3 つの課題のどれも、完了が不可能にはならない。

### Major (significant friction, potential user harm)

**トップの SNS の文が、本文より弱く、読み流される**

- **What happens:** トップの自己紹介の直下の「新しい作品は X と YouTube で知らせている。」が、自己紹介より小さく薄い灰色だった(scr-top-pc・scr-top-m)。
- **Why it matters:** X のプロフィールから来た人が、フォローへの唯一の導線を読み流す。
- **Breaks:** Aesthetic and minimalist design(視覚の階層)
- **Change:** SNS の文を自己紹介と同じ濃さの本文にし、リンクだけを差し色で示す。文言は vf-motivate で決める。
- 対処:直した。文の濃さを本文にそろえた。「フォローすると届く」のような呼びかけを足す案は、CONF-004(動機を煽らない)に当たるかを vf-motivate で判定する。

**/works/ の鳩時計時報の行に、入手先が 1 つしかない**

- **What happens:** /works/ の鳩時計時報の行は「Microsoft Store で入手」だけで、作品のページにある BOOTH のリンクがなかった(scr-works-pc)。
- **Why it matters:** BOOTH の説明から旧 URL で来た Mac の人が、行を見ても入手先を選べない。
- **Breaks:** Consistency and standards、Error prevention
- **Change:** まとめのページの行にも、作品のページと同じ数の入手先を、動作環境とともに置く。
- 対処:直した。

**入手先が 2 つある作品で、どちらが自分向けかが分からない**

- **What happens:** 鳩時計時報の 2 つの入手先が 1 行に並び、動作環境はその下の別の行にまとめて書かれていた(scr-hato-pc・scr-hato-m)。
- **Why it matters:** Mac の人が、押してから Microsoft Store が Windows 専用だと知る。
- **Breaks:** Error prevention、Recognition rather than recall
- **Change:** 入手先を 1 行に 1 つにし、各リンクの直後にその版の動作環境と価格を添える。
- 対処:直した。REQ-001-025 を足した。

**スマートフォンで、入手先のリンクの押す範囲が小さい**

- **What happens:** 390px で、入手先 2 つが全角の空白だけで 1 行に並んでいた(scr-hato-m)。
- **Why it matters:** 主な行動の対象で、隣のリンクを押し間違える。
- **Breaks:** Error prevention、Flexibility and efficiency of use
- **Change:** 文字のリンクのまま 1 行に 1 つにし、行の余白で押す範囲を広げる。
- 対処:直した。押せる範囲の高さの下限を REQ-001-025 に書いた。

### Minor (degraded experience, recoverable)

**絵の下の作品名が、リンクに見えない**

- **What happens:** 絵の列の作品名に下線がなく、ポインタを載せたときだけ下線が付く作りだった(scr-top-pc・scr-top-m)。
- **Why it matters:** スマートフォンにはポインタを載せる状態がなく、押せると分からない。
- **Breaks:** Recognition rather than recall、Consistency and standards
- **Change:** 作品名に常に細い下線を付ける。
- 対処:直した。サイト名「tapoh」の下線は付けない。左上のサイト名がトップへ戻るのは、型として定着しているためである(P-USE-08、AI の暫定の判断)。

**鳩時計時報で、時報の文が題より先に出る**

- **What happens:** 時報の文が、種類の印と題より上に、題より大きく出ていた(scr-hato-pc・scr-hato-m)。
- **Why it matters:** 検索から来た人が、何のページかを確かめる前に題のない文を読む。
- **Breaks:** Match between system and the real world(見出しの順)
- **Change:** 題と 1 文を先に置き、時報の文をその直下に移す。
- 対処:直した。journey.md も直した。

**「現在は利用できない」の見せ方が場所で違う**

- **What happens:** トップと作品のページでは枠付きの印、/works/ では括弧の文だった。枠付きの印は隣のリンクと並ぶと小さなボタンに見えた。
- **Why it matters:** 同じ状態が場所で違う形になり、依頼者が退けた「浮いて見えるボタン」に近づく。
- **Breaks:** Consistency and standards
- **Change:** 3 か所とも、枠のない本文の太字にそろえる。
- 対処:直した。ia.md のラベルの規則にも書いた。

### Cosmetic (polish, not blocking)

**絵と作品名が、同じ行き先の別々のリンクになっている**

- **What happens:** 絵の列で、絵と作品名がそれぞれリンクで、Tab の移動先が二重になっていた。
- **Why it matters:** 読み上げとキーボードで同じ行き先を 2 回通る。
- **Breaks:** Aesthetic and minimalist design
- **Change:** 絵と作品名を 1 つのリンクにまとめる。
- 対処:直した。

**一覧の「作品」が見出しの要素でない**

- **What happens:** トップの「作品」が小さな段落で、末尾の「ほかの作品」の戻り先でもあった。
- **Why it matters:** スクリーンリーダーで一覧の始まりを探せない。
- **Breaks:** Recognition rather than recall
- **Change:** 見出しの要素にする。
- 対処:直した。

**作品のページの末尾の文が、どの作品のページでも同じ**

- **What happens:** 末尾の「ほかにも、時刻を声で知らせるアプリや対戦ゲームを作っている。」は、鳩時計時報のページでは自分のことを言い直す文になる。
- **Why it matters:** 読み終えた人に、同じ内容を繰り返して読ませる。
- **Breaks:** Aesthetic and minimalist design
- **Change:** 末尾の文の作品の例を、そのページの作品を除いて選ぶ。
- 対処:直さずに vf-motivate へ渡した。末尾の文言は vf-motivate が決める。

## Positive Findings

- 作品のページの最初の画面に、題・1 文・入手先・動作環境がそろい、目的の課題が 1 画面で終わる。
- 入手先のリンクの文が「<行き先> で <行動>」の規則で一貫している。
- 利用できない作品で、リンクの文を「入手」でなく「BOOTH を見る」にし、入手できると誤解させない。
- 頭の部分をサイト名だけに絞り、旧 URL で開かれるページと 404 からの戻りを残している。
