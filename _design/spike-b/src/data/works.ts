// 作品は 1 件 1 項目で書き、トップと一覧はここから作る
export type Work = {
  slug: string; title: string; kind: "使う" | "遊ぶ" | "見る・読む";
  one: string; image: string; action: { label: string; url: string };
  tags: string[]; featured?: boolean;
};
export const works: Work[] = [
  { slug: "hatodokei", title: "鳩時計時報", kind: "使う", featured: true,
    one: "一時間ごとに、つくよみちゃんたちが時刻を読み上げる時報アプリ。",
    image: "/images/time-signal-thumbnail.jpg",
    action: { label: "Microsoft Store で入手", url: "https://www.microsoft.com/store/apps/9N65C3J2BSMD" },
    tags: ["Windows", "Rust", "Tauri"] },
  { slug: "makyo", title: "Makyo", kind: "遊ぶ", featured: true,
    one: "伝説のニンジンを奪い合う、4 人対戦のターン制バトルロイヤル。",
    image: "/images/makyo-thumbnail.jpg",
    action: { label: "ブラウザで遊ぶ", url: "https://makyo.tapoh.net" },
    tags: ["Go", "Next.js", "WebSocket"] },
  { slug: "tuiyomi", title: "ついよみ", kind: "使う", featured: true,
    one: "タイムラインを音声合成で読み上げる。作業中の BGM 代わりに。",
    image: "/images/tuiyomi-thmbnail.jpg",
    action: { label: "BOOTH で入手", url: "https://tapoh.booth.pm/items/4503494" },
    tags: ["Windows", "Rust", "Tauri"] },
];
