// 테마: ?theme= > 저장값 > 기기 설정 (실제 사이트와 같은 저장 키)
(() => {
  const root = document.documentElement;
  let saved = null;
  try { saved = localStorage.getItem("brixel-site-theme"); } catch {}
  const q = new URLSearchParams(location.search).get("theme");
  const apply = (t) => {
    root.dataset.siteTheme = t;
    document.querySelectorAll("[data-theme-toggle]").forEach((b) => b.setAttribute("aria-label", t === "dark" ? "라이트 모드로 전환" : "다크 모드로 전환"));
  };
  apply(q || saved || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
  document.addEventListener("click", (e) => {
    if (e.target.closest("[data-theme-toggle]")) {
      const t = root.dataset.siteTheme === "dark" ? "light" : "dark";
      apply(t);
      try { localStorage.setItem("brixel-site-theme", t); } catch {}
    }
    // 같은 그룹 안에서 하나만 선택 (탭·세그먼트·칩)
    const b = e.target.closest("[data-single] > button");
    if (b) {
      const g = b.parentElement, attr = g.dataset.single;
      g.querySelectorAll(":scope > button").forEach((x) => x.setAttribute(attr, x === b));
      if (b.dataset.panel) document.querySelectorAll(`[data-panels="${g.id}"] > [data-panel-id]`).forEach((p) => (p.hidden = p.dataset.panelId !== b.dataset.panel));
      g.dispatchEvent(new CustomEvent("change", { detail: b }));
    }
  });
})();
