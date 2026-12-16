# language: ja
# 受入シナリオ — 既存の URL を壊さない
#
# 実行系:dist/ のファイルの一覧と、`git ls-tree -r origin/master` の一覧を照合する script(scripts/check-urls.mjs)と、
# Playwright での表示。

機能: 旧サイトの URL から来た人を失わない
  VH-003:既存の URL から来た人を失わない。

  背景:
    前提 `npm run build` が成功している

  @UF-001-004 @REQ-001-015 @core
  シナリオ: 「置く」とした URL と既存の画像が、同じパスで出力にある
    もし dist/ のファイルの一覧を作る
    ならば /index.html・/works/index.html・/game/index.html・/online-game/index.html・/oss/index.html・/uma/index.html・/jbdrawer/index.html・/privacy/b2449b597dadec57/index.html・/sitemap.xml(または /sitemap-index.xml から辿れる sitemap)がある
    かつ origin/master の assets/images/ と assets/icon/ の全ファイル(simplechat-arch.svg を除く)が、dist/assets/images/ と dist/assets/icon/ に同じ名前と同じバイト列である
    かつ dist/assets/images/simplechat-arch.svg がない

  @UF-001-004 @REQ-001-015 @REQ-001-007 @core
  シナリオ: /works/ から、目的のアプリの入手先か作品のページへ進める
    もし /works/ を開く
    ならば 鳩時計時報・ついよみ・ミニポモ・sstimer の 4 件の題・1 行・入手先がある
    かつ 鳩時計時報の行には、作品のページと同じ部品で、「Microsoft Store で入手」と「BOOTH で入手」の 2 つがある
    かつ 4 件の題のリンク先が、それぞれの作品のページ(/works/<slug>/)である
    かつ 末尾に、作品のページと同じ SNS の文がある

  @UF-001-004 @REQ-001-015 @REQ-001-031 @core @failure
  シナリオ: 既存の URL を 1 つ消すと、PR の検査が失敗する
    前提 作業用の枝で、/oss/ のページを消す
    もし `npm run ci` を実行する
    ならば 終了コードが 0 でない
    かつ 出力に、消えた URL「/oss/」が書かれている

  @UF-001-008 @REQ-001-030 @important @failure
  シナリオ: 存在しない URL を開くと、トップへ戻れる 404 のページが返る
    もし dist/404.html を読む
    ならば トップ(/)へ行くリンクと、トップの作品の一覧(/#works)へ行くリンクがある
    もし 配信中のサイトで /others/・/sample-post/・/categories/ を開く
    ならば どれも 404.html の内容が表示される

  @UF-001-014 @REQ-001-016 @peripheral
  シナリオ: プライバシーポリシーが同じ URL にあり、検索から外れている
    もし /privacy/b2449b597dadec57/ を開く
    ならば 本文が PR #3 の HTML の本文と、空白を除いて一致する
    かつ meta の robots が「noindex, nofollow, noarchive」である
    かつ sitemap にこの URL がない
    かつ ほかのどのページからも、この URL へのリンクがない
