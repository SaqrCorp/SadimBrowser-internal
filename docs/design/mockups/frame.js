/*
 * Shared pieces of the Sadim mockups: the language, theme and motion switches, the Saqr Icons helper, the real tab
 * list and the browser frame (horizontal tabs, vertical tabs, compact). Each screen page loads assets/icons.js, this
 * file, then calls Mock.render(). Query: ?lang=en|ar&theme=light|dark&density=regular|compact&motion=full|reduced.
 */
(() => {
  const q = new URLSearchParams(location.search);
  const lang = q.get("lang") === "ar" ? "ar" : "en";
  const root = document.documentElement;
  root.lang = lang;
  root.dir = lang === "ar" ? "rtl" : "ltr";
  if (q.get("theme") === "dark") root.classList.add("dark");
  if (q.get("density") === "compact") root.classList.add("compact");
  if (q.get("motion") === "reduced") root.classList.add("reduced");

  const FLIP = new Set(["arrow-left", "arrow-right", "chevron-left", "chevron-right", "panel-left", "panel-right", "undo-2", "send", "list", "external-link", "arrow-up-right"]);
  function icon(name, cls = "") {
    const body = window.SAQR_ICONS[name];
    if (!body) throw new Error(`Saqr Icons has no "${name}" in assets/icons.js`);
    const flip = FLIP.has(name) ? " flip" : "";
    return `<svg class="ic${flip} ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">${body}</svg>`;
  }
  const fav = (site) => `<img class="fav" src="assets/sites/${site}.png" alt="">`;
  const t = (en, ar) => (lang === "ar" ? ar : en);
  const n = (num) => (lang === "ar" ? String(num).replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[d]) : String(num));

  /* Real sites, with the titles their pages carry. A site's own title stays in its own language. */
  const TABS = [
    { site: "wikipedia", en: "Cairo Metro - Wikipedia", ar: "مترو القاهرة - ويكيبيديا", host: "en.wikipedia.org", hostAr: "ar.wikipedia.org", path: "/wiki/Cairo_Metro", pathAr: "/wiki/مترو_القاهرة" },
    { site: "aljazeera", en: "الجزيرة نت: آخر الأخبار", host: "www.aljazeera.net" },
    { site: "bbc", en: "بي بي سي نيوز عربي", host: "www.bbc.com" },
    { site: "github", en: "Pull requests · SaqrCorp/SadimBrowser", host: "github.com" },
    { site: "mdn", en: "CSS logical properties and values - CSS | MDN", host: "developer.mozilla.org" },
    { site: "stackoverflow", en: "Flexbox order in right-to-left layouts - Stack Overflow", host: "stackoverflow.com" },
    { site: "youtube", en: "IBM Plex Sans Arabic: designing the typeface - YouTube", host: "www.youtube.com", audio: true },
    { site: "reuters", en: "World News | Latest Top Stories | Reuters", host: "www.reuters.com" },
    { site: "nytimes", en: "The New York Times - Breaking News, US News, World News and Videos", host: "www.nytimes.com" },
    { site: "figma", en: "Sadim frame - Figma", host: "www.figma.com" },
    { site: "mawdoo3", en: "ما هي عاصمة المغرب - موضوع", host: "mawdoo3.com" },
    { site: "kooora", en: "نتائج المباريات - كووورة", host: "www.kooora.com" },
    { site: "hespress", en: "هسبريس: جريدة إلكترونية مغربية", host: "www.hespress.com" },
    { site: "noon", en: "نون: تسوق أونلاين في السعودية", host: "www.noon.com" },
    { site: "arxiv", en: "[1706.03762] Attention Is All You Need", host: "arxiv.org" },
    { site: "skynewsarabia", en: "سكاي نيوز عربية", host: "www.skynewsarabia.com" },
    { site: "linkedin", en: "Feed | LinkedIn", host: "www.linkedin.com" },
    { site: "maps", en: "Google Maps", host: "www.google.com" },
  ];
  const PINS = [
    { site: "gmail", en: "Inbox (3) - Gmail" },
    { site: "wasl", en: "Wasl" },
    { site: "notion", en: "Notion" },
    { site: "figma", en: "Figma" },
  ];
  const title = (tab) => (lang === "ar" && tab.ar ? tab.ar : tab.en);
  const dirOf = (s) => (/[\u0600-\u06FF]/.test(s) ? "rtl" : "ltr");
  // A title keeps its own direction, so its ellipsis falls at its own end, and aligns to the interface start.
  const bdi = (s) => `<span class="t" dir="${dirOf(s)}">${s}</span>`;

  function toolbar({ url, urlFocus = false, urlHtml = "", sidebarOn = true, wasl = false, caption = true } = {}) {
    const page = TABS[0];
    const host = lang === "ar" ? page.hostAr : page.host;
    const path = lang === "ar" ? page.pathAr : page.path;
    const addr = url ?? `<span class="addr ltr"><b>${host}</b>${path}</span>`;
    return `<div class="toolbar" role="toolbar">
      <button class="tb ${sidebarOn ? "" : ""}" title="${t("Sidebar", "الشريط الجانبي")}">${icon("panel-left")}</button>
      <span class="sep"></span>
      <button class="tb" title="${t("Back", "رجوع")}">${icon("arrow-left")}</button>
      <button class="tb" title="${t("Forward", "تقدّم")}" disabled>${icon("arrow-right")}</button>
      <button class="tb" title="${t("Reload", "أعد التحميل")}">${icon("rotate-cw")}</button>
      <div class="urlbar ${urlFocus ? "focus" : ""}">${urlFocus ? "" : icon("lock")}${urlHtml || addr}</div>
      <button class="tb" title="${t("Downloads", "التنزيلات")}">${icon("download")}</button>
      <button class="tb" title="${t("Add-ons", "الإضافات")}">${icon("puzzle")}</button>
      <button class="tb ${wasl ? "on" : ""}" title="${t("Wasl", "وصل")}"><img class="fav" src="assets/sites/wasl.png" alt=""></button>
      <button class="tb" title="${t("Menu", "القائمة")}">${icon("menu")}</button>
      ${caption ? `<div class="caption" aria-hidden="true"><span>${icon("minus")}</span><span>${icon("square")}</span><span>${icon("x")}</span></div>` : ""}
    </div>`;
  }

  function vtab(tab, i, sel) {
    const s = title(tab);
    return `<div class="vtab ${i === sel ? "sel" : ""}" data-i="${i}" title="${s}">${fav(tab.site)}${bdi(s)}${tab.audio ? icon("volume-2", "state") : ""}<span class="x">${icon("x")}</span></div>`;
  }

  function sidebar({ sel = 0, rail = false, count = 14, groups = true, extra = "", pins: showPins = true } = {}) {
    const pins = PINS.map((p, i) => `<div class="pin" title="${p.en}">${fav(p.site)}</div>`).join("");
    const rest = TABS.slice(0, count);
    const g1 = rest.slice(0, 4);
    const g2 = rest.slice(4, 7);
    const loose = rest.slice(7);
    const group = (name, list, off) =>
      `<div class="group-h">${icon("chevron-down")}<span class="t">${name}</span></div><div class="group-tabs">${list.map((x, k) => vtab(x, off + k, sel)).join("")}</div>`;
    const list = groups
      ? group(t("Cairo trip", "رحلة القاهرة"), g1, 0) + group(t("Sadim work", "عمل سديم"), g2, 4) + loose.map((x, k) => vtab(x, 7 + k, sel)).join("")
      : rest.map((x, k) => vtab(x, k, sel)).join("");
    return `<nav class="sidebar ${rail ? "rail" : ""}" aria-label="${t("Tabs", "التبويبات")}">
      ${showPins ? `<div class="pins">${pins}</div>` : ""}
      <div class="vtabs">${list}
        ${sel === -1 ? `<div class="vtab sel"><img class="fav" src="../../../brand/sadim/sadim-tile-small.svg" alt="">${bdi(t("New tab", "تبويب جديد"))}<span class="x">${icon("x")}</span></div>` : ""}
        <div class="vtab newtab-row">${icon("plus")}<span class="t">${t("New tab", "تبويب جديد")}</span></div>
      </div>
      ${extra}
      <div class="launcher">
        <button class="tb" title="${t("Later", "لاحقًا")}">${icon("inbox")}</button>
        <button class="tb" title="${t("History", "السجل")}">${icon("clock")}</button>
        <button class="tb" title="${t("Bookmarks", "الإشارات المرجعية")}">${icon("bookmark")}</button>
        <button class="tb" title="${t("Wasl", "وصل")}"><img class="fav" src="assets/sites/wasl.png" alt=""></button>
      </div>
    </nav>`;
  }

  function htabs({ sel = 0, count = 18 } = {}) {
    const pins = PINS.slice(0, 2).map((p) => `<div class="htab pinned" title="${p.en}">${fav(p.site)}</div>`).join("");
    const tabs = TABS.slice(0, count)
      .map((x, i) => `<div class="htab ${i === sel ? "sel" : ""}" title="${title(x)}">${fav(x.site)}${bdi(title(x))}<span class="x">${icon("x")}</span></div>`)
      .join("");
    return `<div class="tabstrip"><div class="tabs">${pins}${tabs}</div>
      <button class="tb" title="${t("New tab", "تبويب جديد")}">${icon("plus")}</button>
      <button class="tb" title="${t("List all tabs", "اعرض كل التبويبات")}">${icon("chevron-down")}</button>
      <div class="caption" aria-hidden="true"><span>${icon("minus")}</span><span>${icon("square")}</span><span>${icon("x")}</span></div></div>`;
  }

  function article() {
    return lang === "ar"
      ? `<article class="article" dir="rtl"><h1>مترو القاهرة</h1><div class="meta">من ويكيبيديا، الموسوعة الحرة</div>
        <p>مترو أنفاق القاهرة شبكة النقل السريع في القاهرة الكبرى بمصر. افتُتح خطه الأول عام 1987، وتضم الشبكة اليوم ثلاثة خطوط عاملة، والخط الرابع قيد الإنشاء.</p>
        <p>يمر الخط الأول من حلوان في الجنوب إلى المرج الجديدة في الشمال، ويربط الخط الثاني شبرا الخيمة بالمنيب عبر وسط المدينة، ويصل الخط الثالث بين عدلي منصور والكيت كات.</p>
        <p>تشغّل الشبكة الشركة المصرية لإدارة وتشغيل المترو، وتنقل ملايين الركاب يوميًا.</p></article>`
      : `<article class="article" dir="ltr"><h1>Cairo Metro</h1><div class="meta">From Wikipedia, the free encyclopedia</div>
        <p>The Cairo Metro is the rapid transit system in Greater Cairo, Egypt. Its first line opened in 1987; the network has three lines in service and a fourth under construction.</p>
        <p>Line 1 runs from Helwan in the south to New El-Marg in the north. Line 2 links Shubra El Kheima with El Mounib through the city centre, and Line 3 runs between Adly Mansour and Kit Kat.</p>
        <p>The network is run by the Egyptian Company for Metro Management and Operation and carries millions of passengers a day.</p></article>`;
  }

  /* layout: vertical | rail | horizontal. content: HTML for the page area. end: HTML for a panel at the inline end. */
  function frame({ layout = "vertical", sel = 0, content = article(), end = "", tb = {}, sb = {}, ht = {} } = {}) {
    if (layout === "horizontal") {
      return `<div class="window horizontal">${htabs({ sel, ...ht })}${toolbar({ ...tb, caption: false })}
        <div class="body-row"><span></span><main class="content">${content}</main>${end ? `<aside class="endpanel">${end}</aside>` : "<span></span>"}</div></div>`;
    }
    return `<div class="window">${toolbar(tb)}
      <div class="body-row">${sidebar({ sel, rail: layout === "rail", ...sb })}<main class="content">${content}</main>${end ? `<aside class="endpanel">${end}</aside>` : "<span></span>"}</div></div>`;
  }

  window.Mock = { lang, t, n, icon, fav, TABS, PINS, title, bdi, dirOf, toolbar, sidebar, htabs, frame, article, q };
  window.Mock.render = (html) => {
    document.body.innerHTML = html;
    document.title = document.title || "Sadim mockup";
    document.documentElement.dataset.ready = "1";
  };
})();
