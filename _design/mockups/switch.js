// URL の ?accent= と ?theme= を html に反映し、ページ間のリンクにも引き継ぐ
(() => {
  const q = new URLSearchParams(location.search);
  const accent = q.get("accent") || "blue";
  const theme = q.get("theme") || "light";
  document.documentElement.dataset.accent = accent;
  document.documentElement.dataset.theme = theme;
  document.addEventListener("DOMContentLoaded", () => {
    const suffix = `?accent=${accent}&theme=${theme}`;
    document.querySelectorAll("a[href$='.html']").forEach(a => a.href = a.getAttribute("href") + suffix);
    const sw = document.createElement("div");
    sw.className = "switcher";
    const here = location.pathname;
    const link = (a, t, label) => `<a href="${here}?accent=${a}&theme=${t}">${label}</a>`;
    sw.innerHTML = [link("blue", theme, "青"), link("teal", theme, "青緑"), link(accent, "light", "ライト"), link(accent, "dark", "ダーク")].join(" ");
    document.body.appendChild(sw);
  });
})();
