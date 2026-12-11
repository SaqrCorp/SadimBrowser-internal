# Private window with Tor: research and design

What Sadim's "Private window with Tor" is, what it follows, what it does not do, and how it was measured. Sources
were read on 2026-12-10. Brave is cited at brave-core commit `b742219` (BC, `https://github.com/brave/brave-core/blob/b742219032368207cbdb3bb627170bcb42b06a4e/`)
and Tor Browser at branch `tor-browser-153.9.0esr-16.0-1` (TB, `https://gitlab.torproject.org/tpo/applications/tor-browser/-/blob/tor-browser-153.9.0esr-16.0-1/`).
**UNVERIFIED** marks a claim not confirmed on a page that was opened. This file may name other products; Sadim's
interface and public copy do not.

Contents: 1. What it is. 2. What others do. 3. Sadim's design. 4. Preferences. 5. tor, bridges and circuits.
6. Onion sites. 7. Leak test and numbers. 8. What it does not do. 9. Open decisions.

## 1. What it is

A window, opened from the File menu, the main menu, Settings or Alt+Shift+N (Cmd+Option+N on macOS), whose pages
reach sites only through the Tor network, with the bundled tor. It keeps nothing after it closes, isolates each site
on its own Tor circuit, opens onion sites, offers bridges for networks that block Tor, and shows when a site has an
onion address. It is a private window that uses Tor, not a Tor browser: section 8 says what that means.

## 2. What others do

### 2.1 Brave, "Private window with Tor"

- tor is downloaded on first use as a component and kept afterwards; pluggable transports are a second component
  registered only when bridges are on (BC `components/tor/brave_tor_client_updater.cc#L103-L107`,
  `components/tor/tor_profile_service_impl.cc#L305-L330`). Brave's packager pins tor 0.4.9.17 with a SHA-512
  (https://github.com/brave/brave-core-crx-packager/blob/master/scripts/packageTorClient.js#L21-L55).
- A sandboxed utility process starts tor with `--ignore-missing-torrc -f <torrc> --defaults-torrc <torrc>
  --DataDirectory --__OwningControllerProcess <pid>`, then sends `TAKEOWNERSHIP` and `RESETCONF
  __OwningControllerProcess` (BC `components/services/tor/tor_launcher_impl.cc#L74-L106`,
  `components/tor/tor_control.cc#L191-L217`).
- The window is an off-the-record profile in the same browser process with one SOCKS5 proxy and no bypass rules
  (BC `browser/tor/tor_profile_manager.cc#L237-L289`, `net/proxy_resolution/proxy_config_service_tor.cc#L266-L272`).
- Per-site circuits: the SOCKS user name is the top frame's registrable domain, the password a random nonce that
  expires after about ten minutes (`proxy_config_service_tor.cc#L116-L127`, `#L200-L236`, `#L297-L299`).
- Navigation waits until tor is connected (BC `components/tor/tor_navigation_throttle.cc#L59-L73`); `.onion` resolves
  only in Tor profiles (BC `browser/brave_content_browser_client.cc#L1512-L1517`).
- Onion-Location is read from the response header in a navigation throttle, with the Tor Project's conditions; a
  `.onion` typed in a normal window is blocked with an "Open in Tor" button
  (BC `components/tor/onion_location_navigation_throttle.cc#L60-L124`).
- Shortcut: Alt+Shift+N; Cmd+Option+N on macOS (BC `chromium_src/chrome/browser/ui/accelerator_table.cc#L26-L60`).
- Bridges: built-in obfs4, Snowflake or meek, bridges from torproject.org (Moat, with a captcha), or the user's own,
  in Settings (BC `browser/resources/settings/brave_tor_page/brave_tor_subpage.html#L46-L102`).
- Brave's own caveat: "Private Windows with Tor Connectivity in Brave are just regular private windows that use Tor
  as a proxy. Brave does NOT implement most of the privacy protections from Tor Browser"
  (https://support.brave.app/api/v2/help_center/en-us/articles/360018121491.json).

### 2.2 Tor Browser

- The design document's requirements: proxy obedience, state separation, disk avoidance, cross-origin identifier
  and fingerprinting unlinkability (https://2019.www.torproject.org/projects/torbrowser/design/, a 2018 draft).
- The Tor Project: "We strongly recommend against using Tor in any browser other than Tor Browser", because other
  browsers can reveal "your real IP address, through DNS leaks or WebRTC" and "operating system details, fonts, and
  plugins" (https://support.torproject.org/tor-browser/security/using-tor-with-other-browsers/).
- Network preferences: TB `browser/app/profile/000-tor-browser.js` and `001-base-profile.js` (section 4 lists the
  ones Sadim takes). The build also sets `--enable-proxy-bypass-protection` and `--disable-proxy-direct-failover`
  (TB `browser/config/mozconfigs/base-browser#L29-L31`); both options exist in ESR 153's `toolkit/moz.configure`.
- Circuit isolation: a proxy channel filter sets the SOCKS user name to the first-party domain and the password to
  per-domain and per-container nonces (TB `toolkit/components/tor-launcher/TorDomainIsolator.sys.mjs#L320-L453`).
- Onion-Location: the header and the `<meta http-equiv>` form, read in C++ in the content process
  (TB `dom/base/Document.cpp#L7348-L7494`), shown through a window actor (`OnionLocationChild.sys.mjs`).
- tor's licence: 3-clause BSD, but a tor built with `--enable-gpl` (for the onion-service proof of work, which uses
  LGPL-3 code) is GPL; Tor Browser's tor is built that way (tor `configure.ac#L56-L63`;
  https://gitlab.torproject.org/tpo/applications/tor-browser-build/-/raw/main/projects/tor/build#L64-L69).
  The expert bundle Sadim ships prints "This build of Tor is covered by the GNU General Public License".

## 3. Sadim's design

**A second Sadim process on its own profile.** Firefox has one set of network preferences per process; private
windows share the proxy, DNS cache and connection pool with normal windows. Running the Tor window as another Sadim
process on `<main profile local folder>/tor-window/profile` means:

- No cookie, cache, history, permission, connection or add-on is shared with the user's windows.
- The proxy is a preference of that profile only; nothing in the main process can make a request through tor by
  mistake, and nothing in the Tor process can make one around it.
- It fails closed. Until tor reports its SOCKS port, the proxy points at port 9 on loopback, where nothing listens.
  When tor exits, the port goes back to 9.
- The cost: a second process tree (memory in section 7) and a second start, which the cached Gecko libraries make
  short.

The main process launches `<sadim> --profile <dir> [--new-tab <url>]`. A second open while one runs reaches the
running process through Firefox's remote service, which opens a window there. On Linux that service is D-Bus only
(verified: without a session bus the second launch hangs; with one it opens a second window). On Windows it is a
window message and was not tested **UNVERIFIED**.

Before every launch the main process writes `user.js` from `components/tor/profile/tor-window-prefs.js` plus the main
window's interface language and its resolved light or dark look (`ui.systemUsesDarkTheme`), so each launch starts
from Sadim's list whatever was changed inside the Tor window, and the frame and `about:sadim-tor` match the main
window however its theme was chosen. Web pages still see light: resistFingerprinting reports it to every site.

**Code.** `components/tor/` holds everything, copied to `browser/components/sadimtor/` by `scripts/apply.sh`:
modules, `about:sadim-tor`, the Settings group, icons and strings. Three patches register it:
`0060` (build and packaging), `0061` (menus and shortcut), `0062` (the Settings group id). Nothing runs in a content
process and no page can reach any of it: `about:sadim-tor` is a privileged page without
`URI_SAFE_FOR_UNTRUSTED_CONTENT`, there is no window actor, and it talks to the parent through ordinary chrome code
(#15's `docs/SECURITY.md` R2.1).

## 4. Preferences

`components/tor/profile/tor-window-prefs.js`, by group. Every name exists in ESR 153.9.0
(`components/tor/tests/prefs-exist.sh <source>`).

| Group | Preferences | Why |
| --- | --- | --- |
| Marks the Tor window | `sadim.tor.window.instance` | `TorStartup.sys.mjs` starts tor only in this profile |
| Every request goes through tor's SOCKS port | `network.proxy.type` 1, `socks` 127.0.0.1, `socks_port` 9 until tor answers, `socks_version` 5, `socks_remote_dns` and `socks5_remote_dns` true, `no_proxies_on` empty, `allow_hijacking_localhost`, `allow_bypass` false, `failover_direct` false, `share_proxy_settings` false | Tor Browser's proxy obedience. In ESR 153 `socks5_remote_dns` decides remote names for SOCKS5 and defaults to true; `socks_remote_dns` is for SOCKS4, set as Tor Browser does. Localhost goes to the proxy too, so a page cannot reach services on the machine |
| No name lookups outside tor, no UDP | `network.dns.disabled`, `network.trr.mode` 5, `network.http.http3.enable` false, `network.http.altsvc.enabled` false, `media.peerconnection.enabled` false, `media.navigator.enabled` false, `network.file.disable_unc_paths` | DNS and DNS over HTTPS off (tor resolves); QUIC and WebRTC are UDP, which SOCKS cannot carry; UNC paths would open SMB on Windows |
| No connection the user did not ask for | prefetch, DNS prefetch, speculative connections and pings off; captive portal and connectivity checks off; region, search suggestions, sponsored suggestions, add-on updates and metadata, GMP and EME, geolocation, Normandy, health report, Safe Browsing off | Each of these makes a request on its own; through tor it would still link activity |
| Nothing kept after the window closes | `browser.privatebrowsing.autostart`, `browser.cache.disk.enable` false, `places.history.enabled` false | Disk avoidance |
| One look for every Tor window user | `privacy.resistFingerprinting`, `.letterboxing`, `webgl.disabled` | Every Tor window reports the same user agent, UTC and a rounded window size (measured in section 7). Not the same as Tor Browser's look (section 8) |
| Onion sites | `dom.securecontext.allowlist_onions`, `network.http.referer.hideOnionSource`, `dom.security.https_only_mode` | Onion sites are secure contexts; their address never goes out in a Referer; every other site is upgraded to HTTPS (HTTPS-Only exempts onion sites by default) |
| No assistant, no first-run pages | `browser.ml.chat.enabled` false, default-browser check, welcome and milestone pages off, home `about:sadim-tor`, new tab blank | The assistant runs in the user's normal windows only; nothing opens a page the user did not ask for |

Remote Settings (blocklists and certificate revocation data) still updates in the Tor window, through tor.

## 5. tor, bridges and circuits

**The bundle.** `scripts/fetch-tor.sh` downloads the tor expert bundle of the Tor Browser release in
`components/tor/tor-bundle.txt` (16.0.4: tor 0.4.9.18, lyrebird 0.10.0, OpenSSL 3.5.10, libevent 2.1.13), checks
the Tor Browser Developers signature (primary key `EF6E286DDA85EA2A4BA7DE684E2C6E8793298290`, pinned in
`scripts/keys/tor-browser-developers.asc`) and the pinned sha256, and lays it out for `browser/tor/` in the package.
A tampered tarball fails the build. `scripts/check-tor.sh` reports a newer release; `--update` rewrites the pin.
Unpacked: Linux 10 files, 29 MB; Windows 8 files, 29 MB.

**Starting tor.** `TorProcess.sys.mjs`, in the Tor window's process only:

```
tor --defaults-torrc <empty> -f <empty> --ignore-missing-torrc --DataDirectory <tor-window/tor>
    --ClientOnly 1 --SocksPort "auto IsolateSOCKSAuth" --ControlPort auto
    --ControlPortWriteToFile <file> --CookieAuthentication 1 --CookieAuthFile <file>
    --__OwningControllerProcess <pid> --AvoidDiskWrites 1 --DormantCanceledByStartup 1 ...
```

No torrc on the machine is read. Sadim connects to the control port with the cookie, sends `TAKEOWNERSHIP` and
`RESETCONF __OwningControllerProcess`, so tor exits when that connection closes, crash included. The data folder is
kept so tor keeps its entry guards, as tor intends; the bridges choice is `tor-window/bridges.json`, shared by
Settings and `about:sadim-tor`.

**Per-site circuits.** A proxy channel filter gives every request the SOCKS user name of its tab's site (the
top-level page's scheme-less site) and a per-process random password; tor's `IsolateSOCKSAuth` builds a separate
circuit for each pair. Measured: check.torproject.org saw exit 45.141.117.244 while api.ipify.org, in the same
window a second later, saw 185.220.101.187.

**Holding loads.** Until tor is connected, a top-level load is cancelled in the parent process before any lookup and
the tab goes to `about:sadim-tor?url=<address>`, which shows progress and continues to the address when tor is
ready.

**Bridges.** None, the built-in obfs4, Snowflake or meek bridges from tor's `pt_config.json`, or up to 64 lines the
user provides (checked: transport, address, fingerprint, `key=value`; no quotes or control characters, since they go
into a quoted `SETCONF`). A change in Settings or on `about:sadim-tor` reaches a running tor at once: `SETCONF`, then
every circuit is closed and `SIGNAL NEWNYM`, so nothing keeps using the old route. Bridges from torproject.org with a
captcha are not offered **[CONFIRM]**.

## 6. Onion sites

- In the Tor window, onion sites open like any other site; the toolbar badge turns into "Onion site".
- In a normal window, a `.onion` load is cancelled before any lookup and a bar offers "Open in a Tor window".
- Onion-Location: on a top-level HTTPS response whose `Onion-Location` header is one http(s) URL with a v3 onion
  host, and the page is not itself an onion site (the Tor Project's conditions,
  https://community.torproject.org/onion-services/advanced/onion-location/), the address bar shows ".onion
  available". In a normal window it opens the onion address in a Tor window, in the Tor window it opens it in place.
  Nothing opens without a click. A setting turns the button off.
- The `<meta http-equiv="onion-location">` form is not read: that needs code in the content process, which Sadim
  does not add (R2.1). Sites that only use the meta tag get no button **[CONFIRM]**.
- Only v3 addresses (56 characters) count; v2 stopped working in 2021.

## 7. Leak test and numbers

Method, on a Linux x64 sandbox, 2026-12-10: stock Firefox ESR 153.9.0 with this change applied to its `omni.ja`
(the same files `scripts/apply.sh` and patches 0060 to 0062 put in a build) and the bundle from
`scripts/fetch-tor.sh`. Sadim ran in its own cgroup; tor was started in a second cgroup; iptables and ip6tables
counted every packet the Sadim cgroup sent, by kind. Each run: launch, wait for tor, load check.torproject.org,
example.com, api.ipify.org, www.torproject.org and DuckDuckGo's onion site, then (in two runs) switch bridges live,
kill tor, load a page, press Try again.

| Measure | Result |
| --- | --- |
| Packets from Sadim's processes to anything but loopback, IPv4 and IPv6, over seven runs | 0 |
| DNS packets from Sadim's processes | 4 to 6 per run, all lookups of the machine's own host name at the local resolver; stock ESR does the same (2 with one process). No site name was ever looked up |
| tor killed mid-session | Proxy back on port 9; the next load stayed on `about:sadim-tor`; 0 packets |
| Click to connected, first run (new tor data) | 6.1 s from the main window; 5.4 s and 22.5 s in two other cold runs |
| Connected with tor's data kept | 2.3 to 2.6 s |
| Cold start with obfs4 / Snowflake | 15.3 s / 12.4 s |
| Switch a connected window to obfs4 | 2.0 to 3.0 s, every new circuit's first hop a bridge |
| Try again after tor was killed | 4.1 s, then the held page loaded |
| A load made before tor was ready | Held on `about:sadim-tor`, then continued to the address |
| check.torproject.org | "Congratulations. This browser is configured to use Tor." in 2.1 to 4.7 s |
| DuckDuckGo onion site | 5.9 to 15 s |
| User agent, screen, time zone | `Mozilla/5.0 (X11; Linux x86_64; rv:153.0) Gecko/20100101 Firefox/153.0`, 1000 x 700 letterboxed, UTC |
| Memory | 1.2 to 1.5 GB, the sum of the resident sizes of the Tor window's processes (shared pages counted more than once) after six sites |

Repeated on 2026-12-11 on the Linux x64 build CI made from commit 1749971, with the cached-page fix below in its
`omni.ja`, one run: 0 packets to anything but loopback (IPv4 and IPv6), 6 DNS packets to the local resolver,
connected in 6.4 s, switched to obfs4 in 2.0 s, check.torproject.org in 3.2 s, DuckDuckGo's onion site in 5.4 s,
www.torproject.org showed ".onion available", 1.26 GB resident. A load held while tor was down continued to its
address 3.5 s and 5.5 s after Try again, in two runs. The first build missed ".onion available" when the page came
from the cache: Onion-Location is now also read from `http-on-examine-cached-response` and
`http-on-examine-merged-response`.

The test scripts are not in the repository: they need root, iptables and a cgroup per process tree. Windows is not
tested yet.

## 8. What it does not do

- It does not make the user look like every Tor user. It looks like other Sadim Tor windows: Sadim's fonts, its
  platform and Firefox's resist-fingerprinting values. Tor Browser bundles fonts, sets a security level and
  disables more APIs. `about:sadim-tor` says so and points people whose safety depends on it to a browser built only
  for Tor (without naming one).
- No "New identity" yet, and no per-site "New circuit" **[CONFIRM]**.
- No first-party isolation preference: private windows already partition state by top-level site (Total Cookie
  Protection), and circuits follow the same site.
- No build-time proxy bypass protection (`--enable-proxy-bypass-protection`): it would change Sadim's normal
  windows too. The preferences above cover it for the Tor window **[CONFIRM]**.
- Add-ons and the Wasl assistant from the user's other windows are not in the Tor window.
- macOS: no tor bundle yet, so the menu items are hidden there.
- The identity block shows an `http://` onion site as not secure, though the connection is end to end encrypted
  **[CONFIRM]**.

## 9. Open decisions

- Package size: tor adds 29 MB unpacked.
- tor's GPL build: the bundle's tor is GPL-3.0; Sadim must offer its source (the Tor Project's tag for the same
  version) with each release.
- Alt+Shift switches keyboard layouts on many Windows setups; Alt+Shift+N may be caught first.
- Remoting needs a D-Bus session bus on Linux; Windows not tested.
- Arabic strings need a native review; the Arabic for ".onion" carries a left-to-right mark before the dot so it
  reads correctly in a right-to-left line.
- The Onion-Location meta tag, the identity block for http onion sites, New identity, macOS: as above.
