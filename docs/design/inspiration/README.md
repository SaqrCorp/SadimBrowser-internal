# Reference board

Screens and recordings of other browsers and search engines, gathered on 2026-12-11 to design Sadim and Nour
(`../SYSTEM.md`, `../BEFORE_AFTER.md`, `../NOUR.md`). This is an internal study. Every image stays its owner's:
Google, Microsoft, Brave, Opera, Vivaldi, Mozilla, the Zen Browser project, The Browser Company, Apple, DuckDuckGo,
Kagi and Startpage. Nothing here ships in Sadim or Nour, and no image is copied into a mockup.

| Folder | What | Files |
| --- | --- | --- |
| `products/` | Stills of Chrome 159.0.8154.58, Edge 159.0.4402.55, Brave 1.101.63, Opera 142.0.6098.32, Vivaldi 8.3.4191.57, Firefox 162.0, Firefox ESR 153.9.0esr and Zen 1.26b, plus official Arc and Safari images | 182 |
| `search/` | Stills of Google, Bing, Bing News, Brave Search, DuckDuckGo, Kagi and Startpage | 66 |
| `motion/` | Animated WebP recordings of browser and search engine motion, with measured durations | 140 |
| `designers/` | Empty: no designer site could be read within the rules (section "Designers") | 0 |

File names: `<product>-<view>-<lang>-<theme>-<width>x<height>-2026-12-11.webp` for stills,
`<product>-<interaction>-<lang>-<theme>-2026-12-11.webp` for recordings, `search-<engine>-...` for search engines and
`<product>-<view>-official-2026-12-11.webp` for vendor images. All are WebP; stills are quality 80 and under 400 KB,
recordings quality 70 and under 1.5 MB.

## How it was captured

- Linux sandbox, 8 shared cores, Xvfb at 1920x1080, software rendering with no GPU and no compositor. Paint times
  include software rasterising, and a menu fade that needs a compositor does not show. Load averages are in the
  tables.
- Browsers from the vendors' own Linux packages or archives, fresh profiles, not signed in to anything. Seed tabs:
  Wikipedia in English and Arabic, aljazeera.net, bbc.com/arabic, youtube.com, github.com, developer.mozilla.org,
  stackoverflow.com, nytimes.com and reuters.com.
- Motion: recorded lossless at 60 fps with ffmpeg x11grab, triggered with xdotool, each interaction run three times;
  the tables give the median. Methods are under each table.
- robots.txt was read for every host and obeyed. No login, no CAPTCHA, no bot challenge was passed.

## Could not reach

- Designer sites: Dribbble and Behance answer with a bot challenge, Figma Community's robots.txt disallows AI agents,
  Mobbin has a login wall and terms that forbid copying. `designers/` is empty; leads for a person are listed below.
- Search results pages are disallowed by robots.txt on Google, Bing (web and images), Brave Search and Startpage, so
  those engines are home pages only. Kagi needs a CAPTCHA before a search.
- Arc: no Command Bar video; only four official images (Arc for Desktop is shutting down on 2026-12-22).
- Safari and macOS cannot run in the sandbox: official images only, none of compact tabs, and no measured motion.
- Chrome's Gemini panel and Edge's Copilot pane need sign-in; Edge's sign-in gate was captured.
- Opera and Vivaldi ignored the Arabic and dark flags; their "ar" captures are partly translated and left to right.
- Chromium-family motion was recorded in English, light only.
- Google and Bing News ignored the dark preference.


## Products: Chrome, Edge, Brave, Opera, Vivaldi

88 WebP captures in `docs/design/inspiration/products/`, quality 80 (Pillow, method 6), all under 400 KB. Captured on display :88 (Xvfb 1920x1080, openbox, software rendering), cropped to the browser window. The pointer is not drawn.

| File | Product | Version | View | Viewport | Language | Theme | Note |
| --- | --- | --- | --- | --- | --- | --- | --- |
| brave-history-search-aljazeera-ar-dark-1440x900-2026-12-11.webp | Brave | Brave 1.101.63 (Chromium 159) | History page, search «الجزيرة» | 1440x900 | Arabic | dark |  |
| brave-history-search-wikipedia-en-light-1440x900-2026-12-11.webp | Brave | Brave 1.101.63 (Chromium 159) | History page, search "wikipedia" | 1440x900 | English | light |  |
| brave-newtab-ar-dark-1440x900-2026-12-11.webp | Brave | Brave 1.101.63 (Chromium 159) | New tab page | 1440x900 | Arabic | dark |  |
| brave-newtab-en-light-1440x900-2026-12-11.webp | Brave | Brave 1.101.63 (Chromium 159) | New tab page | 1440x900 | English | light |  |
| brave-newtab-en-light-1920x1080-2026-12-11.webp | Brave | Brave 1.101.63 (Chromium 159) | New tab page | 1920x1080 | English | light |  |
| brave-omnibox-typed-aljazeera-ar-dark-1440x900-2026-12-11.webp | Brave | Brave 1.101.63 (Chromium 159) | Address bar dropdown, typed «الجزيرة» | 1440x900 | Arabic | dark |  |
| brave-omnibox-typed-git-en-light-1440x900-2026-12-11.webp | Brave | Brave 1.101.63 (Chromium 159) | Address bar dropdown, typed "git" | 1440x900 | English | light |  |
| brave-settings-home-ar-dark-1440x900-2026-12-11.webp | Brave | Brave 1.101.63 (Chromium 159) | Settings home | 1440x900 | Arabic | dark |  |
| brave-settings-home-en-light-1440x900-2026-12-11.webp | Brave | Brave 1.101.63 (Chromium 159) | Settings home | 1440x900 | English | light |  |
| brave-vertical-tabs-collapsed-en-light-1440x900-2026-12-11.webp | Brave | Brave 1.101.63 (Chromium 159) | Vertical tabs, collapsed | 1440x900 | English | light |  |
| brave-vertical-tabs-expanded-en-light-1440x900-2026-12-11.webp | Brave | Brave 1.101.63 (Chromium 159) | Vertical tabs, expanded | 1440x900 | English | light |  |
| chrome-downloads-ar-dark-1440x900-2026-12-11.webp | Chrome | Google Chrome 159.0.8154.58 | Downloads page | 1440x900 | Arabic | dark |  |
| chrome-downloads-en-light-1440x900-2026-12-11.webp | Chrome | Google Chrome 159.0.8154.58 | Downloads page | 1440x900 | English | light |  |
| chrome-history-search-aljazeera-ar-dark-1440x900-2026-12-11.webp | Chrome | Google Chrome 159.0.8154.58 | History page, search «الجزيرة» | 1440x900 | Arabic | dark |  |
| chrome-history-search-wikipedia-en-dark-1440x900-2026-12-11.webp | Chrome | Google Chrome 159.0.8154.58 | History page, search "wikipedia" | 1440x900 | English | dark |  |
| chrome-history-search-wikipedia-en-light-1440x900-2026-12-11.webp | Chrome | Google Chrome 159.0.8154.58 | History page, search "wikipedia" | 1440x900 | English | light |  |
| chrome-newtab-ar-dark-1440x900-2026-12-11.webp | Chrome | Google Chrome 159.0.8154.58 | New tab page | 1440x900 | Arabic | dark |  |
| chrome-newtab-ar-dark-1920x1080-2026-12-11.webp | Chrome | Google Chrome 159.0.8154.58 | New tab page | 1920x1080 | Arabic | dark |  |
| chrome-newtab-ar-light-1440x900-2026-12-11.webp | Chrome | Google Chrome 159.0.8154.58 | New tab page | 1440x900 | Arabic | light |  |
| chrome-newtab-ar-light-1920x1080-2026-12-11.webp | Chrome | Google Chrome 159.0.8154.58 | New tab page | 1920x1080 | Arabic | light |  |
| chrome-newtab-en-dark-1440x900-2026-12-11.webp | Chrome | Google Chrome 159.0.8154.58 | New tab page | 1440x900 | English | dark |  |
| chrome-newtab-en-dark-1920x1080-2026-12-11.webp | Chrome | Google Chrome 159.0.8154.58 | New tab page | 1920x1080 | English | dark |  |
| chrome-newtab-en-light-1440x900-2026-12-11.webp | Chrome | Google Chrome 159.0.8154.58 | New tab page | 1440x900 | English | light |  |
| chrome-newtab-en-light-1920x1080-2026-12-11.webp | Chrome | Google Chrome 159.0.8154.58 | New tab page | 1920x1080 | English | light |  |
| chrome-omnibox-typed-aljazeera-ar-dark-1440x900-2026-12-11.webp | Chrome | Google Chrome 159.0.8154.58 | Address bar dropdown, typed «الجزيرة» | 1440x900 | Arabic | dark |  |
| chrome-omnibox-typed-git-en-dark-1440x900-2026-12-11.webp | Chrome | Google Chrome 159.0.8154.58 | Address bar dropdown, typed "git" | 1440x900 | English | dark |  |
| chrome-omnibox-typed-git-en-light-1440x900-2026-12-11.webp | Chrome | Google Chrome 159.0.8154.58 | Address bar dropdown, typed "git" | 1440x900 | English | light |  |
| chrome-settings-appearance-ar-dark-1440x900-2026-12-11.webp | Chrome | Google Chrome 159.0.8154.58 | Settings, Appearance section | 1440x900 | Arabic | dark |  |
| chrome-settings-appearance-ar-dark-1920x1080-2026-12-11.webp | Chrome | Google Chrome 159.0.8154.58 | Settings, Appearance section | 1920x1080 | Arabic | dark |  |
| chrome-settings-appearance-en-dark-1440x900-2026-12-11.webp | Chrome | Google Chrome 159.0.8154.58 | Settings, Appearance section | 1440x900 | English | dark |  |
| chrome-settings-appearance-en-light-1440x900-2026-12-11.webp | Chrome | Google Chrome 159.0.8154.58 | Settings, Appearance section | 1440x900 | English | light |  |
| chrome-settings-appearance-en-light-1920x1080-2026-12-11.webp | Chrome | Google Chrome 159.0.8154.58 | Settings, Appearance section | 1920x1080 | English | light |  |
| chrome-settings-home-ar-dark-1440x900-2026-12-11.webp | Chrome | Google Chrome 159.0.8154.58 | Settings home | 1440x900 | Arabic | dark |  |
| chrome-settings-home-ar-dark-1920x1080-2026-12-11.webp | Chrome | Google Chrome 159.0.8154.58 | Settings home | 1920x1080 | Arabic | dark |  |
| chrome-settings-home-en-dark-1440x900-2026-12-11.webp | Chrome | Google Chrome 159.0.8154.58 | Settings home | 1440x900 | English | dark |  |
| chrome-settings-home-en-light-1440x900-2026-12-11.webp | Chrome | Google Chrome 159.0.8154.58 | Settings home | 1440x900 | English | light |  |
| chrome-settings-home-en-light-1920x1080-2026-12-11.webp | Chrome | Google Chrome 159.0.8154.58 | Settings home | 1920x1080 | English | light |  |
| chrome-sidepanel-bookmarks-ar-dark-1440x900-2026-12-11.webp | Chrome | Google Chrome 159.0.8154.58 | Side panel (bookmarks) | 1440x900 | Arabic | dark | Side panel opens on the left in Arabic. |
| chrome-sidepanel-bookmarks-en-light-1440x900-2026-12-11.webp | Chrome | Google Chrome 159.0.8154.58 | Side panel (bookmarks) | 1440x900 | English | light |  |
| chrome-tabstrip-18tabs-ar-dark-1440x900-2026-12-11.webp | Chrome | Google Chrome 159.0.8154.58 | Horizontal tab strip, 18 tabs | 1440x900 | Arabic | dark | Chrome's tab strip menu in Arabic has an untranslated item, «تسمية window...» (not in this frame). |
| chrome-tabstrip-18tabs-en-light-1440x900-2026-12-11.webp | Chrome | Google Chrome 159.0.8154.58 | Horizontal tab strip, 18 tabs | 1440x900 | English | light |  |
| chrome-vertical-tabs-collapsed-ar-dark-1440x900-2026-12-11.webp | Chrome | Google Chrome 159.0.8154.58 | Vertical tabs, collapsed | 1440x900 | Arabic | dark |  |
| chrome-vertical-tabs-collapsed-en-light-1440x900-2026-12-11.webp | Chrome | Google Chrome 159.0.8154.58 | Vertical tabs, collapsed | 1440x900 | English | light |  |
| chrome-vertical-tabs-expanded-ar-dark-1440x900-2026-12-11.webp | Chrome | Google Chrome 159.0.8154.58 | Vertical tabs, expanded | 1440x900 | Arabic | dark | Tabs sit on the right in Arabic. |
| chrome-vertical-tabs-expanded-en-light-1440x900-2026-12-11.webp | Chrome | Google Chrome 159.0.8154.58 | Vertical tabs, expanded | 1440x900 | English | light |  |
| edge-copilot-pane-signin-gate-en-light-1440x900-2026-12-11.webp | Edge | Microsoft Edge 159.0.4402.55 | Copilot pane (sign-in required) | 1440x900 | English | light |  |
| edge-downloads-ar-dark-1440x900-2026-12-11.webp | Edge | Microsoft Edge 159.0.4402.55 | Downloads page | 1440x900 | Arabic | dark | The downloads flyout is open over the page. |
| edge-downloads-en-light-1440x900-2026-12-11.webp | Edge | Microsoft Edge 159.0.4402.55 | Downloads page | 1440x900 | English | light | The downloads flyout is open over the page. |
| edge-history-search-aljazeera-ar-dark-1440x900-2026-12-11.webp | Edge | Microsoft Edge 159.0.4402.55 | History page, search «الجزيرة» | 1440x900 | Arabic | dark |  |
| edge-history-search-wikipedia-en-light-1440x900-2026-12-11.webp | Edge | Microsoft Edge 159.0.4402.55 | History page, search "wikipedia" | 1440x900 | English | light |  |
| edge-newtab-ar-dark-1440x900-2026-12-11.webp | Edge | Microsoft Edge 159.0.4402.55 | New tab page | 1440x900 | Arabic | dark |  |
| edge-newtab-ar-dark-1920x1080-2026-12-11.webp | Edge | Microsoft Edge 159.0.4402.55 | New tab page | 1920x1080 | Arabic | dark |  |
| edge-newtab-ar-light-1440x900-2026-12-11.webp | Edge | Microsoft Edge 159.0.4402.55 | New tab page | 1440x900 | Arabic | light |  |
| edge-newtab-ar-light-1920x1080-2026-12-11.webp | Edge | Microsoft Edge 159.0.4402.55 | New tab page | 1920x1080 | Arabic | light |  |
| edge-newtab-en-dark-1440x900-2026-12-11.webp | Edge | Microsoft Edge 159.0.4402.55 | New tab page | 1440x900 | English | dark |  |
| edge-newtab-en-dark-1920x1080-2026-12-11.webp | Edge | Microsoft Edge 159.0.4402.55 | New tab page | 1920x1080 | English | dark |  |
| edge-newtab-en-light-1440x900-2026-12-11.webp | Edge | Microsoft Edge 159.0.4402.55 | New tab page | 1440x900 | English | light |  |
| edge-newtab-en-light-1920x1080-2026-12-11.webp | Edge | Microsoft Edge 159.0.4402.55 | New tab page | 1920x1080 | English | light |  |
| edge-omnibox-typed-aljazeera-ar-dark-1440x900-2026-12-11.webp | Edge | Microsoft Edge 159.0.4402.55 | Address bar dropdown, typed «الجزيرة» | 1440x900 | Arabic | dark |  |
| edge-omnibox-typed-git-en-light-1440x900-2026-12-11.webp | Edge | Microsoft Edge 159.0.4402.55 | Address bar dropdown, typed "git" | 1440x900 | English | light |  |
| edge-settings-appearance-ar-dark-1440x900-2026-12-11.webp | Edge | Microsoft Edge 159.0.4402.55 | Settings, Appearance section | 1440x900 | Arabic | dark |  |
| edge-settings-appearance-ar-dark-1920x1080-2026-12-11.webp | Edge | Microsoft Edge 159.0.4402.55 | Settings, Appearance section | 1920x1080 | Arabic | dark |  |
| edge-settings-appearance-en-light-1440x900-2026-12-11.webp | Edge | Microsoft Edge 159.0.4402.55 | Settings, Appearance section | 1440x900 | English | light |  |
| edge-settings-appearance-en-light-1920x1080-2026-12-11.webp | Edge | Microsoft Edge 159.0.4402.55 | Settings, Appearance section | 1920x1080 | English | light |  |
| edge-settings-home-ar-dark-1440x900-2026-12-11.webp | Edge | Microsoft Edge 159.0.4402.55 | Settings home | 1440x900 | Arabic | dark |  |
| edge-settings-home-ar-dark-1920x1080-2026-12-11.webp | Edge | Microsoft Edge 159.0.4402.55 | Settings home | 1920x1080 | Arabic | dark |  |
| edge-settings-home-en-light-1440x900-2026-12-11.webp | Edge | Microsoft Edge 159.0.4402.55 | Settings home | 1440x900 | English | light |  |
| edge-settings-home-en-light-1920x1080-2026-12-11.webp | Edge | Microsoft Edge 159.0.4402.55 | Settings home | 1920x1080 | English | light |  |
| edge-tabstrip-18tabs-ar-dark-1440x900-2026-12-11.webp | Edge | Microsoft Edge 159.0.4402.55 | Horizontal tab strip, 18 tabs | 1440x900 | Arabic | dark |  |
| edge-tabstrip-18tabs-en-light-1440x900-2026-12-11.webp | Edge | Microsoft Edge 159.0.4402.55 | Horizontal tab strip, 18 tabs | 1440x900 | English | light |  |
| edge-vertical-tabs-collapsed-ar-dark-1440x900-2026-12-11.webp | Edge | Microsoft Edge 159.0.4402.55 | Vertical tabs, collapsed | 1440x900 | Arabic | dark |  |
| edge-vertical-tabs-collapsed-en-light-1440x900-2026-12-11.webp | Edge | Microsoft Edge 159.0.4402.55 | Vertical tabs, collapsed | 1440x900 | English | light |  |
| edge-vertical-tabs-expanded-ar-dark-1440x900-2026-12-11.webp | Edge | Microsoft Edge 159.0.4402.55 | Vertical tabs, expanded | 1440x900 | Arabic | dark | Tabs sit on the right in Arabic. |
| edge-vertical-tabs-expanded-en-light-1440x900-2026-12-11.webp | Edge | Microsoft Edge 159.0.4402.55 | Vertical tabs, expanded | 1440x900 | English | light |  |
| opera-history-search-wikipedia-en-light-1440x900-2026-12-11.webp | Opera | Opera 142.0.6098.32 | History page, search "wikipedia" | 1440x900 | English | light |  |
| opera-newtab-en-light-1440x900-2026-12-11.webp | Opera | Opera 142.0.6098.32 | New tab page | 1440x900 | English | light |  |
| opera-newtab-en-light-1920x1080-2026-12-11.webp | Opera | Opera 142.0.6098.32 | New tab page | 1920x1080 | English | light |  |
| opera-omnibox-typed-git-en-light-1440x900-2026-12-11.webp | Opera | Opera 142.0.6098.32 | Address bar dropdown, typed "git" | 1440x900 | English | light |  |
| opera-settings-home-en-light-1440x900-2026-12-11.webp | Opera | Opera 142.0.6098.32 | Settings home | 1440x900 | English | light | Opera's settings open on the Appearance section. |
| vivaldi-history-ar-light-1440x900-2026-12-11.webp | Vivaldi | Vivaldi 8.3.4191.57 | History page (search did not apply) | 1440x900 | Arabic | light | Started with --lang=ar and LANGUAGE=ar: some strings are Arabic, layout stays left to right; --force-dark-mode had no effect, so it is filed as light. |
| vivaldi-history-en-light-1440x900-2026-12-11.webp | Vivaldi | Vivaldi 8.3.4191.57 | History page (search did not apply) | 1440x900 | English | light |  |
| vivaldi-newtab-ar-light-1440x900-2026-12-11.webp | Vivaldi | Vivaldi 8.3.4191.57 | New tab page | 1440x900 | Arabic | light | Started with --lang=ar and LANGUAGE=ar: some strings are Arabic, layout stays left to right; --force-dark-mode had no effect, so it is filed as light. |
| vivaldi-newtab-en-light-1440x900-2026-12-11.webp | Vivaldi | Vivaldi 8.3.4191.57 | New tab page | 1440x900 | English | light |  |
| vivaldi-newtab-en-light-1920x1080-2026-12-11.webp | Vivaldi | Vivaldi 8.3.4191.57 | New tab page | 1920x1080 | English | light |  |
| vivaldi-omnibox-typed-aljazeera-ar-light-1440x900-2026-12-11.webp | Vivaldi | Vivaldi 8.3.4191.57 | Address bar dropdown, typed «الجزيرة» | 1440x900 | Arabic | light | Started with --lang=ar and LANGUAGE=ar: some strings are Arabic, layout stays left to right; --force-dark-mode had no effect, so it is filed as light. |
| vivaldi-omnibox-typed-git-en-light-1440x900-2026-12-11.webp | Vivaldi | Vivaldi 8.3.4191.57 | Address bar dropdown, typed "git" | 1440x900 | English | light |  |
| vivaldi-settings-home-ar-light-1440x900-2026-12-11.webp | Vivaldi | Vivaldi 8.3.4191.57 | Settings home | 1440x900 | Arabic | light | Started with --lang=ar and LANGUAGE=ar: some strings are Arabic, layout stays left to right; --force-dark-mode had no effect, so it is filed as light. |
| vivaldi-settings-home-en-light-1440x900-2026-12-11.webp | Vivaldi | Vivaldi 8.3.4191.57 | Settings home | 1440x900 | English | light |  |

### Method

- Installed from the vendors' apt repositories: `dl.google.com/linux/chrome/deb stable main`, `packages.microsoft.com/repos/edge stable main`, `brave-browser-apt-release.s3.brave.com stable main`, `deb.opera.com/opera-stable stable non-free`, `repo.vivaldi.com/archive/deb stable main`; `sudo apt-get install google-chrome-stable microsoft-edge-stable brave-browser opera-stable vivaldi-stable`. Versions from `<binary> --version`.
- `Xvfb :88 -screen 0 1920x1080x24 -nolisten tcp` and `DISPLAY=:88 openbox`, both as background processes.
- One seed profile per browser: opened the 18 seed URLs as tabs (Wikipedia en and ar, aljazeera.net, bbc.com/arabic, youtube.com, github.com, developer.mozilla.org, stackoverflow.com, nytimes.com, reuters.com and deeper pages on those sites), then typed 10 of the addresses into the address bar twice so they rank as most visited. Each language and theme then got its own `--user-data-dir`, copied from the seed without session files.
- Launch: `<binary> --user-data-dir=<dir> --no-first-run --no-default-browser-check --password-store=basic --window-size=1440,900 --window-position=0,0 --hide-crash-restore-bubble --lang=en-US|ar`, plus `--force-dark-mode --enable-features=WebUIDarkMode` for dark. Arabic runs also set `LANGUAGE=ar LANG=ar_EG.UTF-8 LC_ALL=ar_EG.UTF-8`. Window size set again with `xdotool windowsize <id> 1440 900` (or 1920 1080) before each view, because Opera restores its last size instead of honouring `--window-size`.
- No sign-in anywhere. Brave's analytics bar was answered with Disable and Opera's usage-data bar with No, thanks. The 2026-12-11 Wikipedia donation banner appears in some Edge frames.
- Views driven by xdotool: Ctrl+T for the new tab; Ctrl+L then typing (120 ms per key) for the address bar list; the history page by URL, then typing the query and Enter; settings by URL (with Delete before Enter to drop inline autocomplete); vertical tabs from the tab strip context menu (Chrome, Brave) or Ctrl+Shift+, (Edge); Chrome's side panel from the app menu, Bookmarks and lists, Show bookmarks in side panel.
- Capture: `ffmpeg -f x11grab -draw_mouse 0 -video_size 1920x1080 -i :88.0+0,0 -frames:v 1 raw.png`, then Pillow crop to the window box and `save(..., 'WEBP', quality=80, method=6)`.

## Products: Firefox, Firefox ESR, Zen, Arc, Safari

Files are in `docs/design/inspiration/products/`. Firefox and Zen captures are screenshots of the official Linux x86_64 builds on an Xvfb display (1920x1080, 24 bit, software rendering, llvmpipe), window placed at 0,0 without window manager decorations, WebP quality 80 (lower only if a file passed 400 KB; none did). Arc and Safari images are official images downloaded from the vendors' own help pages or product page.

Versions: Firefox 162.0 (build 20261202184225, newest non-beta on archive.mozilla.org on 2026-12-11), Firefox ESR 153.9.0esr (build 20261202012535), Zen 1.26b (build 20261210081844, Gecko 162.0, GitHub release "Release build - 1.26b", 2026-12-10). Firefox tarballs were checked against Mozilla's SHA256SUMS. Zen ships Arabic inside its en-US build; Arabic runs set intl.locale.requested to ar.

Profiles: fresh per run, user.js with browser.aboutwelcome.enabled false (true for first run), ui.systemUsesDarkTheme 0 or 1, sidebar.revamp true, sidebar.verticalTabs true or false, update, default-browser and terms prompts off. Tabs: 16 real sites (Wikipedia en and ar, aljazeera.net, bbc.com/arabic, youtube.com, github.com, developer.mozilla.org, stackoverflow.com, reuters.com). Not signed in to anything.

| File | Product | Version | View | Viewport | Lang | Theme | Source and credit |
| --- | --- | --- | --- | --- | --- | --- | --- |
| firefox-chatbot-sidebar-chooser-ar-light-1440x900-2026-12-11.webp | firefox | 162.0 | AI chatbot sidebar, provider chooser (not signed in) | 1440x900 | ar | light | Own capture, display :92 |
| firefox-chatbot-sidebar-chooser-en-light-1440x900-2026-12-11.webp | firefox | 162.0 | AI chatbot sidebar, provider chooser (not signed in) | 1440x900 | en | light | Own capture, display :92 |
| firefox-esr-all-tabs-menu-en-light-1440x900-2026-12-11.webp | firefox-esr | 153.9.0esr | list all tabs menu (opened by mistake while aiming at the sidebar button; kept) | 1440x900 | en | light | Own capture, display :92 |
| firefox-esr-firefoxview-recent-en-light-1440x900-2026-12-11.webp | firefox-esr | 153.9.0esr | Firefox View, Recent browsing | 1440x900 | en | light | Own capture, display :92 |
| firefox-esr-history-sidebar-search-en-light-1440x900-2026-12-11.webp | firefox-esr | 153.9.0esr | history sidebar panel with a search typed | 1440x900 | en | light | Own capture, display :92 |
| firefox-esr-settings-home-en-light-1920x1080-2026-12-11.webp | firefox-esr | 153.9.0esr | about:preferences, Home and startup | 1920x1080 | en | light | Own capture, display :92 |
| firefox-esr-settings-languages-en-light-1920x1080-2026-12-11.webp | firefox-esr | 153.9.0esr | about:preferences, Languages | 1920x1080 | en | light | Own capture, display :92 |
| firefox-esr-urlbar-actions-mode-en-light-1440x900-2026-12-11.webp | firefox-esr | 153.9.0esr | address bar, ">" typed: Actions search mode | 1440x900 | en | light | Own capture, display :92 |
| firefox-esr-vtabs-collapsed-en-light-1440x900-2026-12-11.webp | firefox-esr | 153.9.0esr | vertical tabs, sidebar collapsed to icons, 16 tabs | 1440x900 | en | light | Own capture, display :92 |
| firefox-esr-vtabs-expanded-en-light-1440x900-2026-12-11.webp | firefox-esr | 153.9.0esr | vertical tabs, sidebar expanded, 16 tabs | 1440x900 | en | light | Own capture, display :92 |
| firefox-firefoxview-open-tabs-en-light-1440x900-2026-12-11.webp | firefox | 162.0 | Firefox View, Open tabs | 1440x900 | en | light | Own capture, display :92 |
| firefox-firefoxview-recent-ar-light-1440x900-2026-12-11.webp | firefox | 162.0 | Firefox View, Recent browsing | 1440x900 | ar | light | Own capture, display :92 |
| firefox-firefoxview-recent-en-light-1440x900-2026-12-11.webp | firefox | 162.0 | Firefox View, Recent browsing | 1440x900 | en | light | Own capture, display :92 |
| firefox-firefoxview-recently-closed-en-light-1440x900-2026-12-11.webp | firefox | 162.0 | Firefox View, Recently closed tabs (3 closed) | 1440x900 | en | light | Own capture, display :92 |
| firefox-firstrun-step2-en-light-1440x900-2026-12-11.webp | firefox | 162.0 | about:welcome first run: next screen | 1440x900 | en | light | Own capture, display :92 |
| firefox-firstrun-terms-ar-light-1440x900-2026-12-11.webp | firefox | 162.0 | about:welcome first run: terms and data notice | 1440x900 | ar | light | Own capture, display :92 |
| firefox-firstrun-terms-en-light-1440x900-2026-12-11.webp | firefox | 162.0 | about:welcome first run: terms and data notice | 1440x900 | en | light | Own capture, display :92 |
| firefox-firstrun-welcome-ar-light-1440x900-2026-12-11.webp | firefox | 162.0 | about:welcome first run: first screen after Continue | 1440x900 | ar | light | Own capture, display :92 |
| firefox-firstrun-welcome-en-light-1440x900-2026-12-11.webp | firefox | 162.0 | about:welcome first run: first screen after Continue | 1440x900 | en | light | Own capture, display :92 |
| firefox-history-sidebar-search-ar-light-1440x900-2026-12-11.webp | firefox | 162.0 | history sidebar panel with a search typed | 1440x900 | ar | light | Own capture, display :92 |
| firefox-history-sidebar-search-en-light-1440x900-2026-12-11.webp | firefox | 162.0 | history sidebar panel with a search typed | 1440x900 | en | light | Own capture, display :92 |
| firefox-library-ar-light-1440x900-2026-12-11.webp | firefox | 162.0 | Library window (History), placed over the main window | 1440x900 | ar | light | Own capture, display :92 |
| firefox-library-en-light-1440x900-2026-12-11.webp | firefox | 162.0 | Library window (History), placed over the main window | 1440x900 | en | light | Own capture, display :92 |
| firefox-newtab-ar-dark-1440x900-2026-12-11.webp | firefox | 162.0 | new tab page | 1440x900 | ar | dark | Own capture, display :92 |
| firefox-newtab-ar-dark-1920x1080-2026-12-11.webp | firefox | 162.0 | new tab page | 1920x1080 | ar | dark | Own capture, display :92 |
| firefox-newtab-ar-light-1440x900-2026-12-11.webp | firefox | 162.0 | new tab page | 1440x900 | ar | light | Own capture, display :92 |
| firefox-newtab-ar-light-1920x1080-2026-12-11.webp | firefox | 162.0 | new tab page | 1920x1080 | ar | light | Own capture, display :92 |
| firefox-newtab-en-dark-1440x900-2026-12-11.webp | firefox | 162.0 | new tab page | 1440x900 | en | dark | Own capture, display :92 |
| firefox-newtab-en-dark-1920x1080-2026-12-11.webp | firefox | 162.0 | new tab page | 1920x1080 | en | dark | Own capture, display :92 |
| firefox-newtab-en-light-1440x900-2026-12-11.webp | firefox | 162.0 | new tab page | 1440x900 | en | light | Own capture, display :92 |
| firefox-newtab-en-light-1920x1080-2026-12-11.webp | firefox | 162.0 | new tab page | 1920x1080 | en | light | Own capture, display :92 |
| firefox-settings-home-ar-light-1920x1080-2026-12-11.webp | firefox | 162.0 | about:preferences, Home and startup | 1920x1080 | ar | light | Own capture, display :92 |
| firefox-settings-home-en-light-1920x1080-2026-12-11.webp | firefox | 162.0 | about:preferences, Home and startup | 1920x1080 | en | light | Own capture, display :92 |
| firefox-settings-landing-ar-light-1920x1080-2026-12-11.webp | firefox | 162.0 | about:preferences as first opened (Firefox 162 opens on Account and sync) | 1920x1080 | ar | light | Own capture, display :92 |
| firefox-settings-landing-en-light-1920x1080-2026-12-11.webp | firefox | 162.0 | about:preferences as first opened (Firefox 162 opens on Account and sync) | 1920x1080 | en | light | Own capture, display :92 |
| firefox-settings-languages-ar-light-1920x1080-2026-12-11.webp | firefox | 162.0 | about:preferences, Languages | 1920x1080 | ar | light | Own capture, display :92 |
| firefox-settings-languages-en-light-1920x1080-2026-12-11.webp | firefox | 162.0 | about:preferences, Languages | 1920x1080 | en | light | Own capture, display :92 |
| firefox-tabs-horizontal-ar-light-1440x900-2026-12-11.webp | firefox | 162.0 | horizontal tab strip, 16 tabs (overflow scroll) | 1440x900 | ar | light | Own capture, display :92 |
| firefox-tabs-horizontal-en-light-1440x900-2026-12-11.webp | firefox | 162.0 | horizontal tab strip, 16 tabs (overflow scroll) | 1440x900 | en | light | Own capture, display :92 |
| firefox-translations-offer-ar-light-1440x900-2026-12-11.webp | firefox | 162.0 | translation offer panel on an English page (Arabic UI) | 1440x900 | ar | light | Own capture, display :92 |
| firefox-urlbar-actions-mode-ar-light-1440x900-2026-12-11.webp | firefox | 162.0 | address bar, ">" typed: Actions search mode | 1440x900 | ar | light | Own capture, display :92 |
| firefox-urlbar-actions-mode-en-light-1440x900-2026-12-11.webp | firefox | 162.0 | address bar, ">" typed: Actions search mode | 1440x900 | en | light | Own capture, display :92 |
| firefox-urlbar-typed-git-ar-light-1440x900-2026-12-11.webp | firefox | 162.0 | address bar results, "git" typed | 1440x900 | ar | light | Own capture, display :92 |
| firefox-urlbar-typed-git-en-light-1440x900-2026-12-11.webp | firefox | 162.0 | address bar results, "git" typed | 1440x900 | en | light | Own capture, display :92 |
| firefox-vtabs-collapsed-ar-light-1440x900-2026-12-11.webp | firefox | 162.0 | vertical tabs, sidebar collapsed to icons, 16 tabs | 1440x900 | ar | light | Own capture, display :92 |
| firefox-vtabs-collapsed-en-light-1440x900-2026-12-11.webp | firefox | 162.0 | vertical tabs, sidebar collapsed to icons, 16 tabs | 1440x900 | en | light | Own capture, display :92 |
| firefox-vtabs-expanded-ar-light-1440x900-2026-12-11.webp | firefox | 162.0 | vertical tabs, sidebar expanded, 16 tabs | 1440x900 | ar | light | Own capture, display :92 |
| firefox-vtabs-expanded-en-light-1440x900-2026-12-11.webp | firefox | 162.0 | vertical tabs, sidebar expanded, 16 tabs | 1440x900 | en | light | Own capture, display :92 |
| zen-app-menu-en-light-1440x900-2026-12-11.webp | zen | 1.26b (Gecko 162.0) | main menu (... button) | 1440x900 | en | light | Own capture, display :92 |
| zen-compact-mode-ar-light-1440x900-2026-12-11.webp | zen | 1.26b (Gecko 162.0) | compact mode, sidebar hidden | 1440x900 | ar | light | Own capture, display :92 |
| zen-compact-mode-en-light-1440x900-2026-12-11.webp | zen | 1.26b (Gecko 162.0) | compact mode, sidebar hidden | 1440x900 | en | light | Own capture, display :92 |
| zen-compact-mode-reveal-ar-light-1440x900-2026-12-11.webp | zen | 1.26b (Gecko 162.0) | compact mode, sidebar shown by moving the pointer to the window edge | 1440x900 | ar | light | Own capture, display :92 |
| zen-compact-mode-reveal-en-light-1440x900-2026-12-11.webp | zen | 1.26b (Gecko 162.0) | compact mode, sidebar shown by moving the pointer to the window edge | 1440x900 | en | light | Own capture, display :92 |
| zen-firstrun-step2-en-light-1200x720-2026-12-11.webp | zen | 1.26b (Gecko 162.0) | about:welcome first run: next screen | 1200x720 | en | light | Own capture, display :92 |
| zen-firstrun-welcome-en-light-1200x720-2026-12-11.webp | zen | 1.26b (Gecko 162.0) | about:welcome first run: first screen after Continue | 1200x720 | en | light | Own capture, display :92 |
| zen-library-history-en-light-1440x900-2026-12-11.webp | zen | 1.26b (Gecko 162.0) | Zen library panel opened by Ctrl+Shift+H (no separate Library window) | 1440x900 | en | light | Own capture, display :92 |
| zen-library-history-search-en-light-1440x900-2026-12-11.webp | zen | 1.26b (Gecko 162.0) | Zen library panel (Ctrl+H), History with "wikipedia" typed | 1440x900 | en | light | Own capture, display :92 |
| zen-library-spaces-en-light-1440x900-2026-12-11.webp | zen | 1.26b (Gecko 162.0) | Zen library panel, Spaces | 1440x900 | en | light | Own capture, display :92 |
| zen-newtab-ar-dark-1440x900-2026-12-11.webp | zen | 1.26b (Gecko 162.0) | new tab page | 1440x900 | ar | dark | Own capture, display :92 |
| zen-newtab-ar-dark-1920x1080-2026-12-11.webp | zen | 1.26b (Gecko 162.0) | new tab page | 1920x1080 | ar | dark | Own capture, display :92 |
| zen-newtab-ar-light-1440x900-2026-12-11.webp | zen | 1.26b (Gecko 162.0) | new tab page | 1440x900 | ar | light | Own capture, display :92 |
| zen-newtab-ar-light-1920x1080-2026-12-11.webp | zen | 1.26b (Gecko 162.0) | new tab page | 1920x1080 | ar | light | Own capture, display :92 |
| zen-newtab-en-dark-1440x900-2026-12-11.webp | zen | 1.26b (Gecko 162.0) | new tab page | 1440x900 | en | dark | Own capture, display :92 |
| zen-newtab-en-dark-1920x1080-2026-12-11.webp | zen | 1.26b (Gecko 162.0) | new tab page | 1920x1080 | en | dark | Own capture, display :92 |
| zen-newtab-en-light-1440x900-2026-12-11.webp | zen | 1.26b (Gecko 162.0) | new tab page | 1440x900 | en | light | Own capture, display :92 |
| zen-newtab-en-light-1920x1080-2026-12-11.webp | zen | 1.26b (Gecko 162.0) | new tab page | 1920x1080 | en | light | Own capture, display :92 |
| zen-settings-landing-ar-light-1920x1080-2026-12-11.webp | zen | 1.26b (Gecko 162.0) | about:preferences as first opened (Firefox 162 opens on Account and sync) | 1920x1080 | ar | light | Own capture, display :92 |
| zen-settings-landing-en-light-1920x1080-2026-12-11.webp | zen | 1.26b (Gecko 162.0) | about:preferences as first opened (Firefox 162 opens on Account and sync) | 1920x1080 | en | light | Own capture, display :92 |
| zen-settings-languages-ar-light-1920x1080-2026-12-11.webp | zen | 1.26b (Gecko 162.0) | about:preferences, Languages | 1920x1080 | ar | light | Own capture, display :92 |
| zen-settings-languages-en-light-1920x1080-2026-12-11.webp | zen | 1.26b (Gecko 162.0) | about:preferences, Languages | 1920x1080 | en | light | Own capture, display :92 |
| zen-settings-zen-ar-light-1920x1080-2026-12-11.webp | zen | 1.26b (Gecko 162.0) | Zen settings dialog (opened from the settings page) | 1920x1080 | ar | light | Own capture, display :92 |
| zen-settings-zen-en-light-1920x1080-2026-12-11.webp | zen | 1.26b (Gecko 162.0) | Zen settings dialog (opened from the settings page) | 1920x1080 | en | light | Own capture, display :92 |
| zen-settings-zen-language-ar-light-1920x1080-2026-12-11.webp | zen | 1.26b (Gecko 162.0) | Zen settings dialog, Language section | 1920x1080 | ar | light | Own capture, display :92 |
| zen-settings-zen-shortcuts-en-light-1920x1080-2026-12-11.webp | zen | 1.26b (Gecko 162.0) | Zen settings dialog, Keyboard shortcuts | 1920x1080 | en | light | Own capture, display :92 |
| zen-urlbar-overlay-commands-en-light-1440x900-2026-12-11.webp | zen | 1.26b (Gecko 162.0) | floating URL bar overlay, "toggle" typed: Zen commands listed | 1440x900 | en | light | Own capture, display :92 |
| zen-urlbar-overlay-newtab-en-light-1440x900-2026-12-11.webp | zen | 1.26b (Gecko 162.0) | Ctrl+T: floating URL bar overlay (Zen replaces the new tab page) | 1440x900 | en | light | Own capture, display :92 |
| zen-urlbar-overlay-typed-git-ar-light-1440x900-2026-12-11.webp | zen | 1.26b (Gecko 162.0) | floating URL bar overlay, "git" typed | 1440x900 | ar | light | Own capture, display :92 |
| zen-urlbar-overlay-typed-git-en-light-1440x900-2026-12-11.webp | zen | 1.26b (Gecko 162.0) | floating URL bar overlay, "git" typed | 1440x900 | en | light | Own capture, display :92 |
| zen-vtabs-collapsed-en-light-1440x900-2026-12-11.webp | zen | 1.26b (Gecko 162.0) | vertical tabs, sidebar collapsed to icons, 16 tabs | 1440x900 | en | light | Own capture, display :92 |
| zen-vtabs-expanded-ar-light-1440x900-2026-12-11.webp | zen | 1.26b (Gecko 162.0) | vertical tabs, sidebar expanded, 16 tabs | 1440x900 | ar | light | Own capture, display :92 |
| zen-vtabs-expanded-en-light-1440x900-2026-12-11.webp | zen | 1.26b (Gecko 162.0) | vertical tabs, sidebar expanded, 16 tabs | 1440x900 | en | light | Own capture, display :92 |
| zen-workspace-create-en-light-1440x900-2026-12-11.webp | zen | 1.26b (Gecko 162.0) | create space form | 1440x900 | en | light | Own capture, display :92 |
| zen-workspace-menu-en-light-1440x900-2026-12-11.webp | zen | 1.26b (Gecko 162.0) | space context menu | 1440x900 | en | light | Own capture, display :92 |
| zen-workspaces-second-space-en-light-1440x900-2026-12-11.webp | zen | 1.26b (Gecko 162.0) | second space "Research" with its own tabs | 1440x900 | en | light | Own capture, display :92 |
| arc-menu-windows-official-2026-12-11.webp | arc | official image | Arc for Windows menu (Arc icon menu: Import, Check for Updates, New Tab, New Window, New Incognito Window) | 343x217 (source size) | en | light | Image: The Browser Company, from https://resources.arc.net/hc/en-us/articles/21489650267031-Update-Arc-for-Desktop (image file: https://resources.arc.net/hc/article_attachments/22076087811095) |
| arc-sidebar-footer-update-banner-official-2026-12-11.webp | arc | official image | Bottom of the Arc sidebar (macOS) with the "New Arc Version Available" banner, the Library icon and the + button | 972x478 (source size) | en | light | Image: The Browser Company, from https://resources.arc.net/hc/en-us/articles/21489650267031-Update-Arc-for-Desktop (image file: https://resources.arc.net/hc/article_attachments/23281349028631) |
| arc-sidebar-update-popover-official-2026-12-11.webp | arc | official image | Arc sidebar popover: New Arc Version Available, Automatic Updates checkbox, Restart and Update button | 955x641 (source size) | en | light | Image: The Browser Company, from https://resources.arc.net/hc/en-us/articles/21489650267031-Update-Arc-for-Desktop (image file: https://resources.arc.net/hc/article_attachments/23281365550359) |
| arc-settings-general-official-2026-12-11.webp | arc | official image | Arc settings window (macOS), General tab with the tab row: account, General, Profiles, Max, Shortcuts, Links, Icon, Advanced | 1478x330 (source size) | en | light | Image: The Browser Company, from https://resources.arc.net/hc/en-us/articles/21489650267031-Update-Arc-for-Desktop (image file: https://resources.arc.net/hc/article_attachments/23281349059351) |
| safari-window-toolbar-official-2026-12-11.webp | safari | official image | Safari window with one tab: sidebar button, back/forward, Smart Search field centred, share, new tab, tab overview | 814x578 (source size) | en | light | Image: Apple Inc., from https://support.apple.com/guide/safari/welcome/mac (image file: https://ipcdn-web.apple.com/assets/v2/web/6c02ae89-6bad-4696-b547-bb761e1fb069) |
| safari-sidebar-bookmarks-official-2026-12-11.webp | safari | official image | Safari sidebar showing Bookmarks with thumbnails and descriptions | 818x580 (source size) | en | light | Image: Apple Inc., from https://support.apple.com/guide/safari/welcome/mac (image file: https://ipcdn-web.apple.com/assets/v2/web/f30eddf1-8f1d-416a-a4bd-248f454f1ee6) |
| safari-smart-search-suggestions-official-2026-12-11.webp | safari | official image | Smart Search field with Google Suggestions list over a page | 814x556 (source size) | en | light | Image: Apple Inc., from https://support.apple.com/guide/safari/get-started-ibrw6fde4ee8/mac (image file: https://ipcdn-web.apple.com/assets/v2/web/9f617a03-296c-4f3d-a2e4-5f3fc5cb7341) |
| safari-settings-general-official-2026-12-11.webp | safari | official image | Safari Settings, General tab (Tabs, AutoFill, Passwords, Search, Security, Privacy, Websites, Profiles, Extensions, Advanced) | 814x498 (source size) | en | light | Image: Apple Inc., from https://support.apple.com/guide/safari/get-started-ibrw6fde4ee8/mac (image file: https://ipcdn-web.apple.com/assets/v2/web/45f4b914-88b0-4fe3-9ec5-7dcd8434d947) |
| safari-sidebar-tab-groups-start-page-official-2026-12-11.webp | safari | official image | Sidebar with Tab Groups and pinned Start Page, Tab Group Favorites on the Start Page | 680x555 (source size) | en | light | Image: Apple Inc., from https://www.apple.com/safari/ (image file: https://www.apple.com/v/safari/u/images/overview/customization_tab_groups__fpvff7a89d26_large.png) |
| safari-start-page-official-2026-12-11.webp | safari | official image | Start Page on Mac (Favorites, Reading List, Privacy Report) beside iPad and iPhone | 1211x460 (source size) | en | light | Image: Apple Inc., from https://www.apple.com/safari/ (image file: https://www.apple.com/v/safari/u/images/overview/safari_hero_alt__cp1ug57r12oi_large.jpg) |

Totals: 84 own captures, 10 official images.

## Search engines

Static captures, recordings and measurements of public search engine pages and of Nour's live site, taken on
2026-12-11 between 01:15 and 01:45 UTC from a sandbox in the United States (Los Angeles Cloudflare edge). No account,
no sign-in. Method and limits are at the end.

Files:

- Static captures: `docs/design/inspiration/search/` (66 files)
- Recordings: `docs/design/inspiration/motion/search-*.webp` (22 files)
- Nour, current live site: `docs/design/before/nour/` (12 stills, 8 recordings)

### Captures

Each still is the browser viewport only (no browser frame), WebP quality 80 (all under 400 KB, largest 341 KB).
"Load" is `uptime` at the time of the capture. Google dark captures were taken and deleted because Google rendered
them light (see the blocked list).

| File | Engine | View | Viewport | Lang | Theme | URL used | Size | Load (1, 5, 15 min) | Note |
|---|---|---|---|---|---|---|---|---|---|
| `search-bing-home-ar-dark-1440x900-2026-12-11.webp` | bing | home | 1440x900 | ar | dark | https://www.bing.com/?setlang=ar&cc=eg | 89 KB | 6.12, 4.51, 2.44 | page is the daily photograph; dark changes only the header and cards |
| `search-bing-home-ar-dark-1920x1080-2026-12-11.webp` | bing | home | 1920x1080 | ar | dark | https://www.bing.com/?setlang=ar&cc=eg | 127 KB | 6.12, 4.51, 2.44 | page is the daily photograph; dark changes only the header and cards |
| `search-bing-home-ar-light-1440x900-2026-12-11.webp` | bing | home | 1440x900 | ar | light | https://www.bing.com/?setlang=ar&cc=eg | 93 KB | 5.17, 5.32, 3.27 |  |
| `search-bing-home-ar-light-1920x1080-2026-12-11.webp` | bing | home | 1920x1080 | ar | light | https://www.bing.com/?setlang=ar&cc=eg | 131 KB | 5.17, 5.32, 3.27 |  |
| `search-bing-home-en-dark-1440x900-2026-12-11.webp` | bing | home | 1440x900 | en | dark | https://www.bing.com/?setlang=en&cc=us | 96 KB | 7.92, 5.54, 3.17 | page is the daily photograph; dark changes only the header and cards |
| `search-bing-home-en-dark-1920x1080-2026-12-11.webp` | bing | home | 1920x1080 | en | dark | https://www.bing.com/?setlang=en&cc=us | 137 KB | 7.92, 5.54, 3.17 | page is the daily photograph; dark changes only the header and cards |
| `search-bing-home-en-light-1440x900-2026-12-11.webp` | bing | home | 1440x900 | en | light | https://www.bing.com/?setlang=en&cc=us | 103 KB | 1.70, 3.46, 1.96 |  |
| `search-bing-home-en-light-1920x1080-2026-12-11.webp` | bing | home | 1920x1080 | en | light | https://www.bing.com/?setlang=en&cc=us | 131 KB | 1.70, 3.46, 1.96 |  |
| `search-bing-news-ar-light-1440x900-2026-12-11.webp` | bing | news | 1440x900 | ar | light | https://www.bing.com/news/search?q=قمة المناخ&setlang=ar&cc=eg | 56 KB | 4.50, 4.36, 2.57 | requested dark; Bing News stayed light, so filed as light |
| `search-bing-news-ar-light-1920x1080-2026-12-11.webp` | bing | news | 1920x1080 | ar | light | https://www.bing.com/news/search?q=قمة المناخ&setlang=ar&cc=eg | 70 KB | 4.50, 4.36, 2.57 | requested dark; Bing News stayed light, so filed as light |
| `search-bing-news-en-light-1440x900-2026-12-11.webp` | bing | news | 1440x900 | en | light | https://www.bing.com/news/search?q=climate summit&setlang=en&cc=us | 62 KB | 3.99, 4.22, 2.46 |  |
| `search-bing-news-en-light-1920x1080-2026-12-11.webp` | bing | news | 1920x1080 | en | light | https://www.bing.com/news/search?q=climate summit&setlang=en&cc=us | 77 KB | 3.99, 4.22, 2.46 |  |
| `search-brave-home-ar-dark-1440x900-2026-12-11.webp` | brave | home | 1440x900 | ar | dark | https://search.brave.com/ | 26 KB | 5.52, 4.49, 2.48 | interface stays English; Brave has no Arabic display language |
| `search-brave-home-ar-dark-1920x1080-2026-12-11.webp` | brave | home | 1920x1080 | ar | dark | https://search.brave.com/ | 38 KB | 5.52, 4.49, 2.48 | interface stays English; Brave has no Arabic display language |
| `search-brave-home-ar-light-1440x900-2026-12-11.webp` | brave | home | 1440x900 | ar | light | https://search.brave.com/ | 36 KB | 4.43, 5.11, 3.25 | interface stays English; Brave has no Arabic display language |
| `search-brave-home-ar-light-1920x1080-2026-12-11.webp` | brave | home | 1920x1080 | ar | light | https://search.brave.com/ | 60 KB | 4.43, 5.11, 3.25 | interface stays English; Brave has no Arabic display language |
| `search-brave-home-en-dark-1440x900-2026-12-11.webp` | brave | home | 1440x900 | en | dark | https://search.brave.com/ | 26 KB | 8.51, 5.82, 3.31 |  |
| `search-brave-home-en-dark-1920x1080-2026-12-11.webp` | brave | home | 1920x1080 | en | dark | https://search.brave.com/ | 38 KB | 8.51, 5.82, 3.31 |  |
| `search-brave-home-en-light-1440x900-2026-12-11.webp` | brave | home | 1440x900 | en | light | https://search.brave.com/ | 36 KB | 4.33, 3.94, 2.16 |  |
| `search-brave-home-en-light-1920x1080-2026-12-11.webp` | brave | home | 1920x1080 | en | light | https://search.brave.com/ | 60 KB | 4.33, 3.94, 2.16 |  |
| `search-duckduckgo-home-ar-dark-1440x900-2026-12-11.webp` | duckduckgo | home | 1440x900 | ar | dark | https://duckduckgo.com/?kl=xa-ar | 28 KB | 6.35, 4.61, 2.49 | interface stays English (kl sets the region only) |
| `search-duckduckgo-home-ar-dark-1920x1080-2026-12-11.webp` | duckduckgo | home | 1920x1080 | ar | dark | https://duckduckgo.com/?kl=xa-ar | 31 KB | 6.35, 4.61, 2.49 | interface stays English (kl sets the region only) |
| `search-duckduckgo-home-ar-light-1440x900-2026-12-11.webp` | duckduckgo | home | 1440x900 | ar | light | https://duckduckgo.com/?kl=xa-ar | 29 KB | 4.37, 5.15, 3.23 | interface stays English (kl sets the region only) |
| `search-duckduckgo-home-ar-light-1920x1080-2026-12-11.webp` | duckduckgo | home | 1920x1080 | ar | light | https://duckduckgo.com/?kl=xa-ar | 32 KB | 4.37, 5.15, 3.23 | interface stays English (kl sets the region only) |
| `search-duckduckgo-home-en-dark-1440x900-2026-12-11.webp` | duckduckgo | home | 1440x900 | en | dark | https://duckduckgo.com/ | 28 KB | 7.71, 5.57, 3.21 |  |
| `search-duckduckgo-home-en-dark-1920x1080-2026-12-11.webp` | duckduckgo | home | 1920x1080 | en | dark | https://duckduckgo.com/ | 31 KB | 7.71, 5.57, 3.21 |  |
| `search-duckduckgo-home-en-light-1440x900-2026-12-11.webp` | duckduckgo | home | 1440x900 | en | light | https://duckduckgo.com/ | 29 KB | 1.97, 3.46, 1.98 |  |
| `search-duckduckgo-home-en-light-1920x1080-2026-12-11.webp` | duckduckgo | home | 1920x1080 | en | light | https://duckduckgo.com/ | 32 KB | 1.97, 3.46, 1.98 |  |
| `search-duckduckgo-images-ar-dark-1440x900-2026-12-11.webp` | duckduckgo | images | 1440x900 | ar | dark | https://duckduckgo.com/?q=البتراء&kl=xa-ar&iax=images&ia=images | 182 KB | 8.47, 5.31, 3.00 | Arabic labels, page direction LTR |
| `search-duckduckgo-images-ar-dark-1920x1080-2026-12-11.webp` | duckduckgo | images | 1920x1080 | ar | dark | https://duckduckgo.com/?q=البتراء&kl=xa-ar&iax=images&ia=images | 333 KB | 8.47, 5.31, 3.00 | Arabic labels, page direction LTR |
| `search-duckduckgo-images-en-light-1440x900-2026-12-11.webp` | duckduckgo | images | 1440x900 | en | light | https://duckduckgo.com/?q=Petra Jordan&kl=us-en&iax=images&ia=images | 214 KB | 8.60, 5.18, 2.92 |  |
| `search-duckduckgo-images-en-light-1920x1080-2026-12-11.webp` | duckduckgo | images | 1920x1080 | en | light | https://duckduckgo.com/?q=Petra Jordan&kl=us-en&iax=images&ia=images | 341 KB | 8.60, 5.18, 2.92 |  |
| `search-duckduckgo-news-ar-dark-1440x900-2026-12-11.webp` | duckduckgo | news | 1440x900 | ar | dark | https://duckduckgo.com/?q=قمة المناخ&kl=xa-ar&iar=news&ia=news | 57 KB | 3.28, 4.08, 2.55 | Arabic labels, page direction LTR |
| `search-duckduckgo-news-ar-dark-1920x1080-2026-12-11.webp` | duckduckgo | news | 1920x1080 | ar | dark | https://duckduckgo.com/?q=قمة المناخ&kl=xa-ar&iar=news&ia=news | 69 KB | 3.28, 4.08, 2.55 | Arabic labels, page direction LTR |
| `search-duckduckgo-news-en-light-1440x900-2026-12-11.webp` | duckduckgo | news | 1440x900 | en | light | https://duckduckgo.com/?q=climate summit&kl=us-en&iar=news&ia=news | 70 KB | 3.75, 4.20, 2.56 |  |
| `search-duckduckgo-news-en-light-1920x1080-2026-12-11.webp` | duckduckgo | news | 1920x1080 | en | light | https://duckduckgo.com/?q=climate summit&kl=us-en&iar=news&ia=news | 79 KB | 3.75, 4.20, 2.56 |  |
| `search-duckduckgo-web-ar-dark-1440x900-2026-12-11.webp` | duckduckgo | web | 1440x900 | ar | dark | https://duckduckgo.com/?q=مترو القاهرة الخط الرابع&kl=xa-ar&ia=web | 69 KB | 4.17, 4.30, 2.57 | Arabic labels, page direction LTR |
| `search-duckduckgo-web-ar-dark-1920x1080-2026-12-11.webp` | duckduckgo | web | 1920x1080 | ar | dark | https://duckduckgo.com/?q=مترو القاهرة الخط الرابع&kl=xa-ar&ia=web | 77 KB | 4.17, 4.30, 2.57 | Arabic labels, page direction LTR |
| `search-duckduckgo-web-ar-light-1440x900-2026-12-11.webp` | duckduckgo | web | 1440x900 | ar | light | https://duckduckgo.com/?q=مترو القاهرة الخط الرابع&kl=xa-ar&ia=web | 75 KB | 2.51, 4.52, 3.14 | Arabic labels, page direction LTR |
| `search-duckduckgo-web-ar-light-1920x1080-2026-12-11.webp` | duckduckgo | web | 1920x1080 | ar | light | https://duckduckgo.com/?q=مترو القاهرة الخط الرابع&kl=xa-ar&ia=web | 96 KB | 2.51, 4.52, 3.14 | Arabic labels, page direction LTR |
| `search-duckduckgo-web-en-dark-1440x900-2026-12-11.webp` | duckduckgo | web | 1440x900 | en | dark | https://duckduckgo.com/?q=Cairo metro line 4&kl=us-en&ia=web | 80 KB | 3.12, 4.73, 3.18 |  |
| `search-duckduckgo-web-en-dark-1920x1080-2026-12-11.webp` | duckduckgo | web | 1920x1080 | en | dark | https://duckduckgo.com/?q=Cairo metro line 4&kl=us-en&ia=web | 99 KB | 3.12, 4.73, 3.18 |  |
| `search-duckduckgo-web-en-light-1440x900-2026-12-11.webp` | duckduckgo | web | 1440x900 | en | light | https://duckduckgo.com/?q=Cairo metro line 4&kl=us-en&ia=web | 81 KB | 4.86, 4.41, 2.54 |  |
| `search-duckduckgo-web-en-light-1920x1080-2026-12-11.webp` | duckduckgo | web | 1920x1080 | en | light | https://duckduckgo.com/?q=Cairo metro line 4&kl=us-en&ia=web | 99 KB | 4.86, 4.41, 2.54 |  |
| `search-google-home-ar-light-1440x900-2026-12-11.webp` | google | home | 1440x900 | ar | light | https://www.google.com/?hl=ar | 27 KB | 6.02, 5.49, 3.30 |  |
| `search-google-home-ar-light-1920x1080-2026-12-11.webp` | google | home | 1920x1080 | ar | light | https://www.google.com/?hl=ar | 29 KB | 6.02, 5.49, 3.30 |  |
| `search-google-home-en-light-1440x900-2026-12-11.webp` | google | home | 1440x900 | en | light | https://www.google.com/?hl=en | 15 KB | 1.82, 3.55, 1.97 |  |
| `search-google-home-en-light-1920x1080-2026-12-11.webp` | google | home | 1920x1080 | en | light | https://www.google.com/?hl=en | 17 KB | 1.82, 3.55, 1.97 |  |
| `search-kagi-help-en-light-1440x900-2026-12-11.webp` | kagi | help | 1440x900 | en | light | https://help.kagi.com/kagi/ | 70 KB | 5.03, 4.45, 2.58 |  |
| `search-kagi-help-en-light-1920x1080-2026-12-11.webp` | kagi | help | 1920x1080 | en | light | https://help.kagi.com/kagi/ | 77 KB | 5.03, 4.45, 2.58 |  |
| `search-kagi-home-ar-dark-1440x900-2026-12-11.webp` | kagi | home | 1440x900 | ar | dark | https://kagi.com/ | 18 KB | 4.82, 4.38, 2.46 | interface stays English; Cloudflare Turnstile box under the search field (not clicked) |
| `search-kagi-home-ar-dark-1920x1080-2026-12-11.webp` | kagi | home | 1920x1080 | ar | dark | https://kagi.com/ | 20 KB | 4.82, 4.38, 2.46 | interface stays English; Cloudflare Turnstile box under the search field (not clicked) |
| `search-kagi-home-ar-light-1440x900-2026-12-11.webp` | kagi | home | 1440x900 | ar | light | https://kagi.com/ | 17 KB | 3.91, 4.97, 3.22 | interface stays English; Cloudflare Turnstile box under the search field (not clicked) |
| `search-kagi-home-ar-light-1920x1080-2026-12-11.webp` | kagi | home | 1920x1080 | ar | light | https://kagi.com/ | 19 KB | 3.91, 4.97, 3.22 | interface stays English; Cloudflare Turnstile box under the search field (not clicked) |
| `search-kagi-home-en-dark-1440x900-2026-12-11.webp` | kagi | home | 1440x900 | en | dark | https://kagi.com/ | 18 KB | 7.58, 5.71, 3.31 | Cloudflare Turnstile box under the search field (not clicked) |
| `search-kagi-home-en-dark-1920x1080-2026-12-11.webp` | kagi | home | 1920x1080 | en | dark | https://kagi.com/ | 20 KB | 7.58, 5.71, 3.31 | Cloudflare Turnstile box under the search field (not clicked) |
| `search-kagi-home-en-light-1440x900-2026-12-11.webp` | kagi | home | 1440x900 | en | light | https://kagi.com/ | 17 KB | 5.21, 4.15, 2.25 | Cloudflare Turnstile box under the search field (not clicked) |
| `search-kagi-home-en-light-1920x1080-2026-12-11.webp` | kagi | home | 1920x1080 | en | light | https://kagi.com/ | 19 KB | 5.21, 4.15, 2.25 | Cloudflare Turnstile box under the search field (not clicked) |
| `search-startpage-home-ar-dark-1440x900-2026-12-11.webp` | startpage | home | 1440x900 | ar | dark | https://www.startpage.com/ | 21 KB | 4.35, 4.29, 2.46 | interface stays English; no Arabic interface found |
| `search-startpage-home-ar-dark-1920x1080-2026-12-11.webp` | startpage | home | 1920x1080 | ar | dark | https://www.startpage.com/ | 23 KB | 4.35, 4.29, 2.46 | interface stays English; no Arabic interface found |
| `search-startpage-home-ar-light-1440x900-2026-12-11.webp` | startpage | home | 1440x900 | ar | light | https://www.startpage.com/ | 23 KB | 3.61, 4.88, 3.21 | interface stays English; no Arabic interface found |
| `search-startpage-home-ar-light-1920x1080-2026-12-11.webp` | startpage | home | 1920x1080 | ar | light | https://www.startpage.com/ | 25 KB | 3.61, 4.88, 3.21 | interface stays English; no Arabic interface found |
| `search-startpage-home-en-dark-1440x900-2026-12-11.webp` | startpage | home | 1440x900 | en | dark | https://www.startpage.com/ | 21 KB | 6.31, 5.52, 3.28 |  |
| `search-startpage-home-en-dark-1920x1080-2026-12-11.webp` | startpage | home | 1920x1080 | en | dark | https://www.startpage.com/ | 23 KB | 6.31, 5.52, 3.28 |  |
| `search-startpage-home-en-light-1440x900-2026-12-11.webp` | startpage | home | 1440x900 | en | light | https://www.startpage.com/ | 23 KB | 5.02, 4.15, 2.27 |  |
| `search-startpage-home-en-light-1920x1080-2026-12-11.webp` | startpage | home | 1920x1080 | en | light | https://www.startpage.com/ | 25 KB | 5.02, 4.15, 2.27 |  |
| `nour-home-ar-dark-1440x900-2026-12-11.webp` | nour | home | 1440x900 | ar | dark | https://search.nourengine.workers.dev/?hl=ar | 12 KB | 3.60, 4.39, 2.06 |  |
| `nour-home-ar-light-1440x900-2026-12-11.webp` | nour | home | 1440x900 | ar | light | https://search.nourengine.workers.dev/?hl=ar | 13 KB | 3.98, 4.49, 2.06 |  |
| `nour-home-en-dark-1440x900-2026-12-11.webp` | nour | home | 1440x900 | en | dark | https://search.nourengine.workers.dev/?hl=en | 15 KB | 4.24, 4.55, 2.07 |  |
| `nour-home-en-light-1440x900-2026-12-11.webp` | nour | home | 1440x900 | en | light | https://search.nourengine.workers.dev/?hl=en | 15 KB | 4.31, 4.57, 2.05 |  |
| `nour-news-ar-dark-1440x900-2026-12-11.webp` | nour | news | 1440x900 | ar | dark | https://search.nourengine.workers.dev/search?q=قمة المناخ&hl=ar&type=news | 17 KB | 1.82, 3.70, 1.97 |  |
| `nour-news-ar-light-1440x900-2026-12-11.webp` | nour | news | 1440x900 | ar | light | https://search.nourengine.workers.dev/search?q=قمة المناخ&hl=ar&type=news | 18 KB | 1.98, 3.76, 1.98 |  |
| `nour-news-en-dark-1440x900-2026-12-11.webp` | nour | news | 1440x900 | en | dark | https://search.nourengine.workers.dev/search?q=climate summit&hl=en&type=news | 63 KB | 2.15, 3.86, 1.99 |  |
| `nour-news-en-light-1440x900-2026-12-11.webp` | nour | news | 1440x900 | en | light | https://search.nourengine.workers.dev/search?q=climate summit&hl=en&type=news | 67 KB | 2.10, 3.90, 1.99 |  |
| `nour-web-ar-dark-1440x900-2026-12-11.webp` | nour | web | 1440x900 | ar | dark | https://search.nourengine.workers.dev/search?q=مترو القاهرة الخط الرابع&hl=ar | 54 KB | 2.28, 3.97, 2.00 |  |
| `nour-web-ar-light-1440x900-2026-12-11.webp` | nour | web | 1440x900 | ar | light | https://search.nourengine.workers.dev/search?q=مترو القاهرة الخط الرابع&hl=ar | 57 KB | 2.61, 4.09, 2.02 |  |
| `nour-web-en-dark-1440x900-2026-12-11.webp` | nour | web | 1440x900 | en | dark | https://search.nourengine.workers.dev/search?q=Cairo metro line 4&hl=en | 56 KB | 2.80, 4.17, 2.02 |  |
| `nour-web-en-light-1440x900-2026-12-11.webp` | nour | web | 1440x900 | en | light | https://search.nourengine.workers.dev/search?q=Cairo metro line 4&hl=en | 59 KB | 3.05, 4.25, 2.03 |  |

### Motion

All recordings: en light unless the row says ar, page viewport 1440x900, captured at 60 fps (59.9 to 60.0 fps
measured; at most one gap over 25 ms per recording) and encoded at 60 fps, full size 1440x900, WebP quality 70. All
are under 1.5 MB (largest 431 KB), so no recording needed the 30 fps 960 px fallback. Times are from the frames,
measured from the click, the first key or the Enter key. "Duration ms" is the visible change in the frames;
CSS durations and easings are in the easing column. CLS counts layout shifts without recent input, for the document
the row is about (the home page for focus and suggestions, the results page for results and hover). "Load" is
`uptime` at the start of the session.

| Engine | Interaction | Duration ms (from frames) | Easing (CSS) | CLS | Animations found | File | Load |
|---|---|---|---|---|---|---|---|
| Google | focus, en | "Trending searches" list opens 52 ms after the click, drawn in 2 frames (34 ms) | none: no CSS transition or animation on the box or list | 0.0000 | at load, 2 Web Animations of 1000 ms (`div.fZhNMe` with `cubic-bezier(0, 0, 0, 1)`, `div.eruMcc` linear); the animated doodle in the logo loops | `search-google-focus-en-light-2026-12-11.webp` | 3.47, 4.08, 3.45 |
| Google | suggestions, en | first list 28 ms after the first key; the list is replaced on each key in 1 to 5 frames | none | 0.0000 | none new | `search-google-suggestions-en-light-2026-12-11.webp` | 3.47, 4.08, 3.45 |
| Google | focus, ar | no list opens on focus in Arabic; the box shadow changes in 2 frames at +40 ms | none | 0.0034 | as en | `search-google-focus-ar-light-2026-12-11.webp` | 2.88, 4.44, 4.03 |
| Google | suggestions, ar | first list 127 ms after the first key (16 frames, 267 ms); replaced on each key | AI Mode chip: `transform` and `opacity` 333 ms `cubic-bezier(0.38, 0.72, 0, 1)` at the first key | 0.0034 | as en | `search-google-suggestions-ar-light-2026-12-11.webp` | 2.88, 4.44, 4.03 |
| Bing | focus | the box has a blue border from load (it takes focus on load); on click the border goes, a "Trending now" list opens and the page photograph dims; visible change from +213 to +313 ms | dimmer `background-color` 200 ms `ease`; tooltips `opacity` and `visibility` 0 ms | 0.0538 (at load, the photo card) | at load: holiday controls `opacity` 200 ms `ease`, buttons `visibility` 300 ms `ease` | `search-bing-focus-en-light-2026-12-11.webp` | 4.55, 4.89, 4.06 |
| Bing | suggestions | first change 259 ms after the first key; tiles with pictures, then text rows, replaced on each key | clear button `visibility` 0 ms | 0.0538 | none new | `search-bing-suggestions-en-light-2026-12-11.webp` | 4.55, 4.89, 4.06 |
| Bing News | focus | a list opens in 1 frame, 279 ms after the click | none | 0.0008 | at load: `div.cr` and `div.bg` `opacity` 300 ms linear | `search-bing-news-focus-en-light-2026-12-11.webp` | 5.44, 4.40, 3.61 |
| Bing News | suggestions | first list 129 ms after the first key (2 frames); replaced on each key | none | 0.0008 | none new | `search-bing-news-suggestions-en-light-2026-12-11.webp` | 5.44, 4.40, 3.61 |
| Bing News | results arriving ("climate summit") | list closes at +21; content area blank at +204; results painted from +371 to +437 (4 frames: text and grey picture boxes first, pictures and outlet logos at +429); first results paint about +390, visually complete +804 (header Rewards badge changes from +571 to +804; scrollbar at +971); LCP +402. No fade or slide | none | 0.0013 (header tooltip container) | none | `search-bing-news-results-arriving-en-light-2026-12-11.webp` | 5.44, 4.40, 3.61 (4.54 at results) |
| Bing News | hover on a result | title underlines at once; the browser's tooltip from the link's `title` shows about 500 ms later | none | 0.0013 | none | `search-bing-news-hover-en-light-2026-12-11.webp` | 4.54, 4.26, 3.58 |
| Brave Search | focus | caret only; the box shadow change is too faint to pass the frame threshold | `box-shadow` 120 ms `cubic-bezier(0.3, 0, 0.5, 1)` | 0.0020 | at load: 5 CSS animations on the Ask button (2400 ms linear, once), download card `fade-in` 400 ms linear, banner Web Animation 400 ms | `search-brave-focus-en-light-2026-12-11.webp` | 5.53, 5.06, 4.08 |
| Brave Search | suggestions | list opens 110 ms after the first key (3 frames); rows with pictures and descriptions; replaced on each key | thumbnails `background-image` and `background-color` 120 ms `cubic-bezier(0.3, 0, 0.5, 1)` | 0.0020 | none new | `search-brave-suggestions-en-light-2026-12-11.webp` | 5.53, 5.06, 4.08 |
| Kagi (public home) | focus | placeholder hides, caret shows; no ring | none | 0.0833 (at load, the search block moves before any input) | scroll chevrons bounce 10000 ms `ease-in-out`, infinite | `search-kagi-focus-en-light-2026-12-11.webp` | 2.49, 3.77, 3.38 |
| Kagi (public home) | suggestions | nothing while typing; the list appears once, in 1 frame, about 160 ms after the last key | none | 0.0833 | none new | `search-kagi-suggestions-en-light-2026-12-11.webp` | 2.49, 3.77, 3.38 |
| DuckDuckGo | focus, en and ar | caret only; no ring on the field. The Search and Ask AI toggle shows a promotional ring from load that fades out | none at focus | 0.0145 en, 0.0377 ar (at load) | at load: ring spin 1900 ms linear 4 times, ring fade 6200 ms `ease`, chip text 6000 ms `ease`, drawer slide-in 500 ms with a `linear()` spring curve that overshoots to 1.036, loading dots 600 ms `ease` infinite | `search-duckduckgo-focus-en-light-2026-12-11.webp`, `search-duckduckgo-focus-ar-light-2026-12-11.webp` | 4.37, 4.28, 3.50 (en); 2.64, 4.31, 4.00 (ar) |
| DuckDuckGo | suggestions, en and ar | at the first key the Ask AI chip collapses (about 250 ms of change); the list appears in one step 95 to 150 ms after the first key, no animation; replaced on each key | chip `min-width` 200 ms `cubic-bezier(0.4, 0, 0.2, 1)`, `padding` 120 ms `ease-in-out`, `box-shadow` 100 ms `ease-in-out` | as above | none new | `search-duckduckgo-suggestions-en-light-2026-12-11.webp`, `search-duckduckgo-suggestions-ar-light-2026-12-11.webp` | as above |
| DuckDuckGo | results arriving, en | old page cleared and the install card painted first at +818; header and filters at +870; all results at once at +968 (1 frame); favicons at +1134; one late favicon at +3218. First results paint +968, visually complete +1134; LCP +957. No fade or slide | button `background-color` 150 ms `cubic-bezier(0.4, 0, 0.2, 1)`, close button `color` 100 ms `ease` | 0.0008 | one Web Animation 200 ms `ease-out` at +1117 | `search-duckduckgo-results-arriving-en-light-2026-12-11.webp` | 4.37, 4.28, 3.50 (3.77 at results) |
| DuckDuckGo | results arriving, ar | page cleared at +499; header at +682; all results at once at +899; favicons from +1015 to +1066. First results paint +899, visually complete +1066; LCP +892. No fade or slide. Page direction stays left to right; snippets run right to left | as en | 0.0001 | none | `search-duckduckgo-results-arriving-ar-light-2026-12-11.webp` | 2.64, 4.31, 4.00 (2.61 at results) |
| DuckDuckGo | hover on a result, en and ar | title underlines at once | none | 0.0008 en, 0.0001 ar | none | `search-duckduckgo-hover-en-light-2026-12-11.webp`, `search-duckduckgo-hover-ar-light-2026-12-11.webp` | as above |
| Nour | focus, en and ar | the box is focused from load (gold border); the click adds the caret only | field `box-shadow` 150 ms `ease`, at load | 0.0002 en, 0.0003 ar | none | `before/nour/nour-focus-en-light-2026-12-11.webp`, `before/nour/nour-focus-ar-light-2026-12-11.webp` | 2.96, 4.31, 3.44 (en); 3.84, 4.76, 4.12 (ar) |
| Nour | suggestions, en and ar | no list appeared (see "Nour's live site") | none | as above | none | `before/nour/nour-suggestions-en-light-2026-12-11.webp`, `before/nour/nour-suggestions-ar-light-2026-12-11.webp` | as above |
| Nour | results arriving, en | whole page replaced at +438 (2 frames); first results paint +438, visually complete +488; LCP +443; nothing moves after | none | 0.0001 | none | `before/nour/nour-results-arriving-en-light-2026-12-11.webp` | 2.96, 4.31, 3.44 (2.74 at results) |
| Nour | results arriving, ar | whole page replaced at +421 (1 frame); first results paint and visually complete +421; LCP +387; nothing moves after | none | 0.0000 | none | `before/nour/nour-results-arriving-ar-light-2026-12-11.webp` | 3.84, 4.76, 4.12 (3.40 at results) |
| Nour | hover on a result, en and ar | title underlines at once | none | as above | none | `before/nour/nour-hover-en-light-2026-12-11.webp`, `before/nour/nour-hover-ar-light-2026-12-11.webp` | as above |

Not recorded: results arriving and hover for Google, Bing web search, Brave Search and Kagi (see below).

### Blocked or not reachable

- Google: `robots.txt` disallows `/search` for all agents, so there are no web, news or image result captures and no
  results-arriving or hover recordings. Only the home page (`/?hl=en`, `/?hl=ar`, both allowed). Google's home
  ignored `prefers-color-scheme: dark` and stayed light; its own dark setting needs `/setprefs` or extra
  parameters on `/?hl=`, both disallowed, so no dark captures (the 4 light ones taken as "dark" were deleted).
- Bing: `/search`, `/images?` and `/images/search?` are disallowed, so no web or image results. Bing News
  (`/news/search`) is not disallowed and was captured and recorded instead. Bing News ignored dark and stayed
  light; the Arabic dark capture was filed as `ar-light`.
- Brave Search: `/search`, `/images` and `/news` are disallowed, so home only. Brave has no Arabic display language
  (its settings list none), so the "ar" captures show the English interface.
- Kagi: a search needs Cloudflare Turnstile ("Verify you are human" under the home search box;
  `/search?q=` redirects to `/turnstile`). That is a CAPTCHA, so no query was submitted and the box was not
  clicked. Captured: the public home (`/welcome`) and the help site (`help.kagi.com/kagi/`); recorded: focus and
  suggestions on the home page, which work without an account. No Arabic interface.
- Startpage: results live under `/sp/` and `/do/`, both disallowed, so home only. No Arabic interface:
  `?language=arabic&lui=arabic` changed nothing. Two plain `curl` requests to Startpage (before the browser was
  used) received its "captcha-block" page; no further `curl` was sent there, and the browser loaded the home page
  normally each time.
- DuckDuckGo: the home page has no Arabic interface (`kl=xa-ar` sets the region only); result pages show Arabic
  labels.
- Nour: no images view exists; the suggestion list never appeared in the recordings.
- No consent page appeared on any engine (United States address).

### Method

- Machine: shared sandbox, 8 cores, 30 GB RAM, `uptime` load 1.3 to 8.6 during the work. Xvfb `:90` at 1920x1080x24
  with openbox, software rendering (no GPU), so paint times include software rasterising under that load.
- Browser: Playwright 1.61.1 with its Chromium 149 (`/opt/ms-playwright/chromium-1228`), headed on `:90`, its own
  user agent (`Mozilla/5.0 (X11; Linux x86_64) ... Chrome/149.0.0.0 Safari/537.36`); nothing was blocked, so no
  other user agent was used. A fresh browser context or profile for every capture and session (no cookies carried).
  Locale `en-US` or `ar`; theme by `colorScheme`. Interface language by each engine's parameter: Google `hl`, Bing
  `setlang` and `cc` (`eg` for Arabic, `us` for English), DuckDuckGo `kl` (`xa-ar`, `us-en`), Nour `hl`.
- robots.txt: read for every host before any page load, and applied to the pages the browser was sent to. Scripts
  on an allowed page ran as they would for any visitor (for example the suggestion requests while typing).
- Pace: at most one page load per engine every few seconds; captures went round robin across engines with waits of
  7 seconds or more between loads. Search requests in total: DuckDuckGo 12 result pages (8 stills, 4 recording takes),
  Bing News 3 (2 stills, 1 recording), Nour 14 (8 stills, 6 recording takes, plus 5 suggestion API calls), Google,
  Brave, Kagi and Startpage none. Home pages were loaded 6 to 12 times each (probes, stills, recordings).
- Stills: page loaded, 4.5 seconds settle, consent and CAPTCHA check, screenshot at 1440x900, then the viewport set
  to 1920x1080 on the same page and a second screenshot after 2.5 seconds (one request for both sizes). PNG to WebP
  with ffmpeg `libwebp -quality 80`.
- Recordings: the browser window at 0,0; the page viewport's place on the screen found by matching a Playwright
  screenshot against a full-screen grab (mean difference 0.0 to 0.8 of 255). `ffmpeg -f x11grab -framerate 60
  -video_size 1440x900 -copyts` with `libx264rgb -preset ultrafast -qp 0`, so frame times are wall clock and line up
  with the script's event times. Session: load home, start recording, click the box (focus), wait 1.5 s, type the
  query at 110 ms a key (suggestions), wait 1.8 s, press Enter (results arriving), wait 5.5 s after load, then
  move the real X pointer onto the first result title with `xdotool` in 15 steps over about 250 ms (hover).
- Frame analysis: frames at half size in grey; a frame "changes" when more than 24 pixels differ by more than 12
  levels from the frame before (smaller changes are the blinking caret). Times above come from these change
  bursts, checked by eye on contact sheets of the frames.
- In the page: an init script with PerformanceObservers for `layout-shift` (CLS sums shifts without recent input)
  and `largest-contentful-paint`, `transitionrun` and `animationstart` listeners that read the computed duration and
  timing function, and `document.getAnimations()` polled every 40 ms.
- Trimmed WebPs: frames selected by number from the lossless file, `libwebp_anim -loop 0 -quality 70`. Raw files
  deleted afterwards.
- Browser parts in the recordings: the hover recordings show Chromium's link status bubble at the bottom left, and
  Bing's shows the browser tooltip; both belong to the browser, not the engine. The first Arabic takes showed
  Chromium's translate bubble over the page; they were recorded again with translation turned off in a fresh
  profile, and only the clean takes were kept.
  files.

## Motion: Chrome, Edge, Brave, Opera, Vivaldi

51 interactions, each recorded 3 times at 1440x900 and 60 fps; the duration is the median of the three. Every animated WebP in `docs/design/inspiration/motion/` is kept at full size (1440x900, 60 fps) and is under 1.5 MB, so none needed the 960 px, 30 fps fallback.

Software rendering: this sandbox has no GPU (Xvfb, Chromium falls back to software compositing). Two signs of it show in the data: Chrome's vertical tab strip repeats the same position on every second captured frame in some runs (it painted at about 30 fps), and most menus, tab switches and focus moves are instant (0 to 1 frame). Whether those are instant by design or because animations were skipped could not be told apart here; on a GPU machine some of them may animate.

Load average is the 1-minute `/proc/loadavg` value at the start of each of the three repeats (8 cores, shared with other agents).

| Product | Version | Element | Trigger | Duration ms (median of 3) | Repeats ms | Easing observed | Frames (3 repeats) | Load average (3 repeats) | Recording | Note |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Chrome | 159.0.8154.58 | new tab in tab strip | Ctrl+T | 167 | 167, 167, 183 | position track: ease-out (p25=0.44 p50=0.71 p75=0.92) | 10, 10, 11 | 5.13 / 4.80 / 4.41 | `chrome-tab-open-en-light-2026-12-11.webp` | New tab grows from zero width; tracked by the new tab button position (moves 24 px). Pixel-difference duration in the tab strip: 183 to 250 ms. |
| Chrome | 159.0.8154.58 | closing tab in tab strip | Ctrl+W | 183 | 183, 150, 183 | position track: ease-out (p25=0.34 p50=0.67 p75=0.89) | 11, 9, 11 | 4.57 / 6.45 / 6.17 | `chrome-tab-close-en-light-2026-12-11.webp` | Closing tab shrinks to zero width; tracked by the new tab button position. |
| Chrome | 159.0.8154.58 | active tab and page | Ctrl+Tab | 17 | 17, 17, 17 | instant: 0 or 1 frames | 1, 1, 1 | 3.59 / 3.39 / 3.27 | `chrome-tab-switch-ctrl-tab-en-light-2026-12-11.webp` | Tab and page swap in one frame. |
| Chrome | 159.0.8154.58 | active tab and page | click on second tab | 17 | 17, 17, 17 | instant: 0 or 1 frames | 1, 1, 1 | 4.08 / 3.91 / 3.92 | `chrome-tab-switch-click-en-light-2026-12-11.webp` |  |
| Chrome | 159.0.8154.58 | bookmarks side panel | click the pinned bookmarks side panel button | 233 | 233, 233, 233 | position track: ease-in-out (p25=0.17 p50=0.46 p75=0.81) | 14, 14, 14 | 4.27 / 4.17 / 4.34 | `chrome-sidepanel-open-en-light-2026-12-11.webp` | Panel slides in from the right and pushes the page; panel left edge tracked by best horizontal offset against the final frame. The toolbar button changes about 300 ms before the panel starts to move; that delay is not included. |
| Chrome | 159.0.8154.58 | bookmarks side panel | click the pinned bookmarks side panel button | 317 | 317, 317, 283 | position track: ease-in (p25=0.07 p50=0.18 p75=0.47) | 19, 19, 17 | 7.22 / 6.73 / 6.08 | `chrome-sidepanel-close-en-light-2026-12-11.webp` | Panel slides out to the right, accelerating, then is removed in one frame; tracked like the opening. |
| Chrome | 159.0.8154.58 | vertical tab strip width | click collapse/expand button | 300 | 300, 283, 317 | position track: ease-in (p25=0.08 p50=0.22 p75=0.60) | 18, 17, 19 | 2.61 / 2.48 / 2.36 | `chrome-vertical-tabs-expand-en-light-2026-12-11.webp` | Strip edge tracked on row y=860; content area reflows with it. Repeated positions show the browser painting about every second capture frame. |
| Chrome | 159.0.8154.58 | vertical tab strip width | click collapse/expand button | 250 | 250, 233, 267 | position track: ease-in (p25=0.06 p50=0.25 p75=0.70) | 15, 14, 16 | 5.74 / 5.60 / 5.55 | `chrome-vertical-tabs-collapse-en-light-2026-12-11.webp` | Strip edge tracked on row y=860; content area reflows with it. Repeated positions show the browser painting about every second capture frame. |
| Chrome | 159.0.8154.58 | app menu | click menu button | 17 | 17, 17, 17 | instant: 0 or 1 frames | 1, 1, 1 | 3.93 / 4.09 / 3.93 | `chrome-app-menu-open-en-light-2026-12-11.webp` | Menu appears in one or two frames after the click. |
| Chrome | 159.0.8154.58 | app menu | Escape | 33 | 33, 33, 33 | instant: 0 or 1 frames | 2, 2, 2 | 3.86 / 3.55 / 3.26 | `chrome-app-menu-close-en-light-2026-12-11.webp` | Menu disappears in one or two frames. |
| Chrome | 159.0.8154.58 | page context menu | right-click on page | 33 | 33, 33, 33 | instant: 0 or 1 frames | 2, 2, 2 | 3.26 / 4.28 / 4.42 | `chrome-context-menu-en-light-2026-12-11.webp` | Menu appears in one or two frames. |
| Chrome | 159.0.8154.58 | address bar dropdown | typing 'git' after Ctrl+L | 183 | 183, 167, 200 | mixed (p25=0.22 p50=0.51 p75=0.65) | 11, 10, 12 | 4.47 / 4.17 / 4.44 | `chrome-omnibox-dropdown-en-light-2026-12-11.webp` | Typing starts at the trigger; three keys 40 ms apart. Dropdown opens with the first key; later frames are the list refining as the second and third keys arrive. |
| Chrome | 159.0.8154.58 | new tab page content | Ctrl+T | 983 | 983, 950, 983 | ease-out (p25=0.96 p50=0.97 p75=0.98) | 59, 57, 59 | 2.82 / 4.05 / 3.64 | `chrome-newtab-page-load-en-light-2026-12-11.webp` | Content area only; time from first paint change to last change. Content appears in one frame (about 96% of the change for Chrome); small late changes (doodle, buttons) extend the run. |
| Chrome | 159.0.8154.58 | toolbar button hover fill | pointer enters button | 217 | 217, 217, 217 | ease-in-out (p25=0.17 p50=0.50 p75=0.85) | 13, 13, 13 | 4.73 / 4.43 / 4.24 | `chrome-toolbar-button-hover-en-light-2026-12-11.webp` | Recorded without the pointer so only the button changes count. Hover fill fades in; recorded without the pointer. |
| Chrome | 159.0.8154.58 | toolbar button pressed state | mouse button down | 250 | 150, 250, 267 | mixed (p25=0.28 p50=0.79 p75=0.97) | 9, 15, 16 | 4.46 / 4.46 / 4.18 | `chrome-toolbar-button-press-en-light-2026-12-11.webp` | Pointer already hovering; button released off target so nothing runs. Recorded without the pointer. Press ripple grows from the pointer and fills the button. |
| Chrome | 159.0.8154.58 | inactive tab hover | pointer enters tab | 217 | 217, 200, 217 | mixed (p25=0.23 p50=0.62 p75=0.88) | 13, 12, 13 | 4.01 / 3.84 / 3.86 | `chrome-tab-hover-en-light-2026-12-11.webp` | Recorded without the pointer. Hover fill on an inactive tab fades in; recorded without the pointer. |
| Chrome | 159.0.8154.58 | tab press and activation | mouse button down on inactive tab | 17 | 17, 17, 17 | instant: 0 or 1 frames | 1, 1, 1 | 3.79 / 3.64 / 3.83 | `chrome-tab-press-en-light-2026-12-11.webp` | Recorded without the pointer. Tab activates on mouse down in one frame; recorded without the pointer. |
| Chrome | 159.0.8154.58 | keyboard focus ring on toolbar buttons | Tab after focusing the toolbar (Escape+alt+shift+t) | 33 | 33, 33, 17 | instant: 0 or 1 frames | 2, 2, 1 | 3.61 / 3.83 / 4.00 | `chrome-focus-ring-en-light-2026-12-11.webp` | Ring jumps to the next button in one or two frames, no glide. Recorded without the pointer. |
| Chrome | 159.0.8154.58 | loading indicator in tab | Enter on a typed URL | 117 | 267, 117, 17 | non-monotonic (content repaint) (p25=-0.20 p50=-0.20 p75=0.63) | 16, 7, 1 | 4.00 / 3.46 / 2.93 | `chrome-page-load-en-light-2026-12-11.webp` | Duration is the time the tab icon area changes (spinner until favicon), so it is network-bound. Spinner then favicon in the tab; network-bound, so the three repeats differ. |
| Edge | 159.0.4402.55 | new tab in tab strip | Ctrl+T | 100 | 100, 100, 50 | position track: ease-out (most of the 22 px move in the first frame) | 6, 6, 3 | 2.39 / 2.51 / 2.47 | `edge-tab-open-en-light-2026-12-11.webp` | New tab grows from zero width; tracked by the new tab button position. |
| Edge | 159.0.4402.55 | closing tab in tab strip | Ctrl+W | 117 | 133, 117, 117 | position track: ease-out | 8, 7, 7 | 2.05 / 1.96 / 2.37 | `edge-tab-close-en-light-2026-12-11.webp` | Closing tab shrinks; tracked by the new tab button position. |
| Edge | 159.0.4402.55 | active tab and page | Ctrl+Tab | 17 | 233, 17, 17 | instant: 0 or 1 frames | 14, 1, 1 | 2.58 / 2.18 / 2.01 | `edge-tab-switch-ctrl-tab-en-light-2026-12-11.webp` | Tab and page swap in one frame. One of the three repeats repainted the page for 233 ms. |
| Edge | 159.0.4402.55 | active tab and page | click on second tab | 17 | 17, 17, 17 | instant: 0 or 1 frames | 1, 1, 1 | 3.29 / 3.51 / 3.49 | `edge-tab-switch-click-en-light-2026-12-11.webp` | Tab and page swap in one frame. The 83 ms pixel-difference run before it is the hover and press state of the clicked tab (pointer move, press, release about 130 ms apart). |
| Edge | 159.0.4402.55 | Copilot pane (Edge sidebar), sign-in gate | click the Chat (Copilot) toolbar button | 217 | 217, 217, 200 | position track: ease-in (positions 1387, 1373, 1363, 1343, 1321, 1295, 1265, 1229, 1187, 1143, 1075, 1063) | 13, 13, 12 | 3.45 / 3.33 / 2.97 | `edge-sidepanel-open-en-light-2026-12-11.webp` | Copilot pane slides in from the right and pushes the page, about 180 ms after the click. Left edge tracked by best horizontal offset; single-frame tracker outliers excluded by hand. |
| Edge | 159.0.4402.55 | Copilot pane (Edge sidebar), sign-in gate | click the Chat (Copilot) toolbar button | 300 | 300, 300, 283 | position track: ease-in (accelerating, then removed) | 18, 18, 17 | 2.67 / 2.54 / 2.38 | `edge-sidepanel-close-en-light-2026-12-11.webp` | Pane slides out to the right, accelerating; tracked like the opening. |
| Edge | 159.0.4402.55 | collapsed vertical tab strip expanding as overlay | pointer enters the strip | 100 | 100, 100, 100 | position track: ease-out (positions 45, 64, 145, 208, 238, 249, 252 px) | 6, 6, 6 | 3.20 / 2.94 / 2.49 | `edge-vertical-tabs-expand-en-light-2026-12-11.webp` | Overlay edge moves in 100 ms, starting one frame after the pointer enters; tab titles keep changing until about 580 ms (pixel difference in the strip). Recorded without the pointer. |
| Edge | 159.0.4402.55 | vertical tab overlay collapsing | pointer leaves the strip | 17 | 17, 17, 17 | instant: 0 or 1 frames | 1, 1, 1 | 2.29 / 2.02 / 2.01 | `edge-vertical-tabs-collapse-en-light-2026-12-11.webp` | Overlay disappears in one frame when the pointer leaves. Recorded without the pointer. |
| Edge | 159.0.4402.55 | app menu | click menu button | 33 | 17, 33, 33 | instant: 0 or 1 frames | 1, 2, 2 | 2.27 / 2.33 / 3.34 | `edge-app-menu-open-en-light-2026-12-11.webp` | Menu appears in one or two frames after the click. |
| Edge | 159.0.4402.55 | app menu | Escape | 17 | 17, 33, 17 | instant: 0 or 1 frames | 1, 2, 1 | 3.88 / 3.73 / 4.79 | `edge-app-menu-close-en-light-2026-12-11.webp` | Menu disappears in one or two frames. |
| Edge | 159.0.4402.55 | page context menu | right-click on page | 33 | 33, 33, 33 | instant: 0 or 1 frames | 2, 2, 2 | 4.73 / 4.67 / 4.53 | `edge-context-menu-en-light-2026-12-11.webp` | Menu appears in one or two frames. |
| Edge | 159.0.4402.55 | address bar dropdown | typing 'git' after Ctrl+L | 133 | 233, 133, 117 | ease-in (p25=0.15 p50=0.24 p75=0.25) | 14, 8, 7 | 4.25 / 4.86 / 4.71 | `edge-omnibox-dropdown-en-light-2026-12-11.webp` | Typing starts at the trigger; three keys 40 ms apart. Dropdown opens with the first key; later frames are the list refining as the second and third keys arrive. |
| Edge | 159.0.4402.55 | new tab page content | Ctrl+T | 67 | 50, 67, 67 | ease-out (p25=0.71 p50=0.71 p75=1.00) | 3, 4, 4 | 2.43 / 2.47 / 2.24 | `edge-newtab-page-load-en-light-2026-12-11.webp` | Content area only; time from first paint change to last change. Content appears in one frame (about 96% of the change for Chrome); small late changes (doodle, buttons) extend the run. |
| Edge | 159.0.4402.55 | toolbar button hover fill | pointer enters button | 217 | 217, 217, 217 | ease-in-out (p25=0.16 p50=0.50 p75=0.84) | 13, 13, 13 | 4.37 / 4.26 / 4.26 | `edge-toolbar-button-hover-en-light-2026-12-11.webp` | Recorded without the pointer so only the button changes count. Hover fill fades in; recorded without the pointer. |
| Edge | 159.0.4402.55 | toolbar button pressed state | mouse button down | 250 | 17, 250, 267 | ease-out (p25=0.60 p50=0.73 p75=0.94) | 1, 15, 16 | 4.08 / 3.84 / 3.61 | `edge-toolbar-button-press-en-light-2026-12-11.webp` | Pointer already hovering; button released off target so nothing runs. Recorded without the pointer. Press ripple grows from the pointer and fills the button. One repeat showed the pressed state in a single frame. |
| Edge | 159.0.4402.55 | inactive tab hover | pointer enters tab | 217 | 217, 183, 217 | ease-out (p25=0.87 p50=0.93 p75=0.99) | 13, 11, 13 | 3.32 / 3.13 / 3.68 | `edge-tab-hover-en-light-2026-12-11.webp` | Recorded without the pointer. Hover fill on an inactive tab fades in; recorded without the pointer. |
| Edge | 159.0.4402.55 | tab press and activation | mouse button down on inactive tab | 17 | 17, 17, 17 | instant: 0 or 1 frames | 1, 1, 1 | 3.39 / 3.28 / 3.01 | `edge-tab-press-en-light-2026-12-11.webp` | Recorded without the pointer. Tab activates on mouse down in one frame; recorded without the pointer. |
| Edge | 159.0.4402.55 | keyboard focus ring on toolbar buttons | Tab after focusing the toolbar (Escape+alt+shift+t) | 33 | 33, 33, 33 | instant: 0 or 1 frames | 2, 2, 2 | 3.01 / 2.77 / 2.55 | `edge-focus-ring-en-light-2026-12-11.webp` | Ring jumps to the next button in one or two frames, no glide. Recorded without the pointer. |
| Edge | 159.0.4402.55 | loading indicator in tab | Enter on a typed URL | 117 | 300, 117, 100 | non-monotonic (content repaint) (p25=-0.20 p50=-0.20 p75=-0.20) | 18, 7, 6 | 2.34 / 2.43 / 2.21 | `edge-page-load-en-light-2026-12-11.webp` | Duration is the time the tab icon area changes (spinner until favicon), so it is network-bound. Spinner then favicon in the tab; network-bound, so the three repeats differ. |
| Brave | 1.101.63 (Chromium 159) | new tab in tab strip | Ctrl+T | 233 | 233, 233, 183 | position track: ease-out (p25=0.45 p50=0.80 p75=0.89) | 14, 14, 11 | 0.29 / 0.35 / 0.56 | `brave-tab-open-en-light-2026-12-11.webp` | Tracked by the YouTube tab icon, which slides left 163 px as the new tab grows; the new tab button stays fixed in Brave. |
| Brave | 1.101.63 (Chromium 159) | closing tab in tab strip | Ctrl+W | 217 | 217, 217, 200 | position track: ease-out (p25=0.37 p50=0.72 p75=0.93) | 13, 13, 12 | 0.47 / 0.51 / 0.47 | `brave-tab-close-en-light-2026-12-11.webp` | Tracked by the YouTube tab icon sliding back right. |
| Brave | 1.101.63 (Chromium 159) | Brave sidebar panel | click the sidebar toolbar button | 17 | 17, 33, 17 | instant: 0 or 1 frames | 1, 2, 1 | 0.43 / 0.59 / 0.62 | `brave-sidepanel-open-en-light-2026-12-11.webp` | Sidebar panel appears in one frame about 80 ms after the click; no slide. |
| Brave | 1.101.63 (Chromium 159) | Brave sidebar panel | click the sidebar toolbar button | 150 | 117, 150, 167 | no slide: content repaints over 7 to 10 frames, then gone | 7, 9, 10 | 0.60 / 0.63 / 0.53 | `brave-sidepanel-close-en-light-2026-12-11.webp` | No position change was found; the panel area repaints in steps before the page reflows. |
| Opera | 142.0.6098.32 | new tab in tab strip | Ctrl+T | 133 | 133, 133, 150 | position track: ease-out after a short slow first frame (p25=0.24 p50=0.83 p75=0.96) | 8, 8, 9 | 1.24 / 1.68 / 1.63 | `opera-tab-open-en-light-2026-12-11.webp` | Opera tabs keep a fixed width here, so the new tab button slides right 168 px; tracked by its position. |
| Opera | 142.0.6098.32 | closing tab in tab strip | Ctrl+W | 150 | 150, 150, 150 | position track: ease-out after a short slow first frame (p25=0.25 p50=0.77 p75=0.96) | 9, 9, 9 | 1.53 / 1.49 / 1.53 | `opera-tab-close-en-light-2026-12-11.webp` | New tab button slides back left 168 px. |
| Opera | 142.0.6098.32 | Opera sidebar History panel | click the History icon in the sidebar | 17 | 17, 17, 17 | instant: 0 or 1 frames | 1, 1, 1 | 1.53 / 1.52 / 1.59 | `opera-sidepanel-open-en-light-2026-12-11.webp` | History panel appears in one frame; no slide or fade. The longer pixel-difference runs are the sidebar icon highlight. |
| Opera | 142.0.6098.32 | Opera sidebar History panel | click the History icon in the sidebar | 17 | 17, 17, 17 | instant: 0 or 1 frames | 1, 1, 1 | 1.54 / 1.46 / 1.58 | `opera-sidepanel-close-en-light-2026-12-11.webp` | Panel disappears in one frame; the 67 to 83 ms run is the sidebar icon state changing. |
| Vivaldi | 8.3.4191.57 | new tab in tab strip | Ctrl+T | 233 | 250, 233, 233 | mostly ease-out fade (45% of the change in the first frame) | 15, 14, 14 | 1.77 / 1.70 / 1.65 | `vivaldi-tab-open-en-light-2026-12-11.webp` | The new tab button jumps to its new place in one frame (no slide); the new tab fills in over about 233 ms (pixel difference in the tab strip). |
| Vivaldi | 8.3.4191.57 | closing tab in tab strip | Ctrl+W | 217 | 217, 217, 233 | ease-out (72% of the change in the first frame) | 13, 13, 14 | 1.55 / 1.50 / 1.46 | `vivaldi-tab-close-en-light-2026-12-11.webp` | Tab disappears and the new tab button jumps back within 2 or 3 frames; remaining tab-strip changes fade out over about 217 ms. |
| Vivaldi | 8.3.4191.57 | Vivaldi panel (toggle button) | click the panel toggle button | 100 | 100, 100, 83 | stepped: 4 repaints, no smooth slide | 6, 6, 5 | 1.43 / 1.73 / 1.67 | `vivaldi-sidepanel-open-en-light-2026-12-11.webp` | Panel bar appears about 167 ms after the click and is drawn in 4 steps over 83 to 100 ms; no position animation was found. |
| Vivaldi | 8.3.4191.57 | Vivaldi panel (toggle button) | click the panel toggle button | 100 | 100, 83, 100 | stepped: 4 repaints, no smooth slide | 6, 5, 6 | 1.49 / 1.37 / 1.23 | `vivaldi-sidepanel-close-en-light-2026-12-11.webp` | Panel bar is removed in steps about 167 ms after the click. |
| Vivaldi | 8.3.4191.57 | Quick Commands | F2 | 183 | 183, 183, 183 | ease-in fade (p25=0.09 p50=0.25 p75=0.48) | 11, 11, 11 | 2.01 / 2.09 / 2.00 | `vivaldi-command-bar-en-light-2026-12-11.webp` | Quick Commands dialog fades in, accelerating, starting 50 to 83 ms after F2. |

### Method

- Same install, display, profiles and launch flags as the static captures (see Products: Chrome, Edge, Brave, Opera, Vivaldi). Motion ran in the English, light profile of each browser with 5 tabs open (Chrome and Edge reduced from 18 so tabs are not at minimum width). Chrome's vertical tab runs used 19 tabs.
- Each repeat, from one Python script: start `ffmpeg -hide_banner -y -f x11grab -framerate 60 -video_size 1440x900 -draw_mouse 1 -i :88.0+0,0 -t <sec> -c:v libx264rgb -preset ultrafast -qp 0 raw.mkv` (lossless RGB; `libx264rec` in the brief is not an ffmpeg encoder), wait 0.5 s, record `time.time()`, fire the trigger with xdotool (`key --clearmodifiers ctrl+t`, `mousemove`, `mousedown 1`/`mouseup 1`, `click 3`, `type --delay 40`). The trigger frame is found by subtracting ffmpeg's input `start:` time (x11grab wall clock, printed on stderr) from the trigger time. Frame timestamps were checked: 180 frames in 3 s at regular 16.7 ms steps. Hover, press and focus runs used `-draw_mouse 0` so the pointer itself does not count as change.
- Frames decoded with `ffmpeg -i raw.mkv -vf crop=w:h:x:y -f rawvideo -pix_fmt rgb24 -` straight into numpy (same pixels as `ffmpeg -i raw.mkv frames/%04d.png`, without writing PNGs). For the region that changes, per frame: mean over pixels of the largest channel difference to the previous frame. A frame counts as changed above 0.05; the motion is the first run of changed frames after the trigger, allowing gaps of up to 6 frames (100 ms; 40 frames for Edge's hover-delayed vertical tabs). Duration = frames from first to last changed frame / 60 x 1000 ms. Latency (trigger to first change) is reported in notes where it matters.
- Easing: by default a progress curve per frame, 1 - |frame - last| / |first - last| (mean absolute difference), sampled at 25, 50 and 75 % of the duration. For elements that move, the position was tracked per frame instead and that curve used: vertical tab strip edge (colour run along row y=860), side panel left edge (best horizontal offset of the frame against the open panel image, rows 90 to 310 or 380 to 600), new tab button (rightmost dark pixel on the tab row) for Chrome, Edge and Opera, the YouTube tab icon (red pixels) for Brave, and the new tab button for Vivaldi. Labels: linear if all three samples are within 0.07 of 0.25/0.5/0.75; ease-out if p25 >= 0.32 and p50 >= 0.6; ease-in if p50 <= 0.4 and p75 <= 0.68; ease-in-out if p25 < 0.2 and p75 > 0.8; instant when 2 frames or fewer change. Rows marked 'position track' give the tracked duration; where the tracker produced single-frame outliers (Edge pane), they were excluded by hand and the positions are listed in the note or easing column.
- WebP: from 100 ms before the trigger to 200 ms after the last changed frame, clamped to 1 to 3 s, from the repeat closest to the median: `ffmpeg -ss <t> -t <d> -i raw.mkv -c:v libwebp_anim -loop 0 -quality 70 out.webp` at full size and 60 fps (all fitted under 1.5 MB). Raw .mkv files were deleted afterwards.

## Motion: Firefox, Firefox ESR, Zen

Files are in `docs/design/inspiration/motion/`. One WebP per row, made from the run with the median duration.

| Product | Version | Element | Trigger | Duration ms (median of 3) | Easing observed | Frames | Load (1 min, per run) | File | Note |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| firefox | 162.0 | new tab row in vertical tab list; new tab page | Ctrl+T | 184 | ease-out by position: rows below the new tab move 41 px down, 79% of the travel at the halfway point (tracked, 3 of 3 runs); the new row appears in 2 frames | 11 | 2.34, 2.56, 2.43 | firefox-tab-open-en-light-2026-12-11.webp | first change 43 ms after the trigger; other regions: content 17 ms, full 184 ms; new tab page content appears in a single frame (no fade); WebP 60 fps, 1440 px, 90 KB, 510 ms clip |
| firefox | 162.0 | closing tab row | Ctrl+W | 150 | ease-out by position: rows below move 41 px up, 84% of the travel at the halfway point (tracked) | 9 | 2.32, 2.02, 2.19 | firefox-tab-close-en-light-2026-12-11.webp | first change 62 ms after the trigger; other regions: full 167 ms; WebP 60 fps, 1440 px, 91 KB, 494 ms clip |
| firefox | 162.0 | selected tab background; page swap | click on another tab | 34 | none: changes in 2 frames (paint split over two frames) | 2 | 3.15, 2.97, 2.97 | firefox-tab-switch-click-en-light-2026-12-11.webp | first change 34 ms after the trigger; other regions: content 34 ms; WebP 60 fps, 1440 px, 78 KB, 351 ms clip |
| firefox | 162.0 | selected tab background; page swap | Ctrl+Tab | 17 | none: changes in one frame | 1 | 2.82, 2.67, 2.54 | firefox-tab-switch-ctrl-tab-en-light-2026-12-11.webp | first change 60 ms after the trigger; other regions: content 17 ms; WebP 60 fps, 1440 px, 71 KB, 362 ms clip |
| firefox | 162.0 | vertical tabs sidebar width | click sidebar button (pointer already on it) | 167 | ease-out by position: sidebar edge 244 to 52 px, 82% of the travel at the halfway point (2 of 3 runs; the third started a frame late, 62%) | 10 | 1.14, 0.96, 1.24 | firefox-sidebar-collapse-en-light-2026-12-11.webp | first change 32 ms after the trigger; other regions: full 167 ms; WebP 60 fps, 1440 px, 667 KB, 482 ms clip |
| firefox | 162.0 | vertical tabs sidebar width | click sidebar button (pointer already on it) | 267 | ease-out by position: sidebar edge 52 to 244 px, 82 to 89% at the halfway point; the page reflows with it | 16 | 0.69, 0.89, 0.82 | firefox-sidebar-expand-en-light-2026-12-11.webp | first change 8 ms after the trigger; other regions: full 267 ms; WebP 60 fps, 1440 px, 586 KB, 558 ms clip |
| firefox | 162.0 | history panel beside the tab list | Ctrl+H | 267 | two parts: the panel is drawn at full width within about 85 ms, then the page column narrows and its text re-wraps until 267 ms (filmstrip) | 16 | 3.34, 3.15, 2.90 | firefox-history-panel-open-en-light-2026-12-11.webp | first change 40 ms after the trigger; other regions: full 267 ms; WebP 60 fps, 1440 px, 842 KB, 589 ms clip |
| firefox | 162.0 | history panel beside the tab list | Ctrl+H | 200 | panel removed, page column widens back over 200 ms; mean-difference curve starts slowly | 12 | 2.53, 2.41, 2.67 | firefox-history-panel-close-en-light-2026-12-11.webp | first change 35 ms after the trigger; other regions: full 200 ms; WebP 60 fps, 1440 px, 797 KB, 518 ms clip |
| firefox | 162.0 | app menu panel | click menu button (pointer already on it) | 34 | none: changes in 2 frames (paint split over two frames) | 2 | 0.71, 0.74, 0.68 | firefox-app-menu-open-en-light-2026-12-11.webp | first change 25 ms after the trigger; WebP 60 fps, 1440 px, 83 KB, 342 ms clip |
| firefox | 162.0 | app menu panel | Escape | 17 | none: changes in one frame | 1 | 1.79, 1.59, 1.46 | firefox-app-menu-close-en-light-2026-12-11.webp | first change 15 ms after the trigger; WebP 60 fps, 1440 px, 83 KB, 315 ms clip |
| firefox | 162.0 | app menu History subview slide | click History in the app menu | 200 | horizontal slide: main view leaves to the left, History view enters from the right, panel grows taller; most of the slide happens in the first 2 to 3 frames, then it settles (ease-out, filmstrip) | 12 | 1.31, 1.42, 1.43 | firefox-app-menu-subview-en-light-2026-12-11.webp | first change 9 ms after the trigger; capture gaps over 25 ms: 1; WebP 60 fps, 1440 px, 161 KB, 498 ms clip |
| firefox | 162.0 | page context menu | right-click on page | 17 | none: changes in one frame | 1 | 1.43, 1.32, 1.38 | firefox-context-menu-page-en-light-2026-12-11.webp | first change 42 ms after the trigger; WebP 60 fps, 1440 px, 74 KB, 321 ms clip |
| firefox | 162.0 | address bar results list | type w in the focused address bar | 167 | none: the list appears in one frame, then rows change in 2 more steps as results arrive | 10 | 1.21, 1.10, 1.32 | firefox-urlbar-results-typing-en-light-2026-12-11.webp | first change 25 ms after the trigger; WebP 60 fps, 1440 px, 111 KB, 477 ms clip |
| firefox | 162.0 | settings page content swap and selected category | click Home and startup (from Account and sync) | 83 | content swaps in one frame; the selected category background cross-fades over about 80 ms | 5 | 1.24, 1.22, 1.12 | firefox-prefs-section-switch-en-light-2026-12-11.webp | first change 20 ms after the trigger; WebP 60 fps, 1440 px, 76 KB, 393 ms clip |
| firefox | 162.0 | reload button hover background | pointer moves onto reload button | 17 | none: changes in one frame | 1 | 1.01, 0.93, 0.93 | firefox-hover-toolbar-button-en-light-2026-12-11.webp | first change 5 ms after the trigger; WebP 60 fps, 1440 px, 69 KB, 305 ms clip |
| firefox | 162.0 | reload button pressed background | mouse button down on reload | 17 | none: changes in one frame | 1 | 0.85, 0.87, 0.73 | firefox-press-toolbar-button-en-light-2026-12-11.webp | first change 13 ms after the trigger; WebP 60 fps, 1440 px, 71 KB, 324 ms clip |
| firefox | 162.0 | unselected tab row hover background | pointer moves onto a tab | 17 | none: changes in one frame | 1 | 0.83, 0.77, 0.77 | firefox-hover-tab-en-light-2026-12-11.webp | first change 23 ms after the trigger; WebP 60 fps, 1440 px, 70 KB, 323 ms clip |
| firefox | 162.0 | tab row on mouse down (selects the tab) | mouse button down on an unselected tab | 34 | none: changes in 2 frames (paint split over two frames) | 2 | 0.60, 0.71, 0.65 | firefox-press-tab-en-light-2026-12-11.webp | first change 37 ms after the trigger; other regions: content 34 ms; WebP 60 fps, 1440 px, 78 KB, 364 ms clip |
| firefox | 162.0 | focus ring moving from the search field to the next control | Tab key | 17 | none: changes in one frame | 1 | 1.19, 1.18, 1.16 | firefox-focus-ring-tab-en-light-2026-12-11.webp | first change 9 ms after the trigger; WebP 60 fps, 1440 px, 38 KB, 309 ms clip |
| firefox | 162.0 | tab favicon throbber and reload/stop button | Enter on a URL whose server waits 1500 ms | 1783 | looping throbber in place of the tab icon for the whole wait (server held the response 1500 ms); stops in one frame | 107 | 0.84, 0.58, 0.66 | firefox-page-loading-indicator-en-light-2026-12-11.webp | first change 39 ms after the trigger; server delay 1500 ms; capture gaps over 25 ms: 1; WebP 60 fps, 1440 px, 102 KB, 2105 ms clip |
| firefox | 162.0 | new tab in horizontal tab strip | Ctrl+T | 84 | near linear with a soft end: the new tab grows from 0 to about 190 px wide in 4 frames (30%, 58%, 82%, 100%), tabs to its left shrink | 5 | 1.67, 1.42, 1.30 | firefox-tab-open-horizontal-en-light-2026-12-11.webp | horizontal tab strip; first change 45 ms after the trigger; other regions: full 84 ms; WebP 60 fps, 1440 px, 96 KB, 400 ms clip |
| firefox | 162.0 | closing tab in horizontal tab strip | Ctrl+W | 133 | tab shrinks and neighbours widen; mean-difference curve starts slowly | 8 | 1.16, 1.28, 1.18 | firefox-tab-close-horizontal-en-light-2026-12-11.webp | horizontal tab strip; first change 34 ms after the trigger; other regions: full 133 ms; WebP 60 fps, 1440 px, 100 KB, 450 ms clip |
| firefox | 162.0 | new tab row in vertical tab list (right side) | Ctrl+T | 183 | ease-out by position, same as English: rows move 41 px down, 79 to 83% at the halfway point; tab list is on the right | 11 | 1.44, 1.49, 1.45 | firefox-tab-open-ar-light-2026-12-11.webp | Arabic build, right-to-left; first change 56 ms after the trigger; other regions: content 17 ms; new tab page content appears in a single frame (no fade); WebP 60 fps, 1440 px, 63 KB, 522 ms clip |
| firefox | 162.0 | vertical tabs sidebar width (right side) | click sidebar button (pointer already on it) | 167 | ease-out by position: edge 1197 to 1389 px (sidebar on the right shrinks toward the right edge), 82% at the halfway point (2 of 3 runs) | 10 | 1.30, 1.20, 1.33 | firefox-sidebar-collapse-ar-light-2026-12-11.webp | Arabic build, right-to-left; first change 39 ms after the trigger; WebP 60 fps, 1440 px, 411 KB, 489 ms clip |
| firefox | 162.0 | vertical tabs sidebar width (right side) | click sidebar button (pointer already on it) | 267 | ease-out by position: edge 1389 to 1197 px, 79 to 83% at the halfway point | 16 | 1.01, 0.93, 1.10 | firefox-sidebar-expand-ar-light-2026-12-11.webp | Arabic build, right-to-left; first change 14 ms after the trigger; WebP 60 fps, 1440 px, 468 KB, 552 ms clip |
| firefox | 162.0 | app menu panel (opens at the left) | click menu button (pointer already on it) | 33 | none: appears in one frame, anchored at the left edge under the menu button | 2 | 0.80, 0.82, 0.85 | firefox-app-menu-open-ar-light-2026-12-11.webp | Arabic build, right-to-left; first change 26 ms after the trigger; WebP 60 fps, 1440 px, 56 KB, 342 ms clip |
| firefox-esr | 153.9.0esr | new tab row in vertical tab list; new tab page | Ctrl+T | 17 | none: changes in one frame | 1 | 0.55, 0.50, 0.59 | firefox-esr-tab-open-en-light-2026-12-11.webp | first change 38 ms after the trigger; other regions: content 17 ms, full 17 ms; new tab page content appears in a single frame (no fade); WebP 60 fps, 1440 px, 86 KB, 334 ms clip |
| firefox-esr | 153.9.0esr | closing tab row | Ctrl+W | 17 | none: changes in one frame | 1 | 0.46, 0.42, 0.36 | firefox-esr-tab-close-en-light-2026-12-11.webp | first change 37 ms after the trigger; other regions: full 17 ms; WebP 60 fps, 1440 px, 93 KB, 337 ms clip |
| firefox-esr | 153.9.0esr | selected tab background; page swap | click on another tab | 34 | none: changes in 2 frames (paint split over two frames) | 2 | 0.68, 0.63, 0.66 | firefox-esr-tab-switch-click-en-light-2026-12-11.webp | first change 33 ms after the trigger; other regions: content 34 ms; WebP 60 fps, 1440 px, 76 KB, 361 ms clip |
| firefox-esr | 153.9.0esr | selected tab background; page swap | Ctrl+Tab | 17 | none: changes in one frame | 1 | 0.66, 0.69, 0.69 | firefox-esr-tab-switch-ctrl-tab-en-light-2026-12-11.webp | first change 56 ms after the trigger; other regions: content 17 ms; WebP 60 fps, 1440 px, 71 KB, 356 ms clip |
| firefox-esr | 153.9.0esr | vertical tabs sidebar width | Ctrl+Alt+Z (no sidebar button in the ESR toolbar by default) | 234 | ease-in-out by position: edge 251 to 55 px, 9% at a quarter, 52% at half, 91% at three quarters | 14 | 0.63, 0.58, 0.49 | firefox-esr-sidebar-collapse-en-light-2026-12-11.webp | first change 37 ms after the trigger; other regions: full 234 ms; WebP 60 fps, 1440 px, 862 KB, 554 ms clip |
| firefox-esr | 153.9.0esr | vertical tabs sidebar width | Ctrl+Alt+Z | 234 | ease-in-out by position: edge 55 to 251 px, 9%, 52%, 92% at the quarter points | 14 | 0.45, 0.41, 0.38 | firefox-esr-sidebar-expand-en-light-2026-12-11.webp | first change 35 ms after the trigger; other regions: full 234 ms; WebP 60 fps, 1440 px, 896 KB, 552 ms clip |
| firefox-esr | 153.9.0esr | history panel beside the tab list | Ctrl+H | 100 | none: panel edge jumps 250 to 600 px in one frame (tracked), then about 80 ms of content repaint | 6 | 0.43, 0.40, 0.36 | firefox-esr-history-panel-open-en-light-2026-12-11.webp | first change 17 ms after the trigger; other regions: full 100 ms; WebP 60 fps, 1440 px, 188 KB, 400 ms clip |
| firefox-esr | 153.9.0esr | history panel beside the tab list | Ctrl+H | 34 | none: jumps back in one frame | 2 | 0.28, 0.33, 0.31 | firefox-esr-history-panel-close-en-light-2026-12-11.webp | first change 17 ms after the trigger; other regions: full 34 ms; WebP 60 fps, 1440 px, 201 KB, 336 ms clip |
| firefox-esr | 153.9.0esr | app menu panel | click menu button (pointer already on it) | 33 | none: changes in 2 frames (paint split over two frames) | 2 | 0.26, 0.24, 0.30 | firefox-esr-app-menu-open-en-light-2026-12-11.webp | first change 18 ms after the trigger; WebP 60 fps, 1440 px, 80 KB, 334 ms clip |
| firefox-esr | 153.9.0esr | app menu panel | Escape | 17 | none: changes in one frame | 1 | 0.41, 0.35, 0.38 | firefox-esr-app-menu-close-en-light-2026-12-11.webp | first change 4 ms after the trigger; WebP 60 fps, 1440 px, 80 KB, 301 ms clip |
| firefox-esr | 153.9.0esr | app menu History subview slide | click History in the app menu | 184 | same slide as release (ease-out, filmstrip) | 11 | 0.31, 0.32, 0.37 | firefox-esr-app-menu-subview-en-light-2026-12-11.webp | first change 8 ms after the trigger; WebP 60 fps, 1440 px, 139 KB, 480 ms clip |
| firefox-esr | 153.9.0esr | page context menu | right-click on page | 17 | none: changes in one frame | 1 | 0.35, 0.56, 0.29 | firefox-esr-context-menu-page-en-light-2026-12-11.webp | first change 32 ms after the trigger; WebP 60 fps, 1440 px, 72 KB, 332 ms clip |
| firefox-esr | 153.9.0esr | address bar results list | type w in the focused address bar | 167 | none: one frame, then 2 more steps as results arrive | 10 | 0.51, 0.64, 0.47 | firefox-esr-urlbar-results-typing-en-light-2026-12-11.webp | first change 21 ms after the trigger; WebP 60 fps, 1440 px, 111 KB, 471 ms clip |
| firefox-esr | 153.9.0esr | settings page content swap and selected category | click Home and startup (from Account and sync) | 33 | none: content and selection change in 1 to 2 frames | 2 | 0.87, 0.82, 0.75 | firefox-esr-prefs-section-switch-en-light-2026-12-11.webp | first change 26 ms after the trigger; WebP 60 fps, 1440 px, 60 KB, 350 ms clip |
| firefox-esr | 153.9.0esr | Firefox View button hover background | pointer moves onto the Firefox View button | 17 | none: changes in one frame | 1 | 0.59, 0.62 | firefox-esr-hover-toolbar-button-en-light-2026-12-11.webp | visible change found in 2 of 3 runs; median of those; first change 8 ms after the trigger; ESR shows no reload button in this layout; WebP 60 fps, 1440 px, 68 KB, 311 ms clip |
| firefox-esr | 153.9.0esr | Firefox View button pressed background | mouse button down (released off the button, so no command) | 17 | none: changes in one frame | 1 | 0.65 | firefox-esr-press-toolbar-button-en-light-2026-12-11.webp | visible change found in 1 of 3 runs; median of those; first change 40 ms after the trigger; WebP 60 fps, 1440 px, 116 KB, 340 ms clip |
| firefox-esr | 153.9.0esr | unselected tab row hover background | pointer moves onto a tab | 17 | none: changes in one frame | 1 | 0.58, 0.53, 0.49 | firefox-esr-hover-tab-en-light-2026-12-11.webp | first change 22 ms after the trigger; WebP 60 fps, 1440 px, 34 KB, 316 ms clip |
| firefox-esr | 153.9.0esr | tab row on mouse down (selects the tab) | mouse button down on an unselected tab | 34 | none: changes in 2 frames (paint split over two frames) | 2 | 0.74, 0.45, 0.76 | firefox-esr-press-tab-en-light-2026-12-11.webp | first change 36 ms after the trigger; other regions: content 34 ms; capture gaps over 25 ms: 1; WebP 60 fps, 1440 px, 109 KB, 340 ms clip |
| firefox-esr | 153.9.0esr | focus ring moving from the search field to the next control | Tab key | 17 | none: changes in one frame | 1 | 0.69, 0.63, 0.58 | firefox-esr-focus-ring-tab-en-light-2026-12-11.webp | first change 19 ms after the trigger; WebP 60 fps, 1440 px, 43 KB, 319 ms clip |
| firefox-esr | 153.9.0esr | tab favicon throbber | Enter on a URL whose server waits 1500 ms | 1817 | looping throbber in the tab row for the whole wait; stops in one frame | 109 | 0.81, 0.69, 0.88 | firefox-esr-page-loading-indicator-en-light-2026-12-11.webp | first change 20 ms after the trigger; server delay 1500 ms; capture gaps over 25 ms: 1; WebP 60 fps, 1440 px, 96 KB, 2128 ms clip |
| zen | 1.26b (Gecko 162.0) | Ctrl+T opens the floating URL bar overlay (Zen replaces the new tab page) | Ctrl+T | 17 | none: changes in one frame | 1 | 0.66, 0.71, 0.74 | zen-tab-open-en-light-2026-12-11.webp | first change 55 ms after the trigger; other regions: sidebar 17 ms; WebP 60 fps, 1440 px, 90 KB, 355 ms clip |
| zen | 1.26b (Gecko 162.0) | closing tab row | Ctrl+W | 117 | rows below move up over 7 frames; curve not resolved (mean-difference not monotonic) | 7 | 0.48, 0.61, 0.66 | zen-tab-close-en-light-2026-12-11.webp | first change 43 ms after the trigger; other regions: full 117 ms; WebP 60 fps, 1440 px, 85 KB, 443 ms clip |
| zen | 1.26b (Gecko 162.0) | selected tab background; page swap | click on another tab | 34 | none: changes in 2 frames (paint split over two frames) | 2 | 0.63, 0.66, 0.69 | zen-tab-switch-click-en-light-2026-12-11.webp | first change 40 ms after the trigger; other regions: content 17 ms; WebP 60 fps, 1440 px, 69 KB, 364 ms clip |
| zen | 1.26b (Gecko 162.0) | selected tab background; page swap | Ctrl+Tab | 17 | none: changes in one frame | 1 | 0.58, 0.53, 0.49 | zen-tab-switch-ctrl-tab-en-light-2026-12-11.webp | first change 49 ms after the trigger; WebP 60 fps, 1440 px, 68 KB, 346 ms clip |
| zen | 1.26b (Gecko 162.0) | Zen library panel with History (opens over the sidebar) | Ctrl+H | 433 | sidebar fades out while the library panel slides in from the left and the page moves right; slow start by mean difference (filmstrip) | 26 | 0.32, 0.29, 0.33 | zen-history-panel-open-en-light-2026-12-11.webp | first change 28 ms after the trigger; WebP 30 fps, 960 px, 466 KB, 746 ms clip |
| zen | 1.26b (Gecko 162.0) | Zen main menu (... button) | click ... button (pointer already on it) | 17 | none: changes in one frame | 1 | 0.37, 0.34, 0.40 | zen-app-menu-open-en-light-2026-12-11.webp | first change 20 ms after the trigger; WebP 60 fps, 1440 px, 81 KB, 319 ms clip |
| zen | 1.26b (Gecko 162.0) | Zen main menu | Escape | 34 | none: changes in 2 frames (paint split over two frames) | 2 | 0.29, 0.26, 0.24 | zen-app-menu-close-en-light-2026-12-11.webp | first change 14 ms after the trigger; capture gaps over 25 ms: 1; WebP 60 fps, 1440 px, 81 KB, 346 ms clip |
| zen | 1.26b (Gecko 162.0) | Zen main menu History subview | click History in the menu | 200 | same Firefox panel slide inside Zen's menu; mean-difference curve ease-in-out | 12 | 0.38, 0.35, 0.61 | zen-app-menu-subview-en-light-2026-12-11.webp | first change 31 ms after the trigger; WebP 60 fps, 1440 px, 164 KB, 503 ms clip |
| zen | 1.26b (Gecko 162.0) | page context menu | right-click on page | 17 | none: changes in one frame | 1 | 0.59, 0.62, 0.64 | zen-context-menu-page-en-light-2026-12-11.webp | first change 30 ms after the trigger; WebP 60 fps, 1440 px, 69 KB, 328 ms clip |
| zen | 1.26b (Gecko 162.0) | address bar floats into the centre overlay with results | type w after Ctrl+L | 117 | none: the field jumps from the sidebar to the centred overlay with results, then updates in steps | 7 | 0.87, 0.85, 0.65 | zen-urlbar-results-typing-en-light-2026-12-11.webp | first change 35 ms after the trigger; WebP 60 fps, 1440 px, 53 KB, 426 ms clip |
| zen | 1.26b (Gecko 162.0) | floating URL bar overlay closing | Escape | 33 | none: changes in 2 frames (paint split over two frames) | 2 | 0.68, 0.57, 0.62 | zen-urlbar-overlay-close-en-light-2026-12-11.webp | first change 22 ms after the trigger; WebP 60 fps, 1440 px, 93 KB, 338 ms clip |
| zen | 1.26b (Gecko 162.0) | reload button hover background | pointer moves onto reload button | 17 | none: changes in one frame | 1 | 0.96, 1.36, 1.33 | zen-hover-toolbar-button-en-light-2026-12-11.webp | first change 7 ms after the trigger; WebP 60 fps, 1440 px, 68 KB, 307 ms clip |
| zen | 1.26b (Gecko 162.0) | reload button pressed state | mouse button down (released off the button) | 233 | icon shrinks slightly (scale) on press; changes over about 230 ms in small steps | 14 | 1.19, 1.21, 1.22 | zen-press-toolbar-button-en-light-2026-12-11.webp | first change 16 ms after the trigger; WebP 60 fps, 1440 px, 68 KB, 524 ms clip |
| zen | 1.26b (Gecko 162.0) | unselected tab row hover background | pointer moves onto a tab | 17 | none: changes in one frame | 1 | 1.17, 1.08, 1.07 | zen-hover-tab-en-light-2026-12-11.webp | first change 23 ms after the trigger; WebP 60 fps, 1440 px, 68 KB, 323 ms clip |
| zen | 1.26b (Gecko 162.0) | tab row on mouse down | mouse button down on an unselected tab | 34 | none: changes in 2 frames (paint split over two frames) | 2 | 0.99, 0.91, 0.83 | zen-press-tab-en-light-2026-12-11.webp | first change 38 ms after the trigger; other regions: content 17 ms; WebP 60 fps, 1440 px, 69 KB, 367 ms clip |
| zen | 1.26b (Gecko 162.0) | Zen loading indicator | Enter on a URL whose server waits 1500 ms | 1750 | a short bar sweeps along the top edge of the web content for the whole wait (Zen hides the tab throbber by default) | 105 | 0.30, 0.40, 0.37 | zen-page-loading-indicator-en-light-2026-12-11.webp | first change 22 ms after the trigger; other regions: full 1750 ms; server delay 1500 ms; WebP 60 fps, 1440 px, 115 KB, 2047 ms clip |
| zen | 1.26b (Gecko 162.0) | sidebar hides, page widens (compact mode on) | click sidebar button (pointer already on it) | 134 | ease-out by position: page edge 187 to 9 px after a 3-frame wait, 67 to 71% at the halfway point (tracked) | 8 | 0.30, 0.21, 0.29 | zen-compact-mode-enter-en-light-2026-12-11.webp | first change 6 ms after the trigger; WebP 60 fps, 1440 px, 467 KB, 423 ms clip |
| zen | 1.26b (Gecko 162.0) | floating sidebar slides in over the page | pointer jumps to the left window edge | 267 | strong ease-out by position: sidebar edge 9 to 198 px, 96% of the travel at the halfway point, then a 2 px overshoot that settles back (tracked) | 16 | 0.27, 0.19, 0.33 | zen-compact-reveal-en-light-2026-12-11.webp | first change 50 ms after the trigger; other regions: sidebar 267 ms; WebP 60 fps, 1440 px, 118 KB, 600 ms clip |
| zen | 1.26b (Gecko 162.0) | floating sidebar slides out | pointer leaves the sidebar | 167 | ease-in-out by position: edge 196 to 9 px, 7 to 17% at a quarter, 60 to 68% at half, 92% at three quarters; starts about 165 ms after the pointer leaves | 10 | 0.26, 0.25, 0.30 | zen-compact-hide-en-light-2026-12-11.webp | first change 165 ms after the trigger; other regions: sidebar 167 ms; Zen waits before hiding (zen.view.compact.sidebar-keep-hover.duration 150 ms); WebP 60 fps, 1440 px, 86 KB, 615 ms clip |
| zen | 1.26b (Gecko 162.0) | sidebar tab list slides to the next space; page swaps | Ctrl+Alt+Right | 267 | sidebar tab list slides sideways (old list out, new list in); the page swaps at about 33 ms; slow end (filmstrip) | 16 | 0.25, 0.33, 0.21 | zen-workspace-switch-next-en-light-2026-12-11.webp | first change 39 ms after the trigger; other regions: sidebar 267 ms; WebP 60 fps, 1440 px, 95 KB, 586 ms clip |
| zen | 1.26b (Gecko 162.0) | sidebar tab list slides to the previous space; page swaps | Ctrl+Alt+Left | 267 | same slide in the opposite direction | 16 | 0.23, 0.28, 0.39 | zen-workspace-switch-prev-en-light-2026-12-11.webp | first change 41 ms after the trigger; other regions: sidebar 267 ms; WebP 60 fps, 1440 px, 109 KB, 591 ms clip |

### Method

- Display: Xvfb :92, 1920x1080x24, openbox with decorations off and windows placed at 0,0. Browser window 1440x900. Rendering is software only: about:support shows HW_COMPOSITING blocked, WebRender blocklisted (FEATURE_FAILURE_SOFTWARE_GL), driver llvmpipe. No compositing manager runs, so popups cannot be translucent and any panel fade that depends on that does not show. On a real desktop with a compositor, menus may fade or slide where these runs show a jump.
- Reduced motion: not set. A test page in Firefox 162 reported prefers-reduced-motion: no-preference, so the animations ran in their normal mode. Firefox honours ui.prefersReducedMotion; with it set, most of these transitions are skipped.
- Pages: local static pages served on 127.0.0.1 for Firefox and file:// pages for Zen (Zen draws a striped developer bar over localhost pages; file:// avoids it), with no animation, so that only browser chrome changes. The loading indicator used a local endpoint that holds its response 1500 ms (Zen reached it on the machine's LAN address, which does not trigger the developer bar). Bookmarks toolbar off (browser.toolbars.bookmarks.visibility never) so it does not appear on new tab pages.
- Capture: ffmpeg 6 x11grab on :92 at 60 fps, region 1440x900 at 0,0, pointer not drawn, `-c:v libx264rgb -preset ultrafast -qp 0` (lossless), wall-clock timestamps kept (`-copyts`). Median frame interval was 17 ms in every run; frame gaps over 25 ms are listed in the notes.
- Trigger: xdotool from the same Python script that started ffmpeg; the wall-clock time just before the xdotool call is the trigger time. Clicks were made with the pointer already resting on the target for 0.6 s, so hover changes are not counted as part of the click.
- Measurement (Python, Pillow, numpy): each frame is compared with the previous one inside a region around the element (listed as "other regions" when more than one was measured). A frame counts as changed when more than 40 pixels differ by more than 24 levels in any channel (12 pixels and 6 levels for hover, press and focus, which are faint). The first changed frame after the trigger starts the motion; the motion ends at the last changed frame before 300 ms without change. Duration ms = frames / 60 x 1000. Each interaction was run 3 times; the table gives the median, and the load column the 1-minute load average from /proc/loadavg at each run.
- Easing: where an edge moves, its position was tracked per frame (sidebar edges, tab rows, compact sidebar) and the share of the travel done at a quarter, half and three quarters of the duration is given. Elsewhere a progress value per frame was taken as 1 minus the mean difference to the final frame, or the filmstrip was read by eye (marked "filmstrip"). "none" means the change finished in 1 or 2 frames.
- WebP: trimmed from 100 ms before the trigger to 200 ms after the last changed frame, `-c:v libwebp_anim -loop 0 -quality 70`. All are 60 fps at 1440x900 except zen-history-panel-open, which was over 1.5 MB at full size and is 30 fps at 960 px wide. libwebp merges identical frames, so frame counts in the files are lower than the 60 fps count; timing is kept.
- Raw recordings were deleted after measuring.
- Machine: 8 cores, shared with other agents; load at each run is in the table. Loads were between 0.19 and 3.34; the same interaction measured the same number of frames across runs in most rows, so load had little effect at this scale.

## Designers

### Result

No picks. No reference images were saved to `docs/design/inspiration/designers/`.

None of the four sites could be read within the rules for this task (obey robots.txt, no login, no CAPTCHA or bot
challenge bypass, a site that blocks is recorded and skipped). Every pick needs the public page to be opened, the
image to be looked at, and the author's name read from the page. That was not possible on any of the four sites, so
no entry below meets the bar for a pick.

### Sites reached and how

All requests were made from the sandbox with curl or the webfetch tool, one at a time, at least 1 second apart per
site. Note on honesty: curl sent a Firefox user-agent string, not a descriptive bot name. No site was given
credentials, cookies from a login, or a solved challenge.

#### Dribbble (dribbble.com): blocked by a bot challenge

- robots.txt read. The `*` group allows shot pages and `/search/*` (only PetalBot is barred from search). Disallowed
  paths include `/shots/*/comments`, `/shots/*/rebounds`, `/tags/*`, `/uploads/*`, `/shots/day|week|month|year/*`.
  There is no group for AI agents.
- Every page tried returned HTTP 202 with `x-amzn-waf-action: challenge` (an AWS WAF page that says "we need to
  verify that you're not a robot"): `/search/browser-tabs`, `/shots/popular`, `/shots/17430188-Command-Palettes`, and
  `/shots/23597420-Arabic-Dashboard` through the webfetch tool (empty page).
- `/oembed?url=...` returned 404 (no public oEmbed endpoint).
- Not attempted: running a headless browser to pass the challenge. That would be getting past a check meant to stop
  automated visitors, so the site was recorded as blocked.

#### Behance (www.behance.net): blocked by a bot challenge

- robots.txt read. It bars named AI crawlers entirely (`anthropic-ai`, `Claude-Web`, `ClaudeBot`, `GPTBot` and
  others). For `*` it allows `/gallery/*` pages and plain `/search/*`, and disallows `/v2/`, `/v3/`, filtered and
  sorted search URLs and `/hire/browse`.
- `/search/projects/browser%20ui` (curl) and `/search/projects/arabic%20ui` (webfetch) returned HTTP 403 with a
  script that sets a `js_challenge_value` cookie and reloads. `/galleries/ui-ux` also returned 403.
- Not attempted: setting that cookie by hand or with a headless browser, for the same reason as Dribbble.

#### Figma Community (www.figma.com/community): disallowed by robots.txt for AI agents

- robots.txt read (9,550 lines). The `*` group allows `/community/file/*` and disallows `/community/search?*`,
  `/api/*`, `/proto/`, `/board/*` and `/make/*`.
- A separate group names AI agents that fetch on a person's behalf (`CHATGPT-User`, `OAI-SearchBot`,
  `PerplexityBot`, `Claude-SearchBot`, `Claude-User`, `ShapBot`). It allows only `/`, an explicit list of marketing,
  legal and blog pages, and the developer docs, then `Disallow: /`. No `/community` path is allowed for that group.
- This agent is that kind of fetcher, so no Figma Community page was requested. Recorded as disallowed. A person
  opening the files in a normal browser is not affected by this rule.

#### Mobbin (mobbin.com): partly public, then a login wall; terms forbid copying

- robots.txt read. `*` and the AI agents acting for a user (`Claude-User`, `ChatGPT-User` and others) get
  `Allow: /`; AI training crawlers are limited to marketing pages.
- Reachable without an account: the home page, `sitemap.xml` (3,588 URLs) and explore pages such as
  `/explore/web/screens/command-palette`. That page shows about eight screens from shipped products (Superhuman Mail,
  n8n, incident.io, Devin, Replit, Supabase and others), then "Log in or join for free to continue browsing".
- Mobbin is a library of screenshots of shipped apps, not designer concepts. Its `/community` pages are member
  collections of the same screenshots.
- Its terms (`/terms`, read 2026-12-11) say users will not "modify, copy, prepare derivative works of" materials on
  the platform, that bots must use a descriptive user agent and follow robots.txt, and that automated or AI tools may
  not be used on its content "for other commercial purposes". Saving its images for a company design board conflicts
  with that, so nothing was saved. Plainly: Mobbin is not usable for this task without an account, and even its
  public previews may not be copied under its terms.

### Searches run

On the sites:

- Dribbble: `/search/browser-tabs` (challenged, no results read).
- Behance: `/search/projects/browser ui`, `/search/projects/arabic ui` (403).
- Mobbin: home, sitemap, `/community/web/featured`, `/explore/web/screens/command-palette`, `/terms`.
- Figma: none (robots.txt).

Through the web search tool (Brave), which only returns titles and links, no images:

- dribbble browser vertical tabs sidebar UI shot
- dribbble web browser new tab page concept
- dribbble command palette shot
- dribbble search engine results page design
- dribbble Arabic UI RTL dashboard
- dribbble browser settings page design
- dribbble installer app onboarding macOS
- dribbble AI assistant side panel browser
- dribbble Arabic app UI
- dribbble RTL dashboard
- dribbble واجهة عربية
- dribbble search results page web news images (no shot links returned)
- dribbble first run onboarding desktop app
- dribbble AI assistant sidebar panel chat
- behance web browser UI concept tabs sidebar (no gallery links)
- behance browser new tab page design (no gallery links)
- behance search engine UI results page (no gallery links)
- behance Arabic UI app design RTL
- behance واجهة عربية تطبيق (no gallery links)
- behance installer setup wizard UI
- behance browser settings UI
- figma community browser UI kit tabs
- figma community command palette
- figma community Arabic RTL UI kit
- figma community search engine results page
- figma community AI assistant side panel

### Unreviewed leads for a person to check by hand

These come from search-engine titles only. None was opened and no image was seen, so none is judged grounded or
shippable, and the author names are as the search result titles give them, not as read on the page. Several titles
suggest templates or UI kits, which the brief rejects; they are listed so the owner can rule them out quickly.

| Screen type | Title (from search result) | Author (from title) | Link |
| --- | --- | --- | --- |
| Browser frame | UI Design: Vertical Tabs | Nas | https://dribbble.com/shots/3368148-UI-Design-Vertical-Tabs |
| Browser frame | Vertical Tabs | Gaurav Rawat | https://dribbble.com/shots/5329517-Vertical-Tabs |
| New tab | Chrome New Tab Page | Joel Beukelman for Google | https://dribbble.com/shots/5269234-Chrome-New-Tab-Page |
| New tab | Brave Browser Customize New Tab Page | Karen Liu | https://dribbble.com/shots/16751397-Brave-Browser-Customize-New-Tab-Page |
| New tab | Brave Browser top sites on new tab page | Karen Liu | https://dribbble.com/shots/14011954-Brave-Browser-top-sites-on-new-tab-page |
| Command bar | Command Palettes | James for Tailwind Labs | https://dribbble.com/shots/17430188-Command-Palettes |
| Command bar | Command Palette Prototype | mitchazj (Mitchell Johnson) | https://dribbble.com/shots/19241456-Command-Palette-Prototype |
| Settings | Settings Page | Daniel Kim | https://dribbble.com/shots/4805808-Settings-Page |
| Settings | Settings Page UI | Karan Padhmanaban | https://www.behance.net/gallery/155537791/Settings-Page-UI |
| First run | Dropbox Desktop Onboarding | Wes O'Haire for Dropbox Design | https://dribbble.com/shots/2793914-Dropbox-Desktop-Onboarding |
| First run | Desktop app onboarding screens | Jakub Antalik | https://dribbble.com/shots/18229177-Desktop-app-onboarding-screens |
| First run | Mac App Onboarding | Praveen Juge | https://dribbble.com/shots/23530631-Mac-App-Onboarding |
| Installer | UX Case study: Onboarding setup wizard | Deeksha Balain | https://www.behance.net/gallery/160089075/UX-Case-study-Onboarding-setup-wizard |
| Assistant panel | AI Assistant Sidebar Interaction | Jeremy Blaze for Never Before Seen | https://dribbble.com/shots/26274219-AI-Assistant-Sidebar-Interaction |
| RTL | Mobile App Design for Right-to-Left Languages (Arabic Language) | Kristina Volchek for Sweatcoin | https://dribbble.com/shots/18884480-Mobile-App-Design-for-Right-to-Left-Languages-Arabic-Language |
| RTL | Arabic Dashboard | N O U R A | https://dribbble.com/shots/23597420-Arabic-Dashboard |
| RTL | RTL Dashboard UI | Ali Khalilifar | https://dribbble.com/shots/6292625-RTL-Dashboard-UI |
| RTL | تصميم شاشة الإشعارات: واجهة مستخدم عربية | not shown in result | https://dribbble.com/shots/25424808- |
| RTL | Ameen: A Bilingual Design System Built for Trust | Lamees Sobeih | https://www.behance.net/gallery/258425875/Ameen-A-Bilingual-Design-System-Built-for-Trust |
| RTL | iOS 26 Arabic UI Kit, based on Apple Official Library | not shown in result | https://www.figma.com/community/file/1551577091973826981/ios-26-arabic-ui-kit-based-on-apple-official-library |
| Search results | 10 Real Search Results Pages: Github, Loom, Notion and more | not shown in result | https://www.figma.com/community/file/1289249966631607607/10-real-search-results-pages-github-loom-notion-more |

### Options for the owner

1. Open the leads above in a normal browser, keep the ones that pass the brief, and save screenshots by hand; an
   agent can then write the entries and downscale the images from files placed in the repository.
2. Allow other sources whose robots.txt and terms permit agent access and copying for reference (for example,
   designers' own portfolio sites, or open-source projects' published design files), checked one by one.
3. Use the shipped-product references other agents are collecting under `docs/design/inspiration/products/` and
   `docs/design/inspiration/search/` instead of designer concepts.
