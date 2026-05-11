---
id: production-best-practices
title: "Production Best Practices"
---

# Production Best Practices

> Running RabbitMQ in development is easy. Running it in production without losing messages, without downtime, and without performance bottlenecks — that requires these practices.

## 1. Connection & Channel Management

```
  ✗ BAD: New connection per request
  app.post('/order', async (req, res) => {
    const conn = await amqp.connect(url);  // TCP handshake every request!
    const ch = await conn.createChannel();
    ch.sendToQueue(...);
    await conn.close();
  });
  // ~3ms overhead per connection. At 1000 req/s = 3000ms wasted.

  ✓ GOOD: Shared connection, reused channels
  // app.js (startup)
  const conn = await amqp.connect(url);
  const publishChannel = await conn.createConfirmChannel();

  // routes/order.js
  app.post('/order', async (req, res) => {
    publishChannel.publish(...);  // Reuse channel!
  });
```

**Rules of thumb:**
- 1 connection per application instance
- 1 channel per publisher/consumer (Node.js: ~2-5 channels)
- NEVER share a channel between a consumer and publisher

---

## 2. Monitoring Key Metrics

| Metric | Alert Threshold |
|--------|----------------|
| Queue depth | > 10,000 (growing trend) |
| Publish rate | Sudden spike > 3x average |
| Deliver rate | Drops to 0 (consumer dead?) |
| Unacked messages | > prefetch × consumers |
| Memory usage | > 80% of watermark |
| Consumer count | Drops below expected |

```bash
# Enable management UI
rabbitmq-plugins enable rabbitmq_management
# Access: http://localhost:15672 (guest/guest)

# Enable Prometheus metrics
rabbitmq-plugins enable rabbitmq_prometheus
# Scrape: http://localhost:15692/metrics
```

---

## 3. Clustering for High Availability

```mermaid
graph TD
    LB[Load Balancer - HAProxy] --> N1[Node 1 - disk]
    LB --> N2[Node 2 - disk]
    LB --> N3[Node 3 - ram]
    App[Your Application] --> LB
```

**What's shared across cluster:** Exchange/queue metadata, user permissions.
**What's NOT shared:** Queue contents (use Quorum Queues for replication).

---

## 4. When to Use Which Queue Type

| Scenario | Queue Type |
|----------|-----------|
| Development / testing | Classic |
| Need priority queues | Classic |
| Production with HA | **Quorum** |
| Zero message loss (payments) | **Quorum** |
| Multiple consumers, replay | **Stream** |
| Event sourcing | **Stream** |

---

## 5. Heartbeat & Recovery

```js
// Production connection with heartbeat
const conn = await amqp.connect('amqp://localhost', {
  heartbeat: 30,  // Detect dead connections in 60s (2x interval)
});

// For production: use amqp-connection-manager
const amqpManager = require('amqp-connection-manager');
const connection = amqpManager.connect(['amqp://node1', 'amqp://node2'], {
  heartbeatIntervalInSeconds: 30,
  reconnectTimeInSeconds: 5,
});

// Channel wrapper auto-recreates on reconnect
const channelWrapper = connection.createChannel({
  json: true,
  setup: async (channel) => {
    await channel.assertQueue('my_queue', { durable: true });
    await channel.prefetch(1);
    await channel.consume('my_queue', handler);
  },
});

// Messages are buffered if connection is down
await channelWrapper.sendToQueue('my_queue', { hello: 'world' });
```

---

## 💡 Topic-Wise Interview Prep

### Q1: Your RabbitMQ node goes down. How do you ensure zero message loss?
**Answer:** Layer 1: Persistent messages + durable queues (survive restart). Layer 2: **Quorum Queues** (Raft consensus across 3+ nodes, write confirmed after majority). Layer 3: Publisher confirms (producer knows broker got the message). Layer 4: Manual consumer acks (message stays until processed). Layer 5: HA load balancer (clients auto-route to surviving nodes).

### Q2: Messages are piling up and consumers can't keep up. How do you scale?
**Answer:** Step 1: Check consumer count and prefetch. Step 2: Add more consumer instances (just run more copies of same code, Kubernetes can `--scale worker=10`). Step 3: Tune prefetch (if too low, increase it). Step 4: Optimize consumer code (batch DB writes, async I/O). Step 5: Shard by routing key (`orders.us` → `us_queue`, `orders.eu` → `eu_queue`).

---

**Next Step:** [Design Patterns & Scenarios](./09-design-patterns.md)
