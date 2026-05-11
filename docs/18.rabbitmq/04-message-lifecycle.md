---
id: message-lifecycle
title: "Message Lifecycle: Publish, Route, Ack"
---

# Message Lifecycle: Publish, Route, Ack

> Understanding the full journey of a message — from publish to acknowledgment — is critical for building reliable systems.

## 1. The 5 Stages

```mermaid
graph LR
    A[1. PUBLISH] --> B[2. ROUTE]
    B --> C[3. QUEUE]
    C --> D[4. DELIVER]
    D --> E[5. ACK]
```

| Stage | What Happens |
|-------|-------------|
| **Publish** | Producer sends message to Exchange |
| **Route** | Exchange decides which Queue(s) based on bindings |
| **Queue** | Message stored in RAM or disk until consumer is ready |
| **Deliver** | Broker pushes message to consumer (push model!) |
| **Ack** | Consumer confirms processing → broker removes message |

---

## 2. Publisher Confirms

By default, you don't know if the broker received your message. **Publisher confirms** fix this.

```mermaid
graph LR
    P[Producer] --> |publish| B[Broker]
    B --> |ack/nack| P
```

```js
// Enable publisher confirms
const ch = await conn.createConfirmChannel();

ch.publish('orders', 'new', Buffer.from(message), { persistent: true });
await ch.waitForConfirms(); // Wait for broker to confirm receipt
```

---

## 3. Consumer Acknowledgments

Three options after receiving a message:

| Method | Effect |
|--------|--------|
| `ch.ack(msg)` | "Done!" — message removed from queue |
| `ch.nack(msg, false, true)` | "Failed, retry!" — message requeued |
| `ch.nack(msg, false, false)` | "Failed, don't retry!" — goes to DLX or dropped |

```js
ch.consume('orders', async (msg) => {
  try {
    await processOrder(JSON.parse(msg.content.toString()));
    ch.ack(msg);         // Success → remove
  } catch (err) {
    if (err.retryable) {
      ch.nack(msg, false, true);   // Requeue
    } else {
      ch.nack(msg, false, false);  // Dead letter
    }
  }
}, { noAck: false });  // IMPORTANT: noAck must be false for manual acks
```

> ⚠️ **Never use `noAck: true` in production!** If your app crashes during processing, the message is lost forever.

---

## 4. Message Properties

Every AMQP message has a body (payload) and properties (metadata):

```js
ch.publish('exchange', 'routing.key', Buffer.from(data), {
  persistent: true,           // Survive broker restart
  expiration: '60000',        // TTL in ms (string!)
  priority: 5,                // 0-255 (requires priority queue)
  contentType: 'application/json',
  messageId: 'msg-uuid-123',
  correlationId: 'req-456',   // Links request to response (RPC)
  replyTo: 'response_queue',  // Queue for RPC response
  headers: { 'x-retry-count': 0 },
  timestamp: Date.now(),
});
```

---

## 5. What Happens on nack/reject?

```mermaid
graph TD
    N[Message nacked/rejected] --> R{requeue = true?}
    R --> |YES| Q[Back to queue front]
    R --> |NO| D{DLX configured?}
    D --> |YES| DLX[Dead Letter Exchange]
    D --> |NO| DROP[Message DROPPED forever]
```

---

## 💡 Topic-Wise Interview Prep

### Q1: What is the difference between `nack` and `reject`?
**Answer:** `reject` can only handle **one** message at a time. `nack` can batch-reject multiple messages using the `multiple` flag: `ch.nack(msg, true, false)` nacks all unacknowledged messages up to and including this one. In practice, always use `nack` — it's a superset of `reject`.

### Q2: What happens if a consumer never sends an ack or nack?
**Answer:** The message stays "in flight" (unacknowledged). If the consumer's channel/connection closes (crash, timeout, heartbeat failure), RabbitMQ automatically **requeues** all unacknowledged messages. This is why you MUST set `noAck: false` and always ack/nack — otherwise messages can get stuck or endlessly redelivered.

---

**Next Step:** [Reliability & Delivery Guarantees](./05-reliability.md)
