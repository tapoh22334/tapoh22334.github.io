# language: ja
# 受入シナリオ — 共通の失敗経路と、作者の更新
#
# 実行系:Playwright(JavaScript とウェブフォントを止めた回を含む)と、壊した入力での `npm run ci`。

機能: 読み込みに失敗しても読め、作者が 1 か所を直すだけで更新できる
  サイトは JavaScript を使わず、作者は作品のデータとサイトの設定だけを直して公開する。

  @UF-001-003 @REQ-001-033 @core @failure
  シナリオ: JavaScript を止めても、全ページの内容とリンクが表示される
    前提 ブラウザの JavaScript を止める
    もし トップ・10 件の作品のページ・/works/・/game/・404 を開く
    ならば JavaScript を動かしたときと、各ページの a 要素の href の一覧と、本文の文字が一致する

  @UF-001-001 @REQ-001-034 @important @failure
  シナリオ: ウェブフォントが読み込めなくても、はみ出さず、入手先の位置が動かない
    前提 fonts.googleapis.com と fonts.gstatic.com への通信を遮る
    もし 画面の幅を 390 と 1440 にして、トップと /works/hatodokei/ を開く
    ならば document.documentElement.scrollWidth が画面の幅と等しい
    かつ 入手先のリンクの上端と下端が、最初の画面の中にある

  @UF-001-002 @REQ-001-031 @core @failure
  シナリオ: 存在しない画像やページを指すと、PR の検査が失敗する
    前提 作業用の枝で、鳩時計時報の実画面の画像のパスを存在しないファイルにし、トップの一覧に /works/nothing/ へのリンクを足す
    もし `npm run ci` を実行する
    ならば 終了コードが 0 でない
    かつ 出力に、存在しない画像のパスと「/works/nothing/」が書かれている

  @UF-001-016 @REQ-001-036 @REQ-001-031 @important
  シナリオ: 作品の状態を直した PR が、検査を通って公開される
    前提 作業用の枝で、ついよみの状態を「利用できる」に、入手先を「BOOTH で入手」に書き換える
    もし PR を作る
    ならば GitHub のランナー(ubuntu-latest)で ci の workflow が動き、`npm run ci` が成功する
    かつ 生成された /works/tuiyomi/ とトップの一覧から「現在は利用できない」が消えている
    かつ pull_request では Pages の workflow が動かない

  @UF-001-017 @REQ-001-035 @important @failure
  シナリオ: X の URL を空にすると、X のリンクと句がどのページからも消える
    前提 サイトの設定の X の URL を空にする
    もし `npm run build` を実行する
    ならば dist/ のどの HTML にも、twitter.com と x.com へのリンクがない
    かつ トップの SNS の文と作品のページの末尾の文に、「X で知らせ」の句がなく、YouTube の句は残っている

  @UF-001-017 @REQ-001-035 @important @failure
  シナリオ: X と YouTube の URL をどちらも空にすると、GitHub の句が代わりに出る
    前提 サイトの設定の X と YouTube の URL をどちらも空にする
    もし `npm run build` を実行する
    ならば トップの SNS の文の位置と、作品のページ・まとめのページの末尾の文の位置に、「コードは GitHub に置いています。」がある
    かつ その文の「GitHub」が https://github.com/tapoh22334 へのリンクである

  @UF-001-013 @REQ-001-018 @peripheral
  シナリオ: Tea / Simulation のリンク先を、設定の 1 か所で替えられる
    前提 サイトの設定の Tea / Simulation の URL を https://example.com/ts/ に替える
    もし `npm run build` を実行する
    ならば 全ページの足元のリンク先が https://example.com/ts/ になり、https://www.youtube.com/@teasimulation の文字がどの HTML にもない

  @UF-001-009 @REQ-001-032 @peripheral @failure
  シナリオ: 埋め込みが読み込めない回線で、YouTube の動画のページへ行ける
    前提 www.youtube.com と www.youtube-nocookie.com への通信を遮る
    もし /game/zundamon-battle/ を開く
    ならば 本文の文字とリンクはそのまま表示され、「YouTube で見る」のリンクの行き先が https://www.youtube.com/watch?v=f6W94tydvJI である
