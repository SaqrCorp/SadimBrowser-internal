# Questions that name no place are answered for the user's country

- The owner asked (2026-12-06): "latest news today", "today's matches", "election news", "weather", "current stocks",
  "currency" should default to the user's country; wider only on "internationally", "in country X", "in region X".
  Open WebUI injects no location (only opt-in `{{USER_LOCATION}}` prompt variables), so this is Wasl's own.
- Country: `ChatRequest.country` (ISO2) and `city`, set by `server/src/routes/chat.ts` from `requestCountry` /
  `requestCity` (`routes/welcome.ts`, Cloudflare `request.cf` or `cf-ipcountry`) when the app sends none. Not part
  of `requestHash`. Core falls back to the locale's region subtag, then `ZONE_COUNTRY` (`placeFor` in
  `packages/core/src/router/locality.ts`); a plain "ar" locale with UTC gives no place and nothing is assumed.
- `FACTS`: about 30 countries with Arabic name, capital, currency, stock index, league. Others: `Intl.DisplayNames`
  names only; euro countries get EUR via `EURO`.
- Prompt: `placeLines` under `# Now` in `systemPrompt.ts`; per message `localNote` via `formatNotes(text, previous,
  place)` when `localScope(text) === 'local'`; `NEWS_NOTE` points at it. `localQuery` adds the country to Wasl's own
  first search (`searchFirst` in `run.ts`).
- `localScope`: `LOCAL_TOPIC` (news, matches, elections, weather, stocks, currency, prices, holidays,
  traffic, jobs; English and Arabic dialects) minus messages that name a place (`WIDER`: world, international, Gulf,
  Europe, foreign leagues and markets; `COUNTRY_NAMES`: table names, capitals and `ALIASES` with nationality
  adjectives, matched as whole words with an optional joined و/ب/ل/ف, so "مصرف" is not Egypt; `PLACE_EN`: "in
  Paris"). Language-name adjectives ("French") are left out: "news in French" names no place.
- Prefetch (`prefetch.ts`): `rateCall(text, localCurrency)` (was a time zone); "exchange rates" alone gives USD to
  local; `weatherCall(text, homeTown)` uses the city, else the capital, when the question is local.
  `prefetchCalls(text, place, has)`; `zoneCurrency` is gone.
- Sports are not prefetched: local leagues (Egyptian, Saudi) need API-Football, whose key the owner postponed; the
  note names the league so search finds it.
