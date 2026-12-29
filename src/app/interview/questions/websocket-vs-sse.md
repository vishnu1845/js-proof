## Remember

**WebSocket**: both sides talk, any time. **SSE**: only the server talks. **Polling**: the page asks again and again.

## Answer

For a chat or a game I use a WebSocket, because both sides send all the time. For live scores or notifications, Server-Sent Events are enough: plain HTTP, and the browser reconnects by itself. When new data comes once a minute, I just poll with `fetch`.

## Add this

- SSE has a class too: `new EventSource('/scores')`. It reconnects and tells the server the last message it got.
- A WebSocket starts as an HTTP request and is then upgraded to `wss://`. Reconnecting is your own job.

## Proof

```js run
// This is all SSE is: text that the server keeps sending. EventSource reads it for you
const stream = 'data: Goku joined\n\nevent: score\ndata: 9001\n\n';

for (const message of stream.trim().split('\n\n')) {
  const fields = Object.fromEntries(message.split('\n').map((line) => line.split(': ')));
  console.log(fields.event ?? 'message', '→', fields.data);
}
```

```output
message → Goku joined
score → 9001
```

## Trap

Using a WebSocket for everything "live". If the page only listens, SSE does the same with less code, and it works with normal HTTP tools.

## Follow-ups

### What is long polling?

The page asks, and the server waits with its answer until there is something new. Then the page asks again. It works everywhere, but every message costs a whole request.

### What happens to a WebSocket when the network is gone?

You get a `close` event, sometimes late. Reconnect with a growing pause (1 s, 2 s, 4 s), and ask the server for what you missed. A small "ping" every half minute finds dead connections.
