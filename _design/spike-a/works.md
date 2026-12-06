---
title: "作品"
layout: single
permalink: /works/
author_profile: true
use:
  - title: "鳩時計時報"
    excerpt: "一時間ごとに、つくよみちゃんたちが時刻を読み上げる時報アプリ。<br>`Windows` `Mac` `Rust` `Tauri`"
    url: "/works/hatodokei/"
    btn_label: "詳しく"
    btn_class: "btn--primary"
    image_path: "/assets/images/time-signal-thumbnail.jpg"
  - title: "ついよみ"
    excerpt: "タイムラインを音声合成で読み上げる。作業中の BGM 代わりに。<br>`Windows` `Rust` `Tauri`"
    url: "https://tapoh.booth.pm/items/4503494"
    btn_label: "入手"
    btn_class: "btn--primary"
    image_path: "/assets/images/tuiyomi-thmbnail.jpg"
  - title: "minipomo"
    excerpt: "常に最前面に出ている、小さなポモドーロタイマー。<br>`Windows`"
    url: "https://tapoh.booth.pm/items/4253271"
    btn_label: "入手"
    btn_class: "btn--primary"
    image_path: "/assets/images/minipomo-window-capture.png"
  - title: "sstimer"
    excerpt: "スライダーを引くと、時間の設定と開始が同時に済むタイマー。<br>`Windows`"
    url: "https://tapoh.booth.pm/items/4374429"
    btn_label: "入手"
    btn_class: "btn--primary"
    image_path: "/assets/images/sstimer-window-capture.jpg"
play:
  - title: "Makyo"
    excerpt: "伝説のニンジンを奪い合う、4 人対戦のターン制バトルロイヤル。<br>`Go` `Next.js` `WebSocket`"
    url: "https://makyo.tapoh.net"
    btn_label: "遊ぶ"
    btn_class: "btn--primary"
    image_path: "/assets/images/makyo-thumbnail.jpg"
watch:
  - title: "競馬の勝率予測"
    excerpt: "走破タイムの分布を予測し、そこから各馬の勝率を計算する。<br>`Python` `Keras`"
    url: "/uma/"
    btn_label: "読む"
    btn_class: "btn--primary"
    image_path: "/assets/images/uma-screenshot.png"
  - title: "手書き風に描く AI"
    excerpt: "ペイントソフトの操作を強化学習で覚え、画像を一筆で描き直す。<br>`PyTorch` `DQN`"
    url: "/jbdrawer/"
    btn_label: "読む"
    btn_class: "btn--primary"
    image_path: "/assets/images/jbdrawer-result.svg"
  - title: "マーブルランと物理シミュレーション"
    excerpt: "Bevy と Rapier で作った物理の実験。<br>`Rust` `Bevy`"
    url: "/game/"
    btn_label: "見る"
    btn_class: "btn--primary"
  - title: "vvcore"
    excerpt: "VOICEVOX CORE を Rust から呼び出すための非公式のラッパー。<br>`Rust` `OSS`"
    url: "https://crates.io/crates/vvcore"
    btn_label: "見る"
    btn_class: "btn--primary"
---

## 使う

インストールして使うアプリ

{% include feature_row id="use" type="left" %}

## 遊ぶ

ブラウザですぐ遊べる

{% include feature_row id="play" type="left" %}

## 見る・読む

実験と仕組みの記録

{% include feature_row id="watch" type="left" %}
