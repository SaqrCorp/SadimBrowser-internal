---
name: App tools are proposed by Wasl and run by the client
description: How a client's own tools (ChatRequest.appTools) are offered, handed over, chained and charged, and what must not change.
---
Rule: a client may declare its own tools on `POST /api/chat` (`appTools`, `AppToolSchema` and `APP_TOOL_LIMITS` in
`@wasl/core`). The gateway offers them like its own tools, applies the same schema check (and TWLM review when a
tool caller is configured) and the leak guard, and never runs one. An approved call goes to the client with the
existing `client_tool` event, then `done`, like `run_python`; the client asks the user to confirm, runs it, and
sends `clientResult` (with `appSteps`, the earlier results of the message, after the first follow-up). A chat model
that calls tools itself may then propose the next app tool, up to 6 calls per message; a repeated call is refused;
the last pass is told no more actions can run. The first client is `SaqrCorp/twlm-playground`.

Why:
- Reusing `client_tool` keeps one contract for "run this approved call on the device and send the result back";
  a new `client_tool_call` event would have doubled every client's handling for no gain. The playground is
  written against these names and shapes: do not rename `appTools`, `appSteps`, `AppToolSchema`, `AppStepSchema`
  or `ServerInfo.appTools`.
- Confirm-first lives in the client (Run button); the prompt tells the model a call only proposes an action and
  never to claim it ran before its result arrives. Nothing app-related may ever run on the gateway (`tools.run` is
  only for `run.tools`), which is also why guests and temporary chats may use app tools.
- App tool descriptions and step outputs are client text the model reads. They sit in the tool section, which is
  not in `SystemPrompt.guarded`; never add them to the guarded set, and keep every output through `guard.inspect`.
- Charging: `requestHash` covers `appTools` and `appSteps`; a call handed over by a follow-up gets a ticket bound
  to `nextRequest(req)` (the result moved into `appSteps`). A chain of up to 6 model passes is one message; any
  other change to the request is charged as new. Raising `APP_TOOL_LIMITS.steps` raises what one message can cost.
- With a TWLM tool caller the follow-up answers after one app result (no chaining): TWLM plans from the user's
  message only and cannot see earlier results.
- Older gateways drop the unknown fields (zod strips them), so a client must check `GET /api/info` for
  `appTools: true` before offering its tools.
