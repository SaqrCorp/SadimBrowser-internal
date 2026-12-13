# Why answers skip the live tools, and the guards for it

- Backups answer while the notebooks are offline. Groq's free tier is 8K tokens a minute per model and a tool turn is
  about 5.5K, so the Groq backups run out and the chain falls to `backup-gpt-oss-20b` (Workers AI, `nativeTools: "no"`),
  which cannot call tools. That is why the same question sometimes gets a card and sometimes a web search.
- Prefetch (`router/prefetch.ts`) is the fix that works for every model: Wasl calls the tool before the model. It
  covers rates, weather, earthquakes and now well-known companies' shares (`stockCall`, only with `stock_quote`).
- `stock_quote` exists only with `TWELVE_DATA_API_KEY`. Without it, `liveLines.ts` tells the model to say plainly
  that live stock prices are not available, give the latest searched price with date and source, and never point to
  Settings or make a document.
- `sports` uses API-Football, then football-data.org, then OpenLigaDB (German leagues only) by which key is set
  (`FOOTBALL_DATA_TOKEN`, `API_FOOTBALL_KEY`). With neither, Chelsea and most non-German teams, and a question that
  names no league from a country OpenLigaDB lacks, are not offered the tool and go to web search (`sportsCovers`). No
  free source covers women's football.
- Models sometimes write `<card>` tags instead of a ```card fence: `cardTagsToFences` in `rich/factCard.ts` repairs
  it in `Markdown` and `richToMarkdown`. The prompt forbids a card that says nothing was found.
- The answer under a live card must not restate it. `ON_SCREEN` ends every live result; `CardEchoFilter`
  (`router/cardEcho.ts`) cuts the answer at the first heading, list, table or bold-only line, or a paragraph break past
  600 characters, in both `answer.ts` and `plan.ts` `nativeToolPass`, and breaking the loop cancels the model call.
  Questions asking for detail (table, hourly, بالتفصيل) are left whole. Do not remove this to "fix" a short answer:
  the card is the answer.
