---
id: advanced-features
title: "Advanced Features: DLX, TTL, Priority, Streams"
---

# Advanced Features: DLX, TTL, Priority, Streams

> RabbitMQ goes far beyond simple message passing. These advanced features are what make it production-ready and interview-worthy.

## 1. Dead Letter Exchange (DLX)

A DLX is a normal exchange where "dead" messages are sent. A message becomes "dead" when:
1. **Rejected/nacked** with `requeue: false`
2. **TTL expired**
3. **Queue length exceeded** (`x-max-length`)

```mermaid
graph LR
    P[Producer] --> E[Main Exchange]
    E --> Q[Main Queue]
    Q --> |consumer nacks| DLX[Dead Letter Exchange]
    DLX --> DLQ[Dead Letter Queue]
    DLQ --> Monitor[Alert & Inspect]
```

```js
await ch.assertQueue('main_queue', {
  durable: true,
  arguments: {
    'x-dead-letter-exchange': 'dlx_exchange',
    'x-dead-letter-routing-key': 'dead',
  },
});
```

---

## 2. Retry Pattern with DLX + TTL

The most powerful pattern in RabbitMQ: automatic retries with increasing delays.

```mermaid
graph LR
    MQ[Main Queue] --> |nack| R1[Retry 5s]
    R1 --> |TTL expires| MQ
    MQ --> |nack again| R2[Retry 15s]
    R2 --> |TTL expires| MQ
    MQ --> |nack again| R3[Retry 30s]
    R3 --> |TTL expires| MQ
    MQ --> |3rd failure| DLQ[Dead Letter Queue]
```

Track retry count in message headers (`x-retry-count`). Each failure → ack original → republish to appropriate delay queue with incremented retry count.

---

## 3. TTL (Time-To-Live)

Messages can expire in two ways:

| Method | Scope | Example |
|--------|-------|---------|
| **Per-Queue TTL** | ALL messages in queue | `x-message-ttl: 60000` |
| **Per-Message TTL** | Individual message | `expiration: '30000'` (string!) |

When TTL expires → message goes to DLX (if configured) or is dropped silently.

> ⚠️ Per-message TTL only works correctly when messages are at the **HEAD** of the queue. A 5s TTL message behind a 60s TTL message won't be removed until the 60s one is consumed first.

---

## 4. Priority Queues

Messages with higher priority are delivered first.

```js
// Declare queue with max priority
await ch.assertQueue('priority_tasks', {
  durable: true,
  arguments: { 'x-max-priority': 10 },
});

// Publish with priority
ch.sendToQueue('priority_tasks', Buffer.from('URGENT'), { priority: 9 });
ch.sendToQueue('priority_tasks', Buffer.from('normal'), { priority: 1 });
// Consumer receives: URGENT first, then normal
```

> Keep `x-max-priority` low (5-10). Higher values increase memory and CPU overhead.

---

## 5. Quorum Queues (HA)

Replacement for deprecated mirrored queues. Uses **Raft consensus** for replication.

```mermaid
graph LR
    N1[Node 1 - Leader] <--> N2[Node 2 - Follower]
    N1 <--> N3[Node 3 - Follower]
    N2 <--> N3
```

Write is confirmed only after **majority** (2/3) has it. Survives 1 node failure with **zero message loss**.

```js
await ch.assertQueue('orders_quorum', {
  durable: true,
  arguments: {
    'x-queue-type': 'quorum',
    'x-quorum-initial-group-size': 3,
  },
});
```

| Feature | Classic Queue | Quorum Queue |
|---------|--------------|-------------|
| Replication | None | Raft consensus |
| Data safety | Can lose messages | Majority must confirm |
| Priority | Supported | Not supported |
| Use when | Dev, single node | Production, HA required |

---

## 6. Streams (Kafka-like in RabbitMQ)

RabbitMQ 3.9+ introduced **Streams** — an append-only log. Messages are **NOT removed** after consumption. Multiple consumers can re-read from any offset.

```js
await ch.assertQueue('events_stream', {
  durable: true,
  arguments: {
    'x-queue-type': 'stream',
    'x-max-length-bytes': 1_000_000_000,  // 1GB max
    'x-max-age': '7D',                     // Keep 7 days
  },
});

ch.consume('events_stream', (msg) => {
  console.log(msg.content.toString());
  ch.ack(msg);
}, {
  arguments: { 'x-stream-offset': 'first' },  // Read from beginning
});
```

**When to use:** Queues → task distribution. Streams → event sourcing, replay, multiple independent consumers.

---

## 💡 Topic-Wise Interview Prep

### Q1: How do you implement delayed/scheduled messages in RabbitMQ?
**Answer:** Use the **DLX + TTL trick**. Create a "delay queue" with no consumers, set `x-message-ttl` to the delay duration, and set `x-dead-letter-exchange` to the actual processing exchange. Messages sit in the delay queue until TTL expires, then get dead-lettered to the real queue. Alternative: Use the `rabbitmq_delayed_message_exchange` plugin.

### Q2: When should you use Quorum Queues vs Classic Queues?
**Answer:** Use **Classic** for development, single-node, when you need priority queues, or when message loss is acceptable. Use **Quorum** for production with HA requirements, zero message loss (payments, orders), and multi-node clusters. Quorum uses Raft consensus — writes are confirmed only after majority of nodes have the message.

---

**Next Step:** [Node.js Code Examples](./07-nodejs-examples.md)
