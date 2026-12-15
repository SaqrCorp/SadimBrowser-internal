# Left out: claims with no source

Claims that came up while the papers were written (2026-12-15) and were left out, because no source could be found
or the only source was a search snippet or a reported figure. Add one back only with a source in `sources.json`.

## Market

- Arabic speaker counts (335 million, 118 million).
- Any dollar size for the market.
- Google's 97.38% share of search in Egypt (reported only).
- MENA venture funding down 22%, and Egypt at about 2% of AI funding (reported only).
- IDSC's figure of 55% worried about sharing data (search snippet only).
- Brave's 80 million or more searches a day and 133.72 million monthly users (search snippet; the papers use the
  101 million of 30 September 2025 instead).

## Traction and money

- User counts for Nour and SShield.
- Any revenue, and any signed sponsor.
- Prices for SShield's paid tiers (the draft has none).
- Human-graded quality numbers: Nour's figures are one agent judge and a first-result proxy, labelled so.
- "No paid ads" as a fact about the company.

## Company and people

- The founder's legal details.
- Hiring dates and salaries (the papers give the audit's estimates only).
- Lawyer fees.
- "In practice agents merged" (pull requests merged by agents rather than the founder).
- The cooling rule in `brand/SLOTS.md`, and the count of 131 CHANGELOG rows.
- How many repositories SaqrCorp has, and SShield's GitHub stars (0).

## Products and research

- Colab's real free limits (Google does not publish them; the papers give the audit's estimate).
- The value of `RELEASES_REPO` in TWLM Playground.
- twlm50's 50.83M parameters (file path unknown), and the empty Hugging Face repository `twlm-alpha-19m`.
- Nour's feed-term risks: 22 feeds with unreviewed terms, Al Jazeera's terms, and counsel on Common Crawl.

## Costs

- The Microsoft Store fee: the launch runbook says free for individuals but asks for a re-check, so the feasibility
  study marks it unconfirmed.
- The price of an L4 GPU, or any rented GPU for training.
- The price of a larger model for Wasl Plus, and of speech services for an Egyptian voice.
- The range of Microsoft's startup credits.

Added back on 2026-12-15 with a source, for the feasibility study: Google Play ($25 once) and the Apple Developer
Program ($99 a year), from `docs/RESEARCH.md` section 4 and the vendors' pages it links; the Chrome Web Store ($5
once) and a domain ($0 the first year, then about $11.17 a year for .com), from `md-archive/LAUNCH-RUNBOOK.md`
section 7.

## Not verified for the revenue strategy and the keep-running sheet (2026-12-15)

Named in the papers as open, or left out:

- Freelance platforms (Mostaql, Khamsat, Upwork): their terms and fees were not read, and selling work through them
  waits on the owner's decision under the registration rule.
- Paymob's fee of 2.75% plus EGP 3: not read on Paymob's own site.
- The domain's renewal price and date at Namify: not recorded anywhere.
- Nour's usage and waitlist: Nour runs on its own Cloudflare account, which this session could not read.
- AWS Activate and Microsoft for Startups: eligibility for an unregistered company not confirmed.
- Whether ITIDA's Start IT needs a registered company: its page says nothing; the 2026-12-15 audit says every
  programme does.
- Whether an unpaid pilot counts as a sale for the proof gates: a question for a lawyer.
