# Sadim: VPN handler research

Research for Sadim's VPN handler: the user brings their own WireGuard `.conf` (bridged in-process by wireproxy) or
their own SOCKS5, HTTP or HTTPS proxy, scoped per profile, per private windows, per window or per container, with a
kill switch, a toolbar status control and a Settings section. Sadim routes requests with Firefox's
`nsIProtocolProxyService` channel filter, as Firefox's own IP Protection does.

Every web source below was opened on 2026-12-10 unless another date is given. Prices are as shown on that date.
Firefox source paths are in the ESR 153.9.0 tree extracted at `/tmp/ff` (the version in `upstream.txt`), with line
numbers. Captures were taken on 2026-12-10 on Linux under Xvfb and are in `docs/research/img/`. **UNVERIFIED** marks
anything not confirmed on a page that was opened, in source, or in a capture. Cost figures for a future Saqr-run VPN
are marked **estimate**.

Access notes: support.mozilla.org answered every request (curl, the webfetch tool and headless Firefox) with a
JavaScript challenge or a CAPTCHA on 2026-12-10, so its articles were read from Wayback Machine snapshots; each
citation gives the snapshot URL and its date. Some vendor pages were read as text with curl, or rendered with
headless Firefox ESR 153.9.0 (Selenium) where the text needs JavaScript.

Contents: 1. Summary table. 2. Mozilla VPN. 3. Firefox IP Protection. 4. Brave VPN. 5. Opera's free VPN.
6. Edge Secure Network. 7. Other browsers and free VPN terms. 8. Per-container and per-request proxies in browsers.
9. Leak classes. 10. What a Saqr-run VPN would cost later. 11. Hands-on captures. 12. What Sadim does and why.
13. Hands-on tests of the WireGuard bridge. 14. Upkeep per Firefox rebase.

## 1. Summary table

| Product | Technically | Protocol | Who runs servers | Price (2026-12-10) | Platforms (Linux, Windows) | Availability | Kill switch | Per-site / per-container | Client licence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Mozilla VPN | OS-level VPN app | WireGuard | Mullvad (since July 2019) | $9.99/month, or $4.99/month billed $59.88 a year | Windows, macOS, Linux (Ubuntu packages), Android, iOS | 57 countries listed, some for mobile devices (section 2) | UNVERIFIED | Per container through Multi-Account Containers (SOCKS5 inside the tunnel) | MPL-2.0 |
| Firefox IP Protection ("built-in VPN") | Browser proxy (channel filter) | MASQUE or HTTPS CONNECT, bearer token | Mozilla's Guardian service hands out passes; server list from Remote Settings | Free, 50 GB/month (no cap from 2026-11-10 to 2027-01-31) | Firefox desktop 149 and later (seen on Linux ESR 153.9.0), Android, iOS | 29 countries, staged rollout | Pauses at the cap and asks before continuing without VPN | Always on / always off rules per site; modes FULL, PB, TRACKER, INCLUSION by pref | MPL-2.0 (Firefox) |
| Brave Firewall + VPN | OS-level VPN | WireGuard (Windows, macOS), IKEv2 (system VPN code for Windows and macOS) | Guardian (guardianapp.com, not Mozilla's Guardian) | $9.99/month or $99.99/year, 7-day trial | Windows, macOS, Android, iOS; Linux "coming soon"; not compiled for Linux | UNVERIFIED | "Always enabled on Windows; toggle-able on iOS" | No | MPL-2.0 (brave-core) |
| Opera free VPN | Browser proxy (HTTPS proxy on port 443 observed) | Proxy over TLS; "AES-256" per Opera | Opera's service; observed exit in AS205016 HERN Labs AB, operator relationship UNVERIFIED | Free, no data cap; VPN Pro "$3.33 per month" | Windows, macOS, Linux, Android, iOS | Three locations (US, Netherlands, Singapore) | None found | Bypass rules; search engines bypass by default | Proprietary (Opera EULA) |
| Edge Secure Network | Browser proxy | HTTP/HTTPS proxy run by Cloudflare | Cloudflare | Free, 5 GB/month, personal Microsoft account | UNVERIFIED per OS | "may not be available in all regions"; not on managed devices | UNVERIFIED | Modes Optimized, Select Sites, All Sites | UNVERIFIED |
| Vivaldi + Proton VPN | Browser proxy ("secure web proxy"), built-in extension | UNVERIFIED | Proton AG | Free with a Vivaldi account; paid plans add locations | Vivaldi desktop | UNVERIFIED | No; the active tab loads before the VPN starts | No | UNVERIFIED |
| Mullvad Browser | No VPN inside | None (recommends Mullvad VPN; SOCKS5 in tunnel) | n/a | Free browser; Mullvad VPN EUR 5/month | UNVERIFIED | n/a | n/a | Mullvad extension picks a SOCKS5 server | UNVERIFIED |
| Sadim | Browser proxy (channel filter) to the user's own server | User's WireGuard via wireproxy (SOCKS5), or user's SOCKS5/HTTP/HTTPS | The user | Free; the user pays their provider | Windows and Linux | Everywhere | Yes: no direct fallback, failed proxies blocked | Per profile, private windows, window, container | MPL-2.0 (Sadim), ISC (wireproxy) |

Sources for each cell are in the sections below.

## 2. Mozilla VPN

What it is. A paid, device-wide VPN app from Mozilla. "Mozilla VPN uses Wireguard", it runs on "Windows, macOS,
Android, iOS and Linux", and it has a multi-hop mode: "Super-private mode: route traffic through two locations. Our
multi-hop feature gives you an extra security boost." https://www.mozilla.org/en-US/products/vpn/features/

Servers. Mullvad's partner page: "Mozilla has partnered with Mullvad in order to utilize our global network of VPN
servers for its own VPN application, Mozilla VPN, since July 2019." (page last updated 2026-10-20)
https://mullvad.net/en/help/partnerships-and-resellers

Price (read 2026-12-10). Annual "$4.99/month + tax", "$59.88 total + tax"; monthly "$9.99/month + tax"; "Connect up
to 5 devices", "Access 500 servers in 30+ countries". https://www.mozilla.org/en-US/products/vpn/pricing/

Countries where it can be bought. The SUMO list (snapshot 2026-05-02, article last updated 2024-11-11) names 57
countries; those marked with an asterisk are for phones ("Mozilla VPN subscription is available only for mobile
devices in the countries marked with an asterisk"). Saudi Arabia, Egypt and Morocco are on the list, all marked
with the asterisk; no other Arab country is listed. "Mozilla VPN will not work if your connection originates in the
People's Republic of China."
https://web.archive.org/web/20260502142643/https://support.mozilla.org/en-US/kb/mozilla-vpn-countries-available-subscribe

Linux client. "If you use one of the supported Ubuntu releases, there are two ways to install mozillavpn official
packages hosted on Launchpad"; other distributions build from source.
https://www.mozilla.org/en-US/products/vpn/desktop/linux/

Client licence. "Unless otherwise specified below, all files in the Mozilla VPN project are licensed under the Mozilla
Public License version 2.0", with Qt under LGPL-3.0 and WireGuard pieces under MIT.
https://raw.githubusercontent.com/mozilla-mobile/mozilla-vpn-client/main/LICENSE.md

### Per-container locations with Multi-Account Containers

Mozilla's article: with container tabs and Mozilla VPN "you can enjoy a higher level of online privacy by indicating
different locations for each one of your containers"; the user installs the add-on, installs and signs in to the
Mozilla VPN app ("This allows the Multi-Account Containers extension to know that it's installed"), then picks a
location per container. (article last updated 2023-06-18; snapshot 2026-08-12)
https://web.archive.org/web/20260812004518/https://support.mozilla.org/en-US/kb/protect-your-container-tabs-mozilla-vpn

How it works in the add-on's source (mozilla/multi-account-containers at commit
`a77ca17f7825fac919f36d9753007817de782bf1`, 2026-11-16):

- `src/js/background/mozillaVpnBackground.js:17` connects to the VPN app with
  `browser.runtime.connectNative("mozillavpn")` and line 22 asks it for `"servers"`; lines 74 to 76 store the
  server list. The add-on learns the list from the app, not from a web API.
- `src/js/mozillaVpn.js:205-222`: for the chosen country and city it picks a server by weight and builds
  `socks://${socksName}.mullvad.net:1080`. These are Mullvad's SOCKS5 proxies, which Mullvad documents as reachable
  inside the tunnel: "The SOCKS5 proxy is listening on 10.64.0.1 port 1080. The proxy is only accessible when you
  are connected to Mullvad VPN." https://mullvad.net/en/help/socks5-proxy . So the device tunnel exits in one
  country and each container hops on to a SOCKS5 server in another.
- `src/js/background/assignManager.js:410-414` registers
  `browser.proxy.onRequest.addListener(this.handleProxifiedRequest, {urls: ["<all_urls>"]})`.
- `src/js/background/assignManager.js:205-229` (`handleProxifiedRequest`): requests with `tabId === -1` get `{}`
  (no proxy from the add-on); otherwise it reads the tab's `cookieStoreId`, looks up that container's proxy, sets
  `proxyDNS = true` for SOCKS ("proxyDNS only works for SOCKS proxies"), and for Mozilla VPN proxies adds a
  `connectionIsolationKey`.
- `src/js/mozillaVpn.js:159` checks for the `proxy` and `nativeMessaging` permissions.

Lesson for Sadim: the add-on keys on the tab, not on the request's origin attributes, so any request without a tab
(service workers, background fetches, `tabId -1`) leaves on the default route. Sadim's filter reads
`loadInfo.originAttributes` instead (section 9).

## 3. Firefox IP Protection (Firefox's built-in VPN)

What it is, from Mozilla. "VPN is a built-in Firefox feature that adds privacy by routing your browser traffic
through a secure proxy server and masking your IP address. The feature includes a monthly data limit of 50 GB." It
needs a Mozilla account, it "only masks traffic that originates in Firefox", it "is not available in enterprise
environments", and the `IPProtectionAvailable` policy can block it. Rules: "Always on" and "Always off" per website
from Firefox 161; when the VPN cannot connect on a site with a rule, "Continue without VPN" pauses all rules for the
session. "VPN never logs the websites you visit." Locations named: "the United States, Colombia, Germany, Japan,
South Africa and Australia". (snapshot 2026-12-09)
https://web.archive.org/web/20261209040550/https://support.mozilla.org/en-US/kb/built-in-vpn

Rollout and countries. Introduced 2026-03-24 as a beta in Firefox 149 for the US, UK, Germany and France; location
choice from 2026-05-19 for users in the US, UK, France, Germany and Canada; Android from 2026-07-28 "in all countries
where Firefox built-in VPN for desktop is available, including Australia, Austria, Belgium, Bulgaria, Canada, Chile,
Colombia, Denmark, Finland, France, Germany, Ireland, Italy, Japan, Malaysia, Mexico, the Netherlands, New Zealand,
Norway, Poland, Portugal, Singapore, South Africa, Spain, Sweden, Switzerland, Thailand, the U.K., and the U.S."; iOS
from 2026-12-08 with "5GB of free VPN browsing each month" and no account. No Arab country is on the list. "If you
reach the monthly limit, IP protection is paused until the next cycle. Firefox will require you to confirm before
proceeding without the VPN." https://blog.mozilla.org/en/firefox/built-in-vpn/

Data cap now. "everyone using Firefox's free built-in VPN gets unlimited data starting today, November 10, through
January 31, 2027." https://blog.mozilla.org/en/firefox/built-in-vpn-unlimited-data/

Cost to the user: free (above). Cost to Mozilla: UNVERIFIED (not published).

### How it routes, in source

Channel filter (`toolkit/components/ipprotection/IPPChannelFilter.sys.mjs`):

- Modes, lines 35-52: `MODE_FULL: 0` ("Tunnel Everything by default"), `MODE_PB: 1` (private browsing),
  `MODE_TRACKER:2` (third-party trackers), `MODE_INCLUSION: 3` (nothing by default). The mode is the pref `browser.ipProtection.mode`
  (line 21), default `MODE_FULL` (lines 246-251). `#matchMode`, lines 316-332, tests
  `loadInfo.originAttributes.privateBrowsingId` for PB and `triggeringThirdPartyClassificationFlags` for TRACKER. A
  search of `toolkit/components/ipprotection` and `browser/components/ipprotection` (tests excluded) found no shipping
  code that sets another mode; they are reachable by pref.
- Proxy types, lines 113-153: `masque` builds
  `ProxyService.newMASQUEProxyInfo(host, port, templateString, authToken,isolationKey, TRANSPARENT_PROXY_RESOLVES_HOST, failOverTimeout, fallBackInfo)`; `connect` builds
  `newProxyInfo(scheme, host, port, authToken, isolationKey, flags, ...)` with `TRANSPARENT_PROXY_RESOLVES_HOST` and,
  outside tests, `ALWAYS_TUNNEL_VIA_PROXY`. `failOverTimeout = 10` seconds (line 19). Lines 166-183 chain a server's
  protocols with `reduceRight`, so the next protocol is the failover. The chain never ends in `direct`.
- `applyFilter`, lines 269-288: channels that should not be proxied get `defaultProxyInfo`; channels that arrive
  before the filter has a pass are queued (`#pendingChannels`) instead of going direct, and flushed by
  `#processPendingChannels` (575-582); `stop()` cancels queued channels with `NS_BINDING_ABORTED` (584-591).
- Exclusions, `shouldExclude`, lines 354-409: non-http(s) schemes; DoH: "DoH traffic must bypass the proxy: in
  TRR_ONLY mode (Max Protection) sending DNS-over-HTTPS through the proxy creates a circular resolution dependency
  that breaks all DNS" (365-373, `channel.isTRRServiceChannel`); loopback and local IP principals (393-395, 425-427);
  sites with an `ipp-vpn` DENY permission (399-403, `IPPExceptionsManager.sys.mjs:5,71-81`); and the origins of the
  prefs `browser.ipProtection.guardian.endpoint` and `captivedetect.canonicalURL` (61-64, 232-237). Any exception
  while deciding returns "exclude" (406-408).
- Inclusions: `browser.ipProtection.inclusion.match_patterns`, a JSON array of match patterns, wins over exclusions
  (23, 307-309, 411-419).
- System channels: before the proxy is ready, non-document channels with a system triggering principal are not
  proxied, so the sign-in and pass fetch can run (298-306).
- Registration: `registerChannelFilter(this, 0)` (448-454).
- Isolation: a random 16-character connection isolation key per pass (606-608), reused on resume after sleep
  (517-519).

Startup: `IPPEarlyStartupFilter.sys.mjs:19-21` "monitors the startup phases and registers/unregisters the channel
filter to avoid data leak".

Proxy manager (`IPPProxyManager.sys.mjs`): activation aborts after 30 seconds (312-317); a pass and usage come from
Guardian; `usage.quotaExhausted` sets the paused state (391-400); a 500 is `CATASTROPHIC` (402-406); a server is
picked for the location (412-418) and the filter initialized (422); `IPPNetworkErrorObserver` then watches proxied
channels by isolation key for non-2xx proxy responses (424-425; `IPPNetworkErrorObserver.sys.mjs:8-10,96-100`).

Server list (`IPProtectionServerlist.sys.mjs`): Remote Settings collection `vpn-serverlist` (383); protocols `masque`
(host, port, template) and `connect` (host, port, scheme `https` by default) (49-93); quarantined servers are skipped
and one is picked at random per city (286-300).

Guardian (`toolkit/components/ipprotection/fxa/GuardianClient.sys.mjs`): endpoint pref
`browser.ipProtection.guardian.endpoint` (44-48); the client sends the Mozilla account OAuth token as
`Authorization:Bearer` to `/api/v1/fpn/token` for a proxy pass (165-170, 321-323); status codes documented at 160-163 include 429
"Usage quota exceeded" and 403 "not a proxy user"; other paths `/api/v1/fpn/activate`, `/auth`, `/status`
(316-348).

Prefs that gate it (`browser/app/profile/firefox.js:3556-3600`): `browser.ipProtection.enabled` false (3558),
`browser.ipProtection.userEnabled` false (3568), `browser.ipProtection.guardian.endpoint`
`"https://vpn.mozilla.org/"` (3580), `browser.ipProtection.bandwidth.maxInGb` 50 (3589),
`browser.ipProtection.features.siteExceptions` true (3576), `browser.ipProtection.fxa.useActivateFlow` true (3600),
plus auto-start and auto-restore prefs (3562-3566). `IPProtection.sys.mjs:39` reads `ENABLED_PREF`. The enterprise
policy is `IPProtectionAvailable` (`browser/components/enterprisepolicies/Policies.sys.mjs:2223`). Sadim keeps
`browser.ipProtection.enabled` false: the feature is a Mozilla account service.

Error page. `toolkit/content/errors/net-errors.mjs:793-810` defines `vpnFailure` (title
`fp-neterror-vpn-error-title`, "Couldn't connect to VPN"; body "Try again in a few minutes.",
`toolkit/locales/en-US/toolkit/neterror/netError.ftl:241-242`). `toolkit/content/errors/error-lookup.mjs:46-48`
turns `proxyConnectFailure` into `vpnFailure` when `vpnActive`. `toolkit/content/aboutNetErrorHelpers.mjs:42-45`
sets `VPN_ACTIVE = RPMGetBoolPref("browser.ipProtection.userEnabled", false)`, and that pref is on the about:neterror
allow-list in `toolkit/modules/RemotePageAccessManager.sys.mjs:46-53`. `net-error-card.mjs:98-102` passes it in.
For Sadim to show this variant for its own handler, a patch has to point `VPN_ACTIVE` at a Sadim pref and add that
pref to the allow-list; setting Mozilla's `userEnabled` would also wake IP Protection code such as
`IPPAutoRestore.sys.mjs:22,63`. Captured in section 11.

## 4. Brave VPN

Partnership and price: "Brave VPN is powered by Guardian", "offered via a partnership with Guardian"; "$9.99/month or
$99.99/year. Each subscription comes with a 7-day free trial"; up to 10 devices; "Killswitch (always enabled on
Windows; toggle-able on iOS)"; it protects "every app on your device (even outside of Brave)", so it is OS-level.
https://brave.com/firewall-vpn/ . Guardian's page: "Brave Firewall + VPN powered by Guardian".
https://guardianapp.com/company/partners/brave/ . This Guardian (guardianapp.com) is a separate company from
Mozilla's Guardian service in section 3.

Linux: "Brave Firewall + VPN is available on Android, Windows, iOS, and macOS (support for Linux is coming soon)."
(brave.com/firewall-vpn). The source agrees. In brave-core at commit `b742219032368207cbdb3bb627170bcb42b06a4e`
(2026-12-10), `components/brave_vpn/common/buildflags/buildflags.gni:11-22` sets `enable_brave_vpn_v1` and
`enable_brave_vpn_v2` to `(is_win || is_android || is_mac || is_ios)`, so Brave VPN is not compiled on Linux; line 29
limits WireGuard to `(is_mac || is_win)` (its comment at line 28 still names Windows alone); line 34 lists `is_linux`
for `enable_brave_vpn_v2_apps` but ANDs it with `enable_brave_vpn_v2`, which is false on Linux. Capture: Brave
1.101.63 for Linux has no VPN setting (section 11).

What `components/brave_vpn` does (https://github.com/brave/brave-core/tree/master/components/brave_vpn):
`browser/connection/` holds `brave_vpn_connection_manager`, region data (`brave_vpn_region_data_manager`), a `wireguard/`
implementation (credentials, mac) and an `ikev2/` implementation that drives the OS VPN
(`system_vpn_connection_api_impl_base`, `win/`, `mac/`). `common/brave_vpn_utils.cc:107-122` turns WireGuard on from the local-state pref, gated
on macOS by `kBraveVPNEnableWireguardForOSX`; `124-133` defaults Windows to WireGuard when
`kBraveVPNUseWireguardService` is on. It configures the operating system's VPN; it is not a browser proxy. Licence:
the files carry the MPL-2.0 header (buildflags.gni lines 1-4).

## 5. Opera's free browser VPN

What it is. Opera's help: "With VPN, you connect to websites via a VPN (virtual private network) server"; a badge in
the address bar shows the switch, data transferred, virtual location and virtual IP; "VPN is a free service, and the
amount of data you are allowed to transfer is unlimited." https://help.opera.com/en/latest/security-and-privacy/ . It
covers the browser's traffic; device-wide cover is the paid VPN Pro ("VPN Pro is an upgrade that expands that
protection across the entire device"). Platforms: "desktop (Windows, macOS, Linux) and mobile (iOS and Android)".
Locations: "the U.S., Singapore, and the Netherlands", hubs in "Ashburn", "Amsterdam" and "Singapore".
https://www.opera.com/features/free-vpn

Observed (section 11): with the VPN on, Opera 142 held a TLS connection to 77.111.246.55:443 and showed the same
address as its virtual IP, so the browser talks to an HTTPS proxy. ipinfo.io places that address in Ashburn, Virginia,
in "AS205016 HERN Labs AB" (https://ipinfo.io/77.111.246.55/json); RIPE names the network HERNLABS, SE
(https://rdap.db.ripe.net/ip/77.111.246.55). The link between HERN Labs AB and Opera: UNVERIFIED.

Logs. Opera's privacy statement (last updated 2026-11-16): "Our free, built-in browser VPN is a no-log service. This
means we do not log any personal data, or any other data, related to your browsing and originating network address on
our servers while you use the VPN." VPN Pro "is provided by a third-party service provider which owns, operates, and
maintains the infrastructure". https://www.opera.com/legal/privacy . The free VPN page cites audits by Deloitte and
Cure53 (links on https://www.opera.com/features/free-vpn).

Terms. The terms of service (last updated 2026-11-24) say, in full on the VPN: "Through Opera's browser you may have
access to a virtual private network ("VPN"). Consistent with other provisions of these General Terms, you agree not to
use the VPN service in a manner that violates applicable law or otherwise infringes any third party's rights. Opera
does not guarantee that VPN service will always be available. The VPN feature is not an end-to-end service and it
does not guarantee that any transmissions of information made while using VPN will be secure. Note that certain
websites may not be accessible while using VPN." https://www.opera.com/legal/terms . They say nothing about
third-party clients or bundling. The EULA for Opera for Computers (last updated 2020-10-16) grants "a personal,
limited, non-exclusive, non-transferable, non-sublicensable license" and says: "you may not copy, decompile, reverse
engineer, disassemble, attempt to derive the source code of, modify, or create derivative works of the Software ...
You may not separate the component programs of the Software for use on different computers or sublicense, lease, rent,
loan, or distribute the Software to any third party." https://legal.opera.com/eula/computers/ . No clause grants
access to the VPN service from another client; reaching it from Sadim would need Opera's written agreement.

VPN Pro price: "Secure up to six Android and Desktop devices with enhanced privacy for just $3.33 per month", "48
available locations" (plan length behind that price: UNVERIFIED). https://www.opera.com/features/vpn-pro . It "runs on
the open-source, battery-efficient Lightway protocol" (free-vpn page).

## 6. Microsoft Edge Secure Network

- Provider: "Microsoft Edge Secure Network is a service provided in partnership with Cloudflare." Cloudflare sees "your
  source IP, the destination IP address (website)" and deletes them "within 25 hours"; "Your Microsoft account
  identity is never shared with the service provider (Cloudflare)".
  https://support.microsoft.com/en-us/topic/use-the-microsoft-edge-secure-network-to-protect-your-browsing-885472e2-7847-4d89-befb-c80d3dda6318
- Free data: "Users signed in to Microsoft Edge with a personal Microsoft account receive a monthly allowance of 5 GB
  for Secure Network. Data usage resets each month."
  https://www.microsoft.com/en-us/edge/features/edge-secure-network-vpn?form=MT0160
- Account: a personal Microsoft account is required (same page and support article).
- Availability: "Edge Secure Network may not be available in all regions, on all browser versions, or on managed
  devices"; "not available for managed devices at this time" (same page). The list of regions: UNVERIFIED.
- Modes: Optimized (open Wi-Fi and unsecured connections; "Streaming and video content are excluded from the VPN"),
  Select Sites, All Sites (feature page and support article).
- Platforms: neither page lists operating systems. Windows and macOS support, and Linux: UNVERIFIED.
- Technically a browser proxy: the support article speaks of "the secure Cloudflare proxy" and HTTP/HTTPS requests.

## 7. Other browsers, and free VPN terms

Mullvad Browser. No VPN inside: "Mullvad Browser is developed by the Tor Project. You could say that Mullvad Browser is
a Tor Browser without the Tor Network. Instead you can use the Mullvad Browser with (or without) a VPN."
https://mullvad.net/en/browser . Its own connections include "Mullvad DoH", and "Mullvad Browser is configured to use
Mullvad DoH for all DNS requests, without fallback"; the Mullvad Browser Extension can, "While using Mullvad VPN,
connect to any of our proxy (socks5) servers with one click". https://mullvad.net/en/browser/hard-facts . Mullvad's
own Firefox guide for the in-tunnel SOCKS5 at 10.64.0.1:1080 says: "To prevent DNS leaks you can enable Proxy DNS when
using SOCKS v5." https://mullvad.net/en/help/socks5-proxy

Tor Browser. Its design document (an older copy on the 2019 site) says the prefs file "sets the Firefox proxy settings
to use Tor directly as a SOCKS proxy. It sets network.proxy.socks_remote_dns, network.proxy.socks_version,
network.proxy.socks_port, and network.dns.disablePrefetch", and that WebRTC is disabled at compile time
("--disable-webrtc") with `media.peerconnection.enabled` false, and the DNS service patched "to prevent any browser or
addon DNS resolution". https://2019.www.torproject.org/projects/torbrowser/design/ (current Tor Browser behaviour:
UNVERIFIED against this old copy). In ESR 153, `network.proxy.socks_remote_dns` is for SOCKS4 and defaults false,
while `network.proxy.socks5_remote_dns` defaults true (`modules/libpref/init/StaticPrefList.yaml:15511-15523`); both
apply to the manual proxy setting, not to filters (section 9).

Vivaldi. Proton VPN is built into Vivaldi desktop since 2025-03-27
(https://vivaldi.com/blog/privacy-without-compromise-proton-vpn-is-now-built-into-vivaldi/, `datePublished`
2025-03-27). It is "a type of VPN called a "secure web proxy", meaning that it only affects the web traffic for
Vivaldi", free with a Vivaldi account, through "a partnership between Vivaldi Technologies and Proton AG". It is an
extension, and "Immediately after starting, Vivaldi will load the active tab without being able to use the VPN."
https://help.vivaldi.com/desktop/privacy/proton-vpn-for-vivaldi/

Arc and Zen. No built-in VPN found in their own documentation: UNVERIFIED (search results, for example
https://browserpedia.com/browsers/zen and https://browserpedia.com/browsers/arc). A third party, irbis.sh, shows a
waitlist page titled "Zen VPN: Built-in VPN for Zen" (https://irbis.sh/vpn/); its relation to Zen Browser:
UNVERIFIED.

Proton VPN free tier and bundling. Proton's terms (last modified 2026-11-05) list as unauthorized: "Reselling,
sublicensing, or otherwise making the Services available to any third party, except where expressly permitted under
your subscription plan or authorized in writing by the Company;" and "Having multiple free Accounts (e.g. creating bulk
signups, creating and/or operating a large number of free Accounts for a single organization or individual);"
https://proton.me/legal/terms . Vivaldi's integration exists under a partnership (above). The free plan's limits ("no
data limits") are from Proton's pricing page as indexed by search; the rendered page text did not show the FAQ:
UNVERIFIED in detail. https://protonvpn.com/pricing

Cloudflare WARP (1.1.1.1 app) free tier. Terms (last updated 2024-10-18): "You are granted a non-exclusive, personal,
revocable, non-transferable license to use the Application on the device for which it is provided and that you own or
control", and you agree "not to modify, decompile, reverse engineer, or create derivative works of the Application";
"Cloudflare may not be used to misrepresent or to act on behalf of others"; and "the Application is not designed to
hide your identity from the Internet properties you access from your device." https://www.cloudflare.com/application/terms/
. A Linux client exists (`sudo apt install cloudflare-warp`).
https://developers.cloudflare.com/warp-client/get-started/linux/ . Edge's use of Cloudflare is a Microsoft contract
(section 6), not the consumer terms.

Mullvad. Terms (last updated 2026-01-20): "You are prohibited from utilizing this service to provide a service similar
to that provided by Mullvad or other services where VPN constitutes a significant part of the service."
https://mullvad.net/en/help/terms-service

Conclusion. Every free VPN found is either the vendor's own service inside its own browser (Opera, Mozilla, Microsoft
with Cloudflare) or a named partnership (Vivaldi with Proton, Brave with Guardian, Mozilla with Mullvad). None of the
terms read grants a browser vendor the right to bundle or preconfigure the service without an agreement, and Proton,
Cloudflare and Mullvad say so in words. Sadim ships no third-party free VPN.

## 8. Per-container and per-request proxies in browsers

WebExtension `browser.proxy.onRequest` (Firefox). The listener returns a `ProxyInfo` or an array of them; "the
ProxyInfo objects after the first one represent failovers"; "By default, the request fails over to any browser-defined
proxy unless a null object or an array ending in a null object ([{ ... proxy info ...} , null]) is returned."
https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/API/proxy/onRequest . The request details carry
`cookieStoreId` ("The cookie store ID of the current context"), `incognito`, and `tabId` ("Set to -1 if the request is
not related to a tab").
https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/API/proxy/RequestDetails . `ProxyInfo.proxyDNS`:
"If true, the proxy server is used to resolve certain DNS queries (only usable with "socks4" and "socks"). Defaults to
false." `failoverTimeout`: "If the connection fails to connect the proxy server after this number of seconds, the next
proxy server in the array ... will be used."
https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/API/proxy/ProxyInfo . The IDL describes the
same number differently: "Specifies the length of time (in seconds) to ignore this proxy if this proxy fails"
(`netwerk/base/nsIProtocolProxyService.idl:143-147`). The code follows the IDL: `DisableProxy` adds `pi->mTimeout` to
the current time to get "the time when the proxy can be tried again"
(`netwerk/base/nsProtocolProxyService.cpp:1402-1424`). MDN's wording is wrong.

In source, `toolkit/components/extensions/ProxyChannelFilter.sys.mjs` registers with `registerChannelFilter(this, 0)`
(311-314), computes `cookieStoreId` from `channel.loadInfo.originAttributes` (320-352), maps `proxyDNS` to
`TRANSPARENT_PROXY_RESOLVES_HOST` for SOCKS (248-260), builds the failover chain recursively and ends it with
`defaultProxyInfo` (237-245), and defaults to `{ tabId: -1, windowId: -1 }` when the channel has no browser element
(384-387).

`browser.proxy.settings` (Firefox). A `BrowserSetting` for the browser's proxy settings; "Changing proxy settings
requires private browsing window access because proxy settings affect private and non-private windows." It is global:
one setting for all windows and containers.
https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/API/proxy/settings

Firefox chrome API. `nsIProtocolProxyService.registerChannelFilter(aFilter, aPosition)` "accepts an
nsIProtocolProxyChannelFilter, which selects proxies according to channel rather than URI"
(`netwerk/base/nsIProtocolProxyService.idl:272-282`). Filters run in position order; equal positions keep
registration order (idl 244-245; `nsProtocolProxyService.cpp:1790-1792`, `InsertElementSorted`), and each filter gets
the previous result as `defaultProxyInfo`. "After filters have been run, any disabled or disallowed proxies will be
removed from the list" (idl 247-253). The filter must call `onProxyFilterResult` exactly once, synchronously or later
(`netwerk/base/nsIProtocolProxyFilter.idl:20-30,71-90`).
`newProxyInfo(type, host, port, authHeader, isolationKey,flags, failoverTimeout, failoverProxy)` accepts `http`, `https`, `socks`, `socks4`, `direct` (idl 125-158). Flags:
`TRANSPARENT_PROXY_RESOLVES_HOST` ("the proxy is to perform name resolution itself") and `ALWAYS_TUNNEL_VIA_PROXY`
("force all requests to use an HTTP CONNECT tunnel") (`netwerk/base/nsIProxyInfo.idl:113-124`).

Failover chain and direct failover:

- `nsHttpChannel::ContinueOnStartRequest2` calls `ProxyFailover()` on `NS_ERROR_PROXY_CONNECTION_REFUSED`,
  `NS_ERROR_UNKNOWN_PROXY_HOST`, `NS_ERROR_NET_TIMEOUT` or `NS_ERROR_NET_RESET`
  (`netwerk/protocol/http/nsHttpChannel.cpp:9583-9594`).
- `ProxyFailover()` (3982-4016) asks `GetFailoverForProxy` for the next proxy. Under
  `#ifdefMOZ_PROXY_DIRECT_FAILOVER`, if there is none and `network.proxy.failover_direct` is true, a request with
  `beConservative` set gets a new `direct` proxy info: "fallback to DIRECT connections for conservative requests"
  (3994-4011).
- Build option: `option("--disable-proxy-direct-failover", help="Disable direct failover for system requests")` with
  `@depends_if`, so `MOZ_PROXY_DIRECT_FAILOVER` is defined unless that option is passed
  (`toolkit/moz.configure:1901-1917`). The pref `network.proxy.failover_direct` defaults true inside that ifdef
  (`StaticPrefList.yaml:15539-15545`). The stock ESR 153.9.0 Linux `libxul.so` contains the string
  `network.proxy.failover_direct`, consistent with the define being on in Mozilla's builds.
- `beConservative` is set by `ServiceRequest.open()` for all its requests
  (`toolkit/modules/ServiceRequest.sys.mjs:125-137`), used by Remote Settings, add-on update checks, GMP installs and telemetry (files listed by
  `grep -l ServiceRequest`).

`network.proxy.retry_failed_proxies` and `PruneProxyInfo` (`nsProtocolProxyService.cpp:2385-2490`): "Pruning of
disabled proxies works like this: If all proxies are disabled, return the full list. Otherwise, remove the disabled
proxies." The "return the full list" branch runs when all non-direct proxies are disabled and
`network.proxy.retry_failed_proxies` is true (2446-2448); otherwise every disabled proxy is removed (2449-2479), and if
nothing is left `*list` becomes null (2487), which means no proxy, a direct connection. The pref defaults true ("If
all non-direct proxies have failed, we retry all of them in case they are online now",
`StaticPrefList.yaml:15577-15582`). If it were false, a proxy that failed within its failover timeout would be pruned and the request would
go DIRECT: a leak. `network.proxy.failover_timeout` is 1800 seconds for the manual setting (`all.js:1442`).

DNS prefetch. `MaybeDisableDNSPrefetch` disables DNS prefetch in the DNS service once a non-direct proxy is returned,
unless `network.dns.prefetch_via_proxy` is set (a testing pref) (`nsProtocolProxyService.cpp:2328-2348`, called at 393
and 438; `StaticPrefList.yaml:15196`). Prefetch stays on until a proxied resolution happens, then stays off: "We lose
the prefetch optimization for the life of the dns service" (2346-2347).

Speculative connections. "proxies dont do speculative connect" (`netwerk/base/nsIOService.cpp:2148-2154`); and without
callbacks, when any proxy filter is registered, a speculative connect returns early because "this speculative
connection would likely leak a DNS lookup" (2277-2284).

WebRTC. `PeerConnectionImpl::ShouldForceProxy` (`dom/media/webrtc/jsapi/PeerConnectionImpl.cpp:4209-4247`) forces
proxy mode when `media.peerconnection.ice.proxy_only` is true, or `proxy_only_if_pbmode` in private browsing, or
`proxy_only_if_behind_proxy` and the document's channel reports `GetIsProxyUsed`. In proxy mode UDP sockets are
refused (`dom/media/webrtc/transport/nr_socket_prsock.cpp:1596-1598`) and ICE gets `NR_ICE_CTX_FLAGS_ONLY_PROXY`
(`nricectx.cpp:974-978`); TCP goes through `WebrtcTCPSocket`, which supports `http`, `https`, `masque`, `socks`,
`socks4` and `direct` proxy infos (`dom/media/webrtc/transport/ipc/WebrtcTCPSocket.cpp:255-268`). All three prefs
default false (`modules/libpref/init/all.js:303-305`). So with `proxy_only_if_behind_proxy`, a proxied page can still
use WebRTC through a TURN server over TCP or TLS, and no UDP or host candidates leave directly.

`network.proxy.allow_bypass`. `nsIHttpChannelInternal.bypassProxy` "If true, do not resolve any proxy for this
request. Intended only for use with critical infra like the updater."
(`netwerk/protocol/http/nsIHttpChannelInternal.idl:265-270`). It takes effect when `network.proxy.allow_bypass` is true
(`HttpBaseChannel.cpp:4088-4108`), and then `nsHttpChannel` skips proxy resolution, filters included
(`nsHttpChannel.cpp:7873-7882`). Default: true unless built with `--enable-proxy-bypass-protection`
(`StaticPrefList.yaml:15547-15555`, `toolkit/moz.configure:1884-1899`; Mozilla sets that option in its mingw
configs, `browser/config/mozconfigs/win64/mingwclang:28`). Remote Settings uses it: when a proxied fetch fails, it
retries once with `bypassProxy: true` unless the pref is false (`services/settings/Utils.sys.mjs:237-253`).

Chromium. `chrome.proxy` sets one configuration through a `ChromeSetting` with a scope such as `regular` or
`incognito_persistent`; the example notes "The settings apply to regular and incognito windows, as incognito windows
inherit settings from regular windows". It offers `fixed_servers` rules and `pac_script`, and no per-request listener
or per-tab choice. https://developer.chrome.com/docs/extensions/reference/api/proxy . A PAC script can choose by URL
but not by tab or profile part (UNVERIFIED beyond the page's description of PAC mode).

## 9. Leak classes and how each is handled

| Leak | What happens | How Sadim handles it | Source |
| --- | --- | --- | --- |
| DNS, proxied channels | Without `TRANSPARENT_PROXY_RESOLVES_HOST`, Firefox resolves the host itself before a SOCKS connect | Every proxy info Sadim builds for SOCKS5 sets `TRANSPARENT_PROXY_RESOLVES_HOST` (SOCKS5h); HTTP/HTTPS proxies resolve via CONNECT | `nsIProxyInfo.idl:113-118`; `ProxyChannelFilter.sys.mjs:248-260` |
| DNS, global | `network.proxy.socks5_remote_dns` (default true) blocks other DNS lookups just for the manual proxy setting (`network.proxy.type` 1) | A filter gets no global DNS block. Proxied channels never resolve locally (SOCKS5h, CONNECT). Firefox itself turns DNS prefetch off for the whole process after the first proxied channel, unless `network.dns.prefetch_via_proxy` is true, which Sadim leaves false. Lookups for requests outside every scope still use the system or DoH resolver, by design | `netwerk/dns/DNSServiceBase.cpp:65-86`; `StaticPrefList.yaml:15511-15523`; `nsProtocolProxyService.cpp:2328-2348` |
| DNS inside wireproxy | wireproxy uses the system resolver when the WireGuard config has no `DNS =` line | Sadim refuses a `.conf` without `DNS` (error `no-dns`); the leak was reproduced, section 13 | wireproxy `wireguard.go:110` (`SystemDNS: len(setting.DNS) == 0`), `routine.go:69-73`, commit `e00074911d2e8b23bac6b74703fa1a2b522cff2b`, https://github.com/windtf/wireproxy |
| DoH (TRR) channels | TRR service channels are not proxied in IP Protection, to avoid a circular dependency | Same in Sadim: the DoH server sees the user's IP and the names looked up for non-proxied traffic; proxied channels resolve at the proxy | `IPPChannelFilter.sys.mjs:365-373` |
| WebRTC | ICE can use UDP and host candidates outside the proxy | `media.peerconnection.ice.proxy_only_if_behind_proxy` true; UDP refused, TURN over TCP/TLS through the proxy | section 8 |
| IPv6 | A SOCKS5 request can carry a domain name (X'03') or IPv6 address (X'04'); with remote DNS the browser sends names | IPv6 reachability depends on the tunnel: wireproxy's `ResolveStrategy = auto` prefers AAAA when the WireGuard interface has IPv6. Traffic sent to the proxy cannot fall back to the host's IPv6 route | RFC 1928 lines 212-213, https://www.rfc-editor.org/rfc/rfc1928.txt ; wireproxy README, `[Resolve]` |
| Speculative connections, DNS prefetch | Prefetch runs until a proxied resolution happens; speculative connects skip when a proxy or filter is present | Prefetch: Firefox's own `MaybeDisableDNSPrefetch` (row above). Speculative connects: Sadim sets `network.http.speculative-parallel-limit` 0 and turns off the address bar's and history's speculative connects while any window rule exists, because a speculative connect has no window to attribute; they come back when the last window rule goes | `nsProtocolProxyService.cpp:2328-2348`; `nsIOService.cpp:2148-2154,2277-2284` |
| Service workers | Requests from a service worker have no tab (`tabId -1`), so tab-based rules (Multi-Account Containers) send them on the default route | Profile, private and container scopes use `loadInfo.originAttributes` (`privateBrowsingId`, `userContextId`), which a worker's requests carry (expected; not tested). Per-window scope cannot attribute them, and they follow the private, container or profile rule: a known gap | `assignManager.js:208-210`; `ProxyChannelFilter.sys.mjs:384-387` |
| Captive portal detection | Detection to `captivedetect.canonicalURL` fails through a proxy behind a portal | Not excluded in Sadim: in profile scope the check goes through the VPN. Behind a portal the VPN cannot connect, pages show the VPN error, and the user sets the rule to Off to log in. Excluding the check like IP Protection is a follow-up `[CONFIRM]` | `IPPChannelFilter.sys.mjs:61-64`; `all.js:3279`; `firefox.js:1378` |
| System requests | Remote Settings retries with `bypassProxy`; conservative requests fail over to DIRECT when the chain is exhausted | Locked in `settings/prefs.js`: `network.proxy.allow_bypass` false, `network.proxy.failover_direct` false, `network.proxy.retry_failed_proxies` true. System channels follow the profile rule. Under window and container scopes they have neither and follow the profile rule, often direct; that includes favicon fetches by the parent process and OCSP: a known gap | section 8 |
| Startup | Requests before the filter is ready go direct; Vivaldi documents this for its extension VPN | The filter registers at `browser-before-ui-startup`, before a window restores a tab. Every request waits until `sadim-vpn.json` is read, and a request in a scope whose connection is connecting waits up to 15 seconds; anything still waiting then is blocked, not sent direct | `IPPEarlyStartupFilter.sys.mjs:19-21`; Vivaldi help page |
| Other filters | A later filter (an add-on's `proxy.onRequest` at position 0) can replace the proxy with direct | Sadim's filter registers at position 0xffff, so it runs after every add-on filter and its answer wins | `nsIProtocolProxyService.idl:244-245`; `nsProtocolProxyService.cpp:1790-1792` |
| Plain HTTP to an HTTP proxy | `http://` requests to a plain HTTP proxy cross the network in clear text | The connection dialog says so under the HTTP choice. Firefox sends `Proxy-Authorization` only to HTTPS (and MASQUE) proxies (`nsHttpChannelAuthProvider.cpp`, around line 1600), so Sadim refuses a user name and password on an HTTP proxy (error `http-credentials`) instead of failing later | `nsIProtocolProxyService.idl:125-131` |

## 10. What a Saqr-run VPN would cost later

Everything in this section is an **estimate**. Prices were read on 2026-12-10.

Assumption: one active user of a browser VPN moves **20 GB a month**. Basis: Mozilla sizes its free browser VPN
at 50 GB a month (`browser.ipProtection.bandwidth.maxInGb` 50, `firefox.js:3589`) and Microsoft at 5 GB; 20 GB is
between them. So 1,000 users move about 20 TB a month, 10,000 about 200 TB, 100,000 about 2,000 TB.

Hosting prices:

- Hetzner Cloud: "Regular Performance" from "EUR 5.49 per month, excl. VAT", "Cost-Optimized" from EUR 5.99 ("Currently
  not available"), dedicated vCPU from EUR 36.99 (https://www.hetzner.com/cloud/). Included traffic: CX and CPX "20 TB
  for EU", CPX "1-5 TB for US locations"; overage "EUR 1 ($1.20)/TB" (https://docs.hetzner.com/robot/general/traffic/).
- OVHcloud VPS: VPS-1 "From $4.54 /month", 2 vCores, "Unlimited traffic", "500 Mbps public bandwidth"; VPS-2 $8.50 at
  1 Gbps; VPS-3 $12.32 at 2 Gbps; in Mumbai, Singapore and Sydney a quota applies, then "capped at 10 Mbps"
  (https://www.ovhcloud.com/en/vps/, rendered; the page shows US-region prices). Fair-use limits on "unlimited":
  UNVERIFIED.
- Vultr: compute "Starting at $2.50 /mo" (https://www.vultr.com/pricing/, rendered); "2 TB of free outbound data
  transfer every month" per customer plus each plan's transfer, overage "$0.01 per GB"
  (https://blogs.vultr.com/Vultr-Announces-Reduced-Bandwidth-Pricing-2-Tb-Of-Free-Monthly-Egress-Free-Ingress-And-Global-Pooling ,
  https://docs.vultr.com/support/platform/billing/what-is-the-bandwidth-overage-rate). Per-plan included transfer:
  UNVERIFIED (not shown in the rendered text).

Mullvad-backed or reseller option. Mullvad costs EUR 5 a month with no discount for longer terms
(https://mullvad.net/en/pricing); WireGuard configs come from a generator after logging in with the account number
(https://mullvad.net/en/help/wireguard-and-mullvad-vpn). Mullvad's resellers sell vouchers to end users, and its
partners (Mozilla, Tailscale, Obscura) have agreements (https://mullvad.net/en/help/partnerships-and-resellers); no
public partner API was found (UNVERIFIED). The terms forbid using the service "to provide a service similar to that
provided by Mullvad" (section 7), so a Mullvad-backed Saqr VPN needs a partnership; its price: UNVERIFIED. Retail is
the ceiling: EUR 5 per user per month.

Mozilla's Guardian. No offer of Guardian or IP Protection passes to other browsers was found; the client expects a
Mozilla account token (section 3). Available to third parties: UNVERIFIED (assume no).

| Users (20 GB each) | Traffic | Hetzner EU (estimate) | OVH VPS (estimate) | Vultr (estimate) | Mullvad retail (estimate) |
| --- | --- | --- | --- | --- | --- |
| 1,000 | 20 TB | 3 x CPX at EUR 5.49 in 3 locations = EUR 16.47, traffic included | 2 x VPS-1 = $9.08 | ~18 TB over the free pool x $10/TB = ~$180, plus instances | EUR 5,000 |
| 10,000 | 200 TB | 10 x CPX = EUR 54.90, traffic included | 4 x VPS-2 = $34.00 | ~198 TB x $10 = ~$1,980, plus instances | EUR 50,000 |
| 100,000 | 2,000 TB | 100 x CPX = EUR 549, or 10 servers plus 1,800 TB at EUR 1 = EUR 1,855 | 25 x VPS-3 = $308 (capacity per VPS UNVERIFIED) | ~$19,980, plus instances | EUR 500,000 |

Server counts assume each Hetzner CPX moves its 20 TB allowance and each OVH VPS about half its link speed over a
month; neither is measured. US and Asia locations cost more on Hetzner (1 to 5 TB included).

Costs the table leaves out (estimate, no prices found): an account and payment system; at least one person on call
for outages; an abuse desk for complaints that name Saqr's exit IPs (copyright notices, fraud reports, police
requests); legal review per country of exit and of users (Mozilla VPN and IP Protection both exclude many countries,
section 2 and 3); and IP reputation work when sites block the exits. These costs, not bandwidth, dominate at small
scale. Whether Hetzner, OVH or Vultr accept VPN exit traffic under their acceptable use policies: UNVERIFIED.

## 11. Hands-on captures on Linux

Setup: Xvfb on display :72 at 1440x900x24 in this repository's sandbox (Ubuntu, no GPU), captures with ImageMagick
`import -window root`, cropped with Pillow. About 25 minutes in total.

a. Stock Firefox ESR 153.9.0 (`firefox-153.9.0esr.tar.xz` from
https://archive.mozilla.org/pub/firefox/releases/153.9.0esr/linux-x86_64/en-US/), fresh profile `/tmp/esrprof`,
`-no-remote`. `libgtk-3-0t64` had to be installed beforehand. With `user_pref("browser.ipProtection.enabled", true)` alone,
the toolbar showed a "VPN" button on the opening start.

- Panel, signed out: "VPN BETA", "Try Firefox's built-in VPN", "Get started", terms and privacy links.
  `img/firefox-esr-vpn-panel-en-2026-12-10.png`
- Settings, search "VPN": a "Built-in VPN" section in Privacy and security ("Get extra privacy by hiding your location
  while browsing") with a "Try Firefox's built-in VPN" card. `img/firefox-esr-settings-vpn-en-2026-12-10.png`
- Dead proxy (`network.proxy.type` 1, SOCKS5 127.0.0.1:9, nothing listening; `https://example.com`): "The proxy server
  is refusing connections", "Contact your network administrator to make sure the proxy server is working", Try Again.
  The page did not load directly: no fallback. `img/firefox-esr-proxy-error-en-2026-12-10.png`
- Same, after setting `browser.ipProtection.userEnabled` true in about:config and reloading: the `vpnFailure` variant,
  "Couldn't connect to VPN", "Try again in a few minutes.", Try Again, with a different illustration.
  `img/firefox-esr-vpn-error-en-2026-12-10.png`
- Arabic: `ar.xpi` from https://archive.mozilla.org/pub/firefox/releases/153.9.0esr/linux-x86_64/xpi/ copied to
  `extensions/langpack-ar@firefox.mozilla.org.xpi`, `intl.locale.requested` "ar", `extensions.autoDisableScopes` 0,
  `xpinstall.signatures.required` true. The language pack registered as active and signed (`signedState` 2) on the
  next start and the interface switched to Arabic on the start after that. The error page reads «تعذّر الاتصال
  بشبكة VPN» and «حاول مرة أخرى بعد بضع دقائق.» `img/firefox-esr-vpn-error-ar-2026-12-10.png`
- Arabic panel: the frame is mirrored; one line stays English, "Choose from several locations or let Firefox pick the
  fastest one", because `unauthenticated-choose-location-message-1`
  (`browser/locales/en-US/browser/ipProtection.ftl:82`) is missing from the ESR 153.9.0 Arabic pack's `ipProtection.ftl`; the button label "VPN"
  stays Latin. `img/firefox-esr-vpn-panel-ar-2026-12-10.png`
- Not done: the Arabic Settings section, and the signed-in panel (no Mozilla account used).

b. Opera 142.0.6098.32 for Linux, `opera-stable_142.0.6098.32_amd64.deb` from https://deb.opera.com/opera-stable/
(sha256 `1b92b2e3...e9ff7d5` matched the repository's `Packages` index). The opening start aborted with "Settings
schema 'org.gnome.desktop.background' is not installed"; it ran after installing `gsettings-desktop-schemas`.

- Settings, search "VPN": "Enable VPN" off by default; once on, "Connect to VPN when starting browser" off, "Enable
  default search engines by bypassing VPN" on, "Enable intranet sites by bypassing VPN" off, and "Manage additional
  VPN bypass rules". `img/opera-settings-vpn-en-2026-12-10.png`
- The VPN worked in the sandbox: a purple "VPN" badge in the address bar on `example.com`; the popup reads "Protected",
  "Your browsing is secured", "Optimal location", 77.111.246.55. `img/opera-vpn-popup-en-2026-12-10.png`
- `ss -tnp` showed Opera connected to 77.111.246.55:443 (section 5 for the address owner).

c. Brave 1.101.63 for Linux from Brave's apt repository (keyring and source line as on https://brave.com/linux/). No
VPN button by the address bar; `brave://settings/?search=VPN` shows "No search results found".
`img/brave-settings-vpn-search-en-2026-12-10.png`

## 12. What Sadim does and why

This is what the first version (`vpn/`, patches 0070 to 0072) does. Items marked `[CONFIRM]` wait for the owner.

1. Bring your own server, no bundled service. The user imports their own WireGuard `.conf` or enters their own
   SOCKS5, HTTP or HTTPS proxy. Sadim ships no third-party free VPN: none of the terms read allows it without a
   partnership (section 7), and Saqr Tech runs no servers and has no budget (section 10). The interface names no
   VPN product.
2. WireGuard through wireproxy. wireproxy is "a completely userspace application that connects to a wireguard peer,
   and exposes a socks5/http proxy" (ISC licence, release v1.1.3 of 2026-07-16 with Linux and Windows builds,
   https://github.com/windtf/wireproxy , which github.com/whyvl/wireproxy now redirects to; 5,947 stars and last push
   2026-11-16 on 2026-12-10). It needs no administrator rights and no system driver, which a browser cannot ask for.
   `scripts/apply.sh` downloads the release archive for the build's platform and refuses it unless its sha256 matches
   `vpn/wireproxy.json`; the build installs it next to the browser as `sadim-wireproxy`. Sadim starts one bridge per
   WireGuard connection in use, bound to 127.0.0.1 on a free port with a random 24-character user name and
   32-character password, and talks SOCKS5 to it (its HTTP proxy supports CONNECT only, README). The bridge's file
   holds the private key: it is written to `<profile>/sadim-vpn/` (mode 0700, the file 0600 outside Windows) and
   deleted as soon as the port answers. Sadim waits for the port rather than wireproxy's `/readyz`, which needs a
   second listener. wireproxy confines itself with landlock on Linux and pledge on OpenBSD
   (`cmd/wireproxy/main.go` in v1.1.3).
3. Secrets. `sadim-vpn.json` in the profile holds names, servers and rules. Private keys and proxy passwords are
   encrypted with OSKeyStore, the OS key store Firefox uses for saved card numbers, and decrypted only to start a
   connection.
4. A channel filter in chrome code, not a WebExtension. The handler starts and stops the bridge process, reads
   container (`userContextId`) and private (`privateBrowsingId`) attribution from `loadInfo.originAttributes` and the
   window from the load's top browsing context, and registers before any window opens. A WebExtension cannot spawn a
   process without native messaging and sees `tabId -1` for tabless requests (section 2). The filter follows
   `IPPChannelFilter`: it holds channels until a connection is ready, never answers `direct` for a channel in a VPN
   scope, and registers at position 0xffff so add-on filters cannot undo it (section 8).
5. Scopes and precedence. A window rule wins over a container rule, which wins over the private-windows rule, which
   wins over the profile rule. A rule is a connection or "off". Window rules last for the session; the others are
   saved. Loopback, private and link-local addresses, `.local` names and DNS-over-HTTPS channels never use the VPN.
   Connections are not shared between two proxies because each connection has its own proxy host and port.
6. Kill switch, always on while a rule names a connection. A failed or connecting connection answers with a
   loopback SOCKS5 port that refuses connections, so nothing in its scope leaves directly. Document loads show
   Firefox's VPN error page ("Couldn't connect to VPN", `fp-neterror-vpn-error-*`, reworded in `l10n/` to name no
   product), which Firefox shows only for IP Protection; patch 0071 also shows it while `sadim.vpn.active` is true.
   Its Try Again is a reconnect: a document load in a failed scope starts a new attempt and waits for it. Three
   prefs are locked in `settings/prefs.js` so Firefox cannot go around the proxy: `network.proxy.retry_failed_proxies`
   true, `network.proxy.failover_direct` false and `network.proxy.allow_bypass` false (section 8). Settings states the
   kill switch but has no switch to turn it off; a user who wants their own network sets the scope's rule to Off.
7. Exit check. After connecting, and every five minutes while connected, Sadim loads
   `https://www.cloudflare.com/cdn-cgi/trace` through the connection and shows the exit's country in the panel. For
   WireGuard this is also the liveness check: a handshake failure shows no error at the SOCKS layer until a request
   fails. Cloudflare sees one request per check, and Settings names it. Settings can hide the country; WireGuard
   connections still load the page to confirm the tunnel, proxies then skip it. The address is the pref
   `sadim.vpn.exitCheck.url`. `[CONFIRM]` the endpoint.
8. WebRTC. `media.peerconnection.ice.proxy_only_if_behind_proxy` true: pages loaded through a proxy use WebRTC only
   through TURN over TCP or TLS, or not at all (`PeerConnectionImpl::ShouldForceProxy`).
9. Interface. A toolbar button (`sadim-vpn-button`) with four looks: off, connecting, on and failed. It is placed in
   the toolbar the first time a connection is added (`sadim.vpn.buttonPlaced`) `[CONFIRM]`. Its panel shows the
   status of the current tab's connection, its exit country and Reconnect, then a scope picker (this window, this
   container, private windows, this profile) and the rule for that scope. Settings has a "VPN" section: the
   connections list (add WireGuard file, add proxy, edit, remove), the profile, private-windows and container rules,
   and the kill switch and exit check. Strings are in English and Arabic (`vpn/locales/`), icons are Saqr Icons
   (`scripts/sync-vpn-icons.mjs`).
10. Known gaps. Under window and container scopes, requests without a window or container (service workers in a
    per-window scope, favicons fetched by the parent process, OCSP) follow the next rule down, often direct. DoH
    channels bypass the proxy as in IP Protection. The captive portal check is not excluded (section 9). If Sadim
    crashes, its bridges keep running until the user signs out, with no browser traffic through them. An HTTP proxy
    cannot take a user name and password (section 9). Partial `AllowedIPs` in a WireGuard file make every other
    address fail in that scope; the dialog warns.

## 13. Hands-on tests of the WireGuard bridge

Setup on 2026-12-10, in this repository's sandbox (Ubuntu 24.04, kernel WireGuard module, no IPv6): a WireGuard server
in a network namespace (`wgsrv`, veth 172.31.99.1/2, `wg0` 10.66.0.1/24, port 51820, NAT to the host's network), a
client file in the form a provider hands out, and wireproxy v1.1.3 (the pinned Linux build, sha256 checked) started
with the configuration Sadim's `renderWireproxy` writes (`vpn/SadimVPNConfig.sys.mjs`). Traffic watched with tcpdump
on the host interface and on the veth pair.

- Tunnel. `curl --socks5-hostname` with the random user name and password returned HTTP 200 through the tunnel, and
  `wg show` in the namespace reported a fresh handshake. Without credentials the SOCKS5 handshake was refused.
- DNS with `DNS = 1.1.1.1` in the file. The only DNS query on the wire went from the tunnel's address inside the
  namespace to 1.1.1.1; nothing reached the host's resolver (127.0.0.53) or left the host interface directly.
- DNS without a `DNS` line. wireproxy asked the host's resolver (127.0.0.53), which sent the query to 8.8.8.8 from the
  host interface: the name left outside the tunnel. Sadim refuses such a file with the error `no-dns`
  (`tests/vpn/config.test.mjs`).
- Logging. With `--silent`, wireproxy still writes "Resolving address for <host>" to standard error for every name.
  Sadim reads its output so the pipe never fills, never writes it anywhere, and keeps the last 2,000 characters only
  to log a failed start.
- Not tested here: a second exit address (the test server NATs through the same host, so the exit IP equals the
  host's), Windows, and anything inside the browser. The browser's behaviour (kill switch, panel, Settings, error
  page, DNS of a real page load) is tested on the CI build and recorded in the pull request.

## 14. Upkeep per Firefox rebase

- Patch 0070 adds the component to `browser/components/moz.build`, three categories to
  `BrowserComponents.manifest` and two files to `package-manifest.in`; all three files change often upstream, but the
  hunks are one line each.
- Patch 0071 touches `NetErrorHelpers`'s VPN check and `RemotePageAccessManager`'s allow-list: re-read IP
  Protection's error-page logic on each rebase, since Sadim reuses its strings and page.
- Patch 0072 adds the pane to Settings' `CONFIG_PANES` and a nav button to `preferences.xhtml`; Firefox is moving
  Settings to config-driven panes, so this is the likeliest patch to break.
- The channel filter uses only `nsIProtocolProxyService` and `nsIProxyInfo`, which have been stable for years; the
  three locked prefs must still exist (`scripts/apply.sh` does not check pref names; `scripts/check-prefs.py` from
  the security audit does).
- wireproxy: watch https://github.com/windtf/wireproxy/releases ; a new release means a new sha256 pair in
  `vpn/wireproxy.json`. Its third-party notices (wireguard-go, gVisor, golang.org/x packages, go-socks5) are not yet
  shipped with the binary `[CONFIRM]`.
