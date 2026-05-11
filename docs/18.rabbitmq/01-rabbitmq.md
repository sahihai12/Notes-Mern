---
id: rabbitmq-complete
title: RabbitMQ - Complete Guide
---

A complete, in-depth guide to RabbitMQ for experienced Node.js developers. This covers architecture, exchange types, reliability patterns, advanced features, production best practices, and real-world code examples using `amqplib`. If you are looking for a Kafka vs RabbitMQ comparison, see [Kafka vs RabbitMQ](../13.kafka/11-apache-kafka.md).

---

## 1. What is RabbitMQ?

RabbitMQ is an **open-source message broker** -- software that accepts, stores, and forwards messages between applications. It implements the **AMQP 0-9-1** (Advanced Message Queuing Protocol) and supports additional protocols like MQTT, STOMP, and HTTP via plugins.

### 1.1 Real-World Analogy: The Postal Service

Think of RabbitMQ as a **post office**.

```
  YOU (Producer)                POST OFFICE (RabbitMQ)              RECIPIENT (Consumer)
  ┌─────────────┐              ┌──────────────────────┐            ┌─────────────────┐
  │             │              │                      │            │                 │
  │  Write a    │   drop off   │  Sorting Center      │  deliver   │  Opens letter   │
  │  letter     │─────────────►│  (Exchange)          │───────────►│  and reads it   │
  │             │              │       │               │            │                 │
  │  Put address│              │       ▼               │            │  Signs for      │
  │  on envelope│              │  Mailbox/PO Box      │            │  delivery (ack) │
  │  (routing   │              │  (Queue)             │            │                 │
  │   key)      │              │                      │            │                 │
  └─────────────┘              └──────────────────────┘            └─────────────────┘

  - You don't hand the letter directly to the recipient
  - The post office sorts it based on the address (routing key)
  - The letter waits in a mailbox (queue) until the recipient picks it up
  - The recipient confirms receipt (acknowledgment)
  - If undeliverable, it goes to the dead letter office (DLX)
```

**Without a message broker:**

```
  Service A ──────► Service B          Problem: What if B is down?
                                       A has to wait, retry, handle errors.
                                       Tight coupling!
```

**With RabbitMQ:**

```
  Service A ──► RabbitMQ ──► Service B     B is down? No problem.
                   │                        Message waits in queue.
                   │                        B picks it up when it's back.
                   └── Decoupled!           A doesn't even know about B.
```

### 1.2 AMQP 0-9-1 Protocol Explained Simply

AMQP (Advanced Message Queuing Protocol) is the **wire-level protocol** that RabbitMQ speaks. Think of it as the "language" that producers, consumers, and the broker use to talk to each other.

```
  AMQP 0-9-1 defines:

  ┌────────────────────────────────────────────────────────┐
  │                                                        │
  │  1. Exchanges    - Where messages arrive first         │
  │  2. Queues       - Where messages wait                 │
  │  3. Bindings     - Rules connecting exchanges→queues   │
  │  4. Messages     - The actual data being sent          │
  │  5. Connections  - TCP connection to broker             │
  │  6. Channels     - Lightweight "virtual connections"    │
  │                    multiplexed over one TCP connection  │
  │                                                        │
  └────────────────────────────────────────────────────────┘
```

Key properties of AMQP:
- **Programmable routing** -- the broker decides where messages go based on rules (bindings + routing keys), not hard-coded destinations
- **Binary protocol** -- efficient over the wire (not text-based like HTTP)
- **Connection-oriented** -- uses long-lived TCP connections
- **Channel multiplexing** -- multiple logical streams over one TCP connection

### 1.3 What Problems Does RabbitMQ Solve?

| Problem | How RabbitMQ Solves It |
|---------|----------------------|
| **Tight coupling** | Producer and consumer don't know about each other |
| **Service downtime** | Messages wait in queue until consumer is ready |
| **Traffic spikes** | Queue absorbs bursts; consumers process at their own pace |
| **One-to-many delivery** | Fanout exchange broadcasts to many queues |
| **Complex routing** | Topic and header exchanges route messages by pattern |
| **Retry logic** | Dead Letter Exchanges + TTL enable automatic retries |
| **Load balancing** | Multiple consumers on one queue = work distribution |
| **Cross-language** | AMQP is language-agnostic; any language can produce/consume |

---

## 2. Architecture Deep Dive

### 2.1 The Full Message Flow

```
  ┌──────────┐     publish      ┌──────────────────────────────────────────────────┐
  │          │    (routing_key)  │               RABBITMQ BROKER                    │
  │ Producer │─────────────────►│  ┌──────────┐   binding    ┌─────────┐           │
  │          │                  │  │          │──(key match)──│ Queue 1 │──────┐    │
  └──────────┘                  │  │ Exchange │               └─────────┘      │    │
                                │  │          │   binding    ┌─────────┐      │    │
                                │  │          │──(key match)──│ Queue 2 │──┐   │    │
                                │  └──────────┘               └─────────┘  │   │    │
                                │                                          │   │    │
                                └──────────────────────────────────────────┼───┼────┘
                                                                           │   │
                                                              consume      │   │  consume
                                                                           ▼   ▼
                                                                    ┌──────────────┐
                                                                    │  Consumer A  │
                                                                    └──────────────┘
                                                                    ┌──────────────┐
                                                                    │  Consumer B  │
                                                                    └──────────────┘
```

**Step-by-step:**

1. **Producer** publishes a message to an **Exchange** with a **routing key**
2. **Exchange** receives the message and decides which **Queue(s)** to route it to based on **Bindings** and the routing key
3. **Queue** stores the message until a **Consumer** is ready
4. **Consumer** receives the message and sends an **acknowledgment (ack)** back to the broker
5. Broker **removes** the message from the queue after ack

### 2.2 Broker, Virtual Hosts, Connections, Channels

```
  ┌─────────────────────────────────────────────────────────────┐
  │                      RABBITMQ BROKER                        │
  │                                                             │
  │  ┌───────────────────────────────────────────────────────┐  │
  │  │  Virtual Host: /production                            │  │
  │  │                                                       │  │
  │  │  ┌────────────┐  ┌────────────┐  ┌────────────┐      │  │
  │  │  │ Exchange A │  │ Exchange B │  │ Exchange C │      │  │
  │  │  └─────┬──────┘  └─────┬──────┘  └─────┬──────┘      │  │
  │  │        │               │               │              │  │
  │  │  ┌─────▼──┐  ┌────────▼─┐  ┌──────────▼───┐          │  │
  │  │  │Queue 1 │  │ Queue 2  │  │   Queue 3    │          │  │
  │  │  └────────┘  └──────────┘  └──────────────┘          │  │
  │  │                                                       │  │
  │  │  Users: app_prod (full access), monitor (read only)   │  │
  │  └───────────────────────────────────────────────────────┘  │
  │                                                             │
  │  ┌───────────────────────────────────────────────────────┐  │
  │  │  Virtual Host: /staging                               │  │
  │  │                                                       │  │
  │  │  ┌────────────┐  ┌────────────┐                       │  │
  │  │  │ Exchange A │  │ Exchange B │  (completely separate) │  │
  │  │  └─────┬──────┘  └─────┬──────┘                       │  │
  │  │  ┌─────▼──┐  ┌────────▼─┐                             │  │
  │  │  │Queue 1 │  │ Queue 2  │                             │  │
  │  │  └────────┘  └──────────┘                             │  │
  │  │                                                       │  │
  │  │  Users: app_staging (full access)                     │  │
  │  └───────────────────────────────────────────────────────┘  │
  │                                                             │
  └─────────────────────────────────────────────────────────────┘
```

**Broker** -- The RabbitMQ server process. Receives, stores, and delivers messages. Can be a single node or a cluster of nodes.

**Virtual Host (vhost)** -- A logical partition inside the broker. Each vhost has its own exchanges, queues, bindings, users, and permissions. Think of it as a separate "database" -- completely isolated. Default vhost is `/`.

**Connection** -- A TCP connection between your application and the broker. Opening connections is expensive (TCP handshake, TLS negotiation, AMQP handshake). You should have **one connection per application instance** (or a small pool).

**Channel** -- A lightweight, virtual connection inside a TCP connection. All AMQP operations happen on channels. You can have many channels per connection. Use **one channel per thread/operation type**.

### 2.3 Channel Multiplexing Over a Single TCP Connection

```
  Your Node.js Application                       RabbitMQ Broker
  ┌─────────────────────────┐                    ┌──────────────────┐
  │                         │                    │                  │
  │  ┌──── Channel 1 ────┐ │                    │  Channel 1:      │
  │  │ Producer (orders)  │ │                    │  publish orders  │
  │  └────────────────────┘ │   Single TCP       │                  │
  │                         │   Connection       │  Channel 2:      │
  │  ┌──── Channel 2 ────┐ │◄═══════════════════►  consume emails  │
  │  │ Consumer (emails)  │ │   (port 5672)      │                  │
  │  └────────────────────┘ │                    │  Channel 3:      │
  │                         │   Multiplexed!     │  consume payments│
  │  ┌──── Channel 3 ────┐ │   All channels     │                  │
  │  │ Consumer (payments)│ │   share one TCP    │                  │
  │  └────────────────────┘ │   connection       │                  │
  │                         │                    │                  │
  └─────────────────────────┘                    └──────────────────┘

  WHY channels?
  ┌────────────────────────────────────────────────────────────┐
  │  TCP connections are expensive (handshake, TLS, memory)    │
  │  Channels are cheap (just a number in the AMQP frame)      │
  │                                                            │
  │  BAD:  10 consumers = 10 TCP connections = 10x overhead    │
  │  GOOD: 10 consumers = 1 TCP connection + 10 channels       │
  └────────────────────────────────────────────────────────────┘
```

**How it works internally:**

Every AMQP frame includes a channel number. The broker and client demultiplex frames from the single TCP stream based on this number. Each channel operates independently -- an error on one channel does not affect others.

```js
// Node.js: One connection, multiple channels
const amqp = require('amqplib');

async function setup() {
  // One TCP connection
  const connection = await amqp.connect('amqp://localhost');

  // Multiple channels on that connection
  const publishChannel = await connection.createChannel();   // Channel 1
  const consumeChannel = await connection.createChannel();   // Channel 2
  const confirmChannel = await connection.createConfirmChannel(); // Channel 3

  // Each channel works independently
  await publishChannel.assertQueue('orders');
  await consumeChannel.assertQueue('emails');

  // Publish on channel 1
  publishChannel.sendToQueue('orders', Buffer.from('new order'));

  // Consume on channel 2
  consumeChannel.consume('emails', (msg) => {
    console.log('Email task:', msg.content.toString());
    consumeChannel.ack(msg);
  });
}
```

### 2.4 Prefetch Count (QoS)

Prefetch count controls **how many unacknowledged messages** a consumer can have at once. This is critical for load balancing and preventing consumer overload.

```
  prefetch = 1 (conservative, fair dispatch)

  Queue: [M1] [M2] [M3] [M4] [M5] [M6]

  Consumer A gets M1 ──► processing... (busy, won't get more until ack)
  Consumer B gets M2 ──► done! ack! gets M4 ──► processing...
  Consumer C gets M3 ──► done! ack! gets M5 ──► processing...

  Result: Work is evenly distributed. Slow consumer doesn't hog messages.
  Downside: Lower throughput (broker waits for ack before sending next)

  ──────────────────────────────────────────────────────────────

  prefetch = 10 (aggressive, higher throughput)

  Queue: [M1] [M2] [M3] ... [M30]

  Consumer A gets M1-M10  ──► processing batch...
  Consumer B gets M11-M20 ──► processing batch...
  Consumer C gets M21-M30 ──► processing batch...

  Result: Higher throughput (less round-trips to broker)
  Downside: If Consumer A crashes, M1-M10 are requeued (wasted work)
```

```js
// Set prefetch count
const channel = await connection.createChannel();

// Per-consumer prefetch (default behavior)
await channel.prefetch(1);  // Fair dispatch - one at a time

// For high-throughput lightweight tasks
await channel.prefetch(50); // Buffer 50 messages per consumer
```

**Guidelines for prefetch:**
- **1** -- Heavy tasks (image processing, PDF generation, external API calls)
- **10-50** -- Medium tasks (database writes, email sending)
- **100-250** -- Lightweight tasks (logging, metrics, cache invalidation)
- **0** -- Unlimited (dangerous! consumer can be overwhelmed)

---

## 3. Exchange Types

Every message in RabbitMQ goes through an exchange first. The exchange decides which queue(s) get the message based on its type and the routing rules.

```
  ┌─────────────────────────────────────────────────────────────┐
  │                    EXCHANGE TYPES OVERVIEW                  │
  │                                                             │
  │  Type       │  Routing Logic           │  Use Case          │
  │  ───────────┼──────────────────────────┼──────────────────  │
  │  Direct     │  Exact routing key match │  Task routing      │
  │  Fanout     │  Broadcast to ALL queues │  Notifications     │
  │  Topic      │  Pattern matching (* #)  │  Event routing     │
  │  Headers    │  Message header matching │  Complex routing   │
  │  Default "" │  Queue name = routing key│  Simple point-to-  │
  │             │                          │  point             │
  └─────────────────────────────────────────────────────────────┘
```

### 3.1 Direct Exchange

Routes messages to queues where the **binding key exactly matches** the routing key.

```
  Producer publishes with routing_key = "error"

                          ┌──────────────────┐
                          │  Direct Exchange  │
                          │  "log_exchange"   │
                          └────────┬─────────┘
                                   │
                    ┌──────────────┼──────────────┐
                    │              │              │
             binding key     binding key    binding key
              "error"         "info"         "warning"
                    │              │              │
                    ▼              ▼              ▼
              ┌──────────┐  ┌──────────┐  ┌──────────┐
              │ error_q  │  │  info_q  │  │ warn_q   │
              │ ✅ MATCH │  │ ✗ skip   │  │ ✗ skip   │
              └──────────┘  └──────────┘  └──────────┘
                    │
                    ▼
              ┌──────────┐
              │ Consumer │  Only this consumer gets the message
              └──────────┘
```

**Use case:** Log level routing -- errors go to alerting service, info goes to analytics, warnings go to monitoring.

```js
const amqp = require('amqplib');

// ── Producer: Send logs with severity levels ──
async function producer() {
  const conn = await amqp.connect('amqp://localhost');
  const ch = await conn.createChannel();

  const exchange = 'direct_logs';
  await ch.assertExchange(exchange, 'direct', { durable: true });

  // Publish an error log
  ch.publish(exchange, 'error', Buffer.from('Database connection failed!'), {
    persistent: true,
  });

  // Publish an info log
  ch.publish(exchange, 'info', Buffer.from('User logged in'), {
    persistent: true,
  });

  // Publish a warning log
  ch.publish(exchange, 'warning', Buffer.from('Disk space low'), {
    persistent: true,
  });

  console.log('Logs sent');
  setTimeout(() => conn.close(), 500);
}

// ── Consumer: Only receive error logs ──
async function errorConsumer() {
  const conn = await amqp.connect('amqp://localhost');
  const ch = await conn.createChannel();

  const exchange = 'direct_logs';
  await ch.assertExchange(exchange, 'direct', { durable: true });

  // Create a queue and bind it to "error" routing key only
  const q = await ch.assertQueue('error_logs', { durable: true });
  await ch.bindQueue(q.queue, exchange, 'error');

  await ch.prefetch(1);
  ch.consume(q.queue, (msg) => {
    console.log(`[ERROR] ${msg.content.toString()}`);
    // Send to PagerDuty, Slack alert, etc.
    ch.ack(msg);
  });
}

// ── Consumer: Receive all log levels ──
async function allLogsConsumer() {
  const conn = await amqp.connect('amqp://localhost');
  const ch = await conn.createChannel();

  const exchange = 'direct_logs';
  await ch.assertExchange(exchange, 'direct', { durable: true });

  const q = await ch.assertQueue('all_logs', { durable: true });

  // Bind to ALL severity levels
  await ch.bindQueue(q.queue, exchange, 'error');
  await ch.bindQueue(q.queue, exchange, 'info');
  await ch.bindQueue(q.queue, exchange, 'warning');

  ch.consume(q.queue, (msg) => {
    console.log(`[${msg.fields.routingKey.toUpperCase()}] ${msg.content.toString()}`);
    ch.ack(msg);
  });
}
```

### 3.2 Fanout Exchange

Ignores routing keys entirely. **Broadcasts every message to ALL bound queues.** Every consumer gets every message.

```
  Producer publishes (routing key is ignored)

                          ┌──────────────────┐
                          │  Fanout Exchange  │
                          │  "notifications"  │
                          └────────┬─────────┘
                                   │
                    ┌──────────────┼──────────────┐
                    │              │              │
                    ▼              ▼              ▼
              ┌──────────┐  ┌──────────┐  ┌──────────┐
              │ email_q  │  │  sms_q   │  │ push_q   │
              │ ✅ gets  │  │ ✅ gets  │  │ ✅ gets  │
              │ message  │  │ message  │  │ message  │
              └────┬─────┘  └────┬─────┘  └────┬─────┘
                   │              │              │
                   ▼              ▼              ▼
              ┌──────────┐  ┌──────────┐  ┌──────────┐
              │  Email   │  │   SMS    │  │  Push    │
              │ Service  │  │ Service  │  │ Service  │
              └──────────┘  └──────────┘  └──────────┘

  ALL three services get EVERY notification message!
```

**Use case:** User signup event -- send welcome email, send SMS verification, create analytics event, update CRM -- all services need the same event.

```js
const amqp = require('amqplib');

// ── Producer: Broadcast a user signup event ──
async function broadcastSignup(userData) {
  const conn = await amqp.connect('amqp://localhost');
  const ch = await conn.createChannel();

  const exchange = 'user_events';
  await ch.assertExchange(exchange, 'fanout', { durable: true });

  const message = JSON.stringify({
    event: 'user.signup',
    data: userData,
    timestamp: new Date().toISOString(),
  });

  // Routing key is ignored for fanout, but we pass one for logging
  ch.publish(exchange, '', Buffer.from(message), { persistent: true });

  console.log('Signup event broadcast:', userData.email);
  setTimeout(() => conn.close(), 500);
}

// ── Consumer: Email service ──
async function emailService() {
  const conn = await amqp.connect('amqp://localhost');
  const ch = await conn.createChannel();

  await ch.assertExchange('user_events', 'fanout', { durable: true });
  const q = await ch.assertQueue('email_service_queue', { durable: true });
  await ch.bindQueue(q.queue, 'user_events', ''); // binding key ignored for fanout

  await ch.prefetch(5);
  ch.consume(q.queue, (msg) => {
    const event = JSON.parse(msg.content.toString());
    console.log(`[EMAIL] Sending welcome email to ${event.data.email}`);
    // ... send email logic
    ch.ack(msg);
  });
}

// ── Consumer: Analytics service ──
async function analyticsService() {
  const conn = await amqp.connect('amqp://localhost');
  const ch = await conn.createChannel();

  await ch.assertExchange('user_events', 'fanout', { durable: true });
  const q = await ch.assertQueue('analytics_service_queue', { durable: true });
  await ch.bindQueue(q.queue, 'user_events', '');

  await ch.prefetch(10);
  ch.consume(q.queue, (msg) => {
    const event = JSON.parse(msg.content.toString());
    console.log(`[ANALYTICS] Tracking signup: ${event.data.email}`);
    // ... track event logic
    ch.ack(msg);
  });
}
```

### 3.3 Topic Exchange

Routes messages based on **wildcard pattern matching** on the routing key. Routing keys are dot-separated words like `order.us.created`.

```
  Wildcard rules:
    *  (star)  = matches exactly ONE word
    #  (hash)  = matches ZERO or MORE words

  Examples:
    "order.*.created"   matches "order.us.created", "order.eu.created"
    "order.#"           matches "order", "order.us", "order.us.created"
    "#.error"           matches "app.error", "app.db.error", "error"
```

```
  Producer publishes: routing_key = "order.us.created"

                         ┌──────────────────────┐
                         │   Topic Exchange      │
                         │   "events"            │
                         └──────────┬───────────┘
                                    │
              ┌─────────────────────┼─────────────────────┐
              │                     │                     │
     binding pattern         binding pattern       binding pattern
    "order.*.created"        "order.#"             "order.eu.*"
              │                     │                     │
              ▼                     ▼                     ▼
        ┌───────────┐        ┌───────────┐        ┌───────────┐
        │ new_order │        │ order_all │        │  eu_order │
        │ ✅ MATCH  │        │ ✅ MATCH  │        │ ✗ skip    │
        │ us=*      │        │ # matches │        │ us ≠ eu   │
        └───────────┘        │ everything│        └───────────┘
                             └───────────┘
```

**Use case:** Microservice event routing -- services subscribe only to the events they care about.

```js
const amqp = require('amqplib');

// ── Producer: Publish domain events ──
async function publishEvent(routingKey, data) {
  const conn = await amqp.connect('amqp://localhost');
  const ch = await conn.createChannel();

  const exchange = 'domain_events';
  await ch.assertExchange(exchange, 'topic', { durable: true });

  ch.publish(exchange, routingKey, Buffer.from(JSON.stringify(data)), {
    persistent: true,
  });

  console.log(`Published [${routingKey}]:`, data);
  setTimeout(() => conn.close(), 500);
}

// Publish various events
// publishEvent('order.us.created', { orderId: '123', region: 'us' });
// publishEvent('order.eu.created', { orderId: '456', region: 'eu' });
// publishEvent('order.us.cancelled', { orderId: '123' });
// publishEvent('payment.us.completed', { orderId: '123', amount: 99.99 });

// ── Consumer: US order service (only US orders) ──
async function usOrderService() {
  const conn = await amqp.connect('amqp://localhost');
  const ch = await conn.createChannel();

  await ch.assertExchange('domain_events', 'topic', { durable: true });
  const q = await ch.assertQueue('us_order_service', { durable: true });

  // Subscribe to all US order events
  await ch.bindQueue(q.queue, 'domain_events', 'order.us.*');

  await ch.prefetch(1);
  ch.consume(q.queue, (msg) => {
    const event = JSON.parse(msg.content.toString());
    console.log(`[US ORDERS] ${msg.fields.routingKey}:`, event);
    ch.ack(msg);
  });
}

// ── Consumer: All orders, all regions ──
async function orderAnalytics() {
  const conn = await amqp.connect('amqp://localhost');
  const ch = await conn.createChannel();

  await ch.assertExchange('domain_events', 'topic', { durable: true });
  const q = await ch.assertQueue('order_analytics', { durable: true });

  // Subscribe to ALL order events using #
  await ch.bindQueue(q.queue, 'domain_events', 'order.#');

  await ch.prefetch(10);
  ch.consume(q.queue, (msg) => {
    const event = JSON.parse(msg.content.toString());
    console.log(`[ANALYTICS] ${msg.fields.routingKey}:`, event);
    ch.ack(msg);
  });
}

// ── Consumer: Everything that was created ──
async function creationAuditLog() {
  const conn = await amqp.connect('amqp://localhost');
  const ch = await conn.createChannel();

  await ch.assertExchange('domain_events', 'topic', { durable: true });
  const q = await ch.assertQueue('creation_audit', { durable: true });

  // Subscribe to all "created" events regardless of domain or region
  await ch.bindQueue(q.queue, 'domain_events', '#.created');

  await ch.prefetch(10);
  ch.consume(q.queue, (msg) => {
    const event = JSON.parse(msg.content.toString());
    console.log(`[AUDIT] Created:`, msg.fields.routingKey, event);
    ch.ack(msg);
  });
}
```

### 3.4 Headers Exchange

Routes messages based on **message headers** instead of routing keys. You define header matching rules when binding queues.

```
  Producer publishes with headers: { format: "pdf", type: "report" }

                          ┌──────────────────────┐
                          │  Headers Exchange     │
                          │  "document_exchange"  │
                          └──────────┬───────────┘
                                     │
              ┌──────────────────────┼──────────────────────┐
              │                      │                      │
      binding headers:         binding headers:       binding headers:
      format=pdf               format=pdf             format=csv
      x-match=any              type=report            x-match=any
                               x-match=all
              │                      │                      │
              ▼                      ▼                      ▼
        ┌───────────┐        ┌───────────┐         ┌───────────┐
        │ pdf_queue │        │ report_q  │         │ csv_queue │
        │ ✅ MATCH  │        │ ✅ MATCH  │         │ ✗ skip    │
        │ (any:pdf) │        │ (all:both)│         │ (no csv)  │
        └───────────┘        └───────────┘         └───────────┘

  x-match = "any"  →  at least ONE header must match
  x-match = "all"  →  ALL specified headers must match (default)
```

**Use case:** Document processing pipeline where routing depends on multiple properties like format, department, and priority.

```js
const amqp = require('amqplib');

// ── Producer: Publish with headers ──
async function publishDocument() {
  const conn = await amqp.connect('amqp://localhost');
  const ch = await conn.createChannel();

  const exchange = 'document_exchange';
  await ch.assertExchange(exchange, 'headers', { durable: true });

  // Publish a PDF report
  ch.publish(exchange, '', Buffer.from('PDF report content'), {
    persistent: true,
    headers: {
      format: 'pdf',
      type: 'report',
      department: 'finance',
    },
  });

  // Publish a CSV export
  ch.publish(exchange, '', Buffer.from('CSV export data'), {
    persistent: true,
    headers: {
      format: 'csv',
      type: 'export',
      department: 'analytics',
    },
  });

  console.log('Documents published');
  setTimeout(() => conn.close(), 500);
}

// ── Consumer: Process all PDFs (regardless of type) ──
async function pdfProcessor() {
  const conn = await amqp.connect('amqp://localhost');
  const ch = await conn.createChannel();

  await ch.assertExchange('document_exchange', 'headers', { durable: true });
  const q = await ch.assertQueue('pdf_processing', { durable: true });

  // Bind with headers: match ANY document that is PDF
  await ch.bindQueue(q.queue, 'document_exchange', '', {
    'x-match': 'any',       // at least one header must match
    format: 'pdf',
  });

  ch.consume(q.queue, (msg) => {
    console.log('[PDF] Processing:', msg.properties.headers);
    ch.ack(msg);
  });
}

// ── Consumer: Process only finance reports in PDF ──
async function financeReportProcessor() {
  const conn = await amqp.connect('amqp://localhost');
  const ch = await conn.createChannel();

  await ch.assertExchange('document_exchange', 'headers', { durable: true });
  const q = await ch.assertQueue('finance_reports', { durable: true });

  // Bind with headers: ALL must match
  await ch.bindQueue(q.queue, 'document_exchange', '', {
    'x-match': 'all',        // ALL headers must match
    format: 'pdf',
    type: 'report',
    department: 'finance',
  });

  ch.consume(q.queue, (msg) => {
    console.log('[FINANCE] Report received:', msg.properties.headers);
    ch.ack(msg);
  });
}
```

### 3.5 Default Exchange (Nameless Exchange)

Every RabbitMQ broker has a built-in default exchange with an empty string name `""`. It is a **direct exchange** that automatically binds every queue with a binding key equal to the queue name. You cannot explicitly bind or unbind from it.

```
  sendToQueue('my_queue', message)  is actually:
  publish('', 'my_queue', message)
    │                                       ┌──────────────────┐
    │  routing_key = "my_queue"             │ Default Exchange  │
    └──────────────────────────────────────►│       ""          │
                                            │                   │
                                            │ Auto-binds every  │
                                            │ queue by name     │
                                            └────────┬─────────┘
                                                     │
                                                     ▼
                                               ┌──────────┐
                                               │ my_queue  │
                                               └──────────┘
```

**Use case:** Simple point-to-point messaging where you just want to send a message directly to a specific queue by name.

```js
// The simplest way to send a message in RabbitMQ
const amqp = require('amqplib');

async function simple() {
  const conn = await amqp.connect('amqp://localhost');
  const ch = await conn.createChannel();

  const queue = 'task_queue';
  await ch.assertQueue(queue, { durable: true });

  // sendToQueue uses the default exchange under the hood
  ch.sendToQueue(queue, Buffer.from('Hello World'), { persistent: true });

  // This is equivalent to:
  // ch.publish('', 'task_queue', Buffer.from('Hello World'), { persistent: true });

  console.log('Message sent to task_queue');
  setTimeout(() => conn.close(), 500);
}
```

---

## 4. Message Lifecycle

### 4.1 Full Lifecycle

```
  ┌──────────┐    ┌──────────┐    ┌──────────┐    ┌──────────┐    ┌──────────┐
  │ PUBLISH  │───►│  ROUTE   │───►│  QUEUE   │───►│ DELIVER  │───►│   ACK    │
  │          │    │          │    │          │    │          │    │          │
  │ Producer │    │ Exchange │    │  Stored  │    │ Consumer │    │ Consumer │
  │ sends    │    │ decides  │    │  in RAM  │    │ receives │    │ confirms │
  │ message  │    │ which    │    │  or disk │    │ message  │    │ done     │
  │          │    │ queue(s) │    │          │    │          │    │          │
  └──────────┘    └──────────┘    └──────────┘    └──────────┘    └──────────┘
       │               │               │               │               │
       │  If confirm   │  No match?    │  Queue full?  │  prefetch     │  ack ──► remove
       │  mode: broker │  ──► drop or  │  ──► reject   │  limit?       │  nack ─► requeue
       │  sends back   │     return    │     or DLX    │  ──► wait     │         or DLX
       │  ack/nack     │               │               │               │  reject ► drop
       │               │               │               │               │         or DLX
       ▼               ▼               ▼               ▼               ▼
```

### 4.2 Message Properties

Every AMQP message has a body (payload) and properties (metadata).

```js
channel.publish('my_exchange', 'routing.key', Buffer.from(JSON.stringify(data)), {
  // ── Delivery ──
  persistent: true,        // Survive broker restart (deliveryMode: 2)
  expiration: '60000',     // TTL in milliseconds (string!)
  priority: 5,             // 0-255 (requires priority queue)

  // ── Content ──
  contentType: 'application/json',
  contentEncoding: 'utf-8',

  // ── Identification ──
  messageId: 'msg-uuid-123',        // Unique message ID
  correlationId: 'req-uuid-456',    // Links request to response (RPC)
  replyTo: 'response_queue',        // Queue to send response to (RPC)

  // ── Routing ──
  headers: {                         // Custom headers (for headers exchange)
    'x-retry-count': 0,
    'x-source': 'order-service',
  },

  // ── Metadata ──
  timestamp: Date.now(),             // Unix timestamp
  type: 'order.created',            // Application-specific type
  appId: 'order-service',           // Publishing application
  userId: 'guest',                  // Must match connection user
});
```

### 4.3 Publisher Confirms

By default, when you publish a message, you don't know if the broker received it. **Publisher confirms** let the broker acknowledge receipt.

```
  Without confirms (fire and forget):
  ┌──────────┐    publish     ┌──────────┐
  │ Producer │───────────────►│  Broker  │    Did it arrive? Who knows!
  └──────────┘                └──────────┘

  With confirms:
  ┌──────────┐    publish     ┌──────────┐
  │ Producer │───────────────►│  Broker  │
  │          │◄───────────────│          │    "Got it!" (ack)
  │          │    confirm     │          │    or "Failed!" (nack)
  └──────────┘                └──────────┘
```

```js
const amqp = require('amqplib');

async function publishWithConfirms() {
  const conn = await amqp.connect('amqp://localhost');

  // createConfirmChannel enables publisher confirms
  const ch = await conn.createConfirmChannel();

  await ch.assertExchange('orders', 'direct', { durable: true });

  const message = JSON.stringify({ orderId: '123', total: 99.99 });

  // Method 1: Callback-based confirm
  ch.publish('orders', 'new', Buffer.from(message), { persistent: true }, (err, ok) => {
    if (err) {
      console.error('Message was nacked! Broker rejected it:', err);
      // Retry or save to fallback store
    } else {
      console.log('Message confirmed by broker');
    }
  });

  // Method 2: Wait for all pending confirms
  await ch.waitForConfirms();
  console.log('All messages confirmed');

  // Method 3: Promise-based with individual tracking
  try {
    ch.publish('orders', 'new', Buffer.from(message), { persistent: true });
    await ch.waitForConfirms();
    console.log('Confirmed!');
  } catch (err) {
    console.error('Nacked!', err);
  }
}
```

### 4.4 Consumer Acknowledgments

Acknowledgments tell the broker what happened to a message after the consumer received it.

```
  Three options:
  ┌──────────────────────────────────────────────────────────────────┐
  │                                                                  │
  │  ack(msg)                  "Done! Remove from queue."            │
  │  ──────────────────────────────────────────────────              │
  │  Message is permanently removed from the queue.                  │
  │                                                                  │
  │  nack(msg, false, true)    "Failed! Put it back." (requeue)     │
  │  ──────────────────────────────────────────────────              │
  │  Message goes back to the queue for another consumer.            │
  │  WARNING: Can cause infinite loop if message always fails!       │
  │                                                                  │
  │  nack(msg, false, false)   "Failed! Don't requeue."             │
  │  ──────────────────────────────────────────────────              │
  │  Message is dropped OR sent to Dead Letter Exchange (if set).    │
  │                                                                  │
  │  reject(msg, false)        Same as nack with requeue=false       │
  │  reject(msg, true)         Same as nack with requeue=true        │
  │  ──────────────────────────────────────────────────              │
  │  reject can only handle one message; nack can batch.             │
  │                                                                  │
  └──────────────────────────────────────────────────────────────────┘
```

```js
// Manual acknowledgment (recommended for production)
ch.consume('orders', async (msg) => {
  try {
    const order = JSON.parse(msg.content.toString());
    await processOrder(order);

    // Success: acknowledge
    ch.ack(msg);
  } catch (err) {
    if (err.retryable) {
      // Transient error: requeue for retry
      ch.nack(msg, false, true);  // (msg, allUpTo, requeue)
    } else {
      // Permanent error: don't requeue (goes to DLX if configured)
      ch.nack(msg, false, false);
    }
  }
}, { noAck: false });  // IMPORTANT: noAck must be false for manual acks

// Auto-acknowledgment (dangerous in production!)
ch.consume('logs', (msg) => {
  console.log(msg.content.toString());
  // Message is automatically acked upon delivery
  // If your app crashes DURING processing, message is LOST
}, { noAck: true });
```

### 4.5 What Happens on nack/reject

```
  Message gets nacked or rejected
           │
           ├── requeue = true?
           │        │
           │        YES ──► Message goes back to FRONT of queue
           │                (may be delivered to same or different consumer)
           │
           │        NO  ──► Does queue have a Dead Letter Exchange (DLX)?
           │                     │
           │                     YES ──► Message is published to DLX
           │                     │       with x-death headers added
           │                     │       (contains reason, queue, time, count)
           │                     │
           │                     NO  ──► Message is DROPPED permanently
           │
           └── gone forever or in DLX
```

---

## 5. Reliability & Delivery Guarantees

### 5.1 Delivery Guarantee Levels

```
  ┌─────────────────────────────────────────────────────────────────────────┐
  │                      DELIVERY GUARANTEES                                │
  │                                                                         │
  │  AT-MOST-ONCE                                                          │
  │  ─────────────                                                          │
  │  "Fire and forget." Message may be lost, but never duplicated.          │
  │  How: noAck=true, no publisher confirms, non-persistent messages.       │
  │  Use: Metrics, logs, real-time sensor data (loss is acceptable).        │
  │                                                                         │
  │  AT-LEAST-ONCE  ← Most common in production                            │
  │  ─────────────────                                                      │
  │  "Message is delivered 1 or more times." Never lost, may be duplicated. │
  │  How: persistent messages + durable queues + publisher confirms         │
  │       + manual ack + consumer idempotency.                              │
  │  Use: Orders, payments, emails (handle duplicates in consumer).         │
  │                                                                         │
  │  EXACTLY-ONCE                                                           │
  │  ─────────────                                                          │
  │  "Message is delivered exactly once." The holy grail.                   │
  │  Reality: IMPOSSIBLE to guarantee in distributed systems without        │
  │  some form of idempotency or deduplication at the consumer.             │
  │  Closest approach: at-least-once + idempotent consumer                  │
  │  (check messageId/correlationId in DB before processing).               │
  │                                                                         │
  └─────────────────────────────────────────────────────────────────────────┘
```

### 5.2 The Full Reliability Stack

To prevent message loss, you need **both** persistent messages AND durable queues. Either alone is not enough.

```
  ┌──────────────────────────────────────────────────────────────────┐
  │                    BOTH NEEDED FOR DURABILITY                    │
  │                                                                  │
  │  Durable Queue         +       Persistent Message                │
  │  (survives restart)            (written to disk)                 │
  │                                                                  │
  │  ch.assertQueue('q', {         ch.publish(ex, key, msg, {       │
  │    durable: true               persistent: true                 │
  │  })                            })                                │
  │                                                                  │
  │  Without durable queue: Queue is deleted on broker restart       │
  │  Without persistent:    Message stays in RAM, lost on restart    │
  │  With both:             Message survives broker restart!         │
  │                                                                  │
  └──────────────────────────────────────────────────────────────────┘
```

```js
// Complete reliability setup
async function reliableSetup() {
  const conn = await amqp.connect('amqp://localhost');
  const ch = await conn.createConfirmChannel(); // 1. Publisher confirms

  // 2. Durable exchange (survives restart)
  await ch.assertExchange('orders', 'direct', { durable: true });

  // 3. Durable queue (survives restart)
  await ch.assertQueue('order_processing', { durable: true });

  await ch.bindQueue('order_processing', 'orders', 'new');

  // 4. Persistent message (written to disk)
  ch.publish('orders', 'new', Buffer.from(JSON.stringify({ orderId: '123' })), {
    persistent: true,  // deliveryMode: 2
  });

  // 5. Wait for broker confirmation
  await ch.waitForConfirms();

  // 6. Manual consumer ack
  await ch.prefetch(1);
  ch.consume('order_processing', async (msg) => {
    try {
      await processOrder(JSON.parse(msg.content.toString()));
      ch.ack(msg); // 7. Only ack after successful processing
    } catch (err) {
      ch.nack(msg, false, false); // Send to DLX on failure
    }
  }, { noAck: false });
}
```

### 5.3 Transactions vs Publisher Confirms

```
  Transactions (tx):
  ┌──────────────────────────────────────────────────────────────┐
  │  ch.txSelect()     // Enter transaction mode                  │
  │  ch.publish(...)   // Publish message                         │
  │  ch.publish(...)   // Publish another message                 │
  │  ch.txCommit()     // Commit -- both messages sent atomically │
  │  // or                                                        │
  │  ch.txRollback()   // Rollback -- neither message sent        │
  │                                                               │
  │  PROBLEM: 250x slower than confirms!                          │
  │  Each txCommit is synchronous and waits for broker fsync.     │
  │  Throughput drops from ~50,000 msg/s to ~200 msg/s.           │
  └──────────────────────────────────────────────────────────────┘

  Publisher Confirms (preferred):
  ┌──────────────────────────────────────────────────────────────┐
  │  ch = conn.createConfirmChannel()                             │
  │  ch.publish(...)   // Publish message (async)                 │
  │  ch.publish(...)   // Publish another (async)                 │
  │  await ch.waitForConfirms()  // Wait for all confirmations    │
  │                                                               │
  │  ADVANTAGE: Asynchronous! Multiple messages in flight.        │
  │  Throughput: ~50,000+ msg/s.                                  │
  │  USE THIS instead of transactions.                            │
  └──────────────────────────────────────────────────────────────┘
```

---

## 6. Advanced Features

### 6.1 Dead Letter Exchanges (DLX)

A Dead Letter Exchange is a normal exchange where "dead" messages are sent. A message becomes "dead" when:

1. **Rejected/nacked** with `requeue: false`
2. **TTL expired** (message or queue TTL)
3. **Queue length exceeded** (`x-max-length`)

```
  Normal flow with DLX:

  ┌──────────┐   publish   ┌──────────┐        ┌─────────────┐
  │ Producer │────────────►│ Exchange │───────►│ Main Queue  │
  └──────────┘             └──────────┘        │             │
                                                │  Arguments: │
                                                │  x-dead-    │
                                                │  letter-    │
                                                │  exchange:  │
                                                │  "dlx"      │
                                                └──────┬──────┘
                                                       │
                                               consumer nacks
                                               or TTL expires
                                               or queue full
                                                       │
                                                       ▼
                                                ┌──────────────┐
                                                │  DLX Exchange │
                                                │  "dlx"        │
                                                └──────┬───────┘
                                                       │
                                                       ▼
                                                ┌──────────────┐
                                                │  DLQ Queue   │
                                                │  (inspect,   │
                                                │   retry, or  │
                                                │   alert)     │
                                                └──────────────┘
```

**Retry pattern with DLX:**

```
  Retry flow (3 retries with delay):

  ┌────────┐    ┌─────────────┐  nack   ┌──────────────┐  TTL    ┌─────────────┐
  │Producer│───►│ Main Queue  │────────►│ Retry Queue  │────────►│ Main Queue  │
  └────────┘    │             │         │ (TTL: 5000ms)│  expire │ (retry #2)  │
                │ x-dead-     │         │ x-dead-      │  ──────►│             │
                │ letter-     │         │ letter-      │         │ nack again  │
                │ exchange:   │         │ exchange:    │         │ ──► retry   │
                │ "retry_dlx" │         │ "main_ex"    │         │ ──► retry   │
                └─────────────┘         └──────────────┘         │ ──► DLQ     │
                                                                  │ (3rd fail) │
                                                                  └─────────────┘
```

```js
const amqp = require('amqplib');

async function setupDLX() {
  const conn = await amqp.connect('amqp://localhost');
  const ch = await conn.createChannel();

  // 1. Create the Dead Letter Exchange and Queue
  await ch.assertExchange('dlx_exchange', 'direct', { durable: true });
  await ch.assertQueue('dead_letter_queue', { durable: true });
  await ch.bindQueue('dead_letter_queue', 'dlx_exchange', 'dead');

  // 2. Create the main exchange
  await ch.assertExchange('main_exchange', 'direct', { durable: true });

  // 3. Create the main queue WITH dead-letter configuration
  await ch.assertQueue('main_queue', {
    durable: true,
    arguments: {
      'x-dead-letter-exchange': 'dlx_exchange',     // Where dead messages go
      'x-dead-letter-routing-key': 'dead',           // Routing key for DLX
    },
  });
  await ch.bindQueue('main_queue', 'main_exchange', 'task');

  // 4. Publish a message
  ch.publish('main_exchange', 'task', Buffer.from('process this'), {
    persistent: true,
  });

  // 5. Consumer that may reject messages
  await ch.prefetch(1);
  ch.consume('main_queue', async (msg) => {
    try {
      const data = msg.content.toString();
      await processTask(data);
      ch.ack(msg);
    } catch (err) {
      console.error('Processing failed:', err.message);
      // requeue=false sends to DLX
      ch.nack(msg, false, false);
    }
  }, { noAck: false });

  // 6. DLQ consumer (alert, log, or manual retry)
  ch.consume('dead_letter_queue', (msg) => {
    const xDeath = msg.properties.headers['x-death'];
    console.log('Dead letter received:', {
      body: msg.content.toString(),
      reason: xDeath?.[0]?.reason,      // "rejected", "expired", "maxlen"
      queue: xDeath?.[0]?.queue,
      count: xDeath?.[0]?.count,        // How many times it was dead-lettered
      time: xDeath?.[0]?.time,
    });
    ch.ack(msg);
  });
}
```

### 6.2 Priority Queues

RabbitMQ supports message priorities. Messages with higher priority are delivered before lower-priority ones.

```
  Priority Queue (x-max-priority: 10)

  Before delivery, queue sorts by priority:

  ┌──────────────────────────────────────────────┐
  │ Queue (sorted):                              │
  │  [pri:10] [pri:8] [pri:5] [pri:3] [pri:1]  │
  │  ◄── delivered first        delivered last──►│
  └──────────────────────────────────────────────┘
```

```js
async function priorityQueue() {
  const conn = await amqp.connect('amqp://localhost');
  const ch = await conn.createChannel();

  // Declare queue with max priority (1-255, but 10 is recommended)
  await ch.assertQueue('priority_tasks', {
    durable: true,
    arguments: {
      'x-max-priority': 10,  // Enable priorities 0-10
    },
  });

  // Publish with different priorities
  ch.sendToQueue('priority_tasks', Buffer.from('Low priority task'), {
    persistent: true,
    priority: 1,
  });

  ch.sendToQueue('priority_tasks', Buffer.from('HIGH priority task'), {
    persistent: true,
    priority: 9,
  });

  ch.sendToQueue('priority_tasks', Buffer.from('Medium priority task'), {
    persistent: true,
    priority: 5,
  });

  // Consumer will receive: HIGH (9) → Medium (5) → Low (1)
  await ch.prefetch(1);
  ch.consume('priority_tasks', (msg) => {
    console.log(`[Priority ${msg.properties.priority}] ${msg.content.toString()}`);
    ch.ack(msg);
  });
}
```

**When to use:** Emergency notifications, VIP order processing, critical system tasks. Keep `x-max-priority` low (5-10) -- higher values increase memory and CPU overhead.

### 6.3 TTL (Time-To-Live)

Messages can expire. Two ways to set TTL:

```
  Per-Queue TTL: ALL messages in this queue expire after X ms
  ─────────────────────────────────────────────────────────────
  ch.assertQueue('temp_queue', {
    arguments: { 'x-message-ttl': 60000 }  // 60 seconds
  })

  Per-Message TTL: THIS specific message expires after X ms
  ─────────────────────────────────────────────────────────────
  ch.publish(exchange, key, msg, {
    expiration: '30000'   // 30 seconds (NOTE: string, not number!)
  })
```

```
  What happens when TTL expires:

  ┌─────────────┐                    ┌─────────────────┐
  │ Queue with  │   TTL expires      │  Dead Letter     │
  │ expired msg │──────────────────►│  Exchange (DLX)  │
  │             │   (if DLX set)     │                  │
  └─────────────┘                    └─────────────────┘
                    OR
                    TTL expires      Message is DROPPED
                    (no DLX set)     silently
```

```js
async function ttlExample() {
  const conn = await amqp.connect('amqp://localhost');
  const ch = await conn.createChannel();

  // Per-queue TTL: all messages expire after 30 seconds
  await ch.assertQueue('short_lived', {
    durable: true,
    arguments: {
      'x-message-ttl': 30000,                    // 30s for all messages
      'x-dead-letter-exchange': 'dlx_exchange',  // Expired → DLX
    },
  });

  // Per-message TTL: different expiration per message
  ch.sendToQueue('tasks', Buffer.from('urgent'), {
    expiration: '5000',   // Expires in 5 seconds
    persistent: true,
  });

  ch.sendToQueue('tasks', Buffer.from('normal'), {
    expiration: '60000',  // Expires in 60 seconds
    persistent: true,
  });

  // NOTE: Per-message TTL only works correctly when messages are at the
  // HEAD of the queue. RabbitMQ only checks TTL when delivering from the
  // head, so a message with 5s TTL behind a message with 60s TTL won't
  // be removed until the 60s message is consumed or expired first.
}
```

### 6.4 Delayed Messages

RabbitMQ does not natively support delayed messages, but you can achieve it two ways:

**Method 1: DLX + TTL trick (no plugins needed)**

```
  Message flow for 30-second delay:

  ┌──────────┐   publish   ┌───────────────────┐  TTL expires  ┌──────────────┐
  │ Producer │────────────►│ Delay Queue       │──────────────►│ Actual Queue │
  └──────────┘             │ (no consumers!)   │               │ (consumers   │
                           │ TTL: 30000ms      │               │  here)       │
                           │ DLX: actual_queue │               │              │
                           │ exchange          │               │              │
                           └───────────────────┘               └──────────────┘

  The delay queue has NO consumers. Messages sit there until TTL expires,
  then get dead-lettered to the actual processing queue.
```

```js
async function delayedMessage() {
  const conn = await amqp.connect('amqp://localhost');
  const ch = await conn.createChannel();

  // 1. The actual processing exchange and queue
  await ch.assertExchange('process_exchange', 'direct', { durable: true });
  await ch.assertQueue('process_queue', { durable: true });
  await ch.bindQueue('process_queue', 'process_exchange', 'task');

  // 2. The delay queue (no consumers! messages wait here until TTL)
  await ch.assertQueue('delay_30s', {
    durable: true,
    arguments: {
      'x-message-ttl': 30000,                        // 30 second delay
      'x-dead-letter-exchange': 'process_exchange',   // After TTL → real queue
      'x-dead-letter-routing-key': 'task',
    },
  });

  // 3. Publish to the delay queue (not the processing queue!)
  ch.sendToQueue('delay_30s', Buffer.from(JSON.stringify({
    task: 'send_reminder_email',
    userId: '123',
  })), { persistent: true });

  console.log('Message will be processed in ~30 seconds');

  // 4. Consumer on the actual processing queue
  ch.consume('process_queue', (msg) => {
    console.log('Processing delayed message:', msg.content.toString());
    ch.ack(msg);
  });
}
```

**Method 2: Delayed Message Exchange Plugin (rabbitmq_delayed_message_exchange)**

```js
// Requires: rabbitmq-plugins enable rabbitmq_delayed_message_exchange

async function delayedWithPlugin() {
  const conn = await amqp.connect('amqp://localhost');
  const ch = await conn.createChannel();

  // Declare delayed exchange
  await ch.assertExchange('delayed_exchange', 'x-delayed-message', {
    durable: true,
    arguments: { 'x-delayed-type': 'direct' },
  });

  await ch.assertQueue('delayed_tasks', { durable: true });
  await ch.bindQueue('delayed_tasks', 'delayed_exchange', 'task');

  // Publish with delay in headers
  ch.publish('delayed_exchange', 'task', Buffer.from('delayed task'), {
    persistent: true,
    headers: { 'x-delay': 30000 }, // 30 second delay
  });

  ch.consume('delayed_tasks', (msg) => {
    console.log('Received after delay:', msg.content.toString());
    ch.ack(msg);
  });
}
```

### 6.5 RPC Pattern (Request/Reply)

RabbitMQ can implement RPC using `correlationId` and `replyTo` properties.

```
  RPC Flow:

  ┌──────────┐  1. publish to "rpc_queue"    ┌──────────────┐
  │  Client  │  with replyTo="amq.gen-xxx"   │   RPC Queue  │
  │          │──────────────────────────────►│              │
  │          │  correlationId="abc-123"       │              │
  │          │                                └──────┬───────┘
  │          │                                       │
  │          │                                 2. Server consumes
  │          │                                    processes request
  │          │                                       │
  │          │  4. get response from                 │
  │          │     "amq.gen-xxx" where          3. Server publishes to
  │          │◄──────────────────────────────────  "amq.gen-xxx" (replyTo)
  │          │  correlationId="abc-123"             correlationId="abc-123"
  │          │  matches our request!
  └──────────┘

  amq.gen-xxx = exclusive, auto-delete reply queue (one per client)
```

```js
const amqp = require('amqplib');
const { v4: uuid } = require('uuid');

// ── RPC Server ──
async function rpcServer() {
  const conn = await amqp.connect('amqp://localhost');
  const ch = await conn.createChannel();

  const rpcQueue = 'rpc_fibonacci';
  await ch.assertQueue(rpcQueue, { durable: false });
  await ch.prefetch(1);

  console.log('RPC Server waiting for requests...');

  ch.consume(rpcQueue, (msg) => {
    const n = parseInt(msg.content.toString());
    console.log(`Computing fibonacci(${n})`);

    const result = fibonacci(n);

    // Send response to the replyTo queue with matching correlationId
    ch.sendToQueue(
      msg.properties.replyTo,
      Buffer.from(result.toString()),
      { correlationId: msg.properties.correlationId }
    );

    ch.ack(msg);
  });
}

function fibonacci(n) {
  if (n <= 1) return n;
  let a = 0, b = 1;
  for (let i = 2; i <= n; i++) {
    [a, b] = [b, a + b];
  }
  return b;
}

// ── RPC Client ──
async function rpcClient(n) {
  const conn = await amqp.connect('amqp://localhost');
  const ch = await conn.createChannel();

  // Create an exclusive reply queue (auto-named, auto-deleted)
  const replyQueue = await ch.assertQueue('', {
    exclusive: true,
    autoDelete: true,
  });

  const correlationId = uuid();

  return new Promise((resolve, reject) => {
    // Set a timeout for the RPC call
    const timeout = setTimeout(() => {
      reject(new Error('RPC timeout'));
    }, 10000);

    // Listen for the response
    ch.consume(replyQueue.queue, (msg) => {
      if (msg.properties.correlationId === correlationId) {
        clearTimeout(timeout);
        const result = msg.content.toString();
        console.log(`fibonacci(${n}) = ${result}`);
        resolve(parseInt(result));
        conn.close();
      }
    }, { noAck: true });

    // Send the request
    ch.sendToQueue('rpc_fibonacci', Buffer.from(n.toString()), {
      correlationId,
      replyTo: replyQueue.queue,
    });

    console.log(`Sent request: fibonacci(${n})`);
  });
}

// Usage:
// rpcServer();
// rpcClient(30).then(result => console.log('Result:', result));
```

### 6.6 Competing Consumers

Multiple consumers on the same queue enables load balancing. RabbitMQ distributes messages in a round-robin fashion (modified by prefetch).

```
  3 consumers on "task_queue":

  ┌─────────────────────────────────────────────────────┐
  │                    task_queue                        │
  │  [T1] [T2] [T3] [T4] [T5] [T6] [T7] [T8] [T9]   │
  └───────────────────────┬─────────────────────────────┘
                          │
            ┌─────────────┼─────────────┐
            │             │             │
            ▼             ▼             ▼
      ┌──────────┐  ┌──────────┐  ┌──────────┐
      │Worker 1  │  │Worker 2  │  │Worker 3  │
      │T1, T4, T7│  │T2, T5, T8│  │T3, T6, T9│
      └──────────┘  └──────────┘  └──────────┘

  With prefetch=1: Fair dispatch (slow worker gets fewer tasks)
  With prefetch=N: Batch dispatch (higher throughput, less fair)
```

```js
// Launch multiple competing consumers (same code, multiple instances)
async function worker(workerId) {
  const conn = await amqp.connect('amqp://localhost');
  const ch = await conn.createChannel();

  await ch.assertQueue('heavy_tasks', { durable: true });
  await ch.prefetch(1); // Fair dispatch

  console.log(`Worker ${workerId} waiting for tasks...`);

  ch.consume('heavy_tasks', async (msg) => {
    const task = msg.content.toString();
    console.log(`Worker ${workerId} processing: ${task}`);

    // Simulate heavy work
    await new Promise(r => setTimeout(r, Math.random() * 5000));

    console.log(`Worker ${workerId} done: ${task}`);
    ch.ack(msg);
  }, { noAck: false });
}

// Run multiple workers (or run this script multiple times)
// worker(1);
// worker(2);
// worker(3);
```

### 6.7 Exclusive Queues

An exclusive queue can only be accessed by the connection that declared it. When that connection closes, the queue is automatically deleted.

```js
async function exclusiveQueue() {
  const conn = await amqp.connect('amqp://localhost');
  const ch = await conn.createChannel();

  // Exclusive queue: only THIS connection can consume
  // Auto-named by RabbitMQ (e.g., amq.gen-JzTY20BRgKO-HjmUJj0wLg)
  const q = await ch.assertQueue('', {
    exclusive: true,   // Only this connection
    autoDelete: true,  // Delete when connection closes
  });

  console.log('Exclusive queue:', q.queue);

  // Useful for: RPC reply queues, temporary subscriptions
  await ch.bindQueue(q.queue, 'events', 'user.*');

  ch.consume(q.queue, (msg) => {
    console.log('Event:', msg.content.toString());
    ch.ack(msg);
  });
}
```

**Use cases:** RPC reply queues, temporary event subscriptions, one-off consumers that should clean up after themselves.

### 6.8 Quorum Queues

Quorum queues are the **recommended replacement for mirrored (HA) queues** since RabbitMQ 3.8. They use the Raft consensus algorithm for replication across cluster nodes.

```
  Classic Mirrored Queue (DEPRECATED):
  ┌──────────┐     ┌──────────┐     ┌──────────┐
  │  Node 1  │────►│  Node 2  │────►│  Node 3  │
  │  Master  │     │  Mirror  │     │  Mirror  │
  │  ✓ write │     │  async   │     │  async   │
  └──────────┘     │  copy    │     │  copy    │
                   └──────────┘     └──────────┘
  Problems: async replication can lose messages on master failure

  Quorum Queue (USE THIS):
  ┌──────────┐     ┌──────────┐     ┌──────────┐
  │  Node 1  │◄───►│  Node 2  │◄───►│  Node 3  │
  │  Leader  │     │ Follower │     │ Follower │
  │          │     │          │     │          │
  └──────────┘     └──────────┘     └──────────┘
        │               │               │
        └───────────────┼───────────────┘
                        │
            Raft consensus: write is confirmed
            only after MAJORITY (2/3) have it.
            Survives 1 node failure with zero
            message loss.
```

```js
async function quorumQueue() {
  const conn = await amqp.connect('amqp://localhost');
  const ch = await conn.createChannel();

  // Declare a quorum queue
  await ch.assertQueue('orders_quorum', {
    durable: true,   // Must be durable
    arguments: {
      'x-queue-type': 'quorum',          // Makes it a quorum queue
      'x-quorum-initial-group-size': 3,  // Replicated across 3 nodes
    },
  });

  ch.sendToQueue('orders_quorum', Buffer.from('important order'), {
    persistent: true,
  });

  // Quorum queues provide:
  // - Raft consensus (no message loss on minority failure)
  // - Built-in poison message handling (delivery-limit)
  // - Better performance than mirrored queues
  // - Automatic leader election
}
```

**Quorum vs Classic:**

| Feature | Classic | Quorum |
|---------|---------|--------|
| Replication | None (or deprecated mirror) | Raft consensus |
| Data safety | Can lose messages | Majority must confirm |
| Performance | Faster for single node | Slightly slower (consensus) |
| Priority | Supported | Not supported |
| Non-durable | Supported | No (always durable) |
| Poison messages | Manual DLX | Built-in delivery limit |
| Use when | Single node, dev, priorities | Production, HA required |

### 6.9 Streams

RabbitMQ 3.9+ introduced **Streams** -- an append-only log similar to Kafka. Messages are not removed after consumption; consumers can re-read from any offset.

```
  Classic Queue:                      Stream:
  ┌────────────────────┐             ┌────────────────────────┐
  │ [M1] [M2] [M3]    │             │ [M1] [M2] [M3] [M4]   │
  │                    │             │  ▲              ▲       │
  │  Consumer reads M1 │             │  │              │       │
  │  ──► M1 removed!   │             │  Consumer A     Consumer B
  │                    │             │  (offset 0)    (offset 3)
  │ [M2] [M3]         │             │                         │
  └────────────────────┘             │  Messages are NEVER     │
                                     │  removed (until policy) │
  Messages disappear                 └────────────────────────┘
  after consumption.
                                     Multiple consumers can read
                                     same messages independently!
```

```js
async function streamExample() {
  const conn = await amqp.connect('amqp://localhost');
  const ch = await conn.createChannel();

  // Declare a stream
  await ch.assertQueue('events_stream', {
    durable: true,
    arguments: {
      'x-queue-type': 'stream',
      'x-max-length-bytes': 1_000_000_000, // 1GB max size
      'x-max-age': '7D',                   // Keep for 7 days
    },
  });

  // Publish (same as normal queue)
  ch.sendToQueue('events_stream', Buffer.from('event 1'));
  ch.sendToQueue('events_stream', Buffer.from('event 2'));

  // Consume from a specific offset
  await ch.prefetch(100); // Required for streams (must be > 0)
  ch.consume('events_stream', (msg) => {
    console.log(`Offset ${msg.properties.headers['x-stream-offset']}: ${msg.content.toString()}`);
    ch.ack(msg);
  }, {
    arguments: {
      'x-stream-offset': 'first',  // Start from beginning
      // Other options:
      // 'x-stream-offset': 'last'           // Latest message
      // 'x-stream-offset': 'next'           // Only new messages (default)
      // 'x-stream-offset': timestamp         // From specific time
      // 'x-stream-offset': 42               // From specific offset
    },
  });
}
```

**When to use Streams vs Queues:**
- Use **Queues** for task distribution (competing consumers, message removed after processing)
- Use **Streams** for event sourcing, replay, multiple independent consumers reading same data

---

## 7. Complete Node.js Code Examples

### 7.1 Connection Setup with Error Handling and Reconnection

```js
const amqp = require('amqplib');

class RabbitMQConnection {
  constructor(url = 'amqp://localhost') {
    this.url = url;
    this.connection = null;
    this.channel = null;
    this.reconnectTimeout = 5000;
    this.isConnecting = false;
  }

  async connect() {
    if (this.isConnecting) return;
    this.isConnecting = true;

    try {
      // Connection with heartbeat (detects dead connections)
      this.connection = await amqp.connect(this.url, {
        heartbeat: 30, // Send heartbeat every 30 seconds
      });

      // Handle connection errors and closure
      this.connection.on('error', (err) => {
        console.error('[AMQP] Connection error:', err.message);
      });

      this.connection.on('close', () => {
        console.warn('[AMQP] Connection closed. Reconnecting in', this.reconnectTimeout, 'ms');
        this.connection = null;
        this.channel = null;
        setTimeout(() => this.connect(), this.reconnectTimeout);
      });

      // Create a channel
      this.channel = await this.connection.createConfirmChannel();

      this.channel.on('error', (err) => {
        console.error('[AMQP] Channel error:', err.message);
      });

      this.channel.on('close', () => {
        console.warn('[AMQP] Channel closed');
        this.channel = null;
      });

      console.log('[AMQP] Connected successfully');
      this.isConnecting = false;

    } catch (err) {
      console.error('[AMQP] Connection failed:', err.message);
      this.isConnecting = false;
      setTimeout(() => this.connect(), this.reconnectTimeout);
    }
  }

  async getChannel() {
    if (!this.channel) {
      await this.connect();
    }
    return this.channel;
  }

  async close() {
    try {
      if (this.channel) await this.channel.close();
      if (this.connection) await this.connection.close();
      console.log('[AMQP] Closed gracefully');
    } catch (err) {
      console.error('[AMQP] Error during close:', err.message);
    }
  }
}

// Usage (singleton pattern -- one connection for entire app)
const rabbit = new RabbitMQConnection('amqp://user:pass@localhost:5672');

// Initialize on app startup
// await rabbit.connect();

// Use in your routes/services
// const ch = await rabbit.getChannel();
// ch.sendToQueue('tasks', Buffer.from('hello'));

// Graceful shutdown
process.on('SIGINT', async () => {
  console.log('Shutting down...');
  await rabbit.close();
  process.exit(0);
});

process.on('SIGTERM', async () => {
  console.log('Shutting down...');
  await rabbit.close();
  process.exit(0);
});

module.exports = rabbit;
```

### 7.2 Producer with Confirms, Persistence, and Priority

```js
const amqp = require('amqplib');

class Producer {
  constructor(connection) {
    this.connection = connection;
    this.channel = null;
  }

  async init() {
    this.channel = await this.connection.createConfirmChannel();

    await this.channel.assertExchange('tasks', 'direct', { durable: true });
    await this.channel.assertQueue('task_queue', {
      durable: true,
      arguments: {
        'x-max-priority': 10,
        'x-dead-letter-exchange': 'dlx',
      },
    });
    await this.channel.bindQueue('task_queue', 'tasks', 'new_task');
  }

  async publish(data, options = {}) {
    const { priority = 0, delay = 0 } = options;

    const message = Buffer.from(JSON.stringify({
      id: `msg-${Date.now()}-${Math.random().toString(36).slice(2)}`,
      data,
      timestamp: new Date().toISOString(),
    }));

    const publishOptions = {
      persistent: true,           // Survive broker restart
      priority,                   // Message priority (0-10)
      contentType: 'application/json',
      messageId: `${Date.now()}`,
      headers: {
        'x-retry-count': 0,
        'x-source': 'producer-service',
      },
    };

    if (delay > 0) {
      publishOptions.expiration = String(delay);
    }

    try {
      this.channel.publish('tasks', 'new_task', message, publishOptions);
      await this.channel.waitForConfirms();
      console.log('[Producer] Message confirmed by broker');
      return true;
    } catch (err) {
      console.error('[Producer] Message nacked:', err.message);
      return false;
    }
  }

  // Batch publish with confirms
  async publishBatch(messages) {
    const results = [];

    for (const { data, priority } of messages) {
      const msg = Buffer.from(JSON.stringify(data));
      this.channel.publish('tasks', 'new_task', msg, {
        persistent: true,
        priority: priority || 0,
        contentType: 'application/json',
      });
    }

    try {
      await this.channel.waitForConfirms();
      console.log(`[Producer] Batch of ${messages.length} confirmed`);
      return true;
    } catch (err) {
      console.error('[Producer] Batch nacked:', err.message);
      return false;
    }
  }
}
```

### 7.3 Consumer with Manual Ack, Prefetch, and Graceful Shutdown

```js
const amqp = require('amqplib');

class Consumer {
  constructor(url = 'amqp://localhost') {
    this.url = url;
    this.connection = null;
    this.channel = null;
    this.consumerTag = null;
    this.isShuttingDown = false;
  }

  async start(queueName, handler, options = {}) {
    const { prefetch = 1, retryable = true } = options;

    this.connection = await amqp.connect(this.url, { heartbeat: 30 });
    this.channel = await this.connection.createChannel();

    await this.channel.assertQueue(queueName, { durable: true });
    await this.channel.prefetch(prefetch);

    console.log(`[Consumer] Waiting for messages on "${queueName}" (prefetch: ${prefetch})`);

    const { consumerTag } = await this.channel.consume(queueName, async (msg) => {
      if (!msg) return; // Consumer cancelled by broker

      const startTime = Date.now();
      const content = msg.content.toString();

      try {
        const data = JSON.parse(content);
        await handler(data, msg);

        this.channel.ack(msg);
        console.log(`[Consumer] ✓ Processed in ${Date.now() - startTime}ms`);

      } catch (err) {
        const retryCount = (msg.properties.headers?.['x-retry-count'] || 0);
        console.error(`[Consumer] ✗ Error (retry ${retryCount}):`, err.message);

        if (retryable && retryCount < 3) {
          // Requeue for retry (another consumer may pick it up)
          this.channel.nack(msg, false, true);
        } else {
          // Send to DLX (requeue=false)
          this.channel.nack(msg, false, false);
        }
      }
    }, { noAck: false });

    this.consumerTag = consumerTag;

    // Setup graceful shutdown
    this._setupGracefulShutdown();
  }

  _setupGracefulShutdown() {
    const shutdown = async (signal) => {
      if (this.isShuttingDown) return;
      this.isShuttingDown = true;

      console.log(`\n[Consumer] ${signal} received. Graceful shutdown...`);

      try {
        // 1. Stop accepting new messages
        if (this.consumerTag) {
          await this.channel.cancel(this.consumerTag);
          console.log('[Consumer] Stopped accepting new messages');
        }

        // 2. Wait for in-flight messages to finish (with timeout)
        console.log('[Consumer] Waiting for in-flight messages...');
        await new Promise(resolve => setTimeout(resolve, 5000));

        // 3. Close channel and connection
        if (this.channel) await this.channel.close();
        if (this.connection) await this.connection.close();
        console.log('[Consumer] Shutdown complete');
      } catch (err) {
        console.error('[Consumer] Error during shutdown:', err.message);
      }

      process.exit(0);
    };

    process.on('SIGINT', () => shutdown('SIGINT'));
    process.on('SIGTERM', () => shutdown('SIGTERM'));
  }
}

// Usage
// const consumer = new Consumer('amqp://localhost');
// consumer.start('task_queue', async (data, msg) => {
//   console.log('Processing:', data);
//   await someAsyncWork(data);
// }, { prefetch: 5 });
```

### 7.4 Direct Exchange Example (Task Routing)

```js
const amqp = require('amqplib');

async function directExchangeDemo() {
  const conn = await amqp.connect('amqp://localhost');
  const ch = await conn.createChannel();

  // Setup
  const exchange = 'task_router';
  await ch.assertExchange(exchange, 'direct', { durable: true });

  // Three queues for different task types
  await ch.assertQueue('image_tasks', { durable: true });
  await ch.assertQueue('email_tasks', { durable: true });
  await ch.assertQueue('pdf_tasks', { durable: true });

  await ch.bindQueue('image_tasks', exchange, 'image');
  await ch.bindQueue('email_tasks', exchange, 'email');
  await ch.bindQueue('pdf_tasks', exchange, 'pdf');

  // Producer sends tasks with routing keys
  ch.publish(exchange, 'image', Buffer.from(JSON.stringify({
    type: 'resize',
    file: 'photo.jpg',
    width: 800,
  })), { persistent: true });

  ch.publish(exchange, 'email', Buffer.from(JSON.stringify({
    to: 'user@example.com',
    subject: 'Welcome!',
    template: 'welcome',
  })), { persistent: true });

  ch.publish(exchange, 'pdf', Buffer.from(JSON.stringify({
    template: 'invoice',
    data: { orderId: '123' },
  })), { persistent: true });

  // Image worker (only processes image tasks)
  await ch.prefetch(1);
  ch.consume('image_tasks', async (msg) => {
    const task = JSON.parse(msg.content.toString());
    console.log('[IMAGE WORKER] Resizing:', task.file);
    // await sharp(task.file).resize(task.width).toFile(output);
    ch.ack(msg);
  });

  // Email worker (only processes email tasks)
  ch.consume('email_tasks', async (msg) => {
    const task = JSON.parse(msg.content.toString());
    console.log('[EMAIL WORKER] Sending to:', task.to);
    // await sendgrid.send(task);
    ch.ack(msg);
  });
}
```

### 7.5 Fanout Exchange Example (Broadcast Notifications)

```js
const amqp = require('amqplib');

// Simulates a microservice that broadcasts events
async function orderService() {
  const conn = await amqp.connect('amqp://localhost');
  const ch = await conn.createConfirmChannel();

  await ch.assertExchange('order_events', 'fanout', { durable: true });

  const order = { orderId: 'ORD-001', userId: 'U-42', total: 149.99 };

  ch.publish('order_events', '', Buffer.from(JSON.stringify({
    event: 'order.placed',
    data: order,
    timestamp: new Date().toISOString(),
  })), { persistent: true });

  await ch.waitForConfirms();
  console.log('[ORDER SERVICE] Event broadcast: order.placed');
}

// Each service gets its own queue bound to the fanout exchange
async function inventoryService() {
  const conn = await amqp.connect('amqp://localhost');
  const ch = await conn.createChannel();

  await ch.assertExchange('order_events', 'fanout', { durable: true });
  const q = await ch.assertQueue('inventory_events', { durable: true });
  await ch.bindQueue(q.queue, 'order_events', '');

  await ch.prefetch(5);
  ch.consume(q.queue, (msg) => {
    const event = JSON.parse(msg.content.toString());
    console.log('[INVENTORY] Reserving stock for order:', event.data.orderId);
    ch.ack(msg);
  });
}

async function billingService() {
  const conn = await amqp.connect('amqp://localhost');
  const ch = await conn.createChannel();

  await ch.assertExchange('order_events', 'fanout', { durable: true });
  const q = await ch.assertQueue('billing_events', { durable: true });
  await ch.bindQueue(q.queue, 'order_events', '');

  await ch.prefetch(5);
  ch.consume(q.queue, (msg) => {
    const event = JSON.parse(msg.content.toString());
    console.log('[BILLING] Charging $' + event.data.total + ' for:', event.data.orderId);
    ch.ack(msg);
  });
}

async function notificationService() {
  const conn = await amqp.connect('amqp://localhost');
  const ch = await conn.createChannel();

  await ch.assertExchange('order_events', 'fanout', { durable: true });
  const q = await ch.assertQueue('notification_events', { durable: true });
  await ch.bindQueue(q.queue, 'order_events', '');

  await ch.prefetch(10);
  ch.consume(q.queue, (msg) => {
    const event = JSON.parse(msg.content.toString());
    console.log('[NOTIFY] Sending confirmation email for:', event.data.orderId);
    ch.ack(msg);
  });
}
```

### 7.6 Topic Exchange Example (Event Routing)

```js
const amqp = require('amqplib');

async function topicExchangeDemo() {
  const conn = await amqp.connect('amqp://localhost');
  const ch = await conn.createChannel();

  const exchange = 'microservice_events';
  await ch.assertExchange(exchange, 'topic', { durable: true });

  // ── Queues with different subscription patterns ──

  // Audit service: logs EVERYTHING
  const auditQ = await ch.assertQueue('audit_all', { durable: true });
  await ch.bindQueue(auditQ.queue, exchange, '#'); // matches everything

  // Payment service: only payment-related events
  const paymentQ = await ch.assertQueue('payment_events', { durable: true });
  await ch.bindQueue(paymentQ.queue, exchange, 'payment.#');

  // US region handler: all US events across all domains
  const usQ = await ch.assertQueue('us_events', { durable: true });
  await ch.bindQueue(usQ.queue, exchange, '*.us.*');

  // Creation tracker: all "created" events
  const createdQ = await ch.assertQueue('created_events', { durable: true });
  await ch.bindQueue(createdQ.queue, exchange, '*.*.created');

  // ── Publish various events ──
  const events = [
    { key: 'order.us.created', data: { orderId: '1' } },
    { key: 'order.eu.created', data: { orderId: '2' } },
    { key: 'order.us.cancelled', data: { orderId: '1' } },
    { key: 'payment.us.completed', data: { paymentId: 'P1' } },
    { key: 'payment.eu.failed', data: { paymentId: 'P2' } },
    { key: 'user.us.created', data: { userId: 'U1' } },
  ];

  for (const event of events) {
    ch.publish(exchange, event.key, Buffer.from(JSON.stringify(event.data)), {
      persistent: true,
    });
    console.log(`Published: ${event.key}`);
  }

  // Results:
  // audit_all      receives: ALL 6 events
  // payment_events receives: payment.us.completed, payment.eu.failed
  // us_events      receives: order.us.created, order.us.cancelled,
  //                          payment.us.completed, user.us.created
  // created_events receives: order.us.created, order.eu.created, user.us.created

  // ── Consumers ──
  await ch.prefetch(5);

  ch.consume(auditQ.queue, (msg) => {
    console.log(`[AUDIT] ${msg.fields.routingKey}: ${msg.content.toString()}`);
    ch.ack(msg);
  });

  ch.consume(paymentQ.queue, (msg) => {
    console.log(`[PAYMENT] ${msg.fields.routingKey}: ${msg.content.toString()}`);
    ch.ack(msg);
  });

  ch.consume(usQ.queue, (msg) => {
    console.log(`[US REGION] ${msg.fields.routingKey}: ${msg.content.toString()}`);
    ch.ack(msg);
  });

  ch.consume(createdQ.queue, (msg) => {
    console.log(`[CREATED] ${msg.fields.routingKey}: ${msg.content.toString()}`);
    ch.ack(msg);
  });
}
```

### 7.7 Dead Letter Queue with Automatic Retry (3 Retries then DLQ)

This is a complete, production-ready retry pattern using DLX and TTL.

```
  Flow:

  ┌──────────┐     ┌──────────────┐  nack    ┌──────────────────┐
  │ Producer │────►│ main_queue   │─────────►│ retry_exchange    │
  └──────────┘     │              │ requeue=  │ (direct)         │
                   │ DLX: retry_  │ false     └────────┬─────────┘
                   │   exchange   │                    │
                   └──────────────┘            ┌───────┼────────┐
                         ▲                     │       │        │
                         │              ┌──────▼──┐ ┌──▼─────┐ ┌▼─────────┐
                   TTL expires          │retry_5s │ │retry   │ │retry_30s│
                         │              │TTL:5000 │ │_15s    │ │TTL:30000│
                   ┌─────┴────┐         │DLX:main │ │TTL:    │ │DLX:main │
                   │back to   │         │exchange │ │15000   │ │exchange │
                   │main_queue│         └─────────┘ │DLX:    │ └─────────┘
                   └──────────┘                     │main_ex │
                                                    └────────┘
  After 3 retries:
                   ┌──────────────┐
                   │ dead_letter  │  Permanently failed messages
                   │ _queue       │  (alert, manual inspect)
                   └──────────────┘
```

```js
const amqp = require('amqplib');

const RETRY_DELAYS = [5000, 15000, 30000]; // 5s, 15s, 30s
const MAX_RETRIES = 3;

async function setupRetrySystem() {
  const conn = await amqp.connect('amqp://localhost');
  const ch = await conn.createChannel();

  // ── Main Exchange and Queue ──
  await ch.assertExchange('main_exchange', 'direct', { durable: true });
  await ch.assertQueue('main_queue', {
    durable: true,
    arguments: {
      'x-dead-letter-exchange': 'retry_exchange',
      'x-dead-letter-routing-key': 'retry',
    },
  });
  await ch.bindQueue('main_queue', 'main_exchange', 'task');

  // ── Retry Exchange ──
  await ch.assertExchange('retry_exchange', 'direct', { durable: true });

  // ── Retry Queues (one per delay level) ──
  for (let i = 0; i < RETRY_DELAYS.length; i++) {
    const delay = RETRY_DELAYS[i];
    await ch.assertQueue(`retry_queue_${delay}ms`, {
      durable: true,
      arguments: {
        'x-message-ttl': delay,
        'x-dead-letter-exchange': 'main_exchange',
        'x-dead-letter-routing-key': 'task',
      },
    });
    await ch.bindQueue(`retry_queue_${delay}ms`, 'retry_exchange', `retry_${delay}`);
  }

  // ── Dead Letter Queue (permanently failed) ──
  await ch.assertExchange('dlx_final', 'direct', { durable: true });
  await ch.assertQueue('dead_letter_queue', { durable: true });
  await ch.bindQueue('dead_letter_queue', 'dlx_final', 'dead');

  console.log('Retry system setup complete');

  // ── Consumer with retry logic ──
  await ch.prefetch(1);
  ch.consume('main_queue', async (msg) => {
    const data = JSON.parse(msg.content.toString());
    const retryCount = msg.properties.headers?.['x-retry-count'] || 0;

    console.log(`Processing (attempt ${retryCount + 1}/${MAX_RETRIES + 1}):`, data);

    try {
      await processTask(data);
      ch.ack(msg);
      console.log('Success!');
    } catch (err) {
      console.error(`Failed (attempt ${retryCount + 1}):`, err.message);

      // Acknowledge the original message (we'll re-publish with retry info)
      ch.ack(msg);

      if (retryCount < MAX_RETRIES) {
        // Send to appropriate retry queue based on retry count
        const delay = RETRY_DELAYS[retryCount];
        const retryMsg = Buffer.from(JSON.stringify(data));

        ch.publish('retry_exchange', `retry_${delay}`, retryMsg, {
          persistent: true,
          headers: {
            'x-retry-count': retryCount + 1,
            'x-original-error': err.message,
            'x-first-failure': msg.properties.headers?.['x-first-failure']
              || new Date().toISOString(),
          },
        });

        console.log(`Scheduled retry ${retryCount + 1} in ${delay}ms`);
      } else {
        // Max retries exceeded -- send to final DLQ
        ch.publish('dlx_final', 'dead', Buffer.from(JSON.stringify({
          originalMessage: data,
          error: err.message,
          retryCount,
          firstFailure: msg.properties.headers?.['x-first-failure'],
          finalFailure: new Date().toISOString(),
        })), { persistent: true });

        console.log('Max retries exceeded. Sent to DLQ.');
      }
    }
  }, { noAck: false });

  // ── DLQ Monitor ──
  ch.consume('dead_letter_queue', (msg) => {
    const deadMessage = JSON.parse(msg.content.toString());
    console.error('[DLQ ALERT] Permanently failed message:', deadMessage);
    // Send alert to Slack, PagerDuty, etc.
    ch.ack(msg);
  });
}

async function processTask(data) {
  // Simulate occasional failures
  if (Math.random() < 0.7) {
    throw new Error('Random processing failure');
  }
  console.log('Task processed successfully:', data);
}

// setupRetrySystem();
```

### 7.8 RPC Pattern (Request-Reply)

```js
const amqp = require('amqplib');
const { v4: uuid } = require('uuid');

// ── RPC Server (handles requests) ──
class RPCServer {
  constructor(url = 'amqp://localhost') {
    this.url = url;
  }

  async start(queueName, handler) {
    const conn = await amqp.connect(this.url);
    const ch = await conn.createChannel();

    await ch.assertQueue(queueName, { durable: true });
    await ch.prefetch(1); // Process one request at a time

    console.log(`[RPC Server] Listening on ${queueName}`);

    ch.consume(queueName, async (msg) => {
      const request = JSON.parse(msg.content.toString());
      console.log(`[RPC Server] Request:`, request);

      try {
        const result = await handler(request);

        // Send response to replyTo queue with matching correlationId
        ch.sendToQueue(
          msg.properties.replyTo,
          Buffer.from(JSON.stringify({ success: true, data: result })),
          {
            correlationId: msg.properties.correlationId,
            contentType: 'application/json',
          }
        );
      } catch (err) {
        ch.sendToQueue(
          msg.properties.replyTo,
          Buffer.from(JSON.stringify({ success: false, error: err.message })),
          {
            correlationId: msg.properties.correlationId,
            contentType: 'application/json',
          }
        );
      }

      ch.ack(msg);
    }, { noAck: false });
  }
}

// ── RPC Client (sends requests, waits for responses) ──
class RPCClient {
  constructor(url = 'amqp://localhost') {
    this.url = url;
    this.connection = null;
    this.channel = null;
    this.replyQueue = null;
    this.pendingRequests = new Map(); // correlationId → { resolve, reject, timer }
  }

  async init() {
    this.connection = await amqp.connect(this.url);
    this.channel = await this.connection.createChannel();

    // Create exclusive reply queue
    const q = await this.channel.assertQueue('', {
      exclusive: true,
      autoDelete: true,
    });
    this.replyQueue = q.queue;

    // Listen for all responses on reply queue
    this.channel.consume(this.replyQueue, (msg) => {
      const corrId = msg.properties.correlationId;
      const pending = this.pendingRequests.get(corrId);

      if (pending) {
        clearTimeout(pending.timer);
        this.pendingRequests.delete(corrId);

        const response = JSON.parse(msg.content.toString());
        if (response.success) {
          pending.resolve(response.data);
        } else {
          pending.reject(new Error(response.error));
        }
      }
    }, { noAck: true });
  }

  async call(queueName, request, timeoutMs = 10000) {
    const correlationId = uuid();

    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        this.pendingRequests.delete(correlationId);
        reject(new Error(`RPC timeout after ${timeoutMs}ms`));
      }, timeoutMs);

      this.pendingRequests.set(correlationId, { resolve, reject, timer });

      this.channel.sendToQueue(queueName, Buffer.from(JSON.stringify(request)), {
        correlationId,
        replyTo: this.replyQueue,
        contentType: 'application/json',
      });
    });
  }

  async close() {
    // Reject all pending requests
    for (const [id, pending] of this.pendingRequests) {
      clearTimeout(pending.timer);
      pending.reject(new Error('Client closing'));
    }
    this.pendingRequests.clear();

    if (this.connection) await this.connection.close();
  }
}

// ── Usage ──
async function rpcDemo() {
  // Start server
  const server = new RPCServer();
  await server.start('user_lookup', async (request) => {
    // Simulate database lookup
    const users = {
      '1': { id: '1', name: 'Alice', email: 'alice@example.com' },
      '2': { id: '2', name: 'Bob', email: 'bob@example.com' },
    };
    const user = users[request.userId];
    if (!user) throw new Error('User not found');
    return user;
  });

  // Start client
  const client = new RPCClient();
  await client.init();

  try {
    const user = await client.call('user_lookup', { userId: '1' });
    console.log('Got user:', user);

    const user2 = await client.call('user_lookup', { userId: '999' });
  } catch (err) {
    console.error('RPC failed:', err.message);
  }

  await client.close();
}
```

### 7.9 Delayed Message Using DLX + TTL

```js
const amqp = require('amqplib');

class DelayedQueue {
  constructor(url = 'amqp://localhost') {
    this.url = url;
  }

  async setup() {
    this.conn = await amqp.connect(this.url);
    this.ch = await this.conn.createConfirmChannel();

    // The actual processing exchange and queue
    await this.ch.assertExchange('delayed_process', 'direct', { durable: true });
    await this.ch.assertQueue('process_queue', { durable: true });
    await this.ch.bindQueue('process_queue', 'delayed_process', 'process');
  }

  async publishDelayed(data, delayMs) {
    // Create a unique delay queue for this delay duration
    // (reuses if same delay is used again)
    const delayQueueName = `delay_${delayMs}ms`;

    await this.ch.assertQueue(delayQueueName, {
      durable: true,
      arguments: {
        'x-message-ttl': delayMs,
        'x-dead-letter-exchange': 'delayed_process',
        'x-dead-letter-routing-key': 'process',
        'x-expires': delayMs + 60000, // Queue auto-deletes after delay + 60s of no use
      },
    });

    this.ch.sendToQueue(delayQueueName, Buffer.from(JSON.stringify({
      data,
      scheduledFor: new Date(Date.now() + delayMs).toISOString(),
      createdAt: new Date().toISOString(),
    })), { persistent: true });

    await this.ch.waitForConfirms();
    console.log(`Message will be processed in ${delayMs}ms`);
  }

  async consume(handler) {
    await this.ch.prefetch(5);
    this.ch.consume('process_queue', async (msg) => {
      try {
        const data = JSON.parse(msg.content.toString());
        console.log(`Processing delayed message (scheduled for ${data.scheduledFor}):`, data.data);
        await handler(data);
        this.ch.ack(msg);
      } catch (err) {
        console.error('Error processing delayed message:', err.message);
        this.ch.nack(msg, false, false);
      }
    }, { noAck: false });
  }
}

// Usage
async function delayedDemo() {
  const dq = new DelayedQueue();
  await dq.setup();

  // Schedule messages with different delays
  await dq.publishDelayed({ action: 'send_reminder', userId: '123' }, 5000);   // 5 seconds
  await dq.publishDelayed({ action: 'expire_trial', userId: '456' }, 30000);   // 30 seconds
  await dq.publishDelayed({ action: 'cleanup_temp', fileId: '789' }, 300000);  // 5 minutes

  // Process delayed messages when they arrive
  await dq.consume(async (msg) => {
    console.log('Executing delayed action:', msg.data);
  });
}
```

---

## 8. Production Best Practices

### 8.1 Connection and Channel Management

```
  ✗ BAD: New connection per request
  ────────────────────────────────────

  app.post('/order', async (req, res) => {
    const conn = await amqp.connect(url);  // TCP handshake every request!
    const ch = await conn.createChannel(); // Channel per request!
    ch.sendToQueue(...);
    await conn.close();                    // Close per request!
  });

  Problem: ~3ms overhead per connection. At 1000 req/s = 3000ms wasted.
  Also: Connection limit on broker (default 65535).

  ────────────────────────────────────

  ✓ GOOD: Shared connection, reused channels
  ────────────────────────────────────

  // app.js (startup)
  const conn = await amqp.connect(url);
  const publishChannel = await conn.createConfirmChannel();

  // routes/order.js
  app.post('/order', async (req, res) => {
    publishChannel.publish(...);  // Reuse channel!
    await publishChannel.waitForConfirms();
  });

  Rule of thumb:
  - 1 connection per application instance
  - 1 channel per thread/publisher/consumer (Node.js: ~2-5 channels)
  - NEVER share a channel between a consumer and publisher
    (consumer acks can conflict with publisher confirms)
```

### 8.2 Prefetch Count Tuning

```
  Task Type                          Recommended Prefetch
  ──────────────────────────────────────────────────────
  Heavy (image processing, ML)       1
  Medium (DB writes, API calls)      5-10
  Light (logging, metrics)           50-100
  Very light (cache invalidation)    100-250

  Signs prefetch is too LOW:
  - Consumer CPU is idle
  - Queue depth keeps growing
  - Broker is busy dispatching one-at-a-time

  Signs prefetch is too HIGH:
  - Consumer memory spikes
  - Uneven load between consumers
  - Long ack delays (messages "in flight" too long)
```

### 8.3 Heartbeat and Connection Recovery

```js
// Connection with heartbeat and automatic recovery
const conn = await amqp.connect('amqp://localhost', {
  heartbeat: 30,   // Send heartbeat every 30 seconds
  // If no heartbeat response in 2x interval (60s), connection is dead
});

// For production, use a wrapper library like amqp-connection-manager:
const amqpManager = require('amqp-connection-manager');

const connection = amqpManager.connect(['amqp://node1', 'amqp://node2'], {
  heartbeatIntervalInSeconds: 30,
  reconnectTimeInSeconds: 5,
});

connection.on('connect', () => console.log('Connected'));
connection.on('disconnect', (err) => console.log('Disconnected', err));

// Channel wrapper automatically recreates channels on reconnect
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

### 8.4 Monitoring

```
  RabbitMQ Management Plugin (built-in):
  ──────────────────────────────────────
  Enable: rabbitmq-plugins enable rabbitmq_management
  Access: http://localhost:15672 (guest/guest)

  Key metrics to monitor:
  ┌──────────────────────────────────────────────────────────┐
  │  Metric                  │  Alert Threshold              │
  │──────────────────────────┼───────────────────────────────│
  │  Queue depth             │  > 10,000 (growing trend)     │
  │  Message rate (publish)  │  Sudden spike > 3x average    │
  │  Message rate (deliver)  │  Drops to 0 (consumer dead?)  │
  │  Unacked messages        │  > prefetch * consumers       │
  │  Memory usage            │  > 80% of watermark           │
  │  Disk space              │  > 80% full                   │
  │  Connection count        │  > expected max               │
  │  Channel count           │  > expected max               │
  │  Consumer count          │  Drops below expected         │
  └──────────────────────────────────────────────────────────┘

  Prometheus + Grafana (recommended for production):
  ─────────────────────────────────────────────────
  Enable: rabbitmq-plugins enable rabbitmq_prometheus
  Scrape: http://localhost:15692/metrics
```

### 8.5 Clustering for High Availability

```
  Single Node (development):
  ┌──────────────┐
  │  RabbitMQ    │    Single point of failure!
  │  Node 1      │    Node dies = everything dies
  └──────────────┘

  Cluster (production):
  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐
  │  RabbitMQ    │──│  RabbitMQ    │──│  RabbitMQ    │
  │  Node 1      │  │  Node 2      │  │  Node 3      │
  │  (disk)      │  │  (disk)      │  │  (ram)       │
  └──────────────┘  └──────────────┘  └──────────────┘
         │                │                │
         └────────────────┼────────────────┘
                          │
              ┌───────────────────┐
              │  Load Balancer    │
              │  (HAProxy/NGINX)  │
              └───────────────────┘
                          │
              ┌───────────────────┐
              │  Your Application │
              └───────────────────┘

  What's shared across cluster:
  - Exchange and queue METADATA (definitions)
  - User and permission data

  What's NOT shared (by default):
  - Queue CONTENTS (messages) -- only on the owning node

  To share queue contents: use QUORUM QUEUES
  (Raft consensus, majority must confirm, no data loss)
```

### 8.6 When to Use Quorum vs Classic Queues

```
  Use CLASSIC queues when:
  ┌──────────────────────────────────────────────────────┐
  │  - Single node deployment                            │
  │  - Development/testing                               │
  │  - Need priority queues                              │
  │  - Temporary/transient queues                        │
  │  - Message loss is acceptable                        │
  │  - Maximum single-node performance needed            │
  └──────────────────────────────────────────────────────┘

  Use QUORUM queues when:
  ┌──────────────────────────────────────────────────────┐
  │  - Production with high availability requirement     │
  │  - ZERO message loss is critical (payments, orders)  │
  │  - Multi-node cluster                                │
  │  - Need built-in poison message handling             │
  │  - Automatic leader election on node failure         │
  └──────────────────────────────────────────────────────┘

  Use STREAMS when:
  ┌──────────────────────────────────────────────────────┐
  │  - Multiple consumers need to read same messages     │
  │  - Need to replay messages from any point            │
  │  - Event sourcing pattern                            │
  │  - High-throughput append-only log                   │
  │  - Kafka-like semantics on RabbitMQ                  │
  └──────────────────────────────────────────────────────┘
```

---

## 9. Common Patterns

### 9.1 Work Queue (Competing Consumers)

Distribute tasks among multiple workers for parallel processing.

```
  ┌──────────┐
  │ Producer │
  └────┬─────┘
       │ T1, T2, T3, T4, T5, T6
       ▼
  ┌──────────────────────────────┐
  │        task_queue            │
  │ [T1] [T2] [T3] [T4] [T5]   │
  └──────────────┬───────────────┘
                 │
       ┌─────────┼─────────┐
       │         │         │
       ▼         ▼         ▼
  ┌────────┐ ┌────────┐ ┌────────┐
  │Worker 1│ │Worker 2│ │Worker 3│
  │T1,T4   │ │T2,T5   │ │T3,T6  │
  └────────┘ └────────┘ └────────┘

  Each task is delivered to exactly ONE worker.
  prefetch=1 ensures fair distribution.
```

```js
// Work Queue pattern
async function workQueue() {
  const conn = await amqp.connect('amqp://localhost');
  const ch = await conn.createChannel();

  await ch.assertQueue('work_queue', { durable: true });
  await ch.prefetch(1); // Fair dispatch

  // Producer
  for (let i = 0; i < 100; i++) {
    ch.sendToQueue('work_queue', Buffer.from(JSON.stringify({ taskId: i })), {
      persistent: true,
    });
  }

  // Worker (run multiple instances of this)
  ch.consume('work_queue', async (msg) => {
    const task = JSON.parse(msg.content.toString());
    await doWork(task);
    ch.ack(msg);
  }, { noAck: false });
}
```

### 9.2 Pub/Sub (Fanout)

Broadcast messages to all subscribers.

```
  ┌──────────┐
  │ Producer │
  └────┬─────┘
       │ "user.signup"
       ▼
  ┌──────────────────┐
  │ Fanout Exchange  │
  │ "events"         │
  └──────┬───────────┘
         │ broadcast to ALL
    ┌────┼────────┐
    │    │        │
    ▼    ▼        ▼
  ┌───┐ ┌───┐  ┌───┐
  │Q1 │ │Q2 │  │Q3 │
  └─┬─┘ └─┬─┘  └─┬─┘
    │      │      │
    ▼      ▼      ▼
  Email  SMS   Analytics
```

### 9.3 Routing (Direct)

Route messages to specific consumers based on criteria.

```
  ┌──────────┐
  │ Producer │  routing_key = "pdf"
  └────┬─────┘
       ▼
  ┌────────────────────┐
  │  Direct Exchange   │
  │  "task_router"     │
  └──────┬─────────────┘
         │
    ┌────┼────────┐
    │    │        │
  "pdf" "img"  "email"
    │    │        │
    ▼    ▼        ▼
  ┌───┐ ┌───┐  ┌───┐
  │PDF│ │IMG│  │EML│
  │ Q │ │ Q │  │ Q │
  └─┬─┘ └───┘  └───┘
    │
    ▼ Only PDF queue gets the message
  PDF Worker
```

### 9.4 Topic-Based Routing

Fine-grained routing with wildcard patterns.

```
  ┌──────────┐
  │ Producer │  routing_key = "order.us.created"
  └────┬─────┘
       ▼
  ┌────────────────────┐
  │  Topic Exchange    │
  │  "events"          │
  └──────┬─────────────┘
         │
    ┌────┼──────────────┐
    │    │              │
  "order  "order.#"   "#.created"
   .us.*"
    │    │              │
    ▼    ▼              ▼
  ┌───┐ ┌───┐       ┌─────┐
  │US │ │All│       │Creat│
  │Ord│ │Ord│       │Audit│
  └───┘ └───┘       └─────┘
  Match  Match       Match
```

### 9.5 RPC (Request/Reply)

Synchronous-style communication over async messaging.

```
  ┌────────┐  1. Request (correlationId=abc, replyTo=Q2)  ┌────────┐
  │ Client │─────────────────────────────────────────────►│  RPC   │
  │        │           rpc_queue (Q1)                      │ Server │
  │        │                                               │        │
  │        │  2. Response (correlationId=abc)               │        │
  │        │◄──────────────────────────────────────────────│        │
  │        │           reply_queue (Q2, exclusive)         │        │
  └────────┘                                               └────────┘
```

### 9.6 Saga Pattern with RabbitMQ

Manage distributed transactions across microservices using choreography-based sagas.

```
  Order Saga (Choreography):

  ┌─────────┐  order.created  ┌─────────┐  payment.completed  ┌─────────┐
  │ Order   │────────────────►│ Payment │──────────────────────►│Inventory│
  │ Service │                 │ Service │                      │ Service │
  └────┬────┘                 └────┬────┘                      └────┬────┘
       │                           │                                │
       │  inventory.reserved       │  payment.failed               │
       │◄──────────────────────────┼────────────────────────────────│
       │                           │                                │
       │  Compensate:              │  Compensate:                   │
       │  Cancel order             │  Refund payment                │
       ▼                           ▼                                ▼

  Each service:
  1. Listens for events on topic exchange
  2. Performs its action
  3. Publishes success or failure event
  4. On failure: publishes compensating event
```

```js
const amqp = require('amqplib');

// ── Saga Coordinator (optional, for orchestration) ──
async function setupSaga() {
  const conn = await amqp.connect('amqp://localhost');
  const ch = await conn.createChannel();

  await ch.assertExchange('saga_events', 'topic', { durable: true });

  // Order Service
  const orderQ = await ch.assertQueue('order_saga', { durable: true });
  await ch.bindQueue(orderQ.queue, 'saga_events', 'payment.#');
  await ch.bindQueue(orderQ.queue, 'saga_events', 'inventory.#');

  // Payment Service
  const paymentQ = await ch.assertQueue('payment_saga', { durable: true });
  await ch.bindQueue(paymentQ.queue, 'saga_events', 'order.created');
  await ch.bindQueue(paymentQ.queue, 'saga_events', 'inventory.failed');

  // Inventory Service
  const inventoryQ = await ch.assertQueue('inventory_saga', { durable: true });
  await ch.bindQueue(inventoryQ.queue, 'saga_events', 'payment.completed');

  // ── Order Service Consumer ──
  ch.consume(orderQ.queue, async (msg) => {
    const event = JSON.parse(msg.content.toString());
    const key = msg.fields.routingKey;

    if (key === 'payment.failed' || key === 'inventory.failed') {
      console.log('[ORDER] Saga failed! Cancelling order:', event.orderId);
      // Update order status to CANCELLED
      // await db.orders.update(event.orderId, { status: 'cancelled' });
    }

    if (key === 'inventory.reserved') {
      console.log('[ORDER] Saga complete! Order confirmed:', event.orderId);
      // await db.orders.update(event.orderId, { status: 'confirmed' });
    }

    ch.ack(msg);
  });

  // ── Payment Service Consumer ──
  ch.consume(paymentQ.queue, async (msg) => {
    const event = JSON.parse(msg.content.toString());
    const key = msg.fields.routingKey;

    if (key === 'order.created') {
      try {
        // await stripe.charges.create({ amount: event.total });
        console.log('[PAYMENT] Payment successful for:', event.orderId);
        ch.publish('saga_events', 'payment.completed', Buffer.from(JSON.stringify({
          orderId: event.orderId,
          paymentId: 'PAY-123',
        })), { persistent: true });
      } catch (err) {
        console.log('[PAYMENT] Payment failed for:', event.orderId);
        ch.publish('saga_events', 'payment.failed', Buffer.from(JSON.stringify({
          orderId: event.orderId,
          reason: err.message,
        })), { persistent: true });
      }
    }

    if (key === 'inventory.failed') {
      // Compensate: refund payment
      console.log('[PAYMENT] Compensating: Refunding payment for:', event.orderId);
      // await stripe.refunds.create({ paymentId: event.paymentId });
    }

    ch.ack(msg);
  });

  // ── Inventory Service Consumer ──
  ch.consume(inventoryQ.queue, async (msg) => {
    const event = JSON.parse(msg.content.toString());

    if (msg.fields.routingKey === 'payment.completed') {
      try {
        // await db.inventory.reserve(event.orderId);
        console.log('[INVENTORY] Stock reserved for:', event.orderId);
        ch.publish('saga_events', 'inventory.reserved', Buffer.from(JSON.stringify({
          orderId: event.orderId,
        })), { persistent: true });
      } catch (err) {
        console.log('[INVENTORY] Out of stock for:', event.orderId);
        ch.publish('saga_events', 'inventory.failed', Buffer.from(JSON.stringify({
          orderId: event.orderId,
          reason: 'out_of_stock',
        })), { persistent: true });
      }
    }

    ch.ack(msg);
  });

  // ── Start a saga ──
  const order = { orderId: 'ORD-001', userId: 'U-42', total: 9999 };
  ch.publish('saga_events', 'order.created', Buffer.from(JSON.stringify(order)), {
    persistent: true,
  });
  console.log('[ORDER] Saga started for:', order.orderId);
}
```

### 9.7 Retry with Exponential Backoff Using DLX

```
  Attempt 1: fail → retry after  1s  (delay = 1000 * 2^0)
  Attempt 2: fail → retry after  2s  (delay = 1000 * 2^1)
  Attempt 3: fail → retry after  4s  (delay = 1000 * 2^2)
  Attempt 4: fail → retry after  8s  (delay = 1000 * 2^3)
  Attempt 5: fail → retry after 16s  (delay = 1000 * 2^4)
  Attempt 6: fail → DEAD LETTER QUEUE (max retries exceeded)

  ┌───────────┐    ┌─────────────┐   nack    ┌──────────────┐
  │  Producer │───►│ main_queue  │──────────►│ retry logic  │
  └───────────┘    └──────┬──────┘           │ (in consumer)│
                          ▲                  └──────┬───────┘
                          │                         │
                   TTL expires              create delay queue
                          │                 with TTL = 2^n * 1000
                   ┌──────┴───────┐                 │
                   │ delay_queue  │◄────────────────┘
                   │ (dynamic TTL)│
                   └──────────────┘
```

```js
const amqp = require('amqplib');

const MAX_RETRIES = 5;
const BASE_DELAY = 1000; // 1 second

async function exponentialBackoff() {
  const conn = await amqp.connect('amqp://localhost');
  const ch = await conn.createConfirmChannel();

  // Main exchange and queue
  await ch.assertExchange('main_ex', 'direct', { durable: true });
  await ch.assertQueue('main_queue', { durable: true });
  await ch.bindQueue('main_queue', 'main_ex', 'task');

  // DLQ for permanently failed messages
  await ch.assertExchange('dlq_ex', 'direct', { durable: true });
  await ch.assertQueue('dead_letter_queue', { durable: true });
  await ch.bindQueue('dead_letter_queue', 'dlq_ex', 'dead');

  // Consumer with exponential backoff retry
  await ch.prefetch(1);
  ch.consume('main_queue', async (msg) => {
    const data = JSON.parse(msg.content.toString());
    const retryCount = msg.properties.headers?.['x-retry-count'] || 0;

    try {
      await processMessage(data);
      ch.ack(msg);
    } catch (err) {
      ch.ack(msg); // ack the original

      if (retryCount >= MAX_RETRIES) {
        // Send to DLQ
        ch.publish('dlq_ex', 'dead', Buffer.from(JSON.stringify({
          data,
          error: err.message,
          retries: retryCount,
          failedAt: new Date().toISOString(),
        })), { persistent: true });
        console.log(`[DLQ] After ${retryCount} retries:`, data);
        return;
      }

      // Calculate exponential delay: 1s, 2s, 4s, 8s, 16s
      const delay = BASE_DELAY * Math.pow(2, retryCount);

      // Create/reuse delay queue for this specific delay
      const delayQueue = `delay_${delay}ms`;
      await ch.assertQueue(delayQueue, {
        durable: true,
        arguments: {
          'x-message-ttl': delay,
          'x-dead-letter-exchange': 'main_ex',
          'x-dead-letter-routing-key': 'task',
          'x-expires': delay + 120000, // Auto-delete after delay + 2min idle
        },
      });

      // Re-publish with incremented retry count
      ch.sendToQueue(delayQueue, Buffer.from(JSON.stringify(data)), {
        persistent: true,
        headers: {
          'x-retry-count': retryCount + 1,
          'x-original-error': err.message,
        },
      });

      console.log(`Retry ${retryCount + 1}/${MAX_RETRIES} in ${delay}ms`);
    }
  }, { noAck: false });
}
```

---

## 10. Scenario-Based Interview Questions

### Q1: "Your email service sometimes sends duplicate emails. How do you make the consumer idempotent?"

**Problem:** At-least-once delivery means the same message can be delivered twice (network hiccup after processing but before ack, consumer crash, requeue).

**Solution:**

```
  ┌──────────┐    ┌──────────────┐    ┌──────────────────────────────┐
  │ Message  │───►│ Consumer     │───►│ Idempotency Check            │
  │ arrives  │    │ receives msg │    │                              │
  └──────────┘    └──────────────┘    │ 1. Extract messageId         │
                                      │ 2. Check: processed before?  │
                                      │    SELECT FROM processed_msgs│
                                      │    WHERE id = messageId      │
                                      │                              │
                                      │ 3a. YES → ack, skip          │
                                      │ 3b. NO  → process + record   │
                                      │    INSERT INTO processed_msgs│
                                      │    THEN send email            │
                                      │    THEN ack                   │
                                      └──────────────────────────────┘
```

```js
async function idempotentConsumer(ch) {
  ch.consume('email_queue', async (msg) => {
    const messageId = msg.properties.messageId;
    const data = JSON.parse(msg.content.toString());

    // Check if we already processed this message
    const existing = await db.query(
      'SELECT id FROM processed_messages WHERE message_id = $1',
      [messageId]
    );

    if (existing.rows.length > 0) {
      console.log('Duplicate detected, skipping:', messageId);
      ch.ack(msg);
      return;
    }

    try {
      // Process within a transaction
      await db.query('BEGIN');
      await db.query(
        'INSERT INTO processed_messages (message_id, processed_at) VALUES ($1, NOW())',
        [messageId]
      );
      await sendEmail(data);
      await db.query('COMMIT');

      ch.ack(msg);
    } catch (err) {
      await db.query('ROLLBACK');
      ch.nack(msg, false, true); // Requeue for retry
    }
  }, { noAck: false });
}
```

**Key points:**
- Use `messageId` (or a business key like orderId) for deduplication
- Store processed IDs in a database table (with TTL/expiry for cleanup)
- Use database transactions to ensure atomicity of processing + recording
- Alternative: Use Redis with `SET messageId EX 86400 NX` for faster checks

---

### Q2: "Messages are piling up in the queue and consumers can't keep up. How do you scale?"

**Answer:**

```
  Step 1: Diagnose
  ─────────────────
  - Check consumer count (rabbitmqctl list_consumers)
  - Check prefetch (too low = idle consumers, too high = overload)
  - Check consumer processing time (is it slow?)
  - Check publish rate vs consume rate in management UI

  Step 2: Scale consumers (fastest fix)
  ──────────────────────────────────────
  ┌─────────────────────────────────────────────────────┐
  │ Before:  Queue ──► [Consumer 1]  (1000 msg/s in,   │
  │                                   200 msg/s out)    │
  │                                                     │
  │ After:   Queue ──► [Consumer 1]  (1000 msg/s in,   │
  │                ├──► [Consumer 2]  1000 msg/s out)   │
  │                ├──► [Consumer 3]                     │
  │                ├──► [Consumer 4]                     │
  │                └──► [Consumer 5]                     │
  └─────────────────────────────────────────────────────┘

  Step 3: Tune prefetch
  ─────────────────────
  If prefetch=1 and tasks are lightweight, increase to 10-50.
  This lets each consumer batch more work.

  Step 4: Optimize consumer code
  ──────────────────────────────
  - Batch DB writes (process 10 messages, then bulk insert)
  - Use async I/O properly (no blocking the event loop)
  - Cache frequently accessed data

  Step 5: Add more queues (shard by routing key)
  ───────────────────────────────────────────────
  Instead of one queue for all orders, shard:
  - orders.us → us_queue → US consumers
  - orders.eu → eu_queue → EU consumers
```

```js
// Horizontal scaling: just run more instances with same code
// Kubernetes / Docker Compose can scale workers:
// docker-compose up --scale worker=10

async function scalableWorker() {
  const conn = await amqp.connect('amqp://localhost');
  const ch = await conn.createChannel();

  await ch.assertQueue('tasks', { durable: true });
  await ch.prefetch(10); // Tuned for lightweight tasks

  ch.consume('tasks', async (msg) => {
    const data = JSON.parse(msg.content.toString());
    await process(data);
    ch.ack(msg);
  }, { noAck: false });
}
```

---

### Q3: "You need to retry failed messages 3 times with increasing delay before sending to a dead letter queue. Design this."

**Answer:** This was covered in detail in Section 7.7 and 9.7. Here is the summary architecture:

```
  Attempt 1: Process → FAIL → publish to delay_5s queue
  (5s later) → back to main queue

  Attempt 2: Process → FAIL → publish to delay_15s queue
  (15s later) → back to main queue

  Attempt 3: Process → FAIL → publish to delay_30s queue
  (30s later) → back to main queue

  Attempt 4: Process → FAIL → publish to dead_letter_queue
  Alert sent to ops team.

  Architecture:
  ┌─────────┐     ┌─────────────┐
  │ Main    │◄────│ delay_5s    │  (TTL=5000, DLX=main_exchange)
  │ Queue   │◄────│ delay_15s   │  (TTL=15000, DLX=main_exchange)
  │         │◄────│ delay_30s   │  (TTL=30000, DLX=main_exchange)
  │         │     └─────────────┘
  │         │
  │  3 fails│────►┌─────────────┐
  │  later  │     │ Dead Letter │
  └─────────┘     │ Queue       │  ← Monitor this! Alert if not empty.
                  └─────────────┘

  Key: Track retry count in message headers (x-retry-count).
  Each nack → ack original + republish to correct delay queue
  with incremented retry count.
```

**Implementation:** See Section 7.7 for the full working code.

---

### Q4: "Your RabbitMQ node goes down. How do you ensure zero message loss?"

**Answer:**

```
  Defense Layer 1: Persistent messages + Durable queues
  ─────────────────────────────────────────────────────
  Messages written to disk survive broker restarts.
  But: Single node failure = downtime (even if data survives on disk).

  Defense Layer 2: Quorum Queues (multi-node replication)
  ───────────────────────────────────────────────────────
  Messages replicated to N nodes using Raft consensus.
  Write confirmed only after majority (N/2 + 1) has it.

  ┌──────────┐   ┌──────────┐   ┌──────────┐
  │  Node 1  │   │  Node 2  │   │  Node 3  │
  │  Leader  │──►│ Follower │   │ Follower │
  │  ✓ msg   │   │  ✓ msg   │   │  ✓ msg   │
  └──────────┘   └──────────┘   └──────────┘

  Node 1 dies? Node 2 or 3 becomes leader.
  No messages lost (2/3 still have them).

  Defense Layer 3: Publisher Confirms
  ────────────────────────────────────
  Producer knows if broker accepted the message.
  If nacked → retry or save to local fallback.

  Defense Layer 4: Consumer Manual Acks
  ──────────────────────────────────────
  Message stays in queue until consumer explicitly acks.
  Consumer dies mid-processing? Message is redelivered.

  Defense Layer 5: HA Load Balancer
  ─────────────────────────────────
  Clients connect through HAProxy/NGINX.
  If one node is down, traffic routes to surviving nodes.
```

```js
// Complete zero-loss setup
async function zeroLossSetup() {
  const conn = await amqp.connect('amqp://haproxy-vip:5672', { heartbeat: 10 });
  const ch = await conn.createConfirmChannel();

  // Quorum queue: replicated across 3 nodes
  await ch.assertQueue('critical_orders', {
    durable: true,
    arguments: {
      'x-queue-type': 'quorum',
      'x-quorum-initial-group-size': 3,
      'x-dead-letter-exchange': 'dlx',
      'x-delivery-limit': 5, // Built-in poison message limit
    },
  });

  // Publish with confirms
  ch.sendToQueue('critical_orders', Buffer.from(JSON.stringify(order)), {
    persistent: true,
  });
  await ch.waitForConfirms(); // Wait for broker confirmation

  // Consume with manual ack
  await ch.prefetch(1);
  ch.consume('critical_orders', async (msg) => {
    await processOrder(JSON.parse(msg.content.toString()));
    ch.ack(msg); // Only ack after successful processing
  }, { noAck: false });
}
```

---

### Q5: "Design an order processing system with RabbitMQ that handles payment, inventory, and shipping as separate services."

**Answer:**

```
  Architecture:

  ┌──────────────┐
  │  API Gateway │  POST /orders
  └──────┬───────┘
         │
         ▼
  ┌──────────────┐   order.created   ┌───────────────────────────────┐
  │   Order      │──────────────────►│  Topic Exchange               │
  │   Service    │                   │  "order_events"               │
  └──────────────┘                   └───────────┬──────────────────┘
                                                  │
                          ┌───────────────────────┼──────────────────┐
                          │                       │                  │
                   "order.*.created"      "order.*.created"   "order.*.shipped"
                          │                       │                  │
                          ▼                       ▼                  ▼
                   ┌──────────────┐       ┌──────────────┐   ┌──────────────┐
                   │   Payment    │       │  Inventory   │   │  Shipping    │
                   │   Service    │       │  Service     │   │  Service     │
                   └──────┬───────┘       └──────┬───────┘   └──────────────┘
                          │                      │                  ▲
                   payment.completed      inventory.reserved        │
                          │                      │           "order.*.paid_and_
                          ▼                      ▼            reserved"
                   ┌──────────────────────────────────┐            │
                   │  Topic Exchange "order_events"   │────────────┘
                   └──────────────────────────────────┘

  Flow:
  1. Order Service creates order → publishes "order.us.created"
  2. Payment Service listens on "order.*.created" → charges card
     → publishes "payment.completed"
  3. Inventory Service listens on "order.*.created" → reserves stock
     → publishes "inventory.reserved"
  4. Shipping Service listens for BOTH payment.completed AND
     inventory.reserved → when both done → ships order
     → publishes "order.us.shipped"
  5. Order Service listens on "order.*.shipped" → updates order status

  Error handling:
  - Payment fails → "payment.failed" → Order Service cancels order
  - Inventory fails → "inventory.failed" → Order + Payment compensate
  - Each service has its own DLQ for unprocessable messages
```

```js
const amqp = require('amqplib');

async function orderSystem() {
  const conn = await amqp.connect('amqp://localhost');
  const ch = await conn.createConfirmChannel();

  // Setup exchange
  await ch.assertExchange('order_events', 'topic', { durable: true });

  // ── Order Service ──
  const orderQ = await ch.assertQueue('order_service', {
    durable: true,
    arguments: { 'x-dead-letter-exchange': 'dlx' },
  });
  await ch.bindQueue(orderQ.queue, 'order_events', 'payment.#');
  await ch.bindQueue(orderQ.queue, 'order_events', 'inventory.#');
  await ch.bindQueue(orderQ.queue, 'order_events', '*.*.shipped');

  // ── Payment Service ──
  const paymentQ = await ch.assertQueue('payment_service', {
    durable: true,
    arguments: { 'x-dead-letter-exchange': 'dlx' },
  });
  await ch.bindQueue(paymentQ.queue, 'order_events', 'order.*.created');

  // ── Inventory Service ──
  const inventoryQ = await ch.assertQueue('inventory_service', {
    durable: true,
    arguments: { 'x-dead-letter-exchange': 'dlx' },
  });
  await ch.bindQueue(inventoryQ.queue, 'order_events', 'order.*.created');

  // ── Shipping Service ──
  const shippingQ = await ch.assertQueue('shipping_service', {
    durable: true,
    arguments: { 'x-dead-letter-exchange': 'dlx' },
  });
  await ch.bindQueue(shippingQ.queue, 'order_events', 'payment.*.completed');
  await ch.bindQueue(shippingQ.queue, 'order_events', 'inventory.*.reserved');

  await ch.prefetch(1);

  // Payment consumer
  ch.consume(paymentQ.queue, async (msg) => {
    const order = JSON.parse(msg.content.toString());
    console.log('[PAYMENT] Processing payment for:', order.orderId);

    try {
      // const charge = await stripe.charges.create({...});
      ch.publish('order_events', `payment.${order.region}.completed`,
        Buffer.from(JSON.stringify({
          orderId: order.orderId,
          paymentId: 'PAY-' + Date.now(),
          amount: order.total,
        })), { persistent: true });
    } catch (err) {
      ch.publish('order_events', `payment.${order.region}.failed`,
        Buffer.from(JSON.stringify({
          orderId: order.orderId,
          error: err.message,
        })), { persistent: true });
    }

    ch.ack(msg);
  });

  // Inventory consumer
  ch.consume(inventoryQ.queue, async (msg) => {
    const order = JSON.parse(msg.content.toString());
    console.log('[INVENTORY] Reserving stock for:', order.orderId);

    try {
      // await db.inventory.decrement(order.items);
      ch.publish('order_events', `inventory.${order.region}.reserved`,
        Buffer.from(JSON.stringify({
          orderId: order.orderId,
          items: order.items,
        })), { persistent: true });
    } catch (err) {
      ch.publish('order_events', `inventory.${order.region}.failed`,
        Buffer.from(JSON.stringify({
          orderId: order.orderId,
          error: err.message,
        })), { persistent: true });
    }

    ch.ack(msg);
  });

  // Shipping consumer (waits for both payment + inventory)
  const readyOrders = new Map(); // orderId → { payment: bool, inventory: bool }

  ch.consume(shippingQ.queue, async (msg) => {
    const data = JSON.parse(msg.content.toString());
    const key = msg.fields.routingKey;

    if (!readyOrders.has(data.orderId)) {
      readyOrders.set(data.orderId, { payment: false, inventory: false });
    }

    const state = readyOrders.get(data.orderId);

    if (key.includes('payment')) state.payment = true;
    if (key.includes('inventory')) state.inventory = true;

    if (state.payment && state.inventory) {
      console.log('[SHIPPING] Both ready! Shipping order:', data.orderId);
      ch.publish('order_events', `order.${data.region || 'us'}.shipped`,
        Buffer.from(JSON.stringify({
          orderId: data.orderId,
          trackingId: 'TRACK-' + Date.now(),
        })), { persistent: true });
      readyOrders.delete(data.orderId);
    }

    ch.ack(msg);
  });

  // ── Start an order ──
  const newOrder = {
    orderId: 'ORD-' + Date.now(),
    userId: 'U-42',
    region: 'us',
    total: 149.99,
    items: [{ sku: 'WIDGET-1', qty: 2 }],
  };

  ch.publish('order_events', 'order.us.created',
    Buffer.from(JSON.stringify(newOrder)),
    { persistent: true, messageId: newOrder.orderId }
  );
  await ch.waitForConfirms();
  console.log('[ORDER] Created:', newOrder.orderId);
}
```

**Key design decisions:**
- Topic exchange for flexible routing (services subscribe to patterns they care about)
- Each service has its own queue with DLX for fault isolation
- Shipping service aggregates two events before acting (payment + inventory)
- All messages are persistent + confirmed for reliability
- Each service is independently scalable (add more consumers)
- Idempotency at each service using orderId as dedup key

---

### Q6: "How would you migrate from a monolith to microservices using RabbitMQ without downtime?"

**Answer:**

```
  Phase 1: Strangler Fig Pattern
  ───────────────────────────────
  Keep monolith running. Add RabbitMQ alongside.
  Monolith publishes events for every action it takes.

  ┌──────────────┐   HTTP    ┌──────────────┐
  │   Clients    │──────────►│   Monolith   │
  └──────────────┘           │              │
                             │  + publish   │
                             │  events to   │──────►  RabbitMQ
                             │  RabbitMQ    │
                             └──────────────┘

  Phase 2: Extract First Service
  ────────────────────────────────
  New "Email Service" consumes from RabbitMQ instead of
  being called directly by monolith.

  ┌──────────────┐           ┌──────────────┐
  │   Monolith   │──publish──►│  RabbitMQ   │
  │  (no longer  │           │              │──consume──► Email Service
  │  sends email │           │              │             (new microservice)
  │  directly)   │           └──────────────┘
  └──────────────┘

  Phase 3: Extract More Services
  ────────────────────────────────
  Repeat for Payment, Inventory, etc.
  Each new service consumes events from RabbitMQ.
  Monolith shrinks over time.

  Phase 4: Monolith is Gone
  ──────────────────────────
  All services communicate through RabbitMQ.
  No direct service-to-service HTTP calls needed.

  Key: Use fanout or topic exchanges so multiple services
  can subscribe to the same events independently.
  Adding a new consumer NEVER affects existing consumers.
```

**Key tips:**
- Start with events that have clear boundaries (emails, notifications, analytics)
- Use topic exchanges from the start for flexibility
- Keep messages backward-compatible (add fields, never remove)
- Use schema versioning in message headers (`x-schema-version: 2`)
- Monitor queue depths to catch integration issues early
