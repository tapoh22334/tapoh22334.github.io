# language: ja
# 受入シナリオ — 作者の絵だけを使い、作品の事実に合わせる
#
# 実行系:dist/ の画像と HTML の script(scripts/check-images.mjs)と、作品のデータの出典の照合。
# 事実の照合のうち、文が出典の節の事実に合うかは、層 2 の判断判定(judged-criteria.md の J-FACT)で見る。

機能: 作者の手描きの絵と、作品の記録にある事実だけでサイトを作る
  own-art-only と works-facts-fixed は依頼者の決定である。作者の絵でない画像や、記録にない事実が入ると、
  作者のサイトとしての信用を失う。

  背景:
    前提 `npm run build` が成功している

  @UF-001-002 @REQ-001-022 @REQ-001-001 @core @failure
  シナリオ: ページと共有のカードが、ずんだもんの画像と爆発の絵を使わない
    もし dist/ の全 HTML の img の src・source の srcset・CSS の url()・meta の og:image と twitter:image を集める
    ならば 集めた画像は、どれも許可の一覧(scripts/allowed-images.txt)にある
    かつ makyo-thumbnail.jpg・makyo-5.png・makyo-7.png・ずんだもんの画像(marble-1.jpg・marble-2.jpg と YouTube のサムネイル)を指すものが 1 つもない
    かつ マキョウの実画面は、makyo-play-image.png の上半分を切り出した画像で、下半分の区画(ミサイルの煙と爆弾の絵)を含まない

  @UF-001-002 @REQ-001-022 @REQ-001-015 @core
  シナリオ: 既存の URL に残す爆発の絵は、どのページからも参照されない
    もし dist/assets/images/makyo-thumbnail.jpg があることを確かめる
    ならば dist/ のどの HTML と CSS にも「makyo-thumbnail.jpg」の文字がない
    かつ どの HTML の og:image も makyo-thumbnail.jpg を指さない

  @UF-001-010 @REQ-001-020 @REQ-001-022 @peripheral
  シナリオ: 共有のカードに、題・説明・作者の絵が出る
    もし 10 件の作品のページとトップの HTML の head を読む
    ならば 各ページに og:title・og:description・og:image がある
    かつ 作品のページの og:title は「<作品名> — tapoh」で、og:description は作品のページの 1 文と同じ文である
    かつ 鳩時計時報の og:image は鳩の絵、マキョウの og:image はビーバーの切り抜きの絵である
    かつ 絵のない作品(研究・ライブラリ・動画)の og:image は、サイト共通の絵の列の画像である

  @UF-001-002 @REQ-001-023 @REQ-001-009 @core
  シナリオ: 作品のデータの文は、どれも _design/works/ の出典の節を指している
    もし 作品のデータ(10 件)の、1 行・1 文・動作環境・価格・状態・使い始めの段落・機能の各欄を読む
    ならば どの欄にも、出典の欄(_design/works/<作品>.md の節の見出し)がある
    かつ 出典の欄が指すファイルと見出しが、_design/works/ に実在する

  @UF-001-002 @REQ-001-023 @REQ-001-009 @REQ-001-010 @core
  シナリオ: 作品の事実のうち機械で照合できるものが、記録と一致する
    もし dist/ の HTML を読む
    ならば 鳩時計時報のページに「無料」と「300 円」があり、Microsoft Store のリンク先が _design/works/hatodokei.md の URL と一致する
    かつ マキョウのページに「2〜4 人」「登録不要」「無料」があり、リンク先が https://makyo.tapoh.net である
    かつ ついよみの行とページにだけ「現在は利用できない」がある(tuiyomi.md の「現在利用不可」)
    かつ ゾンビvsずんだもんとずんだもん大戦争が、別々のページにある(works-facts-fixed の「2つの動画は別の作品」)
    かつ どのページにも「Twitter」が単独で出ず、出るときは「X(旧 Twitter)」の形である
    かつ /jbdrawer/ に、2026 年の研究の結果を書いた文がない(works-facts-fixed の「まだのせない」)

  @UF-001-016 @REQ-001-023 @REQ-001-036 @important @failure
  シナリオ: 出典のない文か、空の入手先を作品のデータに入れると、ビルドが失敗する
    前提 作業用の枝で、sstimer の 1 行の出典の欄を消す
    もし `npm run build` を実行する
    ならば 終了コードが 0 でなく、出力に「sstimer」と欄の名前が書かれている
    前提 作業用の枝で、ミニポモの入手先の URL を空にする
    もし `npm run build` を実行する
    ならば 終了コードが 0 でなく、出力に「minipomo」と入手先の欄の名前が書かれている
