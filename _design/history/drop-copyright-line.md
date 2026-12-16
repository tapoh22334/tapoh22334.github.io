---
id: drop-copyright-line
kind: decision
scope: design
parent: 001-astro-site
decided_by: session
title: "フッターの著作権の表示「© tapoh」を外し、フッターは Tea / Simulation のリンクだけにする"
date: 2026-12-16
based_on: ["link-teasimulation", "owner-delegates-round2-pick"]
sources: ["value/001-astro-site/usecase-review.md", "value/001-astro-site/requirements.md"]
---

AI の暫定の判断である。usecase-review で、17 の単位と 26 の要素が訪問者の行動を変える証拠を判定した。E-013(フッターの著作権の表示)は、訪問者がこの表示で行動を変える場面を示せず、根拠のない要素と判定した。著作権は表示がなくても生じ、作者が誰かは頭の部分のサイト名と作品のページの末尾の文が言う。依頼者の決定から来た要素ではないため外し、REQ-001-018 の著作権の句を非スコープに移した。同じ監査で、依頼者の決定から来た要素(Tea / Simulation のリンク・既存の URL・SNS のリンク)は、証拠が弱くても外さずに記録した。採らなかった案:定型として残す(役目のない要素を足さない方針に反する)。変更する条件:依頼者が表示を求めたとき。
