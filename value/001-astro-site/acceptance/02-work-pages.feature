# language: ja
# 受入シナリオ — 作品のページ(理解して入手する)
#
# 実行系:01-top.feature と同じ。作品のページは 10 件すべてで測る(1 件の見本だけで測らない)。

機能: 作品を目的に来た人が、作品のページで理解し、入手するか遊ぶ
  VH-002:特定の作品を目的に来た人が、その作品を理解し、入手するか遊ぶ。

  背景:
    前提 `npm run build` が成功し、dist/ を配信している

  @UF-001-003 @REQ-001-006 @core
  シナリオ: 10 件の作品のページで、題・1 文・実物・入手先が最初の画面に入る
    もし 画面の大きさを 1440×900 と 390×844 にし、10 件の作品のページをそれぞれ開く
    ならば どのページでも、題の h1・1 文・入手先のリンクの上端と下端が最初の画面の中にある
    かつ 入手先がないのは、研究の作品で入手先が記録にない /jbdrawer/ だけである
    かつ どのページでも、実物(アプリとゲームは実画面の img、動画は YouTube の iframe、記事は結果の図の img、ライブラリはコードの pre)の上端が最初の画面の中にある

  @UF-001-003 @REQ-001-007 @REQ-001-009 @REQ-001-025 @core
  シナリオ: マキョウのページで、遊ぶ先と条件を知って遊びに行く
    もし /online-game/ を開く
    ならば 1 文の直下に「ブラウザで遊ぶ」のリンクがあり、行き先が https://makyo.tapoh.net である
    かつ リンクの直後に「登録不要」「無料」「2〜4 人」の文字がある
    かつ 「遊び方」の見出しの下に、4 段の番号つきの手順がある
    かつ ページの HTML に makyo.iwasete.tokyo の文字がない

  @UF-001-003 @REQ-001-017 @core @failure
  シナリオ: マキョウのサーバーが落ちていても、ビルドとリンクの検査は失敗しない
    前提 https://makyo.tapoh.net が応答しない
    もし `npm run ci` を実行する
    ならば 終了コードが 0 である(外部のリンクの応答を検査しない)
    かつ /online-game/ の「ブラウザで遊ぶ」のリンクはそのまま出力されている

  @UF-001-002 @REQ-001-007 @REQ-001-009 @REQ-001-025 @core
  シナリオ: 鳩時計時報のページで、OS に合う入手先を 1 つ選べる
    前提 画面の大きさが 390×844 である
    もし /works/hatodokei/ を開く
    ならば 入手先が 1 行に 1 つずつ、「Microsoft Store で入手」「BOOTH で入手」の順に 2 行ある
    かつ 1 行目の直後に「Windows・無料」、2 行目の直後に「Windows・Mac(Apple シリコン)・無料」の文字がある
    かつ 注の行に「300 円」と「応援できる版」の文字があり、「カンパ」の文字がない
    かつ 2 つのリンクの押せる範囲の高さが、どちらも 44px 以上である

  @UF-001-002 @REQ-001-007 @core
  シナリオ: 入手先のリンクは、全作品で同じ部品から出力される
    もし 10 件の作品のページと /works/・/game/ の HTML を読む
    ならば 入手先のリンクは、どれも同じ class の部品の中にあり、文字が「<行き先の名前> で <入手|遊ぶ|見る>」か「<行き先の名前> を見る」の形である

  @UF-001-002 @REQ-001-008 @core @failure
  シナリオ: リンクとボタンに、塗り・影・角の丸みが付いていない
    もし dist/ の CSS と、全ページの a 要素と button 要素の計算後のスタイルを読む
    ならば どの a 要素と button 要素も、background-color が透明で、box-shadow が none で、border-radius が 0px である
    かつ 差し色 #4c5ca7 は color と text-decoration-color と outline-color にだけ使われ、background-color と border-color に使われていない
    かつ CSS に transition と animation の宣言がない
    かつ YouTube の埋め込みの iframe の中は検査しない

  @UF-001-003 @REQ-001-024 @core
  シナリオ: 作品のページの末尾から、SNS と作品の一覧に進める
    もし 10 件の作品のページをそれぞれ開き、末尾までスクロールする
    ならば どのページの末尾にも、「作者の tapoh は」で始まり、X と YouTube へのリンクを含む 1 文がある
    かつ どのページの末尾にも、「tapoh の作品の一覧を見る」のリンクがあり、行き先が / である
    かつ どのページの末尾にも、ほかの作品のページへのリンクがない

  @UF-001-007 @REQ-001-010 @important @failure
  シナリオ: ついよみのページで、入手先の隣に利用できないことが示される
    もし /works/tuiyomi/ を開く
    ならば 入手先のリンクの文字は「BOOTH を見る」で、「入手」の文字を含まない
    かつ 同じ行に「現在は利用できない」の文字があり、その計算後の font-weight が 700 である
    かつ 「機能」の見出しの前に、使い始めの段落がない

  @UF-001-006 @REQ-001-011 @important
  シナリオ: 動画の作品のページで、動画を埋め込みで見られる
    もし /game/zombie-vs-zundamon/ と /game/zundamon-battle/ を開く
    ならば それぞれに YouTube の iframe があり、動画の id は GZLR9-YuBlY と f6W94tydvJI のどちらかで、2 つのページで違う
    かつ /game/ には iframe がなく、2 件の題・1 行・作品のページへのリンクがある

  @UF-001-006 @REQ-001-032 @important @failure
  シナリオ: 埋め込みが遮られても、YouTube のページへ行ける
    前提 www.youtube.com と www.youtube-nocookie.com への通信を遮る
    もし /game/zombie-vs-zundamon/ を開く
    ならば iframe の直下に「YouTube で見る」のリンクがあり、行き先が https://www.youtube.com/watch?v= で始まる

  @UF-001-005 @REQ-001-014 @important
  シナリオ: 記事の作品のページに、現在の記事の内容が欠けずにある
    前提 origin/master の _pages/uma.md と _pages/jbdrawer.md の見出しと画像のパスの一覧を作っておく
    もし /uma/ と /jbdrawer/ を開く
    ならば 一覧のすべての見出しの文字と画像のパスが、新しいページの HTML にある
    ただし /jbdrawer/ の概要の図(/assets/images/jbdrawer-abstruct.svg)は、出所を確かめていない写真を外した版 /img/jbdrawer-abstract-no-photo.svg で照合する
    かつ /uma/ にサンプルサイトへのリンクがあり、その直後に「2010 年 7〜8 月の開催の一覧」の文字がある
    かつ /jbdrawer/ に「2023 年の版」の文字があり、「2026」の文字がない

  @UF-001-011 @REQ-001-006 @REQ-001-012 @peripheral
  シナリオ: vvcore のページで、コードの例を見てリポジトリへ行ける
    もし /oss/ を開く
    ならば 最初の画面に、1 文と、`tts_simple` を含むコードの例がある
    かつ コードの例が README のサンプルの 13 行と一字一句同じである
    かつ 「crates.io で見る」のリンクの行き先が https://crates.io/crates/vvcore である
    かつ 末尾に「GitHub でソースコードを見る」のリンクがあり、行き先が https://github.com/tapoh22334/voicevox-core-rs である

  @UF-001-011 @REQ-001-012 @peripheral
  シナリオ: ソースコードが公開されている作品にだけ、リポジトリへのリンクがある
    もし 10 件の作品のページの「GitHub でソースコードを見る」のリンクを集める
    ならば リンクがあるのは、_design/works/ に公開のリポジトリが書かれた作品(hatodokei・twradio・minipomo・sstimer・vvcore)のページだけである
    かつ 動画の 2 件のページには、リンクがない(zunkoro がソースかを記録が断定していない)
    かつ 各リンクの行き先が、_design/works/ に書かれたリポジトリの URL と一致する

  @UF-001-003 @REQ-001-021 @core @failure
  シナリオ: どの画面幅でも、作品のページが横にはみ出さない
    もし 画面の幅を 1440・1180・820・390・320 のそれぞれにして、10 件の作品のページと /works/・/game/ を開く
    ならば どのページ・どの幅でも、document.documentElement.scrollWidth が画面の幅と等しい
    かつ vvcore のコードの例は、pre 要素の中だけで横に送れる
