/*
 * Sadim everywhere (owner, 2026-12-17): every screen in one style. Each screen is a function returning the frame's
 * options; frame() draws the window in the horizontal layout (default, tabs above the address bar) or the sidebar one
 * (&layout=vertical), as .agents/memory/two-tab-layouts.md says.
 * Words are Sadim's own, in English and Arabic; icons are Saqr Icons (assets/icons.js).
 */
(() => {
  const { t, icon, fav, q } = Mock;
  // Digits stay Western in both languages (AGENTS.md section 5, international defaults)
  const n = (x) => String(x);
  const root = document.documentElement;
  const screen = q.get("screen") || "newtab";
  const theme = q.get("theme") === "dark" ? "dark" : "light";
  root.classList.add(theme);

  // Focus mode (compact mode and focus mode merged): name, key and behaviour from
  // docs/research/2026-12-17-compact-focus-mode.md section 4. Ctrl+Shift+F is free in ESR 153 and has no AltGr clash.
  const FOCUS = { name: t("Focus mode", "وضع التركيز"), leave: t("Leave focus mode", "الخروج من وضع التركيز"), key: "Ctrl+Shift+F", peek: "Ctrl+L" };

  const WASL = `<svg class="ic" viewBox="-1 -1 90 52" fill="currentColor" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="7" d="M13.115 1A1 1 0 0 1 14.115 0H86.4A1 1 0 0 1 87.4 1V48.6A1 1 0 0 1 86.4 49.6H1.173C.161 49.6-.211 48.27.654 47.745L12.634 40.468C12.933 40.287 13.115 39.963 13.115 39.613Z"/><rect x="32.1" y="9.7" width="10.8" height="24.2" rx="2.2"/><rect x="67.8" y="9.7" width="10.8" height="24.2" rx="2.2"/></svg>`;
  const MARK = `<img class="fav" src="../../../brand/sadim/sadim-mark-auto.svg" alt="">`;
  const tb = (name, title, cls = "") => `<button class="tb ${cls}" title="${title}">${name.startsWith("<") ? name : icon(name)}</button>`;
  const kbd = (k) => `<kbd>${k}</kbd>`;

  const TABS = [
    { site: "wikipedia", title: t("Cairo Metro - Wikipedia", "مترو القاهرة - ويكيبيديا"), host: t("en.wikipedia.org", "ar.wikipedia.org"), path: t("/wiki/Cairo_Metro", "/wiki/مترو_القاهرة") },
    { site: "github", title: "Pull requests · SaqrCorp/SadimBrowser", host: "github.com", path: "/SaqrCorp/SadimBrowser/pulls" },
    { site: "aljazeera", title: "الجزيرة نت: آخر الأخبار", host: "www.aljazeera.net", path: "/" },
    { site: "mdn", title: "CSS logical properties and values - CSS | MDN", host: "developer.mozilla.org", path: "/en-US/docs/Web/CSS/CSS_logical_properties_and_values" },
    { site: "youtube", title: "IBM Plex Sans Arabic: designing the typeface - YouTube", host: "www.youtube.com", path: "/watch" },
    { site: "stackoverflow", title: "Flexbox order in right-to-left layouts - Stack Overflow", host: "stackoverflow.com", path: "/questions" },
  ];
  const dirOf = (s) => (/[\u0600-\u06FF]/.test(s) ? "rtl" : "ltr");
  const title = (s) => `<span class="t" dir="${dirOf(s)}">${s}</span>`;
  const NEWTAB = { newtab: true, title: t("New tab", "تبويب جديد") };

  /* ---------- the frame ---------- */
  function urlbar(o) {
    if (o.typing != null) return `<div class="urlbar typing"><span class="id">${icon("search")}</span><span>${o.typing}</span></div>`;
    if (!o.tab || o.tab.newtab) return `<div class="urlbar"><span class="id">${icon("search")}</span><span class="ph">${t("Search with Nour or enter an address", "ابحث في نور أو أدخل عنوانًا")}</span></div>`;
    if (o.tab.about) return `<div class="urlbar"><span class="id">${MARK}</span><span class="host ltr">${o.tab.about}</span></div>`;
    return `<div class="urlbar"><span class="id ${o.idOpen ? "open" : ""}">${icon(o.tab.insecure ? "triangle-exclamation-point" : "lock")}</span><span class="host ltr">${o.tab.host}</span><span class="path ltr">${o.tab.path || ""}</span></div>`;
  }
  function toolbar(o) {
    const extra = o.private ? `<span class="tag">${icon(o.tor ? "globe-lock" : "venetian-mask")}${o.tor ? t("Tor", "تور") : t("Private", "خاصة")}</span>` : "";
    return `<div class="toolbar">
      ${o.layout === "horizontal" ? "" : tb("panel-left", t("Sidebar", "الشريط الجانبي"))}
      ${tb("arrow-left", t("Back", "رجوع"))}${tb("arrow-right", t("Forward", "تقدّم"), "")}${tb("rotate-cw", t("Reload", "أعد التحميل"))}
      <span class="spring"></span>${urlbar(o)}<span class="spring"></span>${extra}
      ${o.vpn ? tb("shield-check", "VPN", o.vpnOpen ? "pressed" : "") : ""}
      ${o.private ? "" : tb(WASL, t("Wasl", "وصل"), o.wasl ? "pressed" : "")}
      ${tb("download", t("Downloads", "التنزيلات"), o.downloadsOpen ? "pressed" : "")}
      ${tb("menu", t("Menu", "القائمة"), o.menuOpen ? "pressed" : "")}
    </div>`;
  }
  const PINS = ["gmail", "wasl", "notion", "figma"];
  function tabRow(tab, sel, extra = "") {
    const iconHtml = tab.newtab ? MARK : tab.pair ? `<span class="pair">${fav(tab.pair[0])}${fav(tab.pair[1])}</span>` : tab.mark ? tab.mark : fav(tab.site);
    return `<div class="tab ${sel ? "sel" : ""} ${tab.unloaded ? "unloaded" : ""} ${extra}">${iconHtml}${title(tab.title)}<span class="x">${icon("x")}</span></div>`;
  }
  function tabList(o) {
    const list = o.tabs || [NEWTAB, ...TABS.slice(0, 5)];
    return list.map((tab, i) => tabRow(tab, i === (o.sel ?? 0), o.hoverTab === i ? "hover" : "")).join("");
  }
  /* The sidebar's foot: Sadim's quick panels share one row with the spaces; a panel takes the tab list's place */
  function sideFoot(o) {
    const p = (name, label, key) => `<span class="space ${o.panel === key ? "on" : ""}" title="${label}">${icon(name)}</span>`;
    return `<div class="foot">
      <span class="space ${o.panel ? "" : "on"}" title="${t("Main", "الرئيسية")}">${icon("house")}</span>
      <span class="space" title="${t("Work", "العمل")}"><span class="dot" style="background:#3a7d5a"></span></span>
      <span class="spring"></span>
      <span class="space" title="${FOCUS.name} (${FOCUS.key})">${icon("maximize")}</span>
      ${p("clock", t("History", "السجل"), "history")}${p("bookmark", t("Read later", "اقرأ لاحقًا"), "later")}${p("download", t("Downloads", "التنزيلات"), "downloads")}${p("volume-2", t("Playing now", "يعمل الآن"), "media")}
    </div>`;
  }
  function sidebar(o) {
    if (o.sidebarHtml) return `<nav class="sidebar">${o.sidebarHtml}${sideFoot(o)}</nav>`;
    const pins = (o.private ? [] : PINS).map((s) => `<div class="pin">${fav(s)}</div>`).join("");
    return `<nav class="sidebar">${pins ? `<div class="pins">${pins}</div>` : ""}
      <div class="tabs">${tabList(o)}<button class="tb newtab" title="${t("New tab", "تبويب جديد")}">${icon("plus")}</button></div>
      ${o.private ? "" : sideFoot(o)}</nav>`;
  }
  function strip(o) {
    const list = o.tabs || [NEWTAB, ...TABS.slice(0, 4)];
    const pins = (o.private ? [] : PINS).map((s) => `<div class="pin tab">${fav(s)}</div>`).join("");
    return `<div class="strip">${pins}${pins ? `<span class="sep"></span>` : ""}${list.map((tab, i) => tabRow(tab, i === (o.sel ?? 0))).join("")}
      <button class="tb newtab" title="${t("New tab", "تبويب جديد")}">${icon("plus")}</button>
      ${o.private ? "" : `<span class="space on" title="${t("Main", "الرئيسية")}">${icon("house")}</span>`}</div>`;
  }
  function frame(o) {
    const want = o.layout || q.get("layout") || "horizontal";
    const layout = want === "vertical" || want === "sidebar" ? "sidebar" : "horizontal";
    o.layout = layout;
    document.body.className = [layout === "horizontal" ? "horizontal" : "vertical", o.focus ? "focus" : ""].join(" ");
    if (o.private) root.classList.add("private");
    const tool = o.toolpanel ? `<aside class="toolpanel ${o.toolEnd ? "end" : ""}">${o.toolpanel}</aside>` : "";
    const pageCls = o.split ? "page split" : "page";
    const body = layout === "horizontal"
      ? `${readLine(o)}${strip(o)}${toolbar(o)}<div class="below">${o.toolEnd ? "" : tool}<main class="${pageCls}">${o.page}</main>${o.toolEnd ? tool : ""}</div>`
      : `${readLine(o)}${toolbar(o)}<div class="below">${sidebar(o)}${o.toolEnd ? "" : tool}<main class="${pageCls}">${o.page}</main>${o.toolEnd ? tool : ""}</div>`;
    return `<div class="frame-picture" aria-hidden="true"></div><div class="window">${body}</div>${o.overlay || ""}`;
  }

  /* ---------- pages ---------- */
  const article = (find) => {
    const m = (w, cur) => (find ? `<mark class="${cur ? "cur" : ""}">${w}</mark>` : w);
    return t(
      `<div class="doc"><h1>Cairo ${m("Metro", 1)}</h1><p>The Cairo ${m("Metro")} is the rapid transit system in Greater Cairo, Egypt. It was the first of the two full metro systems in Africa and the Arab world. Its first line opened in 1987 between Helwan and Ramses Square.</p><p>The network has three lines. Line 1 runs north to south along the Nile, Line 2 crosses under the river to Giza, and Line 3 links the airport to the west of the city. A fourth line is being built.</p><p>Trains run from early morning until after midnight. The first two cars of each train are kept for women. Tickets are priced by the number of stations travelled, and the ${m("metro")} carries more than three million people a day.</p><p>Line 3 opened in stages from 2012. Its stations under Downtown were dug beside some of the oldest buildings in the city.</p></div>`,
      `<div class="doc"><h1>${m("مترو", 1)} القاهرة</h1><p>${m("مترو")} أنفاق القاهرة هو شبكة النقل السريع في القاهرة الكبرى بمصر، وأول شبكة مترو كاملة في أفريقيا والعالم العربي. افتُتح خطه الأول عام 1987 بين حلوان وميدان رمسيس.</p><p>تضم الشبكة ثلاثة خطوط: يمتد الخط الأول من الشمال إلى الجنوب بمحاذاة النيل، ويعبر الخط الثاني تحت النهر إلى الجيزة، ويصل الخط الثالث المطار بغرب المدينة. ويجري إنشاء خط رابع.</p><p>تعمل القطارات من الصباح الباكر حتى ما بعد منتصف الليل، وتُخصَّص أول عربتين في كل قطار للنساء. ويُحسب سعر التذكرة بعدد المحطات، وينقل ${m("المترو")} أكثر من ثلاثة ملايين راكب يوميًا.</p><p>افتُتح الخط الثالث على مراحل منذ عام 2012، وحُفرت محطاته تحت وسط البلد بجوار بعض أقدم مباني المدينة.</p></div>`
    );
  };

  /* The new tab, reorganised: the mark and the search box alone in the middle; the cards in one row at the bottom */
  function home(o = {}) {
    const today = `<section class="hcard"><h3>${icon("calendar")}${t("Today", "اليوم")}<span class="more" title="${t("Hide this card", "أخفِ هذه البطاقة")}">${icon("ellipsis")}</span></h3>
      <div class="big"><bdi dir="ltr">9:41</bdi> <small>${t("AM", "ص")}</small></div>
      <div class="sec">${t("Wednesday 16 December", "الأربعاء 16 ديسمبر")}${o.regional ? t(" · 25 Jumada al-Akhirah 1448", " · 25 جمادى الآخرة 1448") : ""}</div>
      <div class="item">${icon("cloud-sun")}<span class="t">${t("17°C Partly cloudy, Cairo", "17°م غائم جزئيًا، القاهرة")}</span></div>
      ${o.regional ? `<div class="item">${icon("clock")}<span class="t">${t("Asr at 2:51 PM", "العصر 2:51 م")}</span><span class="when">${t("in 1 h 10 min", "بعد ساعة و10 دقائق")}</span></div>` : ""}</section>`;
    const shield = `<section class="hcard"><h3>${icon("shield-check")}SShield<span class="more">${icon("ellipsis")}</span></h3>
      <div class="big">${n("1,284")}</div>
      <div class="sec">${t("ads and trackers blocked this week, counted on this device", "إعلانًا ومتتبّعًا حُجبت هذا الأسبوع، عُدّت على هذا الجهاز")}</div>
      <div class="kv"><span>${t("Ads", "إعلانات")}</span><b>${n(812)}</b><span>${t("Trackers", "متتبّعات")}</span><b>${n(455)}</b><span>${t("Harmful sites", "مواقع ضارة")}</span><b>${n(17)}</b></div>
      <div class="foot">${icon("info")}<a href="#">${t("How we count", "كيف نعدّ")}</a></div></section>`;
    const reading = `<section class="hcard"><h3>${icon("book-open-text")}${t("Where you left off", "من حيث توقّفت")}<span class="more">${icon("ellipsis")}</span></h3>
      <div class="item">${fav("mdn")}<span class="t" dir="ltr">CSS logical properties and values</span><span class="when">${t("Read later", "اقرأ لاحقًا")}</span></div>
      <div class="item">${fav("wikipedia")}<span class="t">${t("Cairo Metro", "مترو القاهرة")}</span><span class="when">${t("8 min left", "باقي 8 دقائق")}</span></div>
      <div class="item">${fav("youtube")}<span class="t" dir="ltr">IBM Plex Sans Arabic: designing</span><span class="when">${t("closed 2 h ago", "أُغلق قبل ساعتين")}</span></div>
      <div class="foot">${icon("bookmark")}${t("Read later works offline", "اقرأ لاحقًا يعمل دون اتصال")}</div></section>`;
    const news = o.news
      ? `<section class="hcard news"><h3>${icon("newspaper")}${t("Headlines from Nour", "عناوين من نور")}<span class="more">${icon("ellipsis")}</span></h3>
        <div class="item"><span class="t">${t("Egypt opens Line 4's first stations to riders", "مصر تفتح أولى محطات الخط الرابع للركاب")}</span></div>
        <div class="sec">Reuters · ${t("1 h", "ساعة")}</div>
        <div class="item"><span class="t">${t("Arabic fonts get better hinting in browsers", "تحسين عرض الخطوط العربية في المتصفحات")}</span></div>
        <div class="sec">${t("BBC Arabic", "بي بي سي عربي")} · ${t("3 h", "3 ساعات")}</div>
        <div class="foot">${icon("search")}<a href="#">${t("More on Nour", "المزيد في نور")}</a></div></section>`
      : `<section class="hcard offer"><h3>${icon("newspaper")}${t("Headlines from Nour", "عناوين من نور")}</h3>
        <div class="sec">${t("Top stories in your language, picked by Nour. Sadim sends Nour only the language.", "أهم الأخبار بلغتك، يختارها نور. لا يرسل سديم إلى نور سوى اللغة.")}</div>
        <div class="switchline"><span>${t("Show headlines", "اعرض العناوين")}</span><span class="toggle"></span></div></section>`;
    return `<div class="home">
      <div class="corners"><button class="corner" title="${t("Customise", "خصّص")}">${icon("sliders-horizontal")}</button></div>
      <button class="corner credit" title="${t("About this picture", "عن هذه الصورة")}">${icon("info")}</button>
      <div class="center">
        <div class="brand"><img class="mark" src="../../../brand/sadim/sadim-mark-white.svg" alt=""><span class="word">${t("Sadim", "سديم")}</span></div>
        <div class="searchwrap"><div class="search"><img class="nour-on-dark" src="assets/sites/nour-mark-white.svg" alt=""><img class="nour-on-light" src="assets/sites/nour-mark-black.svg" alt="">${t("Search with Nour or enter an address", "ابحث في نور أو أدخل عنوانًا")}<span class="k ltr">/</span></div></div>
      </div>
      <div class="cards">${today}${shield}${reading}${news}</div>
    </div>`;
  }

  function customise() {
    const sw = (label, on, sub = "") => `<div class="row"><span class="grow">${label}${sub ? `<span class="sub">${sub}</span>` : ""}</span><span class="toggle ${on ? "on" : ""}"></span></div>`;
    return `<aside class="drawer"><h2>${t("Customise the new tab", "خصّص التبويب الجديد")}${icon("x")}</h2>
      <h3>${t("Picture", "الصورة")}</h3>
      <div class="thumbs"><div class="on" style="background-image:url(assets/images/potd-nilgiris.jpg)"></div><div style="background-image:url(assets/images/petra-03.jpg)"></div><div style="display:grid;place-items:center">${icon("image")}</div></div>
      ${sw(t("Picture of the day", "صورة اليوم"), true, t("From Wikimedia Commons, once a day", "من ويكيميديا كومنز، مرة في اليوم"))}
      <h3>${t("Cards", "البطاقات")}</h3>
      ${sw(t("Today: time, date and weather", "اليوم: الوقت والتاريخ والطقس"), true)}
      ${sw("SShield", true, t("Counts from this device only", "أرقام من هذا الجهاز فقط"))}
      ${sw(t("Where you left off", "من حيث توقّفت"), true, t("Read later and recently closed tabs", "اقرأ لاحقًا والتبويبات المغلقة مؤخرًا"))}
      ${sw(t("Headlines from Nour", "عناوين من نور"), false)}
      ${sw(t("Prayer times and Hijri date", "مواقيت الصلاة والتاريخ الهجري"), false, t("Regional, off until you turn it on", "إقليمي، مطفأ حتى تشغّله"))}
      ${sw(t("Shortcuts", "الاختصارات"), false)}
      <div class="row"><span class="grow muted">${t("No sponsored cards. Nothing here is an ad.", "لا بطاقات مموّلة. لا شيء هنا إعلان.")}</span></div>
    </aside>`;
  }

  function settingsNav(sel) {
    const items = [
      ["general", "settings", t("General", "عام")], ["home", "house", t("Home and new tab", "الصفحة الرئيسية والتبويب الجديد")], ["search", "search", t("Search", "البحث")],
      ["tabs", "layers", t("Tabs and spaces", "التبويبات والمساحات")], ["privacy", "shield-check", t("Privacy and SShield", "الخصوصية وSShield")], ["vpn", "globe-lock", "VPN"],
      ["perf", "hard-drive-download", t("Performance", "الأداء")], ["lang", "languages", t("Languages and region", "اللغات والمنطقة")], ["wasl", WASL, t("Wasl", "وصل")],
    ];
    return `<nav><h2><img src="../../../brand/sadim/sadim-mark-auto.svg" alt="">${t("Settings", "الإعدادات")}</h2>
      <div class="field" style="margin:0 2px 12px">${icon("search")}<span class="ph">${t("Find a setting", "ابحث عن إعداد")}</span><span class="k ltr" style="margin-inline-start:auto;color:var(--sadim-text-muted)">Ctrl+F</span></div>
      ${items.map(([k, ic, label]) => `<a class="${k === sel ? "sel" : ""}">${ic.startsWith("<") ? ic : icon(ic)}${label}</a>`).join("")}
      <div class="sep"></div><a>${icon("puzzle")}${t("Add-ons and themes", "الإضافات والسمات")}</a><a>${icon("info")}${t("About Sadim", "عن سديم")}</a></nav>`;
  }
  const srow = (label, sub, ctl) => `<div class="srow"><span class="grow">${label}${sub ? `<span class="sub">${sub}</span>` : ""}</span>${ctl}</div>`;
  const tog = (on) => `<span class="toggle ${on ? "on" : ""}"></span>`;
  const sel = (v) => `<span class="select">${v}${icon("chevron-down")}</span>`;

  function settingsGeneral() {
    return `<div class="settings">${settingsNav("general")}<main><h1>${t("General", "عام")}</h1>
      <section class="card"><h3>${t("Sadim is not your default browser", "سديم ليس متصفحك المبدئي")}</h3><p class="lead">${t("Links from other apps open in another browser.", "تُفتح روابط التطبيقات الأخرى في متصفح آخر.")}</p>
        ${srow(t("Open links from other apps in Sadim", "افتح روابط التطبيقات الأخرى في سديم"), "", `<span class="btn primary">${t("Make default", "اجعله المبدئي")}</span>`)}</section>
      <section class="card"><h3>${t("Start-up", "البدء")}</h3>
        ${srow(t("Open your tabs from last time", "افتح تبويبات المرة السابقة"), t("Spaces and pinned tabs always come back", "المساحات والتبويبات المثبّتة تعود دائمًا"), tog(true))}</section>
      <section class="card"><h3>${t("Browser layout", "تخطيط المتصفح")}</h3>
        ${srow(t("Tabs", "التبويبات"), t("Change it any time from the tab menu too", "غيّره متى شئت من قائمة التبويب أيضًا"), `<span class="seg"><span class="on">${t("Across the top", "في الأعلى")}</span><span>${t("At the side", "على الجانب")}</span></span>`)}
        ${srow(FOCUS.name, t("Thin the toolbar to one line with the address while you read. Off until you turn it on.", "اجعل شريط الأدوات سطرًا واحدًا فيه العنوان وأنت تقرأ. مطفأ حتى تشغّله."), `${kbd(FOCUS.key)}${tog(false)}`)}
        <div class="subrows off">
        ${srow(t("Show your tabs and tools when the pointer rests on the line", "أظهر التبويبات والأدوات حين يستقر المؤشر على السطر"), "", tog(true))}
        ${srow(t("Show them with a swipe down from the top", "أظهرها بالسحب إلى أسفل من أعلى النافذة"), t("Two fingers on a trackpad, or one on a touch screen", "بإصبعين على لوحة اللمس أو بإصبع على شاشة اللمس"), tog(true))}
        ${srow(t("Show the sidebar when the pointer rests at the window's edge", "أظهر الشريط الجانبي حين يستقر المؤشر عند حافة النافذة"), t("Tabs at the side only. The address stays at the top either way.", "للتبويبات على الجانب فقط. يبقى العنوان في الأعلى في الحالتين."), tog(false))}</div></section>
      <section class="card"><h3>${t("Bring your browser with you", "انقل متصفحك معك")}</h3>
        ${srow(t("Import from Arc, Chrome, Edge, Brave or Firefox", "استورد من Arc أو Chrome أو Edge أو Brave أو Firefox"), t("Bookmarks, history, passwords, and Arc's spaces", "العلامات والسجل وكلمات السر، ومساحات Arc"), `<span class="btn">${t("Import", "استورد")}</span>`)}</section>
      </main></div>`;
  }
  function settingsPrivacy() {
    return `<div class="settings">${settingsNav("privacy")}<main><h1>${t("Privacy and SShield", "الخصوصية وSShield")}</h1>
      <section class="card"><h3>SShield</h3><p class="lead">${t("Blocks ads, trackers and harmful sites before they load. Its lists update on their own.", "يحجب الإعلانات والمتتبّعات والمواقع الضارة قبل تحميلها، وتتحدّث قوائمه وحدها.")}</p>
        <div class="levels">
          <div class="level"><b>${icon("shield")}${t("Off", "مطفأ")}</b><span>${t("Everything loads", "يُحمَّل كل شيء")}</span></div>
          <div class="level on"><b>${icon("shield-check")}${t("Standard", "قياسي")}</b><span>${t("Ads, trackers and harmful sites. Recommended.", "الإعلانات والمتتبّعات والمواقع الضارة. موصى به.")}</span></div>
          <div class="level"><b>${icon("shield-half")}${t("Strict", "صارم")}</b><span>${t("Also cookie notices and pop-ups. Some sites may break.", "وإشعارات الكوكيز والنوافذ المنبثقة. قد تتعطّل بعض المواقع.")}</span></div>
        </div>
        ${srow(t("Sites where SShield is off", "مواقع أُطفئ فيها SShield"), t("3 sites", "3 مواقع"), `<span class="chev">${icon("chevron-right")}</span>`)}</section>
      <section class="card"><h3>${t("Browsing", "التصفح")}</h3>
        ${srow(t("Secure connections only", "اتصالات آمنة فقط"), t("Warns you before an unencrypted page loads", "ينبّهك قبل تحميل صفحة غير مشفّرة"), tog(true))}
        ${srow(t("Say no to cookie notices", "ارفض إشعارات الكوكيز"), "", tog(true))}
        ${srow(t("Ask sites not to sell or share your data", "اطلب من المواقع ألا تبيع بياناتك أو تشاركها"), t("Global Privacy Control", "التحكم العالمي في الخصوصية"), tog(true))}
        ${srow(t("Secure DNS", "DNS آمن"), t("Off. Quad9 is first when you turn it on.", "مطفأ. Quad9 أولًا عند تشغيله."), sel(t("Off", "مطفأ")))}</section>
      <section class="card"><h3>${t("What Sadim sends", "ما يرسله سديم")}</h3>
        ${srow(t("Usage data", "بيانات الاستخدام"), t("None. There is no switch because nothing is sent.", "لا شيء. لا يوجد مفتاح لأنه لا يُرسل شيء."), `<span class="muted">${t("Never", "أبدًا")}</span>`)}
        ${srow(t("Crash reports", "تقارير الأعطال"), t("Only when you tick Send after a crash", "فقط حين تختار الإرسال بعد العطل"), tog(false))}</section>
      </main></div>`;
  }
  function settingsPerf() {
    return `<div class="settings">${settingsNav("perf")}<main><h1>${t("Performance", "الأداء")}</h1>
      <section class="card"><h3>${t("Memory saver", "موفّر الذاكرة")}</h3><p class="lead">${t("Tabs you have not used for a while let go of their memory. They come back when you click them.", "تتخلّى التبويبات التي لم تستخدمها منذ مدة عن ذاكرتها، وتعود حين تنقر عليها.")}</p>
        ${srow(t("Unload tabs not used for", "أفرغ التبويبات غير المستخدمة منذ"), "", sel(t("1 hour", "ساعة")))}
        ${srow(t("Always keep these sites loaded", "أبقِ هذه المواقع محمّلة دائمًا"), "mail.google.com, www.figma.com", `<span class="btn small">${t("Edit", "عدّل")}</span>`)}</section>
      <section class="card"><h3>${t("Energy saver", "موفّر الطاقة")}</h3><p class="lead">${t("Lower frame rate and quieter background tabs. The frame's motion stops.", "معدّل إطارات أقل وتبويبات خلفية أهدأ، وتتوقف حركة الواجهة.")}</p>
        ${srow(t("On battery", "على البطارية"), t("Recommended", "موصى به"), `<span class="radio on"></span>`)}
        ${srow(t("Always", "دائمًا"), "", `<span class="radio"></span>`)}
        ${srow(t("Never", "أبدًا"), "", `<span class="radio"></span>`)}</section>
      <section class="card"><h3>${t("Data saver", "موفّر البيانات")}</h3>
        ${srow(t("Use less data", "استخدم بيانات أقل"), t("No autoplay, no video before you press play, animated pictures play once, no preloading", "لا تشغيل تلقائي، ولا تنزيل للفيديو قبل تشغيله، والصور المتحركة مرة واحدة، ولا تحميل مسبق"), tog(false))}</section>
      </main></div>`;
  }

  const ROW = (ic, label, k = "", cls = "") => `<div class="row ${cls}">${ic ? (ic.startsWith("<") ? ic : icon(ic)) : `<span class="ic"></span>`}<span class="grow">${label}</span>${k ? `<span class="k">${k}</span>` : ""}</div>`;
  const SUB = (ic, label) => `<div class="row">${icon(ic)}<span class="grow">${label}</span><span class="chev">${icon("chevron-right")}</span></div>`;
  const anchorEnd = (px) => `inset-block-start:var(--pop-top);inset-inline-end:${px}px`;

  /* The main menu: grouped, shortcuts beside, Sadim's own quick window and compact focus */
  function mainMenu() {
    return `<div class="pop" style="${anchorEnd(8)};inline-size:330px">
      ${ROW("plus", t("New tab", "تبويب جديد"), "Ctrl+T")}${ROW("app-window", t("New window", "نافذة جديدة"), "Ctrl+N")}
      ${ROW("square", t("Quick window", "نافذة سريعة"))}
      ${ROW("venetian-mask", t("New private window", "نافذة خاصة جديدة"), "Ctrl+Shift+P")}${ROW("globe-lock", t("Private window with Tor", "نافذة خاصة عبر تور"), "Alt+Shift+N")}
      <div class="rule"></div>
      <div class="row hover">${icon("maximize")}<span class="grow">${FOCUS.name}</span><span class="k">${FOCUS.key}</span></div>
      ${ROW("columns-2", t("Split view", "العرض المقسوم"))}${ROW(WASL, t("Wasl", "وصل"), "Ctrl+Alt+X")}
      <div class="rule"></div>
      ${SUB("bookmark", t("Bookmarks and Read later", "العلامات واقرأ لاحقًا"))}${SUB("clock", t("History", "السجل"))}${ROW("download", t("Downloads", "التنزيلات"), "Ctrl+Shift+Y")}${ROW("key-round", t("Passwords", "كلمات السر"))}${ROW("puzzle", t("Add-ons and themes", "الإضافات والسمات"), "Ctrl+Shift+A")}
      <div class="rule"></div>
      ${ROW("printer", t("Print", "اطبع"), "Ctrl+P")}${ROW("text-search", t("Find in page", "ابحث في الصفحة"), "Ctrl+F")}${ROW("languages", t("Translate page", "ترجم الصفحة"))}
      <div class="row">${icon("zoom-in")}<span class="grow">${t("Zoom", "التكبير")}</span><span class="btn small">${icon("minus")}</span><span class="ltr" style="min-inline-size:40px;text-align:center">100%</span><span class="btn small">${icon("plus")}</span><span class="btn small" title="${t("Full screen", "ملء الشاشة")}">${icon("maximize")}</span></div>
      <div class="rule"></div>
      ${ROW("settings", t("Settings", "الإعدادات"))}${SUB("circle-question-mark", t("Help", "المساعدة"))}${ROW("power", t("Quit", "إنهاء"), "Ctrl+Q")}</div>`;
  }
  /* The tab menu: grouped by what you want to do with the tab, compact focus at the end */
  function tabMenu() {
    return `<div class="pop" style="inset-block-start:var(--tabmenu-top);inset-inline-start:var(--tabmenu-x);inline-size:340px">
      ${ROW("plus", t("New tab after this one", "تبويب جديد بعد هذا"))}${ROW("copy", t("Duplicate", "كرّر"))}${ROW("rotate-cw", t("Reload", "أعد التحميل"), "Ctrl+R")}
      <div class="rule"></div>
      ${SUB("folder", t("Move to a tab group", "انقل إلى مجموعة تبويبات"))}${SUB("layers", t("Move to a space", "انقل إلى مساحة"))}${ROW("columns-2", t("Show beside this tab", "اعرضه بجوار هذا التبويب"))}${ROW("pin", t("Pin", "ثبّت"))}
      <div class="rule"></div>
      ${ROW("bookmark", t("Read later", "اقرأ لاحقًا"))}${ROW("hard-drive-download", t("Free its memory now", "حرّر ذاكرته الآن"))}${ROW("volume-x", t("Mute", "اكتم الصوت"), "Ctrl+M")}
      <div class="rule"></div>
      <div class="row hover">${icon("maximize")}<span class="grow">${FOCUS.name}</span><span class="k">${FOCUS.key}</span></div>
      <div class="rule"></div>
      ${ROW("x", t("Close", "أغلق"), "Ctrl+W")}${SUB("copy-minus", t("Close more", "أغلق المزيد"))}${ROW("undo-2", t("Reopen the last closed tab", "أعد فتح آخر تبويب مغلق"), "Ctrl+Shift+T")}</div>`;
  }

  /* The page menu over a link: the quick window and split view are found here (docs/research/2026-12-17-killer-features.md rows 3 and 4) */
  function pageMenu() {
    const x = q.get("lang") === "ar" ? 560 : 560;
    return `<div class="pop" style="inset-block-start:250px;inset-inline-start:${x}px;inline-size:320px">
      ${ROW("external-link", t("Open link in a new tab", "افتح الرابط في تبويب جديد"))}${ROW("square", t("Open link in a quick window", "افتح الرابط في نافذة سريعة"), "", "hover")}${ROW("columns-2", t("Open link beside this tab", "افتح الرابط بجوار هذا التبويب"))}
      ${ROW("venetian-mask", t("Open link in a private window", "افتح الرابط في نافذة خاصة"))}
      <div class="rule"></div>
      ${ROW("bookmark", t("Read link later", "اقرأ الرابط لاحقًا"))}${ROW("link", t("Copy link", "انسخ الرابط"))}
      <div class="rule"></div>
      ${ROW(WASL, t("Ask Wasl about this link", "اسأل وصل عن هذا الرابط"))}${ROW("eye-off", t("Hide something on this page", "أخفِ شيئًا في هذه الصفحة"))}
      <div class="rule"></div>
      <div class="row">${icon("maximize")}<span class="grow">${FOCUS.name}</span><span class="k">${FOCUS.key}</span></div></div>`;
  }

  function sitePanel() {
    const cat = (k, v) => `<div style="display:flex;justify-content:space-between;padding:6px 10px;border-radius:6px;background:var(--sadim-muted)"><span>${k}</span><b style="font-variant-numeric:tabular-nums">${n(v)}</b></div>`;
    return `<div class="pop" style="inset-block-start:var(--pop-top);inset-inline-start:363px;inline-size:360px;padding:8px">
      <div class="row" style="padding:8px">${fav("wikipedia")}<span class="grow"><b class="ltr">${t("en.wikipedia.org", "ar.wikipedia.org")}</b><span class="sub">${icon("lock")} ${t("Secure connection", "اتصال آمن")}</span></span><span class="chev">${icon("chevron-right")}</span></div>
      <div class="rule"></div>
      <div class="row">${icon("shield-check")}<span class="grow"><b>${t("SShield on this site", "SShield على هذا الموقع")}</b><span class="sub">${t("Standard: ads, trackers and harmful sites", "قياسي: الإعلانات والمتتبّعات والمواقع الضارة")}</span></span><span class="toggle on"></span></div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;padding:4px 8px 8px">${cat(t("Ads", "إعلانات"), 6)}${cat(t("Trackers", "متتبّعات"), 4)}${cat(t("Annoyances", "مزعجات"), 1)}${cat(t("Site fixes", "إصلاحات"), 2)}</div>
      <div class="row">${icon("eye-off")}<span class="grow">${t("Hide something on this page", "أخفِ شيئًا في هذه الصفحة")}<span class="sub">${t("2 items hidden here, on this device only", "عنصران مخفيان هنا، على هذا الجهاز فقط")}</span></span><span class="chev">${icon("chevron-right")}</span></div>
      <div class="rule"></div>
      <div class="row">${icon("code")}<span class="grow">${t("Scripts", "السكربتات")}<span class="sub">${t("Many sites need them to work", "تحتاجها مواقع كثيرة لتعمل")}</span></span><span class="toggle on"></span></div>
      <div class="row">${icon("lock")}<span class="grow">${t("Secure connection only", "اتصال آمن فقط")}</span><span class="toggle on"></span></div>
      <div class="row">${icon("cookie")}<span class="grow">${t("Forget this site when Sadim closes", "انسَ هذا الموقع عند إغلاق سديم")}</span><span class="toggle"></span></div>
      <div class="rule"></div>
      <div class="row">${icon("camera")}<span class="grow">${t("Camera", "الكاميرا")}</span><span class="muted">${t("Allowed", "مسموح")}</span>${icon("x")}</div>
      <div class="row">${icon("map-pin")}<span class="grow">${t("Location", "الموقع")}</span><span class="muted">${t("Blocked", "محجوب")}</span>${icon("x")}</div>
      <div class="rule"></div>
      <div style="display:flex;gap:6px;padding:6px 8px"><span class="btn small">${t("Reset this site", "أعد ضبط الموقع")}</span><span class="btn small">${t("Clear its data", "امسح بياناته")}</span></div></div>`;
  }

  function downloadsPanel() {
    const item = (ic, name, status, extra = "") => `<div class="row" style="align-items:flex-start;padding:8px">${icon(ic)}<span class="grow"><span class="ltr" style="display:block">${name}</span><span class="sub">${status}</span>${extra}</span>${icon("folder")}</div>`;
    return `<div class="pop" style="${anchorEnd(48)};inline-size:360px">
      ${item("file-down", "sadim-153.9.0.1-ar.exe", t("71 of 96 MB · 12 s left", "71 من 96 م.ب · باقٍ 12 ث"), `<div class="bar" style="margin-block-start:6px"><i style="inline-size:74%"></i></div>`)}
      ${item("file-text", "cairo-metro-map.pdf", t("2.3 MB · en.wikipedia.org · 2 min ago", "2.3 م.ب · ar.wikipedia.org · قبل دقيقتين"))}
      ${item("file-archive", "report.zip", t("Blocked: SShield found it on a list of harmful files", "محجوب: وجده SShield في قائمة الملفات الضارة"))}
      <div class="rule"></div>${ROW("download", t("All downloads", "كل التنزيلات"), "Ctrl+Shift+Y")}</div>`;
  }

  /* History as a quick panel in the sidebar: it takes the tab list's place; the foot stays */
  function historyPanel() {
    const r = (site, ttl, time, hover) => `<div class="tab ${hover ? "sel" : ""}">${fav(site)}${title(ttl)}<span class="muted ltr" style="font-size:12px">${time}</span>${hover ? `<span title="${t("Delete", "احذف")}">${icon("trash")}</span>` : ""}</div>`;
    return `<div class="tabs">
      <div class="group">${icon("chevron-left")}${t("History", "السجل")}</div>
      <div class="field" style="margin-block-end:4px">${icon("search")}<span class="ph">${t("Search history", "ابحث في السجل")}</span></div>
      <div style="display:flex;gap:4px;margin-block-end:4px"><span class="seg" style="background:var(--sadim-hover)"><span class="on">${t("This space", "هذه المساحة")}</span><span>${t("All", "الكل")}</span></span></div>
      <div class="group" style="font-size:12px">${t("Recently closed", "أُغلقت مؤخرًا")}</div>
      ${r("youtube", "IBM Plex Sans Arabic: designing", "10:02")}
      <div class="group" style="font-size:12px">${t("Today", "اليوم")}</div>
      ${r("wikipedia", t("Cairo Metro - Wikipedia", "مترو القاهرة - ويكيبيديا"), "9:40", true)}${r("github", "Pull requests · SaqrCorp", "9:31")}${r("mdn", "CSS logical properties", "9:12")}
      <div class="group" style="font-size:12px">${t("Yesterday", "أمس")}</div>
      ${r("aljazeera", "الجزيرة نت: آخر الأخبار", "21:15")}${r("stackoverflow", "Flexbox order in RTL", "18:47")}${r("bbc", "بي بي سي نيوز عربي", "17:02")}
    </div>`;
  }

  function findBar() {
    return `<div class="pop" style="position:absolute;inset-block-end:14px;inset-inline-end:22px;display:flex;align-items:center;gap:6px;padding:6px">
      <div class="field" style="inline-size:220px">${icon("search")}<span>${t("metro", "مترو")}</span></div>
      <span class="muted" style="min-inline-size:64px;text-align:center">${t("1 of 3", "1 من 3")}</span>
      ${tb("chevron-up", t("Previous", "السابق"))}${tb("chevron-down", t("Next", "التالي"))}
      <span style="inline-size:1px;block-size:20px;background:var(--sadim-line)"></span>
      ${tb("highlighter", t("Highlight all", "ميّز الكل"), "pressed")}${tb("case-sensitive", t("Match case", "طابق حالة الأحرف"))}${tb("whole-word", t("Whole words", "كلمات كاملة"))}
      <span class="tag">${t("Ignores Arabic diacritics", "يتجاهل التشكيل")}</span>${tb("x", t("Close", "أغلق"))}</div>
      <div style="position:absolute;inset-block:8px;inset-inline-end:4px;inline-size:4px">${[18, 46, 71].map((p) => `<i style="position:absolute;inset-block-start:${p}%;inline-size:4px;block-size:3px;border-radius:1px;background:var(--sadim-steel)"></i>`).join("")}</div>`;
  }

  function privatePage(tor) {
    if (tor) {
      const r = (on, label) => `<div class="row">${`<span class="radio ${on ? "on" : ""}"></span>`}<span class="grow">${label}</span></div>`;
      return `<div class="doc" style="background:#2b203d;color:#ececee;display:grid;justify-content:center;align-content:start;padding-block-start:36px">
        <div style="inline-size:620px;display:grid;gap:14px">
          <h1 style="display:flex;align-items:center;gap:10px;margin:0">${icon("globe-lock")}${t("Private window with Tor", "نافذة خاصة عبر تور")}</h1>
          <p style="margin:0;color:#c9bcdc">${t("Sites see the address of a Tor relay, not yours. Nothing you do here is kept after you close every Tor window.", "ترى المواقع عنوان مُرحِّل في تور لا عنوانك، ولا يُحفظ شيء مما تفعله هنا بعد إغلاق كل نوافذ تور.")}</p>
          <section style="background:#392a51;border-radius:8px;padding:14px 16px;display:grid;gap:8px"><b style="display:flex;align-items:center;gap:8px">${icon("circle-check")}${t("Connected to the Tor network", "متصل بشبكة تور")}</b><div class="bar" style="background:#2b203d"><i style="inline-size:100%;background:#899caf"></i></div><span style="color:#c9bcdc">${t("Type an address or search in the address bar.", "اكتب عنوانًا أو ابحث في شريط العنوان.")}</span></section>
          <section style="background:#392a51;border-radius:8px;padding:12px 8px 8px"><b style="display:block;padding:0 8px 4px">${t("Bridges", "الجسور")}</b><p style="margin:0 8px 6px;font-size:13px;line-height:20px;color:#c9bcdc">${t("If Tor is blocked where you are, a bridge can reach it for you.", "إن كانت شبكة تور محجوبة حيث أنت، فقد يصل إليها جسر نيابةً عنك.")}</p>
            ${r(true, t("Connect directly", "الاتصال المباشر"))}${r(false, t("Built-in obfs4 bridges", "جسور obfs4 المضمّنة"))}${r(false, "Snowflake")}${r(false, t("Bridges I provide", "جسور أوفّرها بنفسي"))}</section>
          <p style="margin:0;color:#c9bcdc;font-size:13px">${t("It does not hide from your network that you use Tor, or stop a site from knowing who you are once you sign in.", "لا يُخفي عن شبكتك أنك تستخدم تور، ولا يمنع موقعًا من معرفتك بعد تسجيل دخولك.")}</p></div></div>`;
    }
    return `<div class="doc" style="background:#2b203d;color:#ececee;display:grid;justify-items:center;align-content:start;padding-block-start:16%">
      <div style="position:absolute;inset-block-start:18px;inset-inline-end:22px;color:#c9bcdc;font-size:15px"><bdi dir="ltr">9:41</bdi> ${t("AM", "ص")}</div>
      <img src="../../../brand/sadim/sadim-mark-white.svg" alt="" style="inline-size:36px;block-size:56px;margin-block-end:22px">
      <div style="inline-size:620px;display:flex;align-items:center;gap:12px;block-size:52px;padding-inline:16px;border-radius:6px;background:#392a51;color:#c9bcdc;font-size:15px"><img src="assets/sites/nour-mark-white.svg" alt="" style="inline-size:20px">${t("Search with Nour or enter an address", "ابحث في نور أو أدخل عنوانًا")}</div>
      <p style="inline-size:620px;margin:18px 0 0;color:#c9bcdc;font-size:14px;line-height:22px">${t("This window forgets your history, cookies and forms when you close every private window. Your network and the sites you visit can still see you.", "تنسى هذه النافذة السجل والكوكيز والنماذج حين تغلق كل النوافذ الخاصة. لكن شبكتك والمواقع التي تزورها ما زالت تراك.")}</p>
      <div style="inline-size:620px;margin-block-start:12px"><span class="btn" style="background:#392a51;color:#ececee">${icon("globe-lock")}${t("Open a private window with Tor", "افتح نافذة خاصة عبر تور")}</span></div></div>`;
  }

  function firstRun(step) {
    const dots = `<span style="display:flex;gap:6px" aria-label="${t(`Step ${step} of 3`, `الخطوة ${step} من 3`)}">${[1, 2, 3].map((i) => `<i style="inline-size:${i === step ? 18 : 6}px;block-size:6px;border-radius:3px;background:${i === step ? "var(--sadim-accent)" : "var(--sadim-line-strong)"}"></i>`).join("")}</span>`;
    const choice = (on, label, art = "") => `<div style="display:grid;gap:8px;padding:12px;border-radius:8px;background:${on ? "color-mix(in srgb, var(--sadim-accent) 12%, var(--sadim-muted))" : "var(--sadim-muted)"}">${art}<span style="display:flex;align-items:center;gap:8px"><span class="radio ${on ? "on" : ""}"></span>${label}</span></div>`;
    const mini = (side) => `<div style="block-size:70px;border-radius:6px;background:var(--sadim-frame);display:grid;grid-template-columns:${side ? "34px 1fr" : "1fr"};grid-template-rows:${side ? "12px 1fr" : "10px 12px 1fr"};gap:3px;padding:4px">${side ? `<i style="grid-column:1/3;background:var(--sadim-raised);border-radius:3px"></i><i style="display:grid;gap:3px;background:none"><b style="background:var(--sadim-raised);border-radius:2px;block-size:7px"></b><b style="background:var(--sadim-hover);border-radius:2px;block-size:7px"></b><b style="background:var(--sadim-hover);border-radius:2px;block-size:7px"></b></i>` : `<i style="background:var(--sadim-raised);border-radius:2px;inline-size:40%"></i><i style="background:var(--sadim-raised);border-radius:3px"></i>`}<i style="background:var(--sadim-page);border-radius:4px"></i></div>`;
    let body = "";
    if (step === 1) body = `<h1>${t("Welcome to Sadim", "مرحبًا بك في سديم")}</h1><p class="muted">${t("Choose a language and where your tabs go. You can change both later.", "اختر لغة الواجهة ومكان التبويبات. يمكنك تغييرهما لاحقًا.")}</p>
      <b>${t("Language", "اللغة")}</b><div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">${choice(q.get("lang") === "ar", "العربية")}${choice(q.get("lang") !== "ar", "English")}</div>
      <b>${t("Tabs", "التبويبات")}</b><div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">${choice(true, t("Across the top", "في الأعلى"), mini(false))}${choice(false, t("At the side", "على الجانب"), mini(true))}</div>
      <div style="display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:8px;background:var(--sadim-muted)">${icon("folder-open")}<span style="flex:1">${t("Arc is on this computer. Bring its spaces and pinned tabs?", "يوجد Arc على هذا الجهاز. أتنقل مساحاته وتبويباته المثبّتة؟")}</span><span class="btn small">${t("Import", "استورد")}</span></div>`;
    if (step === 2) body = `<h1>${t("Open links in Sadim?", "أتريد فتح الروابط في سديم؟")}</h1><p class="muted">${t("Links you open in other apps will open here, in your spaces, with SShield on.", "ستُفتح هنا الروابط التي تفتحها من التطبيقات الأخرى، في مساحاتك، وSShield يعمل.")}</p>
      <div style="display:grid;gap:8px;padding:14px;border-radius:8px;background:var(--sadim-muted)"><span style="display:flex;align-items:center;gap:10px">${icon("mail")}<span class="grow">${t("A link in your mail app", "رابط في تطبيق البريد")}</span>${icon("arrow-right")}${MARK}<span>${t("Sadim", "سديم")}</span></span></div>`;
    if (step === 3) body = `<h1>${t("Sadim is ready", "سديم جاهز")}</h1><p class="muted">${t("Three things worth knowing. Nothing else will pop up.", "ثلاثة أمور تستحق المعرفة، ولن يظهر شيء آخر.")}</p>
      ${[[WASL, t("Wasl is in the toolbar. It reads a page only when you attach it.", "وصل في شريط الأدوات، ولا يقرأ صفحة إلا إذا أرفقتها.")], ["shield-check", t("SShield blocks ads and trackers. Its panel is in the address bar's site button.", "يحجب SShield الإعلانات والمتتبّعات، ولوحته في زر الموقع بشريط العنوان.")], ["command", t("Press F2 for every action, each with its key beside it.", "اضغط F2 لترى كل الإجراءات، وبجانب كل منها اختصاره.")]].map(([ic, s]) => `<div style="display:flex;gap:10px;align-items:center;padding:10px 12px;border-radius:8px;background:var(--sadim-muted)">${ic.startsWith("<") ? ic : icon(ic)}<span>${s}</span></div>`).join("")}
      <p class="muted" style="margin:0">${t("Sadim sends no usage data.", "لا يرسل سديم أي بيانات عن الاستخدام.")}</p>`;
    const btns = step === 1 ? `<span class="btn plain">${t("Skip", "تخطَّ")}</span><span class="btn primary">${t("Continue", "تابِع")}</span>` : step === 2 ? `<span class="btn plain">${t("Not now", "ليس الآن")}</span><span class="btn primary">${t("Make default", "اجعله المبدئي")}</span>` : `<span class="btn primary">${t("Start browsing", "ابدأ التصفح")}</span>`;
    return `<div class="home" style="display:grid;place-items:center"><section style="inline-size:520px;display:grid;gap:14px;padding:28px;border-radius:8px;background:var(--sadim-raised);color:var(--sadim-text);border:1px solid var(--sadim-line)">
      <style>.home h1{font:600 24px/32px Sora,"IBM Plex Sans Arabic",sans-serif;margin:0}.home section p{margin:0}</style>
      <img src="../../../brand/sadim/sadim-mark-auto.svg" alt="" style="inline-size:26px;block-size:40px">${body}
      <div style="display:flex;align-items:center;gap:8px;margin-block-start:6px">${dots}<span class="spring"></span>${btns}</div></section></div>`;
  }

  function waslPanel() {
    return `<div style="display:flex;align-items:center;gap:8px;padding:10px 12px;border-block-end:1px solid var(--sadim-line)"><img src="../../../extensions/wasl/extension/icons/wasl.svg" alt="" style="inline-size:22px"><b>${t("Wasl", "وصل")}</b><span class="muted" style="font-size:12px">${t("Temporary chat", "محادثة مؤقتة")}</span><span class="spring"></span>${tb("square-pen", t("New chat", "محادثة جديدة"))}${tb("x", t("Close", "أغلق"))}</div>
      <div style="flex:1;padding:14px;display:flex;flex-direction:column;gap:12px;overflow:hidden">
        <div style="display:flex;align-items:center;gap:8px;padding:8px 10px;border-radius:6px;background:var(--sadim-muted)">${fav("wikipedia")}<span class="grow" style="flex:1"><span style="display:block">${t("Cairo Metro - Wikipedia", "مترو القاهرة - ويكيبيديا")}</span><span class="muted" style="font-size:12px">${t("Attached page", "صفحة مرفقة")}</span></span>${icon("x")}</div>
        <div style="align-self:flex-end;max-inline-size:85%;padding:8px 12px;border-radius:8px;background:var(--sadim-muted)">${t("When did Line 3 open, and where does it go?", "متى افتُتح الخط الثالث، وإلى أين يصل؟")}</div>
        <div style="line-height:22px">${t("Line 3 opened in stages from 2012. It links Cairo International Airport in the east to the west of the city, crossing Downtown under some of its oldest buildings.", "افتُتح الخط الثالث على مراحل منذ عام 2012، ويصل مطار القاهرة الدولي في الشرق بغرب المدينة، مارًّا تحت وسط البلد بجوار بعض أقدم مبانيها.")}<div class="muted" style="font-size:12px;margin-block-start:6px">${t("From the attached page", "من الصفحة المرفقة")}</div></div>
      </div>
      <div style="padding:10px 12px;display:grid;gap:8px">
        <div style="display:flex;gap:6px;flex-wrap:wrap"><span class="btn small">${t("Summarise", "لخّص")}</span><span class="btn small">${t("Explain", "اشرح")}</span><span class="btn small">${t("Translate", "ترجم")}</span></div>
        <div class="field" style="block-size:auto;min-block-size:44px;align-items:center">${icon("paperclip")}<span class="ph grow" style="flex:1">${t("Write a message", "اكتب رسالة")}</span><span class="btn small primary" style="padding-inline:8px">${icon("send")}</span></div>
        <span class="muted" style="font-size:12px">${t("Wasl sees only what you write here and the pages you attach.", "لا يرى وصل إلا ما تكتبه هنا والصفحات التي ترفقها.")}</span></div>`;
  }

  function errorPage() {
    return `<div class="doc" style="display:grid;justify-content:center;align-content:center"><div style="inline-size:560px;display:grid;gap:14px">
      <span style="color:var(--sadim-steel)">${icon("globe", "big")}</span><style>.big{inline-size:40px;block-size:40px}</style>
      <h1 style="margin:0">${t("Sadim can't find this site", "لا يجد سديم هذا الموقع")}</h1>
      <p style="margin:0">${t("No server answers at", "لا يجيب أي خادم على")} <b class="ltr">sadim-example.invalid</b>.</p>
      <div style="display:grid;gap:6px;padding:12px 14px;border-radius:8px;background:var(--sadim-muted)">
        <span>${icon("check")} ${t("Check the address for a typo", "تحقق من العنوان بحثًا عن خطأ إملائي")}</span><span>${icon("wifi")} ${t("Check that you are online", "تأكد من اتصالك بالإنترنت")}</span><span>${icon("shield-check")} ${t("A VPN or firewall may be blocking it", "قد تحجبه شبكة VPN أو جدار حماية")}</span></div>
      <div style="display:flex;gap:8px"><span class="btn primary">${t("Try again", "أعد المحاولة")}</span><span class="btn">${icon("search")}${t("Search Nour for it", "ابحث عنه في نور")}</span></div></div></div>`;
  }

  function vpnPanel() {
    return `<div class="pop" style="${anchorEnd(150)};inline-size:340px;padding:8px">
      <div class="row" style="padding:8px">${icon("shield-check")}<span class="grow"><b>VPN</b><span class="sub">${t("Connected · exit in Germany", "متصل · المخرج في ألمانيا")}</span></span><span class="toggle on"></span></div>
      <div class="rule"></div>
      <div class="row"><span class="grow">${t("This window", "هذه النافذة")}</span>${sel(t("Home WireGuard", "WireGuard المنزل"))}</div>
      <div class="row"><span class="grow">${t("Private windows", "النوافذ الخاصة")}</span>${sel(t("Office proxy", "وكيل المكتب"))}</div>
      <div class="row"><span class="grow">${t("Work space", "مساحة العمل")}</span>${sel(t("Office proxy", "وكيل المكتب"))}</div>
      <div class="rule"></div>
      <div class="row" style="align-items:flex-start">${icon("unplug")}<span class="grow sub" style="font-size:12px">${t("If the connection drops, pages stop loading instead of going around it.", "إذا انقطع الاتصال توقفت الصفحات عن التحميل بدل الالتفاف عليه.")}</span></div>
      ${ROW("settings", t("VPN settings", "إعدادات VPN"))}</div>`;
  }

  function arcImport() {
    const c = (on, label, sub) => `<div class="row"><span class="box ${on ? "on" : ""}">${on ? icon("check") : ""}</span><span class="grow">${label}${sub ? `<span class="sub">${sub}</span>` : ""}</span></div>`;
    const sp = (ic, name, count) => `<div style="display:flex;align-items:center;gap:8px;padding:6px 10px;border-radius:6px;background:var(--sadim-muted)">${icon(ic)}<span style="flex:1">${name}</span><span class="muted">${count}</span></div>`;
    return `<div style="position:absolute;inset:0;background:rgb(0 0 0 / 0.35)"></div>
      <div class="pop" style="inset-block-start:60px;inset-inline-start:calc(50% - 280px);inline-size:560px;padding:20px;display:grid;gap:10px">
      <h2 style="margin:0;font:600 18px/26px Sora,'IBM Plex Sans Arabic',sans-serif">${t("Bring your Arc with you", "انقل Arc معك")}</h2>
      <p class="muted" style="margin:0">${t("Found Arc on this computer: 3 spaces, 12 pinned tabs and 9 folders.", "وُجد Arc على هذا الجهاز: 3 مساحات و12 تبويبًا مثبّتًا و9 مجلدات.")}</p>
      ${c(true, t("Spaces and pinned tabs", "المساحات والتبويبات المثبّتة"), t("Each space becomes a Sadim space; its folders become tab groups", "تصبح كل مساحة مساحةً في سديم، ومجلداتها مجموعات تبويبات"))}
      <div style="display:grid;gap:6px;padding-inline-start:34px">${sp("briefcase", t("Work", "العمل"), t("6 pinned · 4 folders", "6 مثبّتة · 4 مجلدات"))}${sp("house", t("Personal", "شخصي"), t("4 pinned · 3 folders", "4 مثبّتة · 3 مجلدات"))}${sp("book-open-text", t("Reading", "قراءة"), t("2 pinned · 2 folders", "2 مثبّتة · 2 مجلدان"))}</div>
      ${c(true, t("Favourites and bookmarks", "المفضّلة والعلامات"))}${c(true, t("History", "السجل"))}${c(false, t("Passwords", "كلمات السر"), t("Arc asks your system for them once", "يطلبها Arc من نظامك مرة واحدة"))}
      <div style="display:flex;gap:8px;justify-content:flex-end"><span class="btn">${t("Cancel", "ألغِ")}</span><span class="btn primary">${t("Import", "استورد")}</span></div></div>`;
  }

  function tabSearch() {
    const g = (h) => `<div class="row muted" style="font-size:12px;min-block-size:24px;padding-block:2px">${h}</div>`;
    return `<div class="pop" style="inset-block-start:var(--pop-top);inset-inline-start:calc(50% - 300px);inline-size:640px;padding:6px">
      ${g(t("Open tabs", "التبويبات المفتوحة"))}
      <div class="row hover">${fav("wikipedia")}<span class="grow">${t("Cairo Metro - Wikipedia", "مترو القاهرة - ويكيبيديا")}</span><span class="k">${t("Switch", "انتقل")}</span></div>
      <div class="row">${fav("aljazeera")}<span class="grow" dir="rtl">الجزيرة نت: آخر الأخبار</span><span class="k">${t("Work space", "مساحة العمل")}</span></div>
      ${g(t("Sadim", "سديم"))}
      <div class="row">${icon("maximize")}<span class="grow">${FOCUS.name}</span><span class="k">${FOCUS.key}</span></div>
      <div class="row">${icon("columns-2")}<span class="grow">${t("Show two tabs side by side", "اعرض تبويبين متجاورين")}</span></div>
      <div class="row">${icon("square")}<span class="grow">${t("Open a quick window", "افتح نافذة سريعة")}</span></div>
      <div class="row">${WASL}<span class="grow">${t("Ask Wasl about this page", "اسأل وصل عن هذه الصفحة")}</span><span class="k">Ctrl+Alt+X</span></div>
      ${g(t("Page", "الصفحة"))}
      <div class="row">${icon("bookmark")}<span class="grow">${t("Read later", "اقرأ لاحقًا")}</span></div>
      <div class="row">${icon("file-text")}<span class="grow">${t("Reader view", "عرض القراءة")}</span><span class="k">F9</span></div>
      <div class="row muted" style="font-size:12px">${t("Type to filter. Enter runs, Esc closes.", "اكتب للتصفية. Enter للتنفيذ وEsc للإغلاق.")}</div></div>`;
  }

  function readerPage() {
    return `<div class="doc" style="background:light-dark(#fbfaf7,#1c1d21);display:grid;justify-content:center">
      <div class="pop" style="position:absolute;inset-block-start:16px;inset-inline-start:16px;display:grid;gap:2px">${tb("x", t("Close reader", "أغلق القراءة"))}${tb("case-sensitive", t("Type", "الخط"))}${tb("volume-2", t("Listen", "استمع"))}${tb("bookmark", t("Read later", "اقرأ لاحقًا"))}</div>
      <article style="inline-size:640px;padding-block-start:8px"><p class="muted" style="font-size:13px;margin-block-end:6px">${t("en.wikipedia.org · 6 min · Wednesday 16 December", "ar.wikipedia.org · 6 دقائق · الأربعاء 16 ديسمبر · 25 جمادى الآخرة 1448")}</p>
      ${article(false).replace('<div class="doc">', "").replace(/<\/div>$/, "")}</article></div>`;
  }

  /* The quick window: one link, small, glass-framed, with only back, the address and the shield; Enter or the
     button moves it into a tab in the current space */
  function quickWindow() {
    return `<div class="pop" style="inset-block-start:80px;inset-inline-start:calc(50% - 240px);inline-size:520px;block-size:460px;padding:0;overflow:hidden;display:flex;flex-direction:column;isolation:isolate">
      <div style="display:flex;align-items:center;gap:4px;padding:6px;background:var(--sadim-frame)">${tb("arrow-left", t("Back", "رجوع"))}<div class="urlbar" style="flex:1">${`<span class="id">${icon("lock")}</span><span class="host ltr">developer.mozilla.org</span>`}</div>${tb("columns-2", t("Open beside this tab", "افتح بجوار هذا التبويب"))}<span class="btn small">${icon("arrow-up-right")}${t("Open in a tab", "افتح في تبويب")}</span>${tb("x", t("Close", "أغلق"))}</div>
      <div style="flex:1;padding:20px 24px;background:var(--sadim-page)"><h3 style="margin:0 0 10px;font:600 20px/28px Sora,sans-serif" dir="ltr">margin-inline-start</h3><p dir="ltr" style="margin:0;line-height:22px">The margin-inline-start CSS property defines the logical inline start margin of an element, which maps to a physical margin depending on the element's writing mode, directionality, and text orientation.</p></div></div>`;
  }

  /* ---------- focus mode: the reading line (owner, 2026-12-17: the address bar stays at the top, never like Zen or Arc) ----------
   * The toolbar thins to one 32 px line at the top of the window: back, reload, the tab count, the address (host only),
   * leave and the menu. Tabs fold into the count; it opens the tab shelf under it. Pointing at the line for 200 ms, a swipe
   * down from the top or Ctrl+Alt+Z grows the full toolbar (and the tab strip or the sidebar) over the page. The address is
   * always on screen and typing works in it without growing anything. */
  const tabCount = (o) => (o.tabs || [NEWTAB, ...TABS.slice(0, 5)]).length + (o.private ? 0 : PINS.length);
  function readLine(o) {
    const tab = o.tab || {};
    const chip = `<button class="tabchip ${o.shelf ? "open" : ""}" title="${t(`${tabCount(o)} tabs: show them`, `${tabCount(o)} تبويبات: اعرضها`)}">${tab.newtab ? MARK : tab.about ? MARK : fav(tab.site || "wikipedia")}<b>${n(tabCount(o))}</b>${icon("chevron-down")}</button>`;
    const url = o.typing != null
      ? `<div class="urlbar slim typing"><span class="id">${icon("search")}</span><span>${o.typing}</span></div>`
      : tab.newtab || !tab.host
        ? `<div class="urlbar slim"><span class="id">${icon("search")}</span><span class="ph">${t("Search with Nour or enter an address", "ابحث في نور أو أدخل عنوانًا")}</span></div>`
        : `<div class="urlbar slim"><span class="id">${icon("lock")}</span><span class="host ltr">${tab.host}</span></div>`;
    return `<div class="readline">${tb("arrow-left", t("Back", "رجوع"))}${tb("rotate-cw", t("Reload", "أعد التحميل"))}${chip}
      <span class="spring"></span>${url}<span class="spring"></span>
      ${o.downloadsOpen ? tb("download", t("Downloads", "التنزيلات")) : ""}${tb("minimize-2", `${FOCUS.leave} (${FOCUS.key})`)}${tb("menu", t("Menu", "القائمة"))}</div>`;
  }
  function focusHint() {
    return `<div class="hint">${icon("fold-vertical")}<span class="grow">${t(`Focus mode is on. The address stays here. Point at this line to see your tabs and tools, or press ${kbd(FOCUS.key)} to leave.`, `وضع التركيز مُفعَّل. يبقى العنوان هنا. أشِر إلى هذا السطر لترى تبويباتك وأدواتك، أو اضغط ${kbd(FOCUS.key)} للخروج.`)}</span><span class="btn small">${FOCUS.leave}</span>${tb("x", t("Close", "أغلق"))}</div>`;
  }
  /* The line grown: the full frame over the page, the page under it does not move */
  function grown(o) {
    const g = { ...o, focus: false };
    return o.layout === "horizontal"
      ? `<div class="grown">${strip(g)}${toolbar(g)}</div>`
      : `<div class="grown glassy">${toolbar(g)}</div><div class="grownside glassy">${sidebar(g)}</div>`;
  }
  /* The tab shelf: the count opens it, like a menu (150 ms in, closes at once) */
  function tabShelf(o) {
    const pins = PINS.map((s) => `<div class="pin">${fav(s)}</div>`).join("");
    return `<div class="pop shelf"><div class="shelf-search">${icon("search")}<span class="ph">${t("Search tabs", "ابحث في التبويبات")}</span></div>
      <div class="pins">${pins}</div>
      <div class="tabs">${(o.tabs || [NEWTAB, ...TABS.slice(0, 5)]).map((tab, i) => tabRow(tab, i === (o.sel ?? 0))).join("")}</div>
      <div class="rule"></div><div class="row">${icon("plus")}<span class="grow">${t("New tab", "تبويب جديد")}</span><span class="k">Ctrl+T</span></div></div>`;
  }
  /* Typing in the line: results open under it, the line does not grow */
  function lineResults() {
    const res = (ic, label) => `<div class="row">${ic}<span class="grow">${label}</span></div>`;
    return `<div class="pop lineresults">${res(`<img class="fav" src="assets/sites/nour.png" alt="">`, t("cairo metro line 4 <span class='muted'>· Search with Nour</span>", "الخط الرابع مترو القاهرة <span class='muted'>· ابحث في نور</span>"))}
      ${res(fav("wikipedia"), t("Cairo Metro Line 4 - Wikipedia", "الخط الرابع لمترو القاهرة - ويكيبيديا"))}
      ${res(icon("clock"), t("cairo metro map", "خريطة مترو القاهرة"))}</div>`;
  }
  const pointerAt = (x, y, label) => `<svg class="pointer" style="inset-block-start:${y}px;inset-inline-start:${x}px" viewBox="0 0 24 24"><path d="M3 2l7 19 2.5-8L20 10z" fill="#fff" stroke="#14151b" stroke-width="1.5"/></svg>${label ? `<span class="callout" style="inset-block-start:${y + 20}px;inset-inline-start:${x + 14}px">${label}</span>` : ""}`;

  const wiki = TABS[0];
  const SCREENS = {
    newtab: () => frame({ tab: NEWTAB, page: home() }),
    "newtab-on": () => frame({ tab: NEWTAB, page: home({ news: true, regional: true }) }),
    "newtab-sidebar": () => frame({ layout: "vertical", tab: NEWTAB, page: home() }),
    customise: () => frame({ tab: NEWTAB, page: home() + customise() }),
    "settings-general": () => frame({ tab: { about: "about:settings" }, tabs: [{ mark: MARK, title: t("Settings", "الإعدادات") }, ...TABS.slice(0, 5)], page: settingsGeneral() }),
    "settings-privacy": () => frame({ tab: { about: "about:settings#privacy" }, tabs: [{ mark: MARK, title: t("Settings", "الإعدادات") }, ...TABS.slice(0, 5)], page: settingsPrivacy() }),
    performance: () => frame({ tab: { about: "about:settings#performance" }, tabs: [{ mark: MARK, title: t("Settings", "الإعدادات") }, TABS[0], { ...TABS[1], unloaded: true }, TABS[2], { ...TABS[3], unloaded: true }, TABS[4]], page: settingsPerf() }),
    menu: () => frame({ tab: wiki, sel: 1, page: article(), menuOpen: true, overlay: mainMenu() }),
    tabmenu: () => frame({ tab: wiki, sel: 1, hoverTab: 1, page: article(), overlay: tabMenu() }),
    sitepanel: () => frame({ tab: wiki, sel: 1, idOpen: true, page: article(), overlay: sitePanel() }),
    downloads: () => frame({ tab: wiki, sel: 1, page: article(), downloadsOpen: true, overlay: downloadsPanel() }),
    history: () => frame({ layout: "vertical", tab: wiki, panel: "history", sidebarHtml: historyPanel(), page: article() }),
    find: () => frame({ tab: wiki, sel: 1, page: article(true) + findBar() }),
    private: () => frame({ private: true, tab: NEWTAB, tabs: [{ newtab: true, mark: `<img class="fav" src="../../../brand/sadim/sadim-mark-white.svg" alt="">`, title: t("New private tab", "تبويب خاص جديد") }], page: privatePage(false) }),
    tor: () => frame({ private: true, tor: true, tab: { about: "about:sadim-tor" }, tabs: [{ mark: icon("globe-lock"), title: t("Private window with Tor", "نافذة خاصة عبر تور") }], page: privatePage(true) }),
    "firstrun-1": () => frame({ tab: { about: "about:welcome" }, tabs: [{ mark: MARK, title: t("Welcome", "مرحبًا") }], page: firstRun(1) }),
    "firstrun-2": () => frame({ tab: { about: "about:welcome" }, tabs: [{ mark: MARK, title: t("Welcome", "مرحبًا") }], page: firstRun(2) }),
    "firstrun-3": () => frame({ tab: { about: "about:welcome" }, tabs: [{ mark: MARK, title: t("Welcome", "مرحبًا") }], page: firstRun(3) }),
    wasl: () => frame({ tab: wiki, sel: 1, wasl: true, page: article(), toolpanel: waslPanel(), toolEnd: true }),
    error: () => frame({ tab: { host: "sadim-example.invalid", path: "/", insecure: true }, tabs: [{ mark: icon("globe"), title: t("Can't find this site", "لا يُعثر على الموقع") }, ...TABS.slice(0, 4)], page: errorPage() }),
    vpn: () => frame({ tab: wiki, sel: 1, vpn: true, vpnOpen: true, page: article(), overlay: vpnPanel() }),
    arcimport: () => frame({ tab: { about: "about:settings" }, tabs: [{ mark: MARK, title: t("Settings", "الإعدادات") }, ...TABS.slice(0, 5)], page: settingsGeneral() + arcImport() }),
    splitview: () => frame({ tab: wiki, tabs: [NEWTAB, { pair: ["wikipedia", "mdn"], title: t("Cairo Metro + CSS logical properties", "مترو القاهرة + خصائص CSS المنطقية") }, ...TABS.slice(1, 3)], sel: 1, split: true,
      page: `<div class="pane active"><div class="pane-bar">${fav("wikipedia")}<span class="ltr">${t("en.wikipedia.org", "ar.wikipedia.org")}</span><span class="spring"></span>${icon("x")}</div><div style="position:relative;block-size:100%">${article()}</div></div><div class="pane"><div class="pane-bar">${fav("mdn")}<span class="ltr">developer.mozilla.org</span><span class="spring"></span>${icon("x")}</div><div class="doc" dir="ltr" style="inset-block-start:28px"><h1>CSS logical properties</h1><p>Logical properties and values provide the ability to control layout through logical, rather than physical, direction and dimension mappings.</p><p>margin-inline-start, padding-block-end and inset-inline mirror on their own in right-to-left text.</p></div></div>` }),
    tabsearch: () => frame({ tab: wiki, sel: 1, typing: ">", page: article(), overlay: tabSearch() }),
    reader: () => frame({ tab: { host: t("en.wikipedia.org", "ar.wikipedia.org"), path: "", about: null }, sel: 1, page: readerPage() }),
    sidebar: () => frame({ layout: "vertical", tab: wiki, sel: 1, page: article() }),
    quickwindow: () => frame({ tab: wiki, sel: 1, page: article() + `<div style="position:absolute;inset:0;background:rgb(0 0 0 / 0.08)"></div>`, overlay: quickWindow() }),
    focus: () => frame({ focus: true, tab: wiki, sel: 1, page: article() }),
    "focus-hint": () => frame({ focus: true, tab: wiki, sel: 1, page: article(), overlay: focusHint() }),
    "focus-grow": () => { const o = { layout: "horizontal", focus: true, tab: wiki, sel: 1, page: article() }; const html = frame(o); return html + grown(o) + pointerAt(700, 14); },
    "focus-tabs": () => frame({ focus: true, shelf: true, tab: wiki, sel: 1, page: article(), overlay: tabShelf({ sel: 1 }) }),
    "focus-typing": () => frame({ focus: true, tab: wiki, sel: 1, typing: t("cairo metro line 4", "الخط الرابع مترو القاهرة"), page: article(), overlay: lineResults() }),
    "focus-sidebar": () => frame({ layout: "vertical", focus: true, tab: wiki, sel: 1, page: article() }),
    "focus-sidebar-grow": () => { const o = { layout: "vertical", focus: true, tab: wiki, sel: 1, page: article() }; const html = frame(o); return html + grown(o) + pointerAt(700, 14); },
    pagemenu: () => frame({ tab: wiki, sel: 1, page: article(), overlay: pageMenu() }),
  };
  if (!SCREENS[screen]) throw new Error(`no screen "${screen}"`);
  Mock.render(SCREENS[screen]());
  window.SCREEN_NAMES = Object.keys(SCREENS);
  // For the motion recordings (tools/record-motion.mjs): pieces a script can add to the page
  window.EV = { focusHint, grown, tabShelf, FOCUS, wiki };
})();
