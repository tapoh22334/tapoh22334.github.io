---
id: build-astro-site
kind: decision
scope: design
parent: 001-astro-site
decided_by: session
title: "作らない選択肢 3 つ(放置・テーマの上書き・サイトをやめて直接送る)を棄却し、Astro で作り直す"
date: 2026-12-16
based_on: ["owner-success-is-follow-or-install", "owner-impression-words", "a-theme-constrains-layout", "b-fits-design", "adopt-astro", "art-is-owners-own"]
sources: ["value/001-astro-site/orient.md#作らない選択肢"]
---

放置するとトップで作品が見えず、SNS は GitHub しか出ない。テーマの上書きは試作で配置の制限が確かめられた。サイトをやめて BOOTH と GitHub へ直接送ると、BOOTH にないゲーム・動画・記事・ライブラリの置き場と、既存の URL が失われる。アクセス解析の導入は、第三者のサービスとプライバシーポリシーの判断を伴うため、非スコープにした(AI の暫定の判断)。
