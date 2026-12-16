// GATE-ci-no-default-look(DEF-001、REQ-001-008):出力の CSS に、道具の既定の見た目が残っていないか。
// 失敗にするもの:box-shadow(none 以外)・0 を超える border-radius・transition・animation・@keyframes・
// リンクとボタンの背景色・差し色(#4c5ca7)の面と枠。YouTube の埋め込みの中は出力の CSS に含まれないため対象外。
import fs from "node:fs";
import { htmlFiles, cssFiles, inlineStyles, rel } from "./lib.mjs";

const ACCENT_VALUE = /#4c5ca7|--c-accent\b|--c-underline-accent\b/i;
// リンクとボタン:a・button の要素と、リンクに付けるクラス(差し色のリンク・サイト名・絵の列)
const LINKISH = /(^|[\s>+~,(])(a|button)(?=$|[\s.:#[>+~,)])|\.(go|site|fig)(?=$|[\s.:#[>+~,)])/i;

/** 最も内側の「セレクタ { 宣言 }」を並べる(@media の中も含む) */
function rules(css) {
  const clean = css.replace(/\/\*[\s\S]*?\*\//g, "");
  return [...clean.matchAll(/([^{}]+)\{([^{}]*)\}/g)].map((m) => ({
    selector: m[1].trim(),
    decls: m[2].split(";").map((d) => d.trim()).filter(Boolean).map((d) => {
      const i = d.indexOf(":");
      return { prop: d.slice(0, i).trim().toLowerCase(), value: d.slice(i + 1).trim() };
    }),
  }));
}

export function checkCssText(css, where) {
  const problems = [];
  if (/@keyframes/i.test(css)) problems.push(`${where}: @keyframes がある`);
  // 入れ子の規則はセレクタの文脈が読めないため、使わない
  if (/\{[^{}]*&/.test(css.replace(/\/\*[\s\S]*?\*\//g, ""))) problems.push(`${where}: CSS の入れ子(&)がある`);
  const all = rules(css);
  // 差し色を値に持つ変数(別名)も差し色として扱う
  const aliases = all.flatMap((r) => r.decls).filter((d) => d.prop.startsWith("--") && ACCENT_VALUE.test(d.value)).map((d) => d.prop);
  const ACCENT = new RegExp([ACCENT_VALUE.source, ...aliases.map((a) => a.replace(/[-]/g, "\\-") + "\\b")].join("|"), "i");
  for (const r of all) {
    for (const d of r.decls) {
      const prop = d.prop.replace(/^-(webkit|moz|ms|o)-/, "");
      const value = d.value;
      const at = `${where}: ${r.selector} { ${prop}: ${value} }`;
      if ((prop === "box-shadow" || prop === "text-shadow") && !/^none$/i.test(value)) problems.push(`${at}(影)`);
      if (prop === "filter" && /drop-shadow/i.test(value)) problems.push(`${at}(影)`);
      if (/^border(-[a-z]+)*-radius$/.test(prop) && (/[1-9]/.test(value) || /var\(/.test(value))) problems.push(`${at}(角の丸み)`);
      if (/^transition(-|$)/.test(prop) && !/^(none|0s?|all 0s?)$/i.test(value)) problems.push(`${at}(動き)`);
      if (/^animation(-|$)/.test(prop) && !/^none$/i.test(value)) problems.push(`${at}(動き)`);
      if (/^background(-color|-image)?$/.test(prop) && LINKISH.test(r.selector) && !/^(none|transparent|inherit|initial|unset)$/i.test(value)) {
        problems.push(`${at}(リンクとボタンの背景)`);
      }
      if ((/^background/.test(prop) || /^border/.test(prop) || prop === "fill") && ACCENT.test(value)) problems.push(`${at}(差し色の面か枠)`);
    }
  }
  return problems;
}

export function checkCss(dist) {
  const problems = [];
  for (const f of cssFiles(dist)) problems.push(...checkCssText(fs.readFileSync(f, "utf-8"), rel(dist, f)));
  for (const f of htmlFiles(dist)) {
    const html = fs.readFileSync(f, "utf-8");
    for (const css of inlineStyles(html)) problems.push(...checkCssText(css, `${rel(dist, f)} の <style>`));
    for (const m of html.matchAll(/\sstyle="([^"]*)"/g)) problems.push(...checkCssText(`x{${m[1]}}`, `${rel(dist, f)} の style 属性`));
  }
  return problems;
}
