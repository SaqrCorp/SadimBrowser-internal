# Sources for `docs/ENGINE.md`

Every source `docs/ENGINE.md` cites as `[S<n>]`, with the date it was read and what was taken from it. "Read" means
the page or PDF was fetched and the quoted text found in it on that date. "Bibliographic" means the work is cited for
its method only, from its standard reference, and no number is taken from it. "Not read" means the fetch failed; the
reason is given and any claim resting on it is marked UNVERIFIED in `docs/ENGINE.md`.

Fetches were made from a [code]smith sandbox on 2026-12-11 with a plain browser user agent or
`NourResearch/0.1 (+mailto:saqrcorp@gmail.com)`, one request at a time. Licences of code and models were read from the
GitHub and Hugging Face APIs (`license` field, model tags) on 2026-12-11, and from the licence text where the API
said `NOASSERTION` or nothing.

## Google

| # | Source | Read | What it says (as used) |
| --- | --- | --- | --- |
| S1 | Google, "How Google Search organizes information", https://www.google.com/search/howsearchworks/how-search-works/organizing-information/ | 2026-12-11 | "The Google Search index covers hundreds of billions of webpages and is well over 100,000,000 gigabytes in size." |
| S2 | Google Search Central, "A guide to Google Search ranking systems", https://developers.google.com/search/docs/appearance/ranking-systems-guide (last updated 2026-12-01) | 2026-12-11 | Named systems: BERT, crisis information, deduplication, exact match domain, freshness ("query deserves freshness"), helpful content (now in core), link analysis and PageRank ("one of our core ranking systems used when Google first launched"), local news, MUM (not used for general ranking), neural matching, original content (with canonical markup), removal-based demotion, passage ranking, RankBrain, reliable information, reviews, site diversity ("generally won't show more than two web page listings from the same site in our top results"), spam detection with SpamBrain |
| S3 | Google Search Central, "Crawl budget management for large sites", https://developers.google.com/search/docs/crawling-indexing/large-site-managing-crawl-budget | 2026-12-11 | Crawl budget per hostname is set by "crawl capacity limit and crawl demand"; demand from popularity and staleness; "not every page that is crawled will necessarily be indexed" |
| S4 | Google, "Rigorous testing", https://www.google.com/search/howsearchworks/how-search-works/rigorous-testing/ | 2026-12-11 | In 2023: 4,781 launches, 16,871 live traffic experiments, 719,326 search quality tests, 124,942 side-by-side experiments; external Search Quality Raters |
| S5 | Google Search Central, "Spam policies for Google web search", https://developers.google.com/search/docs/essentials/spam-policies (last updated 2026-11-23) | 2026-12-11 | Scaled content abuse includes "Scraping feeds, search results, or other content to generate many pages (including through automated transformations like synonymizing, translating, or other obfuscation techniques), where little value is provided to users"; site reputation abuse; thin affiliation |
| S6 | Google Search Central Blog, "Google Search's guidance about AI-generated content", 2023-02-08, https://developers.google.com/search/blog/2023/02/google-search-and-ai-content | 2026-12-11 | "Our spam-fighting efforts, including our SpamBrain system, will continue, however spam is produced"; "Using AI doesn't give content any special gains. It's just content." |
| S7 | Google Search Central, "Translated results in Google Search", https://developers.google.com/search/docs/appearance/translated-results (last updated 2025-12-10) | 2026-12-11 | "Google may translate results into the following languages: Arabic, Bengali, English, French, German, ... Vietnamese"; title link and snippet translated; Google hosts no translated page |
| S8 | Google Search Help, "Open translated pages on Search", https://support.google.com/websearch/answer/11315137?hl=en | 2026-12-11 | "Currently, translated results are available: In Indonesian, Hindi, Kannada, Malayalam, Tamil, and Telugu. On mobile devices". Conflicts with S7 |
| S9 | Google Search Help, "Learn more about a web page", https://support.google.com/websearch/answer/11127743?hl=en | 2026-12-11 | The "Source" section of the "About this result" panel; "This feature is only available in some regions" |
| S10 | Google, "A guide to knowledge graph and knowledge panels", https://blog.google/products/search/about-knowledge-graph-and-knowledge-panels/ | 2026-12-11 | The Knowledge Graph (2012) "has amassed over 500 billion facts about five billion entities"; Wikipedia is one of "hundreds of sources" |
| S11 | Google, "How Google autocomplete works in Search", https://blog.google/products/search/how-google-autocomplete-works-search/ | 2026-12-11 | Predictions are "common and trending ones"; predictions against the autocomplete policies are removed |
| S12 | Google Search Central, "News sitemaps", https://developers.google.com/search/docs/crawling-indexing/sitemaps/news-sitemap | 2026-12-11 | Up to 1,000 `news:news` tags per sitemap |
| S13 | Google, "General Guidelines" for Search Quality Raters, dated December 10, 2026, https://static.googleusercontent.com/media/guidelines.raterhub.com/en//searchqualityevaluatorguidelines.pdf | 2026-12-11 | Page Quality and Needs Met ratings; Needs Met scale Fully Meets, Highly Meets, Moderately Meets, Slightly Meets, Fails to Meet |
| S14 | United States v. Google LLC, Case 1:20-cv-03010-APM, Memorandum Opinion, Document 1033, filed 2024-08-05, paragraphs 88 and 96 to 98; copy at https://www.texasattorneygeneral.gov/sites/default/files/images/press/Google%20Search%20Engine%20Monopoly%20Ruling.pdf | 2026-12-11 | "Navboost is another signal that pairs queries and documents through memorizing user click data"; trained on 18 months of user data before 2017 and 13 months since; "Thirteen months of user data acquired by Google is equivalent to over 17 years of data on Bing"; newer signals (RankBrain, DeepRank, RankEmbed, RankBERT, MUM) "rely less on user data"; click data includes clicks, returns to the results page, hovering and scrolling |
| S15 | Wikipedia, "2024 Google Search documentation leak", https://en.wikipedia.org/wiki/2024_Google_Search_documentation_leak | 2026-12-11 | 2,596 modules with 14,014 attributes of the Content Warehouse API; a `siteAuthority` attribute; no source code or weights; on 2024-05-29 Google spokesperson Davis Thompson confirmed the documents' authenticity to The Verge and cautioned against "out-of-context, outdated, or incomplete information" |
| S16 | Search Engine Land, "Huge Google Search document leak reveals inner workings of ranking algorithm", https://searchengineland.com/google-search-document-leak-ranking-442617 (the owner's link) | Not read: HTTP 403 to the sandbox on 2026-12-11 | Its claims are checked through S14 and S15 instead |
| S97 | Google Search Central, "In-depth guide to how Google Search works", https://developers.google.com/search/docs/fundamentals/how-search-works | 2026-12-11 | "Relevancy is determined by hundreds of factors, which could include information such as the user's location, language, and device" |
| S17 | Search Engine Land, "Google reaffirms 15% of searches are new, never been searched before" (2017), https://searchengineland.com/google-reaffirms-15-searches-new-never-searched-273786 | Seen as a search result on 2026-12-11, not opened | Google's statement that 15% of daily searches are new: UNVERIFIED on a Google page |

## Bing and Microsoft

| # | Source | Read | What it says (as used) |
| --- | --- | --- | --- |
| S18 | Microsoft Support, "How Bing delivers search results", https://support.microsoft.com/en-us/bing/how-bing-delivers-search-results | 2026-12-11 | Ranking considers relevance, quality and credibility, user engagement ("Did users click through to search results"), freshness, location and language, page load time |
| S19 | Microsoft Research blog, "Make Every feature Binary: A 135B parameter sparse neural network for massively improved search relevance" (2021), https://www.microsoft.com/en-us/research/blog/make-every-feature-binary-a-135b-parameter-sparse-neural-network-for-massively-improved-search-relevance/ | 2026-12-11 | Trained on three years of Bing searches; over 200 billion binary features; 9 billion features and over 135 billion parameters; "almost 2 percent increase on clickthrough rate" on top results; manual query reformulation down "more than 1 percent"; runs on 100 percent of Bing searches |
| S20 | Bing Webmaster Guidelines, https://www.bing.com/webmasters/help/webmaster-guidelines-30fba23a | Not read: the page is drawn by script and returned only its title | S18 is used instead |
| S21 | IndexNow documentation, https://www.indexnow.org/documentation | 2026-12-11 (opened; protocol already summarised in `docs/research/ENGINES.md`) | A site notifies engines of added, updated or deleted URLs |

## Independent engines

| # | Source | Read | What it says (as used) |
| --- | --- | --- | --- |
| S22 | Brave, "Brave Search API", https://brave.com/search/api/ | 2026-12-10 (`docs/RESEARCH.md`); seen again 2026-12-11 | "index of 40+ billion pages", "built by anonymous contributions from real browser and search users" |
| S23 | Brave Search Help, "Rerank", https://search.brave.com/help/rerank | 2026-12-11 | Rules "to either raise or discard domains", "light weight Goggles that get applied to all normal searches" |
| S24 | Brave Search Team, "Goggles" paper, https://brave.com/static-assets/files/goggles.pdf | Not opened | Cited for the idea of user-written re-ranking rules only |
| S25 | Kagi Docs, "Search Sources", https://help.kagi.com/kagi/search-details/search-sources.html | 2026-12-11 | Own web index "Teclis" and news index "TinyGem"; "Our unique algorithms down-rank pages with a lot of ads and trackers (which we have found correlate with a decrease in content quality)" |
| S26 | Kagi Docs, "Website Info & Personalized Results", https://help.kagi.com/kagi/features/website-info-personalized-results.html | 2026-12-11 | Per site: block, lower, normal, higher, pin |
| S27 | Kagi Docs, "Lenses", https://help.kagi.com/kagi/features/lenses.html | 2026-12-11 | A lens sets a region, up to 10 included and 10 excluded websites, up to 5 included and 5 excluded keywords, file type, dates; built-in lenses include Forums, News 360, Academic (.edu), PDFs |
| S28 | Mojeek, "About", https://www.mojeek.com/about/ | 2026-12-11 | "New index starts being crawled and built from scratch" (2011); "Mojeek passes 9 billion pages" (2025); founder "Built Mojeek infrastructure, crawler, billion scale indexing and algorithms" |
| S29 | Marginalia Search results page with its settings and syntax help, https://marginalia-search.com/search?query=arabic | 2026-12-11 | Settings "Remove JS", "Reduce Adtech", "Reduce NSFW"; syntax `-special:scripts` (javascript), `-special:affiliate` ("likely Amazon affiliate links"), `-special:tracking` ("analytics or tracking code"), `q>5` (amount of javascript and modern features on a 0 to 25 scale) |
| S30 | Marginalia, "Release Notes", https://www.marginalia.nu/release-notes/ | 2026-12-11 | "possible to e.g. apply a penalty to sites with adtech or likely affiliate links on them" |
| S31 | Marginalia Search licence, https://raw.githubusercontent.com/MarginaliaSearch/MarginaliaSearch/master/LICENSE.md | 2026-12-11 | GNU Affero General Public License v3 or later |
| S32 | Exa, "How we're building the next generation of search" (Will Bryk, March 2025), https://exa.ai/blog/how-to-build-nextgen-search | 2026-12-11 | Own crawler and HTML parser; documents preprocessed into embeddings, not keywords; own vector database; a cluster of 144 H200 GPUs |
| S33 | Exa, "How we built a web-scale vector database" (December 2024), https://exa.ai/blog/building-web-scale-vector-db | 2026-12-11 | 4,096-dimension embeddings trained with Matryoshka and cut to 256 (memory 20x lower), binary quantization (16x lower), "search billions of vectors in under 100ms", keyword and metadata filters |
| S34 | Latent Space podcast, "Beating Google at Search with Neural PageRank and $5M of H200s" with Will Bryk, 2025-01-10, https://latent.space/p/exa | 2026-12-11 | The base model was trained to predict which link follows a passage of text ("you're trying to predict the next link"); "The link prediction objective can be seen as like a neural PageRank" |
| S35 | OpenWebSearch.eu, "Status", https://openwebsearch.eu/the-project/status/ | 2026-12-11 | Crawler OWLer built on Apache StormCrawler; Resiliparse for WARC parsing; the Open Web Index |

## The web and its standards

| # | Source | Read | What it says (as used) |
| --- | --- | --- | --- |
| S36 | Common Crawl, language statistics, https://commoncrawl.github.io/cc-crawl-statistics/plots/languages | 2026-12-10 (`docs/RESEARCH.md`) | Arabic is the primary language of 0.6771% of HTML pages in CC-MAIN-2026-47; English 42.71% |
| S37 | W3Techs, "Usage statistics of content languages for websites", https://w3techs.com/technologies/overview/content_language | 2026-12-11 | Arabic 0.7% of websites whose content language is known; English 49.5% |
| S38 | Common Crawl, "Web graphs", https://commoncrawl.org/web-graphs | 2026-12-10 (`docs/RESEARCH.md`) | Host and domain graphs with harmonic centrality and PageRank ranks |
| S39 | RFC 9309, Robots Exclusion Protocol, https://datatracker.ietf.org/doc/html/rfc9309 | 2026-12-10 (`docs/RESEARCH.md`) | Cache up to 24 hours, parse at least 500 KiB, 4xx allowed, 5xx disallowed |
| S40 | Sitemaps protocol, https://www.sitemaps.org/protocol.html | 2026-12-11 | `lastmod`, `changefreq`, `priority` |
| S41 | W3C, "WebSub", https://www.w3.org/TR/websub/ | Not read: HTTP 403 to the sandbox on 2026-12-11 | That WebSub is a W3C Recommendation: UNVERIFIED this session |
| S42 | Wikidata, "Statistics", https://www.wikidata.org/wiki/Wikidata:Statistics | 2026-12-11 | "Wikidata currently contains 124,295,924 items" |

## Papers

| # | Source | Read | What it says (as used) |
| --- | --- | --- | --- |
| S43 | Manku, Jain, Das Sarma, "Detecting Near-Duplicates for Web Crawling", WWW 2007, https://research.google.com/pubs/archive/33026.pdf | 2026-12-11 | "for a repository of 8B web-pages, 64-bit simhash fingerprints and k = 3 are reasonable" |
| S44 | Broder, "On the resemblance and containment of documents", Compression and Complexity of Sequences, 1997 | Bibliographic | MinHash resemblance |
| S45 | Robertson and Zaragoza, "The Probabilistic Relevance Framework: BM25 and Beyond", Foundations and Trends in Information Retrieval 3(4), 2009 | Bibliographic | BM25F |
| S46 | Brin and Page, "The Anatomy of a Large-Scale Hypertextual Web Search Engine", 1998, https://www.cs.cmu.edu/~christos/courses/826-resources/PAPERS+BOOK/google-anatomy.pdf | 2026-12-10 (`docs/research/ENGINES.md`) | PageRank, anchor text |
| S47 | Gyöngyi, Garcia-Molina, Pedersen, "Combating Web Spam with TrustRank", VLDB 2004 | Bibliographic | Trust propagated from a reviewed seed set |
| S48 | Burges, "From RankNet to LambdaRank to LambdaMART: An Overview", MSR-TR-2010-82, https://www.microsoft.com/en-us/research/publication/from-ranknet-to-lambdarank-to-lambdamart-an-overview/ | 2026-12-10 (`docs/research/ENGINES.md`) | LambdaMART |
| S49 | Chapelle, Joachims, Radlinski, Yue, "Large-scale validation and analysis of interleaved search evaluation", ACM TOIS 30(1), 2012, https://www.cs.cornell.edu/people/tj/publications/chapelle_etal_12a.pdf | 2026-12-11 | Balanced and Team-Draft interleaving validated in a field study on Yahoo! search; bootstrap confidence intervals |
| S50 | Radlinski, Kurup, Joachims, "How does clickthrough data reflect retrieval quality?", CIKM 2008 | Bibliographic | Team-Draft interleaving |
| S51 | Joachims, Swaminathan, Schnabel, "Unbiased Learning-to-Rank with Biased Feedback", WSDM 2017, https://arxiv.org/abs/1608.04468 | 2026-12-11 (abstract page) | Learning to rank from clicks corrected for position bias |
| S52 | Cormack, Clarke, Büttcher, "Reciprocal Rank Fusion", SIGIR 2009, https://cormack.uwaterloo.ca/cormacksigir09-rrf.pdf | 2026-12-10 (`docs/RESEARCH.md`) | RRF, k = 60 |
| S53 | Järvelin and Kekäläinen, "Cumulated gain-based evaluation of IR techniques", ACM TOIS 20(4), 2002 | 2026-12-10 (`eval/README.md`) | nDCG |
| S54 | Cohen, "A coefficient of agreement for nominal scales", 1960; Cohen, "Weighted kappa", 1968 | Bibliographic | Kappa and weighted kappa |
| S55 | Khattab and Zaharia, "ColBERT", SIGIR 2020, https://arxiv.org/abs/2004.12832 | 2026-12-11 | Late interaction; "two orders-of-magnitude faster and requiring four orders-of-magnitude fewer FLOPs per query" than BERT-based rankers it compares with |
| S56 | Santhanam et al., "PLAID: An Efficient Engine for Late Interaction Retrieval", CIKM 2022, https://arxiv.org/abs/2205.09707 | 2026-12-11 (PDF) | "latency of tens of milliseconds on a GPU and tens or just few hundreds of milliseconds on a CPU at large scale, even at the largest scales we evaluate with 140M passages" |
| S57 | Chen et al., "M3-Embedding" (BGE-M3), https://arxiv.org/abs/2402.03216 | 2026-12-11 (PDF, Tables 1 and 2) | MIRACL dev nDCG@10, Arabic: BM25 39.5, mE5-large 76.0, M3 dense 78.4, sparse 67.1, multi-vector 79.6, dense+sparse 79.6, all three 80.2. MKQA Recall@100, Arabic queries over English passages: BM25 18.9, mE5-large 68.7, M3 dense 71.1, all three 71.5 |
| S58 | Wang et al., "Multilingual E5 Text Embeddings: A Technical Report", https://arxiv.org/abs/2402.05672 | Title checked 2026-12-11 | mE5 |
| S59 | Feng et al., "Language-agnostic BERT Sentence Embedding" (LaBSE), https://arxiv.org/abs/2007.01852 | Title checked 2026-12-11 | Bilingual sentence alignment |
| S60 | Zhang et al., "Making a MIRACL", https://arxiv.org/abs/2210.09984 | Title checked 2026-12-11 | Multilingual retrieval benchmark with Arabic |
| S61 | Zhang et al., "Mr. TyDi", https://arxiv.org/abs/2108.08787 | Title checked 2026-12-11 | Multilingual dense retrieval benchmark with Arabic |
| S62 | Zhang et al., "Qwen3 Embedding", https://arxiv.org/abs/2506.05176 | Title checked 2026-12-11 | Qwen3 embedding and reranking models |
| S63 | Bhatia et al., "Swan and ArabicMTEB", https://arxiv.org/abs/2411.01192 | Title checked 2026-12-11; content per `docs/RESEARCH.md` | Arabic embedding benchmark with dialects |
| S64 | Nair, Yang, Lawrie, Mayfield, Oard, "Learning a Sparse Representation Model for Neural CLIR" (SPLADE-X), DESIRES 2022, CEUR-WS Vol-3480 paper 6, https://ceur-ws.org/Vol-3480/paper-06.pdf | 2026-12-11 (PDF) | English queries over German, French, Italian and Spanish (CLEF), not Arabic; SPLADE-X alone does not consistently beat the PSQ baseline; fused with PSQ by RRF it improves significantly (German MAP 0.322 to 0.405) |
| S65 | Amiraz, Fyodorov, Haramaty, Karnin, Lewin-Eytan, "The Cross-Lingual Cost: Retrieval Biases in RAG over Arabic-English Corpora", ArabicNLP 2025, https://arxiv.org/abs/2507.07543 (v2) | 2026-12-11 (PDF, Table 2) | Retrieval Hit@20 on a legal benchmark with BGE-M3: Arabic query and Arabic document 92%, English query and Arabic document 56%; with mE5: same-language 88%, cross-language 46%. Fixes: equal retrieval from each language, or search with the query and its translation |
| S66 | CLOUD (Dafea Cloud IT Co.), "Arabic Embedding Models Compared", 2026-10-24, https://cloud.net.sa/en/blog/arabic-embedding-models-comparison | 2026-12-11 | A hosting vendor's recommendation (bge-m3 or multilingual-e5-large at 1,024 dimensions; Qwen3-Embedding-0.6B with a GPU); CPU speeds given as "rough figures"; no benchmark run is published |
| S67 | Tombros and Sanderson, "Advantages of query biased summaries in information retrieval", SIGIR 1998 | Bibliographic | Query-biased snippets |
| S68 | Dean and Barroso, "The Tail at Scale", Communications of the ACM 56(2), 2013 | Bibliographic | Hedged requests, tail latency |
| S69 | Cho and Garcia-Molina, "Estimating frequency of change", ACM TOIT 3(3), 2003 | Bibliographic | Recrawl by estimated change rate |
| S70 | Kohlschütter, Fankhauser, Nejdl, "Boilerplate detection using shallow text features", WSDM 2010; Barbaresi, "Trafilatura", ACL 2021 demos | Bibliographic | Boilerplate removal |
| S71 | Taghva, Elkhoury, Coombs, "Arabic stemming without a root dictionary" (ISRI), ITCC 2005; Krovetz, "Viewing morphology as an inference process", SIGIR 1993; Obeid et al., "CAMeL Tools", LREC 2020 | Bibliographic | Stemmers and the CAMeL Tools paper |
| S72 | Kargaran et al., "GlotLID", https://arxiv.org/abs/2310.16248 | Title checked 2026-12-11 | Language identification for many languages |

## Licences, models and services

| # | Source | Read | What it says (as used) |
| --- | --- | --- | --- |
| S73 | CAMeL Tools, https://github.com/CAMeL-Lab/camel_tools | 2026-12-11 | MIT; Python 3.11 to 3.14 and a Rust compiler; dialect identification not on Windows |
| S74 | CAMeL Tools data packages, https://camel-tools.readthedocs.io/en/latest/reference/packages.html | 2026-12-11 | `dialectid-default` MIT (25 city dialects and MSA); `morphology-db-msa-r13`, `morphology-db-egy-r13` and the two MLE disambiguators GPL v2; `ner-arabert` and `sentiment-analysis-arabert` under "AraBERT"; no Gulf morphology package listed |
| S75 | Camel Morph, https://github.com/CAMeL-Lab/camel_morph | 2026-12-11 | Repository MIT; the licence of the databases it builds is not stated on that page (UNVERIFIED) |
| S76 | MADAR corpus and lexicon licence, https://camel.abudhabi.nyu.edu/madar-parallel-corpus/ | 2026-12-11 | "A license to use and copy this dataset ... solely for your internal research and evaluation purposes" |
| S77 | Farasa, https://farasa.qcri.org/ | Not reachable on 2026-12-11; read 2026-12-10 for `docs/RESEARCH.md` ("research purpose only") | |
| S78 | PyPI metadata for `qalsadi` and `Tashaphyne`, https://pypi.org/pypi/qalsadi/json , https://pypi.org/pypi/Tashaphyne/json | 2026-12-11 | GPL |
| S79 | NLTK (ISRI stemmer), Snowball, trafilatura, Mozilla Readability, Boilerpipe, CLD3, fastText, LightGBM: GitHub API `license` | 2026-12-11 | NLTK Apache-2.0; Snowball BSD-3-Clause; trafilatura Apache-2.0; Readability Apache-2.0; Boilerpipe NOASSERTION (licence text not read: UNVERIFIED); CLD3 Apache-2.0; fastText code MIT; LightGBM (`lightgbm-org/LightGBM`) MIT |
| S80 | fastText language identification, https://fasttext.cc/docs/en/language-identification.html | 2026-12-11 | `lid.176` recognises 176 languages; "distributed under the Creative Commons Attribution-Share-Alike License 3.0" |
| S81 | GlotLID README, https://raw.githubusercontent.com/cisnlp/GlotLID/main/README.md | 2026-12-11 | "Apache License, Version 2.0 plus notices"; v3 has 2,102 labels |
| S82 | Hugging Face model tags (API) | 2026-12-11 | `BAAI/bge-m3` MIT; `BAAI/bge-reranker-v2-m3` Apache-2.0, multilingual; `intfloat/multilingual-e5-large` MIT; `sentence-transformers/LaBSE` Apache-2.0; `Qwen/Qwen3-Embedding-0.6B` Apache-2.0; `cross-encoder/mmarco-mMiniLMv2-L12-H384-v1` Apache-2.0; `Alibaba-NLP/gte-multilingual-base` Apache-2.0; `CAMeL-Lab/bert-base-arabic-camelbert-mix-ner` Apache-2.0; `facebook/fasttext-language-identification` CC BY-NC 4.0; `aubmindlab/bert-base-arabertv02` no licence tag |
| S83 | BAAI FlagEmbedding model list, https://huggingface.co/BAAI/bge-reranker-base | 2026-12-11 | `bge-reranker-base`: "Chinese and English" |
| S84 | Cloudflare Workers AI, `@cf/baai/bge-reranker-base`, https://developers.cloudflare.com/workers-ai/models/bge-reranker-base/ | 2026-12-11 | $0.00311 per million input tokens; the models list shows no other reranker (`bge-reranker-v2-m3` redirects to the list) |
| S85 | Cloudflare Workers AI, `@cf/meta/m2m100-1.2b`, https://developers.cloudflare.com/workers-ai/models/m2m100-1.2b/ | 2026-12-11 | Many-to-many translation; $0.342 per million input and per million output tokens |
| S86 | Cloudflare Workers limits (last updated 2026-11-25), https://developers.cloudflare.com/workers/platform/limits/ | 2026-12-11 | Workers Free: 100,000 requests a day, 10 ms CPU, 128 MB, 50 subrequests a request |
| S87 | EasyList licence, https://easylist.to/pages/licence.html | 2026-12-11 | Dual GPL v3 or later and CC BY-SA 3.0 or later; attribute "The EasyList authors (https://easylist.to/)" |
| S88 | uBlock Origin filter lists, https://github.com/uBlockOrigin/uAssets (GitHub API) | 2026-12-11 | GPL-3.0 |

## Arabizi data the owner named

| # | Source | Read | What it says (as used) |
| --- | --- | --- | --- |
| S89 | https://github.com/seifeldin1/Franco2Arabi | Not read: HTTP 404 on 2026-12-11 (a search engine's copy calls it "NLP course project, Computer Engineering, Cairo University, Fall 2026" and "a placeholder name") | The "about 543k pairs" figure is UNVERIFIED from it |
| S90 | https://github.com/mostafasamiir/arabizi-transliteration (README, created 2026-11-23) | 2026-12-11 | Same course: `data/raw/dataset.csv`, 3.25 GB, 542,947 rows with `ID`, `Franco`, `Egyptian`; rows are whole posts, lines align in 88% of rows; "Use only `dataset.csv`"; no licence in the repository |
| S91 | https://github.com/mohredaosmn/Franco2Arabic (README, created 2026-12-06) | 2026-12-11 | Trains "ONLY on the provided `dataset.csv`"; no licence in the repository |

## Nour and Wasl

| # | Source | Read | What it says (as used) |
| --- | --- | --- | --- |
| S92 | `eval/results/2026-12-11-world.md` and `-world-notes.md` on `origin/iiGreenFOXYT/eval-world` (PR #39) | 2026-12-11 | The 90-query set against Google and Bing, pooled judgments by one judge |
| S93 | PR #30 (`iiGreenFOXYT/cross-language`) body and `eval/results/2026-12-11-cross-notes.md` | 2026-12-11 | English nDCG@10 0.593 to 0.787 and MRR@10 0.792 to 0.938 on 604 judgments, one judge |
| S94 | PR #34 (`iiGreenFOXYT/did-you-mean`) body and `eval/results/2026-12-11-spelling.md` | 2026-12-11 | 101 spelling cases; precision 100%, recall 99% after, held-out cases tuned on |
| S95 | `docs/RESEARCH.md` sections 8 to 11 on `origin/iiGreenFOXYT/search-feedback` (PR #31) | 2026-12-11 | What users like and hate; Google's language and region handling; more Wikipedia languages |
| S96 | SaqrCorp/Wasl `packages/core/src/dialect.ts` and `fold.ts` | 2026-12-11 | `detectDialect` by strong and weak marker words for Egyptian, Gulf, Levantine and Maghrebi; Wasl's `fold` |
