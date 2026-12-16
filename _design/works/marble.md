# マーブルランと物理シミュレーション

確認日:2026-12-07。

## 何をするものか

現行サイトの `_pages/game.md` は、見出し「マーブルラン」に YouTube 動画 `GZLR9-YuBlY`、見出し「シミュレーション」に `f6W94tydvJI` を埋め込み、技術欄に `Rust`/`Bevy`/`Rapier` と書く。説明文はない。

動画のタイトルを YouTube の oEmbed で確認した(投稿者は "tapoh | たぽ"、チャンネル <https://www.youtube.com/@tapoh>)。

| 現行サイトの見出し | 動画のタイトル |
|---|---|
| マーブルラン(`GZLR9-YuBlY`) | ゾンビvsずんだもん \| Escape from Zombie Marble Run 2d simulation |
| シミュレーション(`f6W94tydvJI`) | ずんだもん大戦争 \| Zundamon Battle \| Marble Run 2d simulation |

つまり、2 本とも「マーブルラン(2D シミュレーション)」であり、見出しの「シミュレーション」は別ジャンルを指さない。どちらも、ずんだもんのキャラクター画像を球体にして物理シミュレーションで走らせ、ゾンビの球と戦わせる内容である。「マーブルラン」はビー玉レースの動画ジャンル名である。

ソースは公開リポジトリ `tapoh22334/zunkoro`(<https://github.com/tapoh22334/zunkoro>、作成 2023-06-26、最終更新 2023-08-04、説明なし)と考えられる。根拠は、Cargo パッケージ名が `bevy_rapier`、依存が `bevy 0.10.1`・`bevy_rapier2d 0.21.0`、`assets/audio/zundamon_die*.wav`・`cmp_ball_zombie.rs`・`cmp_gate_zundamon.rs` などの存在である。動画との対応は、リポジトリに動画への言及がないため断定できない(未確認)。`~/working` の下には Bevy のプロジェクトはなく、このリポジトリは `~/tmp/tapoh-works/zunkoro` に取得して確認した。

リポジトリで観察したこと:

- `src/` に約 50 の部品ファイル(7272 行)。種類は、球(`cmp_ball*.rs`、zundamon・zombie・bomb・type1〜4)、大砲(`cmp_artillery*.rs`)、ゲート(zombie・zundamon・splitter・teleport・generic)、歯車・回転体・振動体・破壊できる壁・シュレッダー・加速/速度パッド・回転ジョイント・爆発・血(`cmp_blood.rs`)など。
- `assets/map*.svg`・`.map`・`.json`:マップは SVG から作る(依存に `svg2polylines`・`bevy_rapier_collider_gen`)。
- README の内容:「個数が多いほど点数が高い」「ゴールドが降ってくる。高い。」、衝突グループ(ball、ball_zombie、blood)、テクスチャの最大値超過のエラーのメモ。

## 見せられるもの

| ファイル | 内容 |
|---|---|
| `img/marble-1.jpg`(1280×720) | 「ゾンビvsずんだもん」のサムネイル(YouTube の maxresdefault)。赤い地に、紫と緑の目の光るゾンビの球が 12 体近く群れ、右下の傾斜を走るずんだもんの球が速度線を引く |
| `img/marble-2.jpg`(1280×720) | 「ずんだもん大戦争」のサムネイル。灰色の地形に、左右の大砲、緑のラインとゲート、「+1」のカウンタ、爆発の炎、巨大な「大戦争」の黄色の文字 |

- 動画そのもの(動くもの):YouTube で公開されている(2 本)。動画の長さ・再生数・投稿日は、ページ本文の取得で確認できなかった(未確認)。
- 現行サイトでは、動画の埋め込みが見せ方になっている。サムネイル画像は YouTube の画像で、サイトに自前のスクリーンショットはない。
- 実行中の画面を撮るには、Rust でビルドし、アセットを使って起動する必要がある(未実施)。

## 色と絵

- `marble-1`:全面の赤(#c03f3f 前後)、紫(#a050b0)・青緑(暗い灰緑)・オレンジ縁のゾンビ球、黄緑の髪のずんだもん、下は黒い地面。
- `marble-2`:地形は中間の灰色(#666 前後)、地面と柱は黒、ずんだもんの黄緑、大砲は黒、爆発はオレンジ、文字は黄色の文字に赤と黒の二重の縁を付けた形。YouTube の定番サムネイル。
- ビー玉と言っても、画面の中心はアニメ調のキャラクター(球形に切り抜かれたイラスト)で、ガラス玉やビー玉の質感の絵はない。

## 面白いところ

- 作者の言葉は、サイトにも README にもほぼない。README に「個数が多いほど点数が高い」「ゴールドが降ってくる。高い。」とあるのみ。
- 動画名の副題は英語(Escape from Zombie Marble Run / Zundamon Battle)。
- 実装として観察できる特徴は、SVG で描いたマップから衝突形状を作る、破壊できる壁や分裂・転送ゲートがある、爆発と血(粒子)がある、効果音(爆発・ずんだもんの断末魔 7 種)がある、の 4 点(ファイル名による。動作は未確認)。
- 数値(再生数・点数など)は、確認できた出典にない。

## 名前と表記の確認

- 現行サイトの見出しは「マーブルラン」と「シミュレーション」。動画の題はどちらも "Marble Run 2d simulation" を含むため、見出しだけを見ると別物に見えるが、同じ系列の動画である。
- 「ずんだもん」はキャラクター名で、権利(東北ずん子・ずんだもん プロジェクトの利用規約)の扱いがある。サムネイル画像・動画を使うときの利用条件は未確認(判断は作者)。
- ゾンビ球の絵の作者・素材元は未確認。
- 現行サイトの技術欄 `Rust`/`Bevy`/`Rapier` は、`Cargo.toml`(bevy 0.10.1・bevy_rapier2d 0.21.0)と一致する。
- リポジトリ名は `zunkoro`(「ずんだ」+「ころころ」か。由来は未確認)。サイトでは名前が出ない。

## 作者の回答(2026-12-08)

- 2 本の動画は別の作品である。同じ系列の 1 作品としてまとめない。
- ずんだもんの画像は他人の著作物である。サイトでは動画の埋め込みとしてだけ見せ、サムネイルなどの画像として使わない。

## 出典

- `/home/iwase/working/tapoh22334.github.io/_pages/game.md`
- YouTube oEmbed:`https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=GZLR9-YuBlY`(および `f6W94tydvJI`)。サムネイルは `https://i.ytimg.com/vi/<id>/maxresdefault.jpg`
- <https://github.com/tapoh22334/zunkoro>(`~/tmp/tapoh-works/zunkoro` に shallow clone。`README.md`、`Cargo.toml`、`src/`、`assets/`)
- `gh repo view tapoh22334/zunkoro`
