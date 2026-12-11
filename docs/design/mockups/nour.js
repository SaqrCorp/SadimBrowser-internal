/*
 * Nour mockups (SaqrCorp/NourSearch): the header and the result pieces, on the same tokens as Sadim (system.css).
 * Result titles and snippets other than Wikipedia's are sample text written for the mockup, not quotes.
 */
(() => {
  const { t, n, icon, lang } = Mock;
  const dark = document.documentElement.classList.contains("dark");
  const mark = `<img class="nmark" src="assets/sites/${dark ? "nour-mark-white" : "nour-mark-black"}.svg" alt="${t("Nour", "نور")}">`;
  const letter = (name, hue) => `<span class="lt lt-${hue}" aria-hidden="true">${name[0]}</span>`;

  function header(query, tab) {
    const tabs = [
      ["all", t("All", "الكل")],
      ["news", t("News", "الأخبار")],
      ["wiki", t("Wikipedia", "ويكيبيديا")],
      ["images", t("Images", "الصور")],
    ]
      .map(([id, l]) => `<a href="#" class="ntab ${id === tab ? "cur" : ""}" ${id === tab ? 'aria-current="page"' : ""}>${l}</a>`)
      .join("");
    return `<header class="nhead">
      <div class="nrow">${mark}<div class="nbox" role="search">${icon("search")}<span class="q">${query}</span><button class="tb" title="${t("Clear", "امسح")}">${icon("x")}</button></div>
        <span class="sp"></span><a href="#" class="nlang">${t("العربية", "English")}</a><button class="tb" title="${t("Theme", "المظهر")}">${icon(dark ? "sun" : "moon")}</button></div>
      <nav class="ntabs" aria-label="${t("Result types", "أنواع النتائج")}">${tabs}<span class="sp"></span><button class="nfilter">${t("Any time", "أي وقت")}${icon("chevron-down")}</button><button class="nfilter">${t("Any language", "أي لغة")}${icon("chevron-down")}</button></nav>
    </header>`;
  }

  window.Nour = { mark, letter, header };
})();
