// This Source Code Form is subject to the terms of the Mozilla Public
// License, v. 2.0. If a copy of the MPL was not distributed with this
// file, You can obtain one at http://mozilla.org/MPL/2.0/.

// Cloudflare Worker entry point for sadimbrowser.sqr.workers.dev: Firefox's
// update checks, and the 404 page for paths no static asset matches (every
// page of the website is a static asset). updates/channels.json
// is bundled at deploy time, so changing a release or a rollout is a reviewed
// pull request and a deploy (docs/RELEASING-UPDATES.md). SADIM_HALT stops a
// channel at once from the dashboard, without either.
import channels from "../../channels.json" with { type: "json" };
import { site } from "./site.js";
import { haltedChannels, respond } from "./update.js";

export default {
  fetch(request, env = {}) {
    if (new URL(request.url).pathname.startsWith("/update/")) {
      return respond(request, channels, { halted: haltedChannels(env.SADIM_HALT) });
    }
    return site(request, env);
  },
};
