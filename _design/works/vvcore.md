# vvcore(VOICEVOX CORE の Rust ラッパー)

確認日:2026-12-07。

## 何をするものか

- crates.io の `vvcore`:説明は "FFI bindings for VOICEVOX CORE"、最新版 0.0.2、ライセンス MIT、キーワード voicevox・core。作成と最終更新は 2023-04-03(0.0.1 と 0.0.2 を同日に公開)。ダウンロード数は合計 5,709、直近 191(2026-12-07 に crates.io の API で取得した値)。
- README の冒頭(英語):「VOICEVOX CORE Rust Bindings」「This is an unofficial Rust FFI wrapper for VOICEVOX CORE. It provides a high-level API for calling VOICEVOX CORE. It also provides a low-level API for directly calling the ffi provided by VOICEVOX CORE.」
- 現行サイトの `_pages/oss.md` は、見出し「Rustのクレート開発」の下に「非公式のVOICEVOX CORE向けFFI wrapper」と crates.io へのリンクを 1 つ書くだけである。
- 高レベル API は、初期化と解放を RAII で包み、`voicevox_tts`・`audio_query`・`synthesis`・`predict_*`・`decode`・`get_metas_json` などを対応済みとしている(README の対応表に `[x]`)。サンプルは 8 行ほどで `tts_simple("こんにちは", 1)` が WAV のバイト列を返し、`audio.wav` に書き出す。

## 見せられるもの

- 画像・動画・デモ:なし。使える見た目は、README のコード(サンプル)と crates.io のページしかない。
- 画面として使えるもの:crates.io のクレートページ(<https://crates.io/crates/vvcore>)。サイトからのスクリーンショットは取っていない(取る場合は第三者のページの扱いになる)。
- 自作アプリでの利用(`hatodokei` など):未確認(`/home/iwase/working/hatodokei` 直下の Cargo.toml に `vvcore` の記述は見つからなかったが、サブディレクトリまでは見ていない)。crates.io の逆依存(reverse dependencies)の API は 0 件を返した。
- 画像は `img/vvcore-*` に置いていない(使える画像がないため)。

## 色と絵

画像素材がない。README は白地の技術文書、Rust のコードブロックのみ。サイトに載せるなら、コードの断片を見せるのが自然だが、これは確認した事実ではなく設計側の判断である。

## 面白いところ

- 作者の言葉は、README の "unofficial"(非公式)という立場の明示と、`voicevox_initialize` などの初期化・解放関数が RAII に置き換わって打ち消し線になっていること。
- 「単一スレッドでしか実行できない」というテスト実行時の注意が README にある("Note that it can only be executed in a single thread.")。
- 5,709 ダウンロードという数字は crates.io の値である(ミラーや CI による取得を含みうるため、利用者数ではない)。
- 開発は 2023-03-31〜2023-04-03 の数日で、以降の更新はない(リポジトリの最終 push は 2023-04-03)。

## 名前と表記の確認

- 現行サイトの文言「非公式のVOICEVOX CORE向けFFI wrapper」は、README の "unofficial Rust FFI wrapper for VOICEVOX CORE" と一致する。
- クレート名は `vvcore`、GitHub のリポジトリ名は `tapoh22334/voicevox-core-rs`(説明 "FFI bindings for VOICEVOX CORE"、公開、ライセンス表示なし)で、名前が異なる。サイトの oss ページにはクレート名とリンクだけがあり、GitHub は載っていない。
- crates.io の `repository` は `https://github.com/iwase22334/voicevox-core-rs` で、現在は `tapoh22334/voicevox-core-rs` へ転送される(HTTP 301 を確認)。crates.io の作者表記にはメールアドレスが含まれる。公開ページに写さない。
- 依頼文が URL として挙げた <https://crates.io/crates/vvcore> は実在し、取得できた。
- "VOICEVOX" は第三者の製品名で、クレートは非公式であると README が明示している。
- docs.rs の URL(`https://docs.rs/vvcore/0.0.2/vvcore/`)がリポジトリの homepage に設定されている(内容は未確認)。

## 出典

- <https://crates.io/crates/vvcore>、`https://crates.io/api/v1/crates/vvcore`(ダウンロード数・日付)
- `gh repo view tapoh22334/voicevox-core-rs`、README・`Cargo.toml`(`~/tmp/tapoh-works/vv` に shallow clone)
- `/home/iwase/working/tapoh22334.github.io/_pages/oss.md`、`_pages/works.md`、`_pages/others.md`
