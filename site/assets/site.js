// This Source Code Form is subject to the terms of the Mozilla Public
// License, v. 2.0. If a copy of the MPL was not distributed with this
// file, You can obtain one at http://mozilla.org/MPL/2.0/.

// The website's three enhancements. Without this script every page still
// works: steps show as a list, and the Download page lists every system.

const VERSION = /^\d+(\.\d+){1,3}(?:[ab]\d+)?(?:esr)?$/;

// The version the reader came from: Firefox fills it in the address it opens
// after an update (%OLD_VERSION%, docs/RELEASE_ENGINEERING.md).
function showUpdatedFrom() {
  const note = document.querySelector("[data-updated-from]");
  const from = new URLSearchParams(location.search).get("from");
  if (!note || !from || !VERSION.test(from)) return;
  note.textContent = note.dataset.template.replace("{from}", from);
  note.hidden = false;
}

// "windows", "linux" or "other", from the browser's own report of its system.
export function platformOf(platform, userAgent) {
  const text = `${platform ?? ""} ${userAgent ?? ""}`;
  if (/android|iphone|ipad|cros/i.test(text)) return "other";
  if (/\bwin/i.test(text)) return "windows";
  if (/linux|x11/i.test(text)) return "linux";
  return "other";
}

// The Download page: names the reader's system and marks its link. The line
// keeps its height while empty, so nothing moves when it fills.
function showPlatform() {
  const line = document.querySelector("[data-detect]");
  if (!line) return;
  const key = platformOf(navigator.userAgentData?.platform ?? navigator.platform, navigator.userAgent);
  line.textContent = line.dataset[key];
  for (const link of document.querySelectorAll("[data-platform]")) {
    if (link.dataset.platform === key) link.setAttribute("aria-current", "true");
  }
}

// One step at a time with Back and Next; Show all returns to the list.
function pageSteps(root) {
  const steps = [...root.querySelectorAll(".step")];
  const controls = root.querySelector(".controls");
  if (steps.length < 2 || !controls) return;
  const back = controls.querySelector("[data-back]");
  const next = controls.querySelector("[data-next]");
  const count = controls.querySelector("[data-count]");
  let index = 0;

  const show = (i, focus) => {
    index = i;
    steps.forEach((step, k) => {
      step.hidden = k !== i;
    });
    count.textContent = root.dataset.stepOf.replace("{n}", i + 1).replace("{total}", steps.length);
    back.disabled = i === 0;
    next.disabled = i === steps.length - 1;
    if (focus) steps[i].querySelector("h3").focus();
  };

  back.addEventListener("click", () => show(index - 1, true));
  next.addEventListener("click", () => show(index + 1, true));
  controls.querySelector("[data-all]").addEventListener("click", () => {
    steps.forEach((step) => {
      step.hidden = false;
    });
    controls.hidden = true;
    steps[0].querySelector("h3").focus();
  });
  root.addEventListener("keydown", (event) => {
    if (controls.hidden || event.target.closest("a")) return;
    const forward = document.dir === "rtl" ? "ArrowLeft" : "ArrowRight";
    const backward = document.dir === "rtl" ? "ArrowRight" : "ArrowLeft";
    if (event.key === forward && index < steps.length - 1) show(index + 1, true);
    else if (event.key === backward && index > 0) show(index - 1, true);
    else return;
    event.preventDefault();
  });

  controls.hidden = false;
  show(0, false);
}

if (typeof document !== "undefined") {
  showUpdatedFrom();
  showPlatform();
  document.querySelectorAll("[data-walkthrough]").forEach(pageSteps);
}
