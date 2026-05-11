---
id: architecture
title: "Architecture Deep Dive"
---

# Architecture Deep Dive: Connections, Channels & Prefetch

> A RabbitMQ Broker is not just a simple pipe. It has **Virtual Hosts** for isolation, **Connections** for communication, and **Channels** for efficiency. Understanding this is crucial for production.

## 1. Broker, Virtual Hosts, Connections, Channels

```mermaid
graph TD
    subgraph "RabbitMQ Broker"
        subgraph "VHost: /production"
            E1[Exchange A] --> Q1[Queue 1]
            E1 --> Q2[Queue 2]
        end
        subgraph "VHost: /staging"
            E2[Exchange A] --> Q3[Queue 1]
        end
    end
    App[Your App] --> |TCP Connection| Broker
```

- **Broker:** The RabbitMQ server process. Can be single node or a cluster.
- **Virtual Host (vhost):** Logical partition with its own exchanges, queues, bindings, users. Like separate databases. Default is `/`.
- **Connection:** A TCP connection. Expensive to open (TCP + TLS + AMQP handshake). Use **one per app instance**.
- **Channel:** Lightweight virtual connection inside a TCP connection. Cheap. Use **one per thread/operation type**.

---

## 2. Channel Multiplexing

One TCP connection can carry many channels. This is how AMQP avoids the overhead of opening many TCP connections.

```
  BAD:  10 consumers = 10 TCP connections = 10x overhead
  GOOD: 10 consumers = 1 TCP connection + 10 channels
```

```js
const amqp = require('amqplib');

async function setup() {
  // One TCP connection
  const connection = await amqp.connect('amqp://localhost');

  // Multiple channels on that connection
  const publishChannel = await connection.createChannel();       // Channel 1
  const consumeChannel = await connection.createChannel();       // Channel 2
  const confirmChannel = await connection.createConfirmChannel(); // Channel 3

  // Each channel works independently
  publishChannel.sendToQueue('orders', Buffer.from('new order'));
  consumeChannel.consume('emails', (msg) => {
    consumeChannel.ack(msg);
  });
}
```

---

## 3. Prefetch Count (QoS) — Critical for Production

Prefetch controls **how many unacknowledged messages** a consumer can hold. This is key for load balancing.

```mermaid
graph LR
    Q[Queue: M1 M2 M3 M4 M5 M6] --> |prefetch=1| C1[Consumer A: M1]
    Q --> |prefetch=1| C2[Consumer B: M2]
    Q --> |prefetch=1| C3[Consumer C: M3]
```

| Task Type | Recommended Prefetch |
|-----------|---------------------|
| Heavy (image processing, PDF generation) | `1` |
| Medium (DB writes, email sending) | `5-10` |
| Lightweight (logging, metrics) | `50-100` |
| Very light (cache invalidation) | `100-250` |
| Unlimited (dangerous!) | `0` |

```js
await channel.prefetch(1);  // Fair dispatch — one at a time
await channel.prefetch(50); // High throughput — buffer 50 messages
```

---

## 💡 Topic-Wise Interview Prep

### Q1: Why should you NEVER share a channel between a consumer and a publisher?
**Answer:** Consumer acks and publisher confirms can conflict on the same channel. If a consumer nack causes a channel error, the publisher on that same channel also dies. Always use **separate channels** for publishing and consuming.

### Q2: What is the AMQP heartbeat and why is it important?
**Answer:** The heartbeat is a periodic signal sent between client and broker to detect dead connections. If no heartbeat is received within `2x` the interval, the connection is considered dead. Without heartbeats, a crashed client may leave "ghost consumers" that hold messages without processing them. Set `heartbeat: 30` in production.

---

**Next Step:** [Exchange Types: The Heart of Routing](./03-exchange-types.md)
