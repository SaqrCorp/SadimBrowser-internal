/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

/**
 * The rules behind Sadim's tab layouts and spaces, as pure functions with no
 * Firefox dependency, so Node can test them (tabs/tests/).
 *
 * A space is a Firefox container (a contextual identity: a name, a colour, an
 * icon and its own cookies) that the user made a space, listed in order in
 * sadim.spaces.ids. The main space is every tab outside those containers; it
 * has no container and is always first. Why this model and not Zen's
 * workspaces or Firefox profiles: docs/research/tab-layouts.md, section 5.
 *
 * Which space a tab is in:
 * 1. the space whose container the tab is in: every tab opened in a space
 *    takes its container, and so do the tabs the Arc importer opens
 *    (arcimport/SadimArcWorkspaces.sys.mjs);
 * 2. else the space recorded on the tab when it opened (the "sadim-space"
 *    session value), while that space still exists: a link opened in a space
 *    from one of the main space's pinned tabs has no container but stays there;
 * 3. else the main space.
 *
 * Pinned tabs of the main space show in every space, like Arc's Favorites and
 * Zen's Essentials. A space's own pinned tabs show only in that space.
 */

export const PREFS = Object.freeze({
  verticalTabs: "sidebar.verticalTabs",
  visibility: "sidebar.visibility",
  // Focus mode (tabs/SadimFocus.sys.mjs, .agents/memory/focus-mode.md).
  focus: "sadim.focus.enabled",
  focusRevealDelay: "sadim.focus.revealDelay",
  focusHideDelay: "sadim.focus.hideDelay",
  focusRevealOnLine: "sadim.focus.revealOnLine",
  focusRevealOnEdge: "sadim.focus.revealOnEdge",
  focusHintShown: "sadim.focus.hintShown",
  spacesEnabled: "sadim.spaces.enabled",
  spaceIds: "sadim.spaces.ids",
  // The new tab's background and its saved picture of the day (homepage/lib/SadimHomeFeed.sys.mjs).
  homeBackground: "sadim.home.background",
  dailyImage: "sadim.home.daily.image",
});

/** Sadim's own picture, the new tab's fallback until the day's picture is saved (homepage/lib/wallpaper.svg). */
export const BUILT_IN_PICTURE = "chrome://newtab/content/sadim/wallpaper.svg";

/**
 * The picture the sidebar layout's glass frame shows, the same one the new tab shows (owner, 2026-12-16): the saved
 * picture of the day, Sadim's picture until it is saved, or none when the new tab is plain. Only a picture the feed
 * saved in the profile (moz-newtab-wallpaper://) or the built-in one is ever returned, so the frame loads nothing
 * from the network.
 *
 * @param {{background: string, image: string}} prefs sadim.home.background and sadim.home.daily.image (JSON).
 * @returns {string} A URL, or "" for no picture.
 */
export function framePictureOf({ background, image }) {
  if (background === "sadim") {
    return BUILT_IN_PICTURE;
  }
  if (background !== "daily") {
    return "";
  }
  let url = null;
  try {
    url = JSON.parse(image || "null")?.url;
  } catch {}
  return typeof url === "string" && /^moz-newtab-wallpaper:\/\/[A-Za-z0-9._-]+$/.test(url) ? url : BUILT_IN_PICTURE;
}

/** The main space: tabs in no space's container. */
export const MAIN_SPACE = 0;

/** The source name Sadim passes to gBrowser.hideTab, so it only shows again what it hid. */
export const HIDDEN_BY = "sadim-spaces";

/** The session value that records a tab's space. */
export const TAB_SPACE_KEY = "sadim-space";

/** The window value that records the window's space. */
export const WINDOW_SPACE_KEY = "sadim-space";

/**
 * Firefox's container icons (CONTAINER_ICONS in ContextualIdentityService) to
 * the Saqr Icons the switcher draws for them (scripts/sync-icons.mjs, TABS_ICONS).
 */
export const SPACE_ICONS = Object.freeze({
  fingerprint: "fingerprint-pattern",
  briefcase: "briefcase",
  dollar: "circle-dollar-sign",
  cart: "shopping-cart",
  vacation: "plane",
  gift: "gift",
  food: "utensils",
  fruit: "apple",
  pet: "paw-print",
  tree: "trees",
  chill: "sofa",
  circle: "circle",
  fence: "fence",
});

/** The main space's icon. */
export const MAIN_SPACE_ICON = "house";

/**
 * The colours that are both container colours and tab group colours in
 * Firefox ESR 153, with the container colour Firefox draws for each
 * (`codeNova`, toolkit/components/contextualidentity/ContextualIdentityService.sys.mjs,
 * CONTAINER_COLORS; tab groups: browser/components/tabbrowser/content/tabgroup-menu.js,
 * MozTabbrowserTabGroupMenu.COLORS). Sadim's theme keeps Firefox's values for
 * both. "violet" is a container colour only and is left out so one name fits
 * both. In the order a new space takes them; the Arc importer
 * (arcimport/SadimArcMapping.sys.mjs) maps Arc's spaces to the same nine.
 */
export const SPACE_COLOR_VALUES = Object.freeze({
  blue: "#7bb2ff",
  green: "#4acca6",
  orange: "#ff9565",
  purple: "#d490ff",
  red: "#ff8998",
  cyan: "#4cc4e1",
  yellow: "#f3a81e",
  pink: "#f585d3",
  gray: "#b7b6ba",
});

/** Colours a new space takes in turn. */
export const SPACE_COLORS = Object.freeze(Object.keys(SPACE_COLOR_VALUES));

/** The Firefox container icon a new space starts with. */
export const NEW_SPACE_ICON = "circle";

/**
 * @param {string} containerIcon A Firefox container icon name.
 * @returns {string} The Saqr Icon to draw; "circle" for a name Firefox may add later.
 */
export function iconFor(containerIcon) {
  return SPACE_ICONS[containerIcon] ?? SPACE_ICONS.circle;
}

/**
 * @param {string} value The sadim.spaces.ids preference: container ids, comma separated.
 * @returns {number[]} Positive whole ids, in order, each once. Anything else is dropped.
 */
export function parseSpaceIds(value) {
  const ids = [];
  for (const part of String(value ?? "").split(",")) {
    const text = part.trim();
    if (!/^[1-9][0-9]*$/.test(text)) {
      continue;
    }
    const id = Number(text);
    if (Number.isSafeInteger(id) && !ids.includes(id)) {
      ids.push(id);
    }
  }
  return ids;
}

/** @param {number[]} ids @returns {string} */
export function serializeSpaceIds(ids) {
  return parseSpaceIds(ids.join(",")).join(",");
}

/**
 * The space a tab is in.
 *
 * @param {{userContextId: number, recordedSpace?: number|string|null}} tab
 * @param {number[]} spaceIds The spaces, from parseSpaceIds; containers that no longer exist already removed.
 * @returns {number} A container id from spaceIds, or MAIN_SPACE.
 */
export function spaceOf(tab, spaceIds) {
  if (spaceIds.includes(tab.userContextId)) {
    return tab.userContextId;
  }
  const recorded =
    tab.recordedSpace === null || tab.recordedSpace === undefined || tab.recordedSpace === ""
      ? NaN
      : Number(tab.recordedSpace);
  return spaceIds.includes(recorded) ? recorded : MAIN_SPACE;
}

/**
 * Whether a tab shows while a space is active.
 *
 * @param {{userContextId: number, recordedSpace?: number|string|null, pinned: boolean}} tab
 * @param {number} active The window's space.
 * @param {number[]} spaceIds
 */
export function showsIn(tab, active, spaceIds) {
  const space = spaceOf(tab, spaceIds);
  return space === active || (tab.pinned && space === MAIN_SPACE);
}

/**
 * What switching a window to a space does to its tabs. Tabs hidden by
 * something else (an extension's tabs.hide) are left alone.
 *
 * @param {Array<{id: any, userContextId: number, recordedSpace?: any, pinned: boolean,
 *   selected: boolean, hidden: boolean, hiddenBy?: string|null, lastAccessed?: number}>} tabs
 * @param {number} target The space to show.
 * @param {number[]} spaceIds
 * @returns {{show: any[], hide: any[], select: any|null, needsNewTab: boolean}} Tab ids
 *   to show and to hide, the tab to select first when the selected one leaves
 *   (its space's most recent tab), and whether the space has no tab to select,
 *   so a new tab opens in it.
 */
export function planSwitch(tabs, target, spaceIds) {
  const show = [];
  const hide = [];
  let selectedStays = false;
  let best = null;
  for (const tab of tabs) {
    if (!showsIn(tab, target, spaceIds)) {
      if (!tab.hidden) {
        hide.push(tab.id);
      }
      continue;
    }
    if (tab.hidden && tab.hiddenBy !== HIDDEN_BY) {
      continue;
    }
    if (tab.hidden) {
      show.push(tab.id);
    }
    if (tab.selected) {
      selectedStays = true;
    }
    // The main space's pinned tabs that every space borrows are not where a space starts.
    const own = spaceOf(tab, spaceIds) === target;
    if (own && (!best || (tab.lastAccessed ?? 0) > (best.lastAccessed ?? 0))) {
      best = tab;
    }
  }
  if (selectedStays) {
    return { show, hide, select: null, needsNewTab: false };
  }
  return { show, hide, select: best?.id ?? null, needsNewTab: !best };
}

/**
 * The space after (delta 1) or before (delta -1) the current one, wrapping around.
 *
 * @param {number[]} spaceIds
 * @param {number} current
 * @param {number} delta
 */
export function stepSpace(spaceIds, current, delta) {
  const order = [MAIN_SPACE, ...spaceIds];
  const index = Math.max(0, order.indexOf(current));
  return order[(((index + delta) % order.length) + order.length) % order.length];
}

/**
 * The colour for a new space: the first of SPACE_COLORS no space uses yet, else
 * the colours again in turn.
 *
 * @param {string[]} used The colours of the current spaces.
 */
export function nextColor(used) {
  const free = SPACE_COLORS.find(color => !used.includes(color));
  return free ?? SPACE_COLORS[used.length % SPACE_COLORS.length];
}

/**
 * The layout a window shows for a set of preferences, for Settings and tests.
 * Firefox's own "expand on hover" and "hide tabs and sidebar" keep Firefox's
 * own sidebar. The toolbar and its address field are at the top in every
 * layout (owner, 2026-12-16).
 *
 * Focus mode works over any of them (focusActive).
 *
 * @param {{verticalTabs: boolean, visibility?: string}} prefs
 * @returns {"horizontal"|"vertical"|"sidebar"}
 */
export function layoutOf({ verticalTabs, visibility = "always-show" }) {
  if (!verticalTabs) {
    return "horizontal";
  }
  return visibility === "always-show" ? "sidebar" : "vertical";
}

/**
 * Focus mode's two delays (docs/research/2026-12-17-compact-focus-mode.md section 4.3): how long the pointer rests on
 * the reading line before the full frame grows, and how long after it leaves before the frame hides. Each pref is
 * clamped to its range; a value that is not a number takes the default.
 */
export const FOCUS_DELAYS = Object.freeze({
  reveal: Object.freeze({ fallback: 200, min: 0, max: 500 }),
  hide: Object.freeze({ fallback: 300, min: 150, max: 1000 }),
});

/**
 * @param {number} value The pref's value.
 * @param {{fallback: number, min: number, max: number}} range
 * @returns {number}
 */
export function clampDelay(value, { fallback, min, max }) {
  return Number.isFinite(value) ? Math.min(max, Math.max(min, value)) : fallback;
}

/**
 * Whether a window shows focus mode now: the pref is on, the window has a toolbar (not a popup), and it is not being
 * customized or in full screen, which hide the frame their own way. Normal and private windows alike.
 *
 * @param {{enabled: boolean, toolbar: boolean, customizing: boolean, fullscreen: boolean}} state
 * @returns {boolean}
 */
export function focusActive({ enabled, toolbar, customizing, fullscreen }) {
  return !!enabled && !!toolbar && !customizing && !fullscreen;
}

/**
 * Whether a pointer at clientX is at the edge that grows the sidebar in focus
 * mode, when the user turned that on (sadim.focus.revealOnEdge): the window's
 * inline-start edge, or its inline-end edge when the sidebar is on that side.
 *
 * @param {number} clientX
 * @param {number} width The window's inner width.
 * @param {{rtl: boolean, positionEnd: boolean, edge?: number}} options
 */
export function atRevealEdge(clientX, width, { rtl, positionEnd, edge = 4 }) {
  const atLeft = rtl === positionEnd;
  return atLeft ? clientX <= edge : clientX >= width - 1 - edge;
}

/**
 * Focus mode's compact line (owner, 2026-12-17, second round; .agents/memory/focus-mode.md): 24 px high; back and
 * reload come in when the pointer is within REACH px of the line's start; the field unfolds from the host in UNFOLD ms;
 * the page's title shows for TITLE ms after a load, then gives way to the host.
 */
export const FOCUS_LINE = Object.freeze({ HEIGHT: 24, REACH: 120, UNFOLD: 150, TITLE: 2000 });

/** Pages the resting line names by nothing: the new tab and blank pages, where it shows the field's placeholder. */
const QUIET_PAGES = new Set(["about:blank", "about:home", "about:newtab", "about:privatebrowsing"]);

/**
 * What the resting line shows for a page: a web page's host without "www.", a file's name, an about: page without
 * its query, or "" for the new tab and blank pages. The host is the display form Firefox already chose (IDN rules
 * applied), passed in, so nothing here decodes a hostname.
 *
 * @param {{spec: string, scheme: string, host?: string}} uri
 * @returns {string}
 */
export function focusHost({ spec, scheme, host = "" }) {
  if (scheme == "http" || scheme == "https") {
    return host.replace(/^www\./i, "");
  }
  const plain = spec.split(/[?#]/)[0];
  if (scheme == "about") {
    return QUIET_PAGES.has(plain.toLowerCase()) ? "" : plain;
  }
  if (scheme == "file") {
    const name = plain.replace(/\/+$/, "").split("/").pop();
    try {
      return decodeURIComponent(name);
    } catch {
      return name;
    }
  }
  return host || plain;
}

/**
 * Whether the pointer is within reach of the line's start, where back and reload come in: its distance to the box
 * (the chip and the place they take) is at most reach px.
 *
 * @param {{x: number, y: number}} point
 * @param {{left: number, right: number, top: number, bottom: number}} box
 */
export function nearLineStart({ x, y }, { left, right, top, bottom }, reach = FOCUS_LINE.REACH) {
  const dx = Math.max(left - x, 0, x - right);
  const dy = Math.max(top - y, 0, y - bottom);
  return Math.hypot(dx, dy) <= reach;
}

/**
 * How far the load line is drawn, 0 to 1: the share of the page's bytes Gecko has, never going back, a tenth at the
 * start so the line shows at once, and short of the end until the load stops.
 *
 * @param {number} previous The fraction drawn so far.
 * @param {number} current Bytes so far.
 * @param {number} total Bytes expected, or 0 or less when unknown.
 */
export function loadFraction(previous, current, total) {
  const share = total > 0 ? Math.min(current / total, 1) : 0;
  return Math.min(0.9, Math.max(previous, 0.1, share * 0.9));
}
