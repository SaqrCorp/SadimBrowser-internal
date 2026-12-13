---
name: Beta models stream from notebooks that dial out
description: How Kaggle and Colab notebooks serve the beta models, and why there is no tunnel.
---
Rule:
- A notebook endpoint (`{ "id", "notebook": { "secretEnv" } }`) has no URL. Notebooks running
  `notebooks/wasl_beta_host.ipynb` open a WebSocket to `/api/notebook/connect` with the endpoint's secret
  (32+ characters, compared as SHA-256 digests in constant time; the secret may list several, comma or line
  separated, so each runner gets its own and one can be withdrawn), and the gateway relays model calls over it
  (`server/src/notebook/`). Each connection attempt is logged with its address and the secret's number and
  SHA-256 prefix, never the secret.
- Any secret holder is trusted with calls, so the hub caps what one can make the gateway hold: a call's answer
  at 64 KB + 512 bytes per `max_tokens` (8 MB ceiling; SSE spends 150 to 300 bytes per token, so do not size
  it by text alone), then the call fails and is cancelled; 32 MB unread across a connection drops it. A
  notebook's `err` text is logged only as its exception name and length (it can quote a prompt). On Workers one Durable Object per endpoint holds the sockets; on Node, `ws`.
- The notebook never listens on a public address. Do not replace this with a tunnel or a public notebook URL.
- Chat template switches (`chat_template_kwargs`, such as Qwen3's `enable_thinking` for Think) come from the gateway;
  a preset's `defaults` only fill in what the gateway did not send, merged per template argument (`with_defaults`),
  and the transformers engine passes them to `apply_chat_template` as vLLM does. Not a protocol change.
- Only `/chat/completions` and `/completions` are relayed; the notebook proxies them to a local vLLM server
  bound to 127.0.0.1, or runs transformers in-process.
- No notebook online is `model_offline`. With all slots taken a call waits in a FIFO queue for up to 45 s
  (`QUEUE_WAIT_MS`; it must stay under the model client's 90 s idle limit, which also covers the wait), then
  `model_busy`. A dropped socket mid-answer is `model_unreachable`. `/api/models` reports `online` per model and `autoModel()` skips offline ones.
- A notebook shutting down sends `{"t":"drain"}`: the hub skips it in `pick()` and `served()` (the Durable
  Object keeps the flag in the socket attachment beside the hello), and an `err` before `head` from a draining
  notebook re-dispatches the call instead of failing it. The relay refuses new calls while draining.
- Close codes: the relay stops for good on 4400 and 4401 only. Gateway-side trouble (a woken Durable Object
  without a socket's hello) closes with 1012 so the notebook reconnects; never use 4400 for it.
- Keep-alive is protocol-level ping frames (websockets `ping_interval=20`), which Workers answers without waking
  the object; the text `ping` auto-response is only for clients that cannot send control frames.
- The relay's stop clock gets what is left of the session (`SESSION_START` in cell 1), because Kaggle's 12 hours
  include the install and model load. The relay clamps hello `slots` to 64 (`MAX_SLOTS` in `protocol.ts`) and sends
  data in 64K-character parts so a frame stays under `MAX_FRAME_CHARS` even when JSON escaping grows it 6x.
- A `data` frame's `d` is arbitrary text, not one SSE event: the relay sends an answer's first piece at once and
  then joins pieces for up to 20 ms or 16K characters (`FrameBuffer`), so the gateway must keep parsing `d` as
  a byte stream (`sseBatches`), never assume one event per frame. The end frame always follows a flush.
- Cancellation must reach vLLM: the hub sends `cancel` when the caller aborts and when it times a call out
  (120 s silent); the relay cancels the task, which closes the HTTP connection, and vLLM aborts the request.
  Keep the relay's HTTP client `trust_env=False` (no proxy in front of 127.0.0.1) and its pool larger than the slots.
- vLLM flags beyond the basic set go in `VllmServer.tuning()` and only when `vllm_flags()` found them in the
  installed version's help: an unknown flag stops the server, and `VLLM_VERSION` may be raised (or set to ''
  for the newest) without touching the flags. Versions are pinned (`VLLM_VERSION`, and the pip installs of
  websockets, httpx, uv, hf_xet, hf_transfer in the install cell); raise them together, after a real T4 run.
  Do not add `--enable-chunked-prefill` (V1 always has it; V0 needed FlashAttention, which the T4 lacks).
- Moving to Saqr Tech servers is a config change: same endpoint id, `baseUrl` instead of `notebook`.
- Beta chats are processed on Kaggle or Colab (Google) machines: keep the Beta badge (`channel: "beta"`) and
  the Beta tag on notebook models while any model is served this way.

Why: there is no GPU budget and no domain. Cloudflare quick tunnels buffer streamed responses (measured: SSE
arrived in one piece at the end), and named tunnels need a domain. A dial-out socket streams, needs no inbound
port, and leaves the gateway as the only way to reach the models.

How to apply: new relay features go in the protocol documented at the top of `server/src/notebook/protocol.ts` and
in `notebooks/wasl_relay.py` together (the notebook is generated: run `python3 notebooks/build_notebook.py`), with the version in `hello` bumped on breaking changes. Keep frames
under `MAX_FRAME_CHARS` (Workers caps WebSocket messages at 1 MiB). `server/test/notebookFiles.test.ts` fails when
the ipynb is stale or a preset's served name is missing from `server/wasl.config.example.json`.

2026-12-09: notebooks and payments do not mix. Any notebook endpoint in the running config keeps payments off
(`commercialModels`, see [payments-switch.md](payments-switch.md)): the notebook models come off the hosted config
before payments go on (docs/DEPLOYMENT.md, "Before payments: no notebook or preview models").
