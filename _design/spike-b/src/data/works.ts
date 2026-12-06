// 作品は 1 件 1 項目で書き、トップ・一覧・作品ページはここから作る
import data from "./works.json";
export type Work = {
  slug: string; title: string; kind: "使う" | "遊ぶ" | "見る・読む"; one: string;
  image: string; label: string; short: string; url: string; tags: string[]; featured?: boolean;
};
export const works = data as Work[];
export const groups = [
  { kind: "使う", note: "インストールして使うアプリ" },
  { kind: "遊ぶ", note: "ブラウザですぐ遊べる" },
  { kind: "見る・読む", note: "実験と仕組みの記録" },
] as const;
export const social = [
  { label: "X", url: "#" },
  { label: "GitHub", url: "https://github.com/tapoh22334" },
  { label: "YouTube", url: "#" },
  { label: "BOOTH", url: "https://tapoh.booth.pm/" },
];
export const pageOf = (w: Work) => (w.slug === "hatodokei" ? `/works/${w.slug}/` : w.url);
