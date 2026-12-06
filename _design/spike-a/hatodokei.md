---
title: "鳩時計時報"
layout: splash
permalink: /works/hatodokei/
header:
  overlay_color: "#1f2328"
  overlay_filter: "0.55"
  overlay_image: /assets/images/time-signal-thumbnail.jpg
  actions:
    - label: "Microsoft Store で入手"
      url: "https://www.microsoft.com/store/apps/9N65C3J2BSMD"
excerpt: "一時間ごとに、つくよみちゃんたちが時刻を読み上げる。作業に集中しすぎてしまうときに、時間の区切りを知らせる。"
others:
  - title: "ついよみ"
    excerpt: "タイムラインを音声合成で読み上げる。作業中の BGM 代わりに。<br>`Windows` `Rust` `Tauri`"
    url: "https://tapoh.booth.pm/items/4503494"
    btn_label: "詳しく"
    btn_class: "btn--primary"
    image_path: "/assets/images/tuiyomi-thmbnail.jpg"
  - title: "minipomo"
    excerpt: "常に最前面に出ている、小さなポモドーロタイマー。<br>`Windows`"
    url: "https://tapoh.booth.pm/items/4253271"
    btn_label: "詳しく"
    btn_class: "btn--primary"
    image_path: "/assets/images/minipomo-window-capture.png"
  - title: "Makyo"
    excerpt: "伝説のニンジンを奪い合う、4 人対戦のターン制バトルロイヤル。<br>`Go` `Next.js` `WebSocket`"
    url: "https://makyo.tapoh.net"
    btn_label: "詳しく"
    btn_class: "btn--primary"
    image_path: "/assets/images/makyo-thumbnail.jpg"
---

## できること

- 一時間ごとに時刻を読み上げる。特定の時刻だけ鳴らさないこともできる
- 読み上げる声を選べる。自分の音声ファイルも使える
- タスクトレイに常駐し、ログイン時に起動する

## 作り方

Tauri でデスクトップアプリにし、音声の再生には rodio を使っている。ソースは [GitHub](https://github.com/tapoh22334/hatodokei) にある。

`Rust` `Tauri` `React` `TypeScript`

## ほかの作品

{% include feature_row id="others" %}

新しい作品は SNS で知らせている:[X](#) ・ [GitHub](https://github.com/tapoh22334) ・ [YouTube](#)
