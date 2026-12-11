// This Source Code Form is subject to the terms of the Mozilla Public
// License, v. 2.0. If a copy of the MPL was not distributed with this
// file, You can obtain one at http://mozilla.org/MPL/2.0/.

// Cloudflare Worker entry point. updates/channels.json is bundled at deploy
// time, so changing a release or a rollout is a reviewed pull request and a
// deploy (docs/RELEASING-UPDATES.md).
import channels from "../../channels.json" with { type: "json" };
import { respond } from "./update.js";

export default {
  fetch(request) {
    return respond(request, channels);
  },
};
