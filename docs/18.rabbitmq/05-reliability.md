---
id: reliability
title: "Reliability & Delivery Guarantees"
---

# Reliability & Delivery Guarantees

> In production, "fire and forget" is not an option. This section covers how to build a system where **zero messages are lost**, even if brokers restart or consumers crash.

## 1. Delivery Guarantee Levels

| Level | Behavior | How to Achieve |
|-------|----------|---------------|
| **At-Most-Once** | May be lost, never duplicated | `noAck: true`, no confirms, non-persistent |
| **At-Least-Once** | Never lost, may be duplicated | Persistent msgs + durable queues + confirms + manual ack |
| **Exactly-Once** | Never lost, never duplicated | Impossible natively! Use at-least-once + idempotent consumer |

> ⚠️ **At-Least-Once** is the most common in production. Always design your consumers to handle duplicate messages.

---

## 2. The Full Reliability Stack

To prevent message loss, you need **ALL** of these layers:

```mermaid
graph TD
    A[1. Durable Exchange] --> B[2. Durable Queue]
    B --> C[3. Persistent Message]
    C --> D[4. Publisher Confirms]
    D --> E[5. Manual Consumer Ack]
    E --> F[6. Consumer Idempotency]
```

```js
async function reliableSetup() {
  const conn = await amqp.connect('amqp://localhost');
  const ch = await conn.createConfirmChannel();          // 1. Publisher confirms

  await ch.assertExchange('orders', 'direct', { durable: true });   // 2. Durable exchange
  await ch.assertQueue('order_processing', { durable: true });       // 3. Durable queue
  await ch.bindQueue('order_processing', 'orders', 'new');

  ch.publish('orders', 'new', Buffer.from(data), {
    persistent: true,    // 4. Persistent message (survives restart)
  });
  await ch.waitForConfirms();  // 5. Wait for broker confirmation

  await ch.prefetch(1);
  ch.consume('order_processing', async (msg) => {
    await processOrder(JSON.parse(msg.content.toString()));
    ch.ack(msg);   // 6. Only ack after successful processing
  }, { noAck: false });
}
```

---

## 3. Publisher Confirms vs Transactions

| Feature | Publisher Confirms | Transactions (`tx`) |
|---------|-------------------|---------------------|
| Speed | ~50,000+ msg/s | ~200 msg/s (250x slower!) |
| Mode | Asynchronous | Synchronous |
| Use | ✅ Always use this | ❌ Avoid in production |

```js
// ✅ Preferred: Publisher Confirms
const ch = await conn.createConfirmChannel();
ch.publish('ex', 'key', Buffer.from('msg'));
await ch.waitForConfirms();

// ❌ Avoid: Transactions (250x slower)
await ch.txSelect();
ch.publish('ex', 'key', Buffer.from('msg'));
await ch.txCommit();
```

---

## 4. Idempotent Consumers

Since at-least-once delivery can send duplicates, your consumer must handle them:

```js
ch.consume('email_queue', async (msg) => {
  const messageId = msg.properties.messageId;

  // Check if already processed
  const exists = await db.query(
    'SELECT id FROM processed_messages WHERE message_id = $1', [messageId]
  );

  if (exists.rows.length > 0) {
    ch.ack(msg); // Duplicate — skip
    return;
  }

  // Process + record atomically
  await db.query('BEGIN');
  await db.query('INSERT INTO processed_messages (message_id) VALUES ($1)', [messageId]);
  await sendEmail(JSON.parse(msg.content.toString()));
  await db.query('COMMIT');

  ch.ack(msg);
}, { noAck: false });
```

> 💡 **Alternative:** Use Redis `SET messageId EX 86400 NX` for faster deduplication checks.

---

## 💡 Topic-Wise Interview Prep

### Q1: Your email service sometimes sends duplicate emails. How do you fix it?
**Answer:** Implement **idempotent consumers**. Extract `messageId` (or a business key like `orderId`), check if it was already processed (database or Redis), and skip if it's a duplicate. Process + record the ID inside a database transaction for atomicity.

### Q2: What happens if a persistent message is published to a non-durable queue?
**Answer:** The message is stored in memory only. If the broker restarts, the queue (and all its messages) are **lost**. You need **both** durable queue AND persistent messages for durability. Either alone is not enough.

---

**Next Step:** [Advanced Features: DLX, TTL, Priority, Streams](./06-advanced-features.md)
