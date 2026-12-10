// SPDX-License-Identifier: Apache-2.0
// The background run against a fake `browser`: who it answers, when it reads a tab, where the token goes.
// Run: node --test extensions/wasl/tests/
import assert from 'node:assert/strict';
import { test } from 'node:test';

const PANEL = 'moz-extension://uuid/panel/panel.html';
const store = { server: 'https://wasl.example', session: { kind: 'account', token: 'secret-token', email: 'a@b.c', name: 'A' } };
const scripted = [];
const fetched = [];
let tabs = [{ id: 7, url: 'https://news.example/story', title: 'Story', active: true, windowId: 1 }];
let onConnect;

globalThis.browser = {
  runtime: {
    id: 'wasl@sadim',
    getURL: (path) => `moz-extension://uuid/${path}`,
    onConnect: { addListener: (listener) => (onConnect = listener) },
  },
  storage: {
    local: {
      get: async (keys) => Object.fromEntries(keys.map((key) => [key, structuredClone(store[key])])),
      set: async (values) => Object.assign(store, values),
    },
  },
  tabs: { query: async ({ windowId }) => tabs.filter((tab) => tab.windowId === windowId) },
  scripting: {
    executeScript: async (details) => {
      scripted.push(details);
      return [{ result: { title: 'Story', text: 'The page text.', total: 14 } }];
    },
  },
};
globalThis.fetch = async (url, init) => {
  fetched.push({ url, init });
  const encoder = new TextEncoder();
  return new Response(
    new ReadableStream({
      start(controller) {
        controller.enqueue(encoder.encode('data: {"type":"delta","text":"Answer"}\n\ndata: {"type":"done"}\n\n'));
        controller.close();
      },
    }),
    { status: 200 },
  );
};

await import('../extension/background.js');

function connect(sender) {
  const sent = [];
  const listeners = [];
  let disconnected = false;
  const port = {
    sender,
    postMessage: (message) => sent.push(message),
    disconnect: () => (disconnected = true),
    onMessage: { addListener: (listener) => listeners.push(listener) },
    onDisconnect: { addListener: () => {} },
  };
  onConnect(port);
  return {
    sent,
    get disconnected() {
      return disconnected;
    },
    listeners,
    async ask(request) {
      for (const listener of listeners) await listener(request);
      return sent.findLast((message) => message.type === 'reply' && message.reply === request.reply);
    },
  };
}

test('a port from a tab, another add-on or a page is cut off unanswered', () => {
  for (const sender of [
    { id: 'wasl@sadim', url: PANEL, tab: { id: 7 } },
    { id: 'other@example', url: PANEL },
    { id: 'wasl@sadim', url: 'https://evil.example/' },
  ]) {
    const port = connect(sender);
    assert.equal(port.disconnected, true);
    assert.equal(port.listeners.length, 0);
  }
});

test('the panel sees its connection but never the token', async () => {
  const port = connect({ id: 'wasl@sadim', url: PANEL });
  const reply = await port.ask({ type: 'state', reply: 1 });
  assert.equal(reply.ok, true);
  assert.deepEqual(reply.value.connection, { kind: 'account', email: 'a@b.c', name: 'A' });
  assert.ok(!JSON.stringify(port.sent).includes('secret-token'));
  assert.equal(await port.ask({ type: 'readCookies', reply: 2 }), undefined, 'unknown requests are dropped');
});

test('no tab is read until the user attaches, and then only a web page', async () => {
  scripted.length = 0;
  const port = connect({ id: 'wasl@sadim', url: PANEL });
  await port.ask({ type: 'state', reply: 1 });
  await port.ask({ type: 'chat', reply: 2, id: 'r1', locale: 'en', messages: [{ role: 'user', text: 'Hi' }] });
  assert.equal(scripted.length, 0, 'a chat reads no tab');

  const attached = await port.ask({ type: 'attach', reply: 3, windowId: 1 });
  assert.equal(attached.ok, true);
  assert.equal(scripted.length, 1);
  assert.equal(scripted[0].target.tabId, 7);
  assert.deepEqual(attached.value, { title: 'Story', url: 'https://news.example/story', text: 'The page text.', clipped: false });

  tabs = [{ id: 8, url: 'about:preferences', title: 'Settings', active: true, windowId: 1 }];
  const refused = await port.ask({ type: 'attach', reply: 4, windowId: 1 });
  assert.equal(refused.ok, false);
  assert.equal(refused.error.code, 'not_a_page');
  assert.equal(scripted.length, 1);
});

test('the token and the attached page go only to the Wasl server, with the message they belong to', async () => {
  fetched.length = 0;
  const port = connect({ id: 'wasl@sadim', url: PANEL });
  const page = { title: 'Story', url: 'https://news.example/story', text: 'The page text.', clipped: false };
  const reply = await port.ask({ type: 'chat', reply: 1, id: 'r2', locale: 'ar', chatId: 'sadim-x', messages: [{ role: 'user', text: 'Summarize', attachment: page }] });
  assert.equal(reply.ok, true);
  assert.equal(fetched.length, 1);
  assert.equal(fetched[0].url, 'https://wasl.example/api/chat');
  assert.equal(fetched[0].init.headers.Authorization, 'Bearer secret-token');
  const body = JSON.parse(fetched[0].init.body);
  assert.equal(body.locale, 'ar');
  assert.equal(body.temporary, true);
  assert.match(body.messages[0].text, /<page>\nThe page text\.\n<\/page>\n\nSummarize$/);
  assert.deepEqual(port.sent.filter((m) => m.type === 'event').map((m) => m.event), [{ type: 'delta', text: 'Answer' }, { type: 'done' }]);
});

test('a new server address drops the session', async () => {
  const port = connect({ id: 'wasl@sadim', url: PANEL });
  const bad = await port.ask({ type: 'setServer', reply: 1, server: 'http://example.com' });
  assert.equal(bad.error.code, 'invalid_server');
  const good = await port.ask({ type: 'setServer', reply: 2, server: 'http://localhost:8787/x' });
  assert.equal(good.value.server, 'http://localhost:8787');
  assert.equal(good.value.connection, null);
  assert.equal(store.session, null);
});
