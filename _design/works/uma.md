# 競馬の勝率予測(uma)

確認日:2026-12-07。見たものだけを書く。見ていないものは「未確認」と記す。

## 何をするものか

現行サイトの文言(`_pages/uma.md`)は次のとおりである。

> 機械学習により各馬の走破タイムを出力する。さらに走破タイムをもとに各馬の勝率を計算する。
> 走破時間を出力するのではなく、走破時間の分布を出力させることで、勝率を計算できるようにしている点がポイント。

見出し「予測」の下には「シンプルなニューラルネットワークにより走破時間を算出。」とある(`git show HEAD:_pages/uma.md` の 29 行目。2026-12-16 の受入の段で、引用の漏れを補った)。

- 画面写真(`img/uma-1.png`)は、1 レースの出走馬 12 頭の名前・馬番・勝率(0.228 など)を上段に並べ、下段に馬ごとの走破タイムの分布を重ねた図である。横軸は 100〜125(走破タイムの単位は画像に書かれていない。未確認)、縦軸は 0〜0.40 である。画像内の太い黒字は「走破タイム」(横軸の矢印)と「勝率」(縦軸の矢印)で、利用者が後から書き足したものである。
- 画面の勝率 12 頭分の合計は 1.001 である(画像の数値を足した。出典の数値の丸め誤差と考えられるが、確認していない)。
- 仕組みの図(`img/uma-2.svg`)は、AWS 上の EC2(DB と「解析」)が S3 へ結果を送り、別の EC2 が「合成」し、S3 に置く。GPU マシンの「機械学習」がそれを読み、「ページ生成」して「ウェブページ」にする流れを示す。Terraform と Ansible のロゴがある。

## 見せられるもの

| ファイル | 内容 | 使いやすさ |
|---|---|---|
| `img/uma-1.png`(3148×1303) | 勝率ページの画面。分布の重なりが絵として印象に残る | 最良。ただし馬名は実在の競走馬名、黒い書き足しの文字が入っている |
| `img/uma-2.svg` / `uma-2.png` | システム構成図(AWS アイコン入り) | 補助 |
| `img/uma-3.png`(640×480) | 実測と予測の散布図(matplotlib の既定の見た目、軸は標準化した値と思われる)。タイトル "Scatter true time and predicted time" | 見せるには目立たない。出典はリポジトリの結果で、サイトには載っていない |
| `img/uma-4.png` | サンプルサイトのトップ(2010 年 7〜8 月の開催日カード 10 枚) | 細部は小さい |

- サンプルサイト <https://tapoh22334.github.io/sample-umasec.com/> は実在し、開いて確認した。トップは 2010 年 8 月 1 日から 7 月 3 日までの開催日のカード(開催場と特別戦名の一覧)である。個々のレースのページは開いていない(未確認)。
- 動画・動くデモ:なし(未確認ではなく、リポジトリにも見当たらない)。

## 色と絵

- `uma-1.png`:白地に薄い灰色の格子。分布は半透明の塗りで、オレンジ・黄緑・緑・青緑・水色が重なる。上段の馬名のセルは薄いラベンダー色の札に、茶がかったベージュ(灰みの茶)の数値帯が付く。太い黒の矢印と文字が上に重なる。
- `uma-2.svg`:白地。AWS の橙(EC2)と赤(S3)、歯車は黄土色、Terraform は紫、線は黒。
- `uma-3.png`:白地に青(#1f77b4 系)の点。
- `uma-4.png`:白地に、薄紫の札、青灰色の日付帯、明朝体。2010 年代前半のウェブの見た目である。

## 面白いところ

- 分布を出力するから勝率が出せる、という設計の一点が、サイトで唯一強調されている(上の引用)。
- 画面の絵は、重なった分布の山が中心で、数値は上段に 1 行で並ぶ。
- リポジトリ(`/home/iwase/working/uma2`)の README は "Time based prediction" と "Uma project generation 10" だけで、`train_tools` の説明が 3 行ある。`trainer`:Gumbel 分布の当てはめ、`trainer_2`:時間予測(時間差を最小化するだけ)、`trainer_3`:時間と確率分布の予測(`trainer_2` に予測時間まわりの確率密度関数を足したもの)。サイトの「分布を出力」は `trainer_3` に当たると読めるが、確認はしていない。
- 精度・的中率・回収率などの数値は、サイトにもリポジトリの README にも書かれていない。`train_lgbm_shibadirt/result/train_evals.json` には l1 の学習曲線(Train:0.733→0.447、Test:0.740→0.508、2419 点)があるが、何の単位か確認していないため、数値としては使わない。

## 名前と表記の確認

- 現行のタイトルは "UMA"。作品名は「競馬の勝率予測」としているのは依頼側の呼び方で、サイトに題はない(未確認:作者がどう呼びたいか)。
- 現行の技術欄は `Python`/`Keras`/`Pandas`/`PostgreSQL`/`Terraform`/`Ansible`/`EC2`/`S3`。リポジトリでは、Keras は `uma2/train_tools3` の `04_trainer.py` と `ModelGenerator.py` が使っている(`Dense` 層)。ほかに `uma2/train_lgbm`・`train_lgbm_shibadirt` は LightGBM を使う。LightGBM は技術欄にない。
- 「uma2 / uma3」は後継ではない。両方とも `origin` が `https://gitlab.com/iwase22334/uma2.git` で、HEAD が同じコミット(542a499、2021-08-05「WIP: cosmetic」)である。差は、環境設定ファイル・`startenv.sh` と、uma3 にだけある CMake の生成物・`train_lgbm_shibadirt/README.md` で、uma3 は uma2 の複製と考えられる。コミット履歴は 2020-07-15 から 2021-08-05 まで。GitHub 側の `tapoh22334/uma2`(非公開)の最終更新は 2021-01-10。
- 関連する公開リポジトリ:`sample-umasec.com`(2023-02-09)、`uma_rating_calculator`(2021-01)、`uma_winprobestimator2_client`(2020-07)、`uma_document`(2020-07)。
- 馬名はそのまま実在の競走馬名である。画像を使うときの扱いは未確認(判断は作者)。
- 最新の更新は 2021 年で、現行サイトに更新年は書かれていない。

## 作者の回答(2026-12-08)

- 作品名と、実在の馬名が入った図の扱いに、特に指定はない。

## 出典

- `/home/iwase/working/tapoh22334.github.io/_pages/uma.md`、`assets/images/uma-screenshot.png`、`uma-architecture.svg`
- `/home/iwase/working/uma2/README.md`、`uma2/train_lgbm_shibadirt/result/truepredict.png`・`train_evals.json`、`uma2/train_tools3/src/*.py`
- `/home/iwase/working/uma3`(`git rev-parse HEAD`、`git status` で比較)
- <https://tapoh22334.github.io/sample-umasec.com/>(Playwright でスクリーンショット)
- `gh repo list tapoh22334`
