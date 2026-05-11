---
id: kafka-vs-rabbitmq
title: Apache Kafka vs RabbitMQ - Deep Comparison
---

A deep-dive into two of the most widely used messaging systems in modern backend architecture. This guide is written for experienced Node.js developers who work with distributed systems and want to understand both Kafka and RabbitMQ at an architectural level, know exactly when to pick one over the other, and be ready for senior-level interviews.

---

## 1. What is Apache Kafka?

Apache Kafka is a **distributed event streaming platform**. Think of it as a **permanent, ordered, replayable commit log** -- not a traditional message queue. It was originally built at LinkedIn to handle trillions of events per day.

**Real-world analogy:** Kafka is like a **newspaper archive**. Every event is published in order, and anyone can go back and read any edition from any date. The newspaper doesn't disappear after someone reads it. Multiple people can read the same edition independently, at their own pace.

### 1.1 Core Architecture

```
                         KAFKA CLUSTER
  ┌──────────────────────────────────────────────────────┐
  │                                                      │
  │   ┌──────────┐  ┌──────────┐  ┌──────────┐         │
  │   │ Broker 0 │  │ Broker 1 │  │ Broker 2 │         │
  │   │          │  │          │  │          │         │
  │   │ ┌──────┐ │  │ ┌──────┐ │  │ ┌──────┐ │         │
  │   │ │Part 0│ │  │ │Part 1│ │  │ │Part 2│ │         │
  │   │ │(Lead)│ │  │ │(Lead)│ │  │ │(Lead)│ │         │
  │   │ ├──────┤ │  │ ├──────┤ │  │ ├──────┤ │         │
  │   │ │Part 1│ │  │ │Part 2│ │  │ │Part 0│ │         │
  │   │ │(Repl)│ │  │ │(Repl)│ │  │ │(Repl)│ │         │
  │   │ └──────┘ │  │ └──────┘ │  │ └──────┘ │         │
  │   └──────────┘  └──────────┘  └──────────┘         │
  │                                                      │
  │   ┌───────────────────────────────────┐              │
  │   │  KRaft Controller (or ZooKeeper)  │              │
  │   │  - Leader election                │              │
  │   │  - Cluster metadata               │              │
  │   │  - Topic configuration            │              │
  │   └───────────────────────────────────┘              │
  └──────────────────────────────────────────────────────┘
          ▲                              │
          │ produce                      │ consume
          │                              ▼
  ┌──────────────┐             ┌──────────────────┐
  │  Producers   │             │  Consumer Groups  │
  │              │             │                   │
  │  App Server  │             │  Group A:         │
  │  Microservice│             │   C1  C2  C3     │
  │  IoT Device  │             │  Group B:         │
  └──────────────┘             │   C4  C5         │
                               └──────────────────┘
```

### 1.2 Key Components Explained

**Broker** -- A single Kafka server. A cluster typically has 3+ brokers for fault tolerance. Each broker stores a subset of topic partitions.

**Topic** -- A named category/feed to which records are published. Think of it as a table in a database, or a folder in a filesystem. Example: `order-events`, `user-signups`, `bid-analysis-results`.

**Partition** -- A topic is split into partitions for parallelism. Each partition is an ordered, immutable sequence of records, each assigned a sequential offset.

```
  Topic: "order-events" (3 partitions)

  Partition 0:  [0] [1] [2] [3] [4] [5] [6]  ──────▶ (newest)
                 │                          │
              oldest                     newest
              offset                     offset

  Partition 1:  [0] [1] [2] [3] [4]  ──────▶

  Partition 2:  [0] [1] [2] [3] [4] [5]  ──────▶

  Each partition lives on a different broker.
  Ordering is guaranteed WITHIN a partition, not across partitions.
```

**Offset** -- A unique sequential ID for each record within a partition. Consumers track their position using offsets. This is how Kafka enables replay -- you just reset the offset.

```
  Consumer reads partition 0:

  [0] [1] [2] [3] [4] [5] [6]
                    ▲
                    │
          Current offset = 3
          (consumer has processed 0,1,2)
          (will read 3 next)

  To replay: reset offset to 0
  To skip: set offset to 6
```

**Consumer Group** -- A group of consumers that cooperatively consume a topic. Each partition is assigned to exactly one consumer within a group. This is how Kafka achieves parallel processing while maintaining ordering per partition.

```
  Topic: order-events (4 partitions)

  Consumer Group "order-processors":
  ┌─────────────────────────────────────────┐
  │                                         │
  │  Consumer 1  ◄──── Partition 0          │
  │              ◄──── Partition 1          │
  │                                         │
  │  Consumer 2  ◄──── Partition 2          │
  │                                         │
  │  Consumer 3  ◄──── Partition 3          │
  │                                         │
  └─────────────────────────────────────────┘

  If Consumer 2 dies:
  ┌─────────────────────────────────────────┐
  │                                         │
  │  Consumer 1  ◄──── Partition 0          │
  │              ◄──── Partition 1          │
  │                                         │
  │  Consumer 3  ◄──── Partition 2  (rebal) │
  │              ◄──── Partition 3          │
  │                                         │
  └─────────────────────────────────────────┘

  KEY RULE: # consumers in a group <= # partitions
  If you have 4 partitions and 5 consumers, one consumer sits idle.
```

**ZooKeeper vs KRaft** -- ZooKeeper was used for cluster coordination (leader election, metadata). Since Kafka 3.3+, KRaft (Kafka Raft) replaces ZooKeeper, making Kafka self-managed. ZooKeeper is fully removed in Kafka 4.0.

```
  OLD (with ZooKeeper):
  ┌────────────┐     ┌────────────────┐
  │ ZooKeeper  │◄───►│ Kafka Brokers  │
  │ Ensemble   │     │ (3 brokers)    │
  │ (3 nodes)  │     └────────────────┘
  └────────────┘
  Total: 6 JVM processes to manage

  NEW (KRaft mode):
  ┌────────────────────────────┐
  │      Kafka Brokers         │
  │  (some are controllers)    │
  │  Broker 0 (controller)     │
  │  Broker 1 (controller)     │
  │  Broker 2                  │
  └────────────────────────────┘
  Total: 3 JVM processes (simpler!)
```

### 1.3 How Kafka Works Internally -- Message Lifecycle

```
  Step 1: Producer sends message
  ┌──────────┐                    ┌────────────┐
  │ Producer │───send("key:123", │ Broker 0   │
  │          │   "order created")│ Partition 2│
  └──────────┘    ──────────────►│ (leader)   │
                                  └─────┬──────┘
                                        │
  Step 2: Replication                   │ replicate
                                        ▼
                                  ┌────────────┐
                                  │ Broker 1   │
                                  │ Partition 2│
                                  │ (follower) │
                                  └────────────┘

  Step 3: Acknowledgment
  acks=0   → Don't wait (fastest, risk data loss)
  acks=1   → Wait for leader to write (balanced)
  acks=all → Wait for ALL replicas (safest, slowest)

  Step 4: Consumer polls and reads
  ┌──────────┐      poll()       ┌────────────┐
  │ Consumer │◄──────────────────│ Broker 0   │
  │ (Group A)│   fetch offset 42 │ Partition 2│
  └──────────┘                   └────────────┘
        │
        │ commit offset 43
        ▼
  ┌──────────────────┐
  │ __consumer_offsets│  (internal Kafka topic)
  │ Group A, Part 2  │
  │ offset: 43       │
  └──────────────────┘
```

### 1.4 Producer Partitioning Strategy

```js
// How does Kafka decide which partition a message goes to?

// 1. Explicit partition
producer.send({ topic: 'orders', partition: 2, messages: [...] });

// 2. Key-based (deterministic hash) -- MOST COMMON
// Same key ALWAYS goes to the same partition → guarantees ordering per key
producer.send({
  topic: 'orders',
  messages: [
    { key: 'user-123', value: 'order created' },  // → partition 1
    { key: 'user-123', value: 'order paid' },      // → partition 1 (same!)
    { key: 'user-456', value: 'order created' },   // → partition 0
  ],
});
// user-123's events are always in order because they go to the same partition

// 3. Round-robin (no key) -- spread evenly, no ordering guarantee
producer.send({
  topic: 'orders',
  messages: [
    { value: 'event 1' },  // → partition 0
    { value: 'event 2' },  // → partition 1
    { value: 'event 3' },  // → partition 2
  ],
});
```

### 1.5 Retention and Log Compaction

Kafka doesn't delete messages after consumption. Instead, it retains them based on policy:

```
  Time-based retention (default: 7 days):
  ┌───────────────────────────────────────────┐
  │ [old] [old] [old] │ [msg] [msg] [msg]    │
  │◄── deleted after ──►◄── retained ────────►│
  │     7 days                                │
  └───────────────────────────────────────────┘

  Size-based retention (e.g., 1 GB per partition):
  When partition exceeds 1 GB, oldest segments are deleted.

  Log Compaction (for "latest state" use cases):
  Before compaction:
  [key:A, val:1] [key:B, val:2] [key:A, val:3] [key:B, val:4] [key:A, val:5]

  After compaction:
  [key:B, val:4] [key:A, val:5]
  Only the LATEST value per key is kept.
  Use case: maintaining a snapshot of current state (like a KV store).
```

---

## 2. What is RabbitMQ?

RabbitMQ is a **traditional message broker** that implements the AMQP (Advanced Message Queuing Protocol). Think of it as a **smart post office** -- it receives messages, routes them based on rules, and delivers them to the right mailboxes. Once a message is delivered and acknowledged, it is removed.

**Real-world analogy:** RabbitMQ is like a **restaurant order system**. When a waiter (producer) places an order ticket, the kitchen display (exchange) routes it to the right station (queue) -- grill, salad, dessert. Once a chef (consumer) picks up the ticket and finishes the dish, the ticket is destroyed. You cannot "replay" an old ticket.

### 2.1 Core Architecture

```
  ┌──────────────────────────────────────────────────────────────┐
  │                     RABBITMQ BROKER                          │
  │                                                              │
  │  ┌──────────┐    Binding     ┌─────────────┐                │
  │  │          │───(routing)───►│  Queue: q1   │──► Consumer 1 │
  │  │ Exchange │    rules       │  [m3][m1]    │               │
  │  │          │                └─────────────┘                │
  │  │ (direct, │                                               │
  │  │  fanout, │    Binding     ┌─────────────┐                │
  │  │  topic,  │───(routing)───►│  Queue: q2   │──► Consumer 2 │
  │  │  headers)│    rules       │  [m4][m2]    │               │
  │  │          │                └─────────────┘                │
  │  └──────────┘                                               │
  │       ▲                                                     │
  │       │                                                     │
  │  ┌──────────┐                                               │
  │  │ Virtual  │  (logical separation, like namespaces)        │
  │  │  Host    │                                               │
  │  └──────────┘                                               │
  └──────────────────────────────────────────────────────────────┘
        ▲
        │ publish (with routing key)
  ┌──────────┐
  │ Producer │
  └──────────┘
```

### 2.2 Key Components Explained

**Exchange** -- The routing layer. Producers never send directly to queues; they send to an exchange with a routing key. The exchange then routes the message to one or more queues based on its type and bindings.

**Queue** -- The buffer that stores messages. Messages sit in the queue until a consumer picks them up and acknowledges them. Think of it as a FIFO mailbox.

**Binding** -- A rule that links an exchange to a queue. It tells the exchange: "send messages matching this pattern to this queue."

**Routing Key** -- A string attached to each message by the producer. The exchange uses it (along with bindings) to decide where to route the message.

**Virtual Host (vhost)** -- Logical grouping/namespace. Each vhost has its own set of exchanges, queues, bindings, and permissions. Like separate databases within a DB server.

### 2.3 Exchange Types -- The Heart of RabbitMQ Routing

```
  ┌─────────────────────────────────────────────────────────────┐
  │                    EXCHANGE TYPES                            │
  ├─────────────────────────────────────────────────────────────┤
  │                                                             │
  │  1. DIRECT EXCHANGE                                         │
  │  Routes by exact routing key match                          │
  │                                                             │
  │  Producer ──► Exchange ──► binding: "payment" ──► Queue A   │
  │               (direct)  ──► binding: "order"   ──► Queue B  │
  │                                                             │
  │  msg(routing_key="payment") → goes to Queue A only          │
  │                                                             │
  │  2. FANOUT EXCHANGE                                         │
  │  Broadcasts to ALL bound queues (ignores routing key)       │
  │                                                             │
  │  Producer ──► Exchange ──► Queue A (gets copy)              │
  │               (fanout)  ──► Queue B (gets copy)             │
  │                         ──► Queue C (gets copy)             │
  │                                                             │
  │  Use case: broadcasting events (notifications, logging)     │
  │                                                             │
  │  3. TOPIC EXCHANGE                                          │
  │  Routes by pattern matching on routing key                  │
  │                                                             │
  │  Producer ──► Exchange ──► "order.*"     ──► Queue A        │
  │               (topic)   ──► "order.paid" ──► Queue B        │
  │                         ──► "#"          ──► Queue C (all)  │
  │                                                             │
  │  msg("order.created") → Queue A, Queue C                    │
  │  msg("order.paid")    → Queue A, Queue B, Queue C           │
  │                                                             │
  │  Wildcards:                                                 │
  │    *  = matches exactly one word   (order.*)                │
  │    #  = matches zero or more words (order.#)                │
  │                                                             │
  │  4. HEADERS EXCHANGE                                        │
  │  Routes by message header attributes (not routing key)      │
  │                                                             │
  │  Binding: { "x-match": "all", "format": "pdf", "type": "report" }
  │  Message headers must match ALL (or ANY) specified headers  │
  │  Rarely used -- topic exchange covers most use cases.       │
  │                                                             │
  └─────────────────────────────────────────────────────────────┘
```

### 2.4 How RabbitMQ Works Internally -- Message Lifecycle

```
  Step 1: Producer publishes message
  ┌──────────┐     publish         ┌──────────┐
  │ Producer │────(routing_key:────│ Exchange │
  │          │     "order.new")    │ (topic)  │
  └──────────┘                     └────┬─────┘
                                        │
  Step 2: Exchange routes to matching queues
                                        │ binding: "order.*"
                                        ▼
                                   ┌──────────┐
                                   │ Queue:   │
                                   │ orders   │
                                   │ [msg][..]│
                                   └────┬─────┘
                                        │
  Step 3: Broker pushes message to consumer (push model!)
                                        │ push
                                        ▼
                                   ┌──────────┐
                                   │ Consumer │
                                   │          │
                                   └────┬─────┘
                                        │
  Step 4: Consumer processes and sends ACK
                                        │ ack/nack/reject
                                        ▼
                                   ┌──────────┐
                                   │  Broker  │
                                   │  removes │
                                   │  message │
                                   └──────────┘

  If consumer sends NACK:
    - requeue=true  → message goes back to queue (retry)
    - requeue=false → message goes to Dead Letter Exchange (DLX)

  If consumer crashes without ACK:
    - Message is redelivered to another consumer (at-least-once)
```

### 2.5 AMQP Protocol Basics

```
  AMQP Connection Model:

  ┌─────────────────────────────────────────┐
  │              TCP Connection              │
  │  ┌──────────────────────────────────┐   │
  │  │         Channel 1                │   │
  │  │  (publish to exchange A)         │   │
  │  └──────────────────────────────────┘   │
  │  ┌──────────────────────────────────┐   │
  │  │         Channel 2                │   │
  │  │  (consume from queue B)          │   │
  │  └──────────────────────────────────┘   │
  │  ┌──────────────────────────────────┐   │
  │  │         Channel 3                │   │
  │  │  (consume from queue C)          │   │
  │  └──────────────────────────────────┘   │
  └─────────────────────────────────────────┘

  One TCP connection, multiple channels (lightweight).
  Each channel is like a virtual connection.
  This avoids the overhead of creating many TCP connections.
```

**Key AMQP features:**
- **Prefetch count (QoS):** Controls how many unacknowledged messages a consumer can hold. `prefetch=1` means the consumer gets one message at a time (fair dispatch). `prefetch=10` means it can buffer 10.
- **Mandatory flag:** If a message cannot be routed to any queue, return it to the producer instead of silently dropping it.
- **Publisher confirms:** Broker acknowledges that it received and persisted the message. This is how you get reliable publishing.
- **Consumer acknowledgments:** Consumer tells broker it finished processing. Without this, RabbitMQ does not remove the message.

---

## 3. Deep Comparison Table

| Aspect | Apache Kafka | RabbitMQ |
|---|---|---|
| **Core Model** | Distributed commit log / event streaming | Traditional message broker / task queue |
| **Message Model** | Pull (consumers poll for messages) | Push (broker delivers to consumers) |
| **Protocol** | Custom binary protocol (Kafka protocol) | AMQP 0.9.1 (also MQTT, STOMP via plugins) |
| **Message Persistence** | Always persisted to disk (append-only log) | Configurable (transient or persistent) |
| **Message Retention** | Retained after consumption (time/size-based) | Deleted after consumer ACK |
| **Message Replay** | Yes (reset consumer offset) | No (once consumed, gone) |
| **Ordering** | Per partition (guaranteed) | Per queue (guaranteed) |
| **Throughput** | Very high (millions/sec per cluster) | Moderate (tens of thousands/sec) |
| **Latency** | Higher (batching optimized, ~5-50ms) | Lower (single message, ~1-5ms) |
| **Routing** | Simple (topic + partition key) | Sophisticated (exchanges, bindings, patterns) |
| **Consumer Groups** | Native (consumer groups with rebalancing) | Competing consumers (manual) |
| **Delivery Guarantee** | At-least-once, at-most-once, exactly-once | At-least-once, at-most-once |
| **Exactly-once** | Yes (idempotent producer + transactions) | No (must implement at application level) |
| **Dead Letter Queue** | No native DLQ (implement via error topic) | Native DLX (dead letter exchange) |
| **Message Priority** | No (no priority queues) | Yes (priority queues supported) |
| **Message TTL** | Retention-based (not per-message) | Per-message and per-queue TTL |
| **Max Message Size** | Default 1 MB (configurable to ~10 MB) | No hard limit (but large messages slow it) |
| **Backpressure** | Consumer controls pace (pull model) | Prefetch count (QoS) limits push rate |
| **Scaling** | Add partitions + brokers (horizontal) | Clustering + federation (more complex) |
| **Multi-tenancy** | Topics as namespaces | Virtual hosts (vhosts) |
| **Management UI** | Third-party (Kafka UI, Conduktor, AKHQ) | Built-in web management UI (excellent) |
| **Ecosystem** | Kafka Streams, ksqlDB, Connect, Schema Registry | Many plugins, Shovel, Federation |
| **Operational Complexity** | Higher (JVM, cluster management) | Lower (Erlang, simpler setup) |
| **Cloud Managed** | Confluent Cloud, AWS MSK, Aiven | CloudAMQP, AWS MQ, Aiven |
| **Best For** | Event streaming, data pipelines, replay | Task queues, RPC, complex routing |

---

## 4. When to Use Kafka vs RabbitMQ

### Decision Flowchart

```
  Do you need to replay/reprocess messages?
  ├── YES ──► Kafka
  └── NO
       │
       ▼
  Do you need >100K messages/sec sustained?
  ├── YES ──► Kafka
  └── NO
       │
       ▼
  Do you need complex routing (pattern matching, priorities)?
  ├── YES ──► RabbitMQ
  └── NO
       │
       ▼
  Is this a task/job queue (process once, acknowledge, delete)?
  ├── YES ──► RabbitMQ
  └── NO
       │
       ▼
  Is this event sourcing or event-driven architecture?
  ├── YES ──► Kafka
  └── NO
       │
       ▼
  Do you need exactly-once processing guarantees?
  ├── YES ──► Kafka (native support)
  └── NO ──► Either works, pick based on team expertise
```

### 4.1 E-commerce Order Processing --> RabbitMQ

```
  Why: Orders are tasks. Each order must be processed exactly once,
  acknowledged, and removed. Routing is complex (different handling
  for COD vs prepaid, domestic vs international).

  ┌──────────┐    routing_key:     ┌─────────────┐
  │ Order    │    "order.domestic  │  Exchange   │
  │ Service  │───  .prepaid"──────►│  (topic)    │
  └──────────┘                     └──────┬──────┘
                                          │
                           ┌──────────────┼──────────────┐
                           ▼              ▼              ▼
                    ┌───────────┐  ┌───────────┐  ┌───────────┐
                    │ domestic  │  │ intl      │  │ cod       │
                    │ prepaid   │  │ orders    │  │ orders    │
                    │ queue     │  │ queue     │  │ queue     │
                    └─────┬─────┘  └───────────┘  └───────────┘
                          │
                    ┌─────▼─────┐
                    │ Payment   │
                    │ Processor │
                    │ (acks msg)│
                    └───────────┘
```

### 4.2 Real-time Analytics / Event Streaming --> Kafka

```
  Why: Massive throughput needed. Events must be retained for
  reprocessing. Multiple teams consume the same events independently.

  ┌──────────┐                         Consumer Groups:
  │ Web App  │──┐                    ┌─────────────────┐
  ├──────────┤  │    ┌───────────┐   │ Analytics Team  │
  │ Mobile   │──┼───►│  Topic:   │──►│ (reads all)     │
  ├──────────┤  │    │ clickstream│   ├─────────────────┤
  │ IoT      │──┘    │ (20 parts)│──►│ ML Pipeline     │
  └──────────┘       └───────────┘   │ (reads all)     │
                                     ├─────────────────┤
  1M+ events/sec                     │ Fraud Detection  │
  Retained for 30 days               │ (reads all)     │
  Each team reads independently      └─────────────────┘
```

### 4.3 Microservices Communication --> Both Have Merits

**Use RabbitMQ when:**
- Request/reply patterns (RPC over messaging)
- Complex routing between services
- Per-message acknowledgment is critical
- You want simpler operational overhead

**Use Kafka when:**
- Event sourcing (building state from events)
- Audit trails (you need permanent event history)
- Multiple services consume the same events
- You need high throughput between services

```
  RabbitMQ for Microservices (Task Dispatch):
  ┌──────────┐     ┌──────────┐     ┌──────────────┐
  │ API GW   │────►│ Exchange │────►│ Queue: emails│──► Email Svc
  │          │     │          │────►│ Queue: sms   │──► SMS Svc
  └──────────┘     └──────────┘────►│ Queue: push  │──► Push Svc
                                    └──────────────┘

  Kafka for Microservices (Event Driven):
  ┌──────────┐     ┌──────────────┐     ┌──────────┐
  │ Order    │────►│ Topic:       │────►│ Payment  │ (consumer group 1)
  │ Service  │     │ order-events │────►│ Inventory│ (consumer group 2)
  └──────────┘     │              │────►│ Analytics│ (consumer group 3)
                   └──────────────┘     └──────────┘
  All three services get EVERY event independently.
```

### 4.4 Log Aggregation --> Kafka

```
  Why: Massive volume of logs. Need retention for debugging.
  Multiple consumers (dashboards, alerting, archiving).

  ┌──────────┐
  │ App 1    │──┐     ┌─────────────┐     ┌──────────────┐
  ├──────────┤  │     │ Topic: logs │     │ Elasticsearch│
  │ App 2    │──┼────►│ (50 parts)  │────►│ (search)     │
  ├──────────┤  │     │             │     ├──────────────┤
  │ App 3    │──┘     │ Retained    │────►│ S3 Archive   │
  └──────────┘        │ 90 days    │     ├──────────────┤
                      └─────────────┘────►│ PagerDuty    │
                                          │ (alerting)   │
                                          └──────────────┘
```

### 4.5 Email / Notification Queue --> RabbitMQ

```
  Why: Send once, acknowledge, delete. Need retry with DLQ.
  Priority emails (password reset > marketing).

  ┌──────────┐     ┌──────────┐     ┌──────────────┐
  │ App      │────►│ Exchange │────►│ email-high   │──► Worker (prefetch=5)
  │          │     │ (direct) │     │ (priority)   │
  └──────────┘     │          │────►│ email-low    │──► Worker (prefetch=20)
                   └──────────┘     └──────┬───────┘
                                           │ on failure (3 retries)
                                           ▼
                                    ┌──────────────┐
                                    │ DLX (dead    │
                                    │ letter exch) │──► Manual review queue
                                    └──────────────┘
```

### 4.6 BOM Optimization (like our project) --> Kafka

```
  Why:
  1. Multiple services need the same bid/part events (analytics,
     optimization engine, cost calculator, audit trail)
  2. Need to replay events after algorithm changes
  3. Event sourcing: rebuild optimization state from events
  4. High throughput: thousands of parts × hundreds of bids
  5. Ordering matters: bid events for same part must be in order
     (use partId as partition key)

  ┌──────────────┐     ┌───────────────────┐
  │ BOM Upload   │────►│ Topic:            │
  │ Service      │     │ bom-events        │
  └──────────────┘     │ (key: bomId)      │
                       └────────┬──────────┘
  ┌──────────────┐              │
  │ Bid Import   │────►┌───────┴──────────┐
  │ Service      │     │ Topic:           │──► Optimization Engine
  └──────────────┘     │ bid-events       │──► Cost Calculator
                       │ (key: partId)    │──► Analytics Dashboard
                       └──────────────────┘──► Audit Service

  When the optimization algorithm changes:
  → Replay all bid-events from the last 30 days
  → Recompute all optimizations with the new algorithm
  → Compare old vs new results
  This is IMPOSSIBLE with RabbitMQ (messages are deleted after ACK).
```

---

## 5. Code Examples in Node.js

### 5.1 Kafka with KafkaJS

#### Installation

```bash
npm install kafkajs
```

#### Producer

```js
// kafka-producer.js
const { Kafka, Partitioners } = require('kafkajs');

const kafka = new Kafka({
  clientId: 'order-service',
  brokers: ['localhost:9092', 'localhost:9093', 'localhost:9094'],
  // Retry configuration
  retry: {
    initialRetryTime: 100,
    retries: 8,
  },
});

const producer = kafka.producer({
  // Use default partitioner (murmur2 hash of key)
  createPartitioner: Partitioners.DefaultPartitioner,
  // Enable idempotent producer for exactly-once semantics
  idempotent: true,
  // Wait for all replicas to acknowledge (safest)
  allowAutoTopicCreation: false,
});

async function publishOrder(order) {
  await producer.connect();

  // Single message
  await producer.send({
    topic: 'order-events',
    messages: [
      {
        // Key ensures all events for same order go to same partition
        // → guarantees ordering per order
        key: order.orderId,
        value: JSON.stringify({
          type: 'ORDER_CREATED',
          data: order,
          timestamp: Date.now(),
        }),
        // Optional headers (metadata, not part of the message body)
        headers: {
          'correlation-id': order.correlationId,
          'source': 'order-service',
        },
      },
    ],
  });

  console.log(`Published ORDER_CREATED for ${order.orderId}`);
}

// Batch publishing (much more efficient for high throughput)
async function publishOrderBatch(orders) {
  await producer.connect();

  const messages = orders.map((order) => ({
    key: order.orderId,
    value: JSON.stringify({
      type: 'ORDER_CREATED',
      data: order,
      timestamp: Date.now(),
    }),
  }));

  await producer.send({
    topic: 'order-events',
    messages, // Send all at once
  });

  console.log(`Published batch of ${orders.length} orders`);
}

// Transactional producer (exactly-once across multiple topics)
async function publishOrderWithTransaction(order) {
  const transaction = await producer.transaction();

  try {
    // Write to multiple topics atomically
    await transaction.send({
      topic: 'order-events',
      messages: [{ key: order.orderId, value: JSON.stringify(order) }],
    });

    await transaction.send({
      topic: 'payment-requests',
      messages: [{ key: order.orderId, value: JSON.stringify({ amount: order.total }) }],
    });

    // Both writes succeed or both fail
    await transaction.commit();
    console.log('Transaction committed');
  } catch (err) {
    await transaction.abort();
    console.error('Transaction aborted:', err);
    throw err;
  }
}

// Graceful shutdown
async function shutdown() {
  await producer.disconnect();
}

module.exports = { publishOrder, publishOrderBatch, publishOrderWithTransaction, shutdown };
```

#### Consumer

```js
// kafka-consumer.js
const { Kafka } = require('kafkajs');

const kafka = new Kafka({
  clientId: 'payment-service',
  brokers: ['localhost:9092', 'localhost:9093', 'localhost:9094'],
});

const consumer = kafka.consumer({
  groupId: 'payment-processors', // Consumer group
  // When no previous offset exists, start from earliest
  // 'earliest' = read from beginning, 'latest' = only new messages
  sessionTimeout: 30000,
  heartbeatInterval: 3000,
  maxWaitTimeInMs: 5000,
  // How many messages to fetch in one poll
  maxBytesPerPartition: 1048576, // 1 MB
});

async function startConsumer() {
  await consumer.connect();

  // Subscribe to topic(s)
  await consumer.subscribe({
    topics: ['order-events'],
    fromBeginning: false, // Start from latest offset (true = earliest)
  });

  // Process messages
  await consumer.run({
    // Auto-commit offsets every 5 seconds (default)
    autoCommit: true,
    autoCommitInterval: 5000,

    // This function is called for EACH message
    eachMessage: async ({ topic, partition, message, heartbeat }) => {
      const event = JSON.parse(message.value.toString());
      const key = message.key?.toString();
      const offset = message.offset;

      console.log(`[Partition ${partition}] Offset ${offset} | Key: ${key}`);
      console.log(`  Event: ${event.type}`, event.data);

      // Process the event
      switch (event.type) {
        case 'ORDER_CREATED':
          await processPayment(event.data);
          break;
        case 'ORDER_CANCELLED':
          await refundPayment(event.data);
          break;
      }

      // For long-running processing, send heartbeats to avoid rebalance
      await heartbeat();
    },
  });

  console.log('Consumer is running...');
}

// Manual commit (for more control)
async function startConsumerManualCommit() {
  await consumer.connect();
  await consumer.subscribe({ topics: ['order-events'], fromBeginning: false });

  await consumer.run({
    autoCommit: false, // We handle commits ourselves

    eachMessage: async ({ topic, partition, message }) => {
      const event = JSON.parse(message.value.toString());

      try {
        await processPayment(event.data);

        // Only commit AFTER successful processing
        // This ensures at-least-once delivery
        await consumer.commitOffsets([
          {
            topic,
            partition,
            offset: (BigInt(message.offset) + 1n).toString(),
            // Commit offset + 1 (next message to read)
          },
        ]);
      } catch (err) {
        console.error('Processing failed, will retry on next poll:', err);
        // Don't commit → message will be redelivered
      }
    },
  });
}

// Batch processing (more efficient for high throughput)
async function startConsumerBatch() {
  await consumer.connect();
  await consumer.subscribe({ topics: ['order-events'], fromBeginning: false });

  await consumer.run({
    eachBatch: async ({ batch, resolveOffset, heartbeat, isRunning, isStale }) => {
      console.log(`Received batch of ${batch.messages.length} messages`);

      for (const message of batch.messages) {
        if (!isRunning() || isStale()) break;

        const event = JSON.parse(message.value.toString());
        await processPayment(event.data);

        // Mark this message as processed
        resolveOffset(message.offset);
        await heartbeat();
      }
    },
  });
}

// Seek to specific offset (replay!)
async function replayFromOffset(topicName, partitionNum, targetOffset) {
  await consumer.connect();
  await consumer.subscribe({ topics: [topicName], fromBeginning: false });

  // Seek to specific offset after the consumer has started
  consumer.on('consumer.group_join', () => {
    consumer.seek({
      topic: topicName,
      partition: partitionNum,
      offset: targetOffset,
    });
    console.log(`Seeking to offset ${targetOffset} on partition ${partitionNum}`);
  });

  await consumer.run({
    eachMessage: async ({ topic, partition, message }) => {
      console.log(`Replaying: offset ${message.offset}`, message.value.toString());
    },
  });
}

// Graceful shutdown
async function shutdown() {
  await consumer.disconnect();
}

async function processPayment(orderData) {
  console.log(`Processing payment for order ${orderData.orderId}: $${orderData.total}`);
  // ... actual payment logic
}

async function refundPayment(orderData) {
  console.log(`Refunding payment for order ${orderData.orderId}`);
  // ... actual refund logic
}

startConsumer().catch(console.error);
```

#### Admin: Create Topics

```js
// kafka-admin.js
const { Kafka } = require('kafkajs');

const kafka = new Kafka({
  clientId: 'admin',
  brokers: ['localhost:9092'],
});

const admin = kafka.admin();

async function createTopics() {
  await admin.connect();

  await admin.createTopics({
    topics: [
      {
        topic: 'order-events',
        numPartitions: 6,        // 6 partitions for parallelism
        replicationFactor: 3,    // 3 copies across brokers
        configEntries: [
          { name: 'retention.ms', value: '604800000' },   // 7 days
          { name: 'cleanup.policy', value: 'delete' },     // delete old segments
          { name: 'min.insync.replicas', value: '2' },     // at least 2 replicas must ACK
        ],
      },
      {
        topic: 'user-state',
        numPartitions: 3,
        replicationFactor: 3,
        configEntries: [
          { name: 'cleanup.policy', value: 'compact' }, // Log compaction (keep latest per key)
          { name: 'min.cleanable.dirty.ratio', value: '0.5' },
        ],
      },
    ],
  });

  console.log('Topics created');

  // List topics
  const topics = await admin.listTopics();
  console.log('All topics:', topics);

  // Describe topic
  const metadata = await admin.fetchTopicMetadata({ topics: ['order-events'] });
  console.log('Topic metadata:', JSON.stringify(metadata, null, 2));

  await admin.disconnect();
}

createTopics().catch(console.error);
```

---

### 5.2 RabbitMQ with amqplib

#### Installation

```bash
npm install amqplib
```

#### Producer

```js
// rabbitmq-producer.js
const amqp = require('amqplib');

let connection = null;
let channel = null;

async function connect() {
  connection = await amqp.connect('amqp://guest:guest@localhost:5672');
  channel = await connection.createConfirmChannel(); // Confirm channel for publisher confirms

  // Declare exchange
  await channel.assertExchange('order-exchange', 'topic', {
    durable: true, // Survive broker restart
  });

  // Declare queues
  await channel.assertQueue('order-processing', {
    durable: true,      // Survive broker restart
    maxLength: 100000,  // Max messages in queue
    messageTtl: 86400000, // Messages expire after 24 hours
    deadLetterExchange: 'dlx-exchange',   // DLQ routing
    deadLetterRoutingKey: 'order.failed', // DLQ routing key
  });

  await channel.assertQueue('order-analytics', {
    durable: true,
  });

  // Bind queues to exchange with routing patterns
  await channel.bindQueue('order-processing', 'order-exchange', 'order.created');
  await channel.bindQueue('order-processing', 'order-exchange', 'order.paid');
  await channel.bindQueue('order-analytics', 'order-exchange', 'order.*'); // All order events

  // Setup Dead Letter Exchange
  await channel.assertExchange('dlx-exchange', 'direct', { durable: true });
  await channel.assertQueue('order-failed-queue', { durable: true });
  await channel.bindQueue('order-failed-queue', 'dlx-exchange', 'order.failed');

  console.log('RabbitMQ connected, exchanges and queues declared');
}

async function publishOrder(order) {
  const routingKey = `order.${order.status}`; // e.g., "order.created"

  const message = Buffer.from(
    JSON.stringify({
      type: `ORDER_${order.status.toUpperCase()}`,
      data: order,
      timestamp: Date.now(),
    })
  );

  // Publish with publisher confirms
  const published = channel.publish('order-exchange', routingKey, message, {
    persistent: true,         // Message survives broker restart (deliveryMode: 2)
    contentType: 'application/json',
    correlationId: order.correlationId,
    messageId: order.orderId,
    headers: {
      'source': 'order-service',
      'retry-count': 0,
    },
  });

  if (!published) {
    // Channel buffer is full -- wait for drain event
    console.warn('Channel buffer full, waiting for drain...');
    await new Promise((resolve) => channel.once('drain', resolve));
  }

  // Wait for broker confirmation
  await channel.waitForConfirms();
  console.log(`Published to ${routingKey}: ${order.orderId}`);
}

// Send directly to a specific queue (without exchange routing)
async function sendToQueue(queueName, message) {
  channel.sendToQueue(queueName, Buffer.from(JSON.stringify(message)), {
    persistent: true,
  });
  await channel.waitForConfirms();
}

// Publish with priority
async function publishPriorityEmail(email) {
  // First, declare a priority queue
  await channel.assertQueue('email-queue', {
    durable: true,
    maxPriority: 10, // Enable priority (0-10)
  });

  channel.sendToQueue('email-queue', Buffer.from(JSON.stringify(email)), {
    persistent: true,
    priority: email.type === 'password-reset' ? 10 : 1,
  });
}

// Request-Reply pattern (RPC over RabbitMQ)
async function rpcCall(queueName, payload) {
  const replyQueue = await channel.assertQueue('', { exclusive: true }); // Temp queue

  const correlationId = Math.random().toString(36).substring(7);

  return new Promise((resolve) => {
    // Listen for reply
    channel.consume(
      replyQueue.queue,
      (msg) => {
        if (msg.properties.correlationId === correlationId) {
          resolve(JSON.parse(msg.content.toString()));
        }
      },
      { noAck: true }
    );

    // Send request
    channel.sendToQueue(queueName, Buffer.from(JSON.stringify(payload)), {
      correlationId,
      replyTo: replyQueue.queue,
    });
  });
}

async function shutdown() {
  await channel.close();
  await connection.close();
}

module.exports = { connect, publishOrder, sendToQueue, publishPriorityEmail, rpcCall, shutdown };
```

#### Consumer

```js
// rabbitmq-consumer.js
const amqp = require('amqplib');

let connection = null;
let channel = null;

async function connect() {
  connection = await amqp.connect('amqp://guest:guest@localhost:5672');
  channel = await connection.createChannel();

  // Prefetch: only deliver 1 unacknowledged message at a time per consumer
  // This ensures fair distribution when multiple consumers compete
  await channel.prefetch(10);
  console.log('RabbitMQ consumer connected');
}

async function startConsumer() {
  await connect();

  // Make sure queue exists (idempotent)
  await channel.assertQueue('order-processing', { durable: true });

  console.log('Waiting for messages in order-processing...');

  channel.consume(
    'order-processing',
    async (msg) => {
      if (!msg) return; // Consumer was cancelled

      const event = JSON.parse(msg.content.toString());
      const retryCount = msg.properties.headers?.['retry-count'] || 0;

      console.log(`Received: ${event.type} | Delivery tag: ${msg.fields.deliveryTag}`);
      console.log(`  Routing key: ${msg.fields.routingKey}`);
      console.log(`  Redelivered: ${msg.fields.redelivered}`);

      try {
        // Process the message
        await processOrder(event.data);

        // Acknowledge: message is removed from queue
        channel.ack(msg);
        console.log(`  ACK: ${event.data.orderId}`);
      } catch (err) {
        console.error(`  Error processing ${event.data.orderId}:`, err.message);

        if (retryCount < 3) {
          // Retry: republish with incremented retry count
          channel.publish('order-exchange', msg.fields.routingKey, msg.content, {
            ...msg.properties,
            headers: {
              ...msg.properties.headers,
              'retry-count': retryCount + 1,
            },
          });
          // ACK the original (we republished a new one)
          channel.ack(msg);
          console.log(`  Retrying (attempt ${retryCount + 1}/3)`);
        } else {
          // Max retries exceeded: reject → goes to DLX
          channel.nack(msg, false, false);
          // nack(message, allUpTo=false, requeue=false)
          // requeue=false → message goes to Dead Letter Exchange
          console.log(`  Sent to DLQ after ${retryCount} retries`);
        }
      }
    },
    {
      noAck: false, // We want manual acknowledgment
    }
  );
}

// Consume from Dead Letter Queue (for manual inspection/reprocessing)
async function startDLQConsumer() {
  await connect();

  await channel.assertQueue('order-failed-queue', { durable: true });

  channel.consume('order-failed-queue', async (msg) => {
    const event = JSON.parse(msg.content.toString());
    console.log('DLQ Message:', event);
    console.log('Original routing key:', msg.properties.headers?.['x-first-death-queue']);
    console.log('Death reason:', msg.properties.headers?.['x-death']?.[0]?.reason);

    // Log to error tracking system, alert on-call, etc.
    await logToErrorTracker(event);

    channel.ack(msg);
  });
}

// RPC Server (reply to requests)
async function startRPCServer(queueName) {
  await connect();
  await channel.assertQueue(queueName, { durable: false });

  channel.consume(queueName, async (msg) => {
    const request = JSON.parse(msg.content.toString());
    console.log('RPC Request:', request);

    // Process and reply
    const result = await handleRPCRequest(request);

    channel.sendToQueue(msg.properties.replyTo, Buffer.from(JSON.stringify(result)), {
      correlationId: msg.properties.correlationId,
    });

    channel.ack(msg);
  });
}

async function processOrder(orderData) {
  console.log(`  Processing order ${orderData.orderId}: $${orderData.total}`);
  // Simulate processing time
  await new Promise((r) => setTimeout(r, 100));
  // ... actual order processing logic
}

async function logToErrorTracker(event) {
  console.log('Logged to error tracker:', event.type);
}

async function handleRPCRequest(request) {
  return { status: 'ok', result: 'processed' };
}

async function shutdown() {
  await channel.close();
  await connection.close();
}

startConsumer().catch(console.error);
```

---

### 5.3 Side-by-Side Comparison

```js
// ============================================================
// SETUP CONNECTION
// ============================================================

// --- Kafka ---
const { Kafka } = require('kafkajs');
const kafka = new Kafka({
  clientId: 'my-app',
  brokers: ['localhost:9092'],
});
const producer = kafka.producer();
const consumer = kafka.consumer({ groupId: 'my-group' });
await producer.connect();
await consumer.connect();

// --- RabbitMQ ---
const amqp = require('amqplib');
const conn = await amqp.connect('amqp://localhost');
const channel = await conn.createChannel();
await channel.assertQueue('my-queue', { durable: true });


// ============================================================
// PUBLISH A MESSAGE
// ============================================================

// --- Kafka ---
await producer.send({
  topic: 'my-topic',
  messages: [{ key: 'user-1', value: JSON.stringify({ name: 'Alice' }) }],
});

// --- RabbitMQ ---
channel.sendToQueue(
  'my-queue',
  Buffer.from(JSON.stringify({ name: 'Alice' })),
  { persistent: true }
);


// ============================================================
// CONSUME MESSAGES
// ============================================================

// --- Kafka (pull model) ---
await consumer.subscribe({ topics: ['my-topic'] });
await consumer.run({
  eachMessage: async ({ topic, partition, message }) => {
    console.log(message.value.toString());
    // Offset auto-committed periodically
  },
});

// --- RabbitMQ (push model) ---
channel.consume('my-queue', (msg) => {
  console.log(msg.content.toString());
  channel.ack(msg); // Must acknowledge explicitly
}, { noAck: false });


// ============================================================
// REPLAY MESSAGES
// ============================================================

// --- Kafka: YES ---
consumer.seek({ topic: 'my-topic', partition: 0, offset: '0' });
// Will re-read ALL messages from the beginning of partition 0

// --- RabbitMQ: NOT POSSIBLE ---
// Messages are deleted after ACK. No replay capability.
// Workaround: log messages to a DB and reprocess from there.


// ============================================================
// DEAD LETTER HANDLING
// ============================================================

// --- Kafka (manual -- publish to error topic) ---
await consumer.run({
  eachMessage: async ({ topic, partition, message }) => {
    try {
      await processMessage(message);
    } catch (err) {
      // Manually publish to a dead letter topic
      await producer.send({
        topic: 'my-topic.DLT',
        messages: [{
          key: message.key,
          value: message.value,
          headers: { ...message.headers, 'error': err.message },
        }],
      });
    }
  },
});

// --- RabbitMQ (native DLX) ---
// Configured at queue creation:
await channel.assertQueue('my-queue', {
  durable: true,
  deadLetterExchange: 'dlx',
  deadLetterRoutingKey: 'my-queue.dead',
});
// When consumer calls nack(msg, false, false), message auto-routes to DLX.


// ============================================================
// GRACEFUL SHUTDOWN
// ============================================================

// --- Kafka ---
await producer.disconnect();
await consumer.disconnect();

// --- RabbitMQ ---
await channel.close();
await conn.close();
```

---

## 6. Key Concepts Deep Dive

### 6.1 Consumer Groups (Kafka) vs Competing Consumers (RabbitMQ)

```
  KAFKA CONSUMER GROUPS:
  ━━━━━━━━━━━━━━━━━━━━━
  Topic "orders" has 4 partitions.

  Group A (3 consumers):               Group B (2 consumers):
  ┌──────────────────────┐             ┌──────────────────────┐
  │ C1 ◄── P0            │             │ C4 ◄── P0, P1        │
  │ C2 ◄── P1, P2        │             │ C5 ◄── P2, P3        │
  │ C3 ◄── P3            │             └──────────────────────┘
  └──────────────────────┘
                                       Group B reads the SAME messages
  Group A reads ALL messages.          independently. Groups don't
  Partitions are distributed           interfere with each other.
  among group members.

  KEY INSIGHT: Each partition is consumed by exactly ONE consumer
  per group. If you add a 5th consumer to Group A, it sits idle
  (only 4 partitions). To increase parallelism, increase partitions.

  RABBITMQ COMPETING CONSUMERS:
  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  Queue "orders" has messages.

  ┌──────────────────────────────────────┐
  │ Queue: [m1] [m2] [m3] [m4] [m5]    │
  │              │     │     │          │
  │              ▼     ▼     ▼          │
  │            C1    C2    C3           │
  │                                     │
  │ Messages are distributed round-robin│
  │ (affected by prefetch count).       │
  │ C1 gets m1,m4 | C2 gets m2,m5 | C3 gets m3 │
  └──────────────────────────────────────┘

  KEY INSIGHT: Each message goes to exactly ONE consumer.
  Adding more consumers = faster processing. No partition concept.
  But ordering is NOT guaranteed across consumers.

  To get "Kafka-like" multi-group behavior in RabbitMQ, use a
  FANOUT exchange with a separate queue per group. Each queue
  gets a copy of every message.
```

### 6.2 Message Replay

```
  KAFKA:
  ━━━━━━
  Partition: [0] [1] [2] [3] [4] [5] [6] [7] [8] [9]
                                  ▲
                          Current offset = 5

  Scenario: Bug in consumer caused incorrect processing of
  messages 3-5. After fixing the bug:

  consumer.seek({ topic: 'events', partition: 0, offset: '3' });

  Now consumer re-reads:
  [0] [1] [2] [3] [4] [5] [6] [7] [8] [9]
              ▲
       Reset to offset 3
       Re-processes 3, 4, 5, 6, 7, 8, 9

  Real-world example: Your analytics pipeline had a bug that
  miscalculated revenue for 3 days. Fix the code, reset offsets
  to 3 days ago, reprocess all events. Fixed!

  RABBITMQ:
  ━━━━━━━━━
  Queue before consumption: [m1] [m2] [m3] [m4] [m5]
  Consumer acks m1, m2, m3.
  Queue after: [m4] [m5]

  m1, m2, m3 are GONE. Cannot replay.

  Workaround:
  1. Log all messages to a database before processing
  2. Use the "shovel" plugin to copy messages to another queue
  3. Republish from the database when replay is needed
  But these are all application-level workarounds, not native features.
```

### 6.3 Partitioning (Kafka) vs Queue Sharding (RabbitMQ)

```
  KAFKA PARTITIONING:
  ━━━━━━━━━━━━━━━━━━
  Built-in and fundamental. Every topic MUST have partitions.

  Topic "payments" (3 partitions, key = userId):

  hash("user-A") % 3 = 0  →  Partition 0: [A1] [A2] [A3]
  hash("user-B") % 3 = 1  →  Partition 1: [B1] [B2]
  hash("user-C") % 3 = 0  →  Partition 0: [A1] [C1] [A2] [C2] [A3]

  - All events for user-A are in partition 0 (ordered!)
  - Partitions live on different brokers (horizontal scaling)
  - You choose the partition count at topic creation

  RABBITMQ QUEUE SHARDING:
  ━━━━━━━━━━━━━━━━━━━━━━━━
  Not built-in. Available via the "sharding" plugin or manually.

  Manual approach: create multiple queues with routing.
  ┌────────────────┐    "shard.0" ──► Queue: orders-0
  │ Consistent     │    "shard.1" ──► Queue: orders-1
  │ Hash Exchange  │    "shard.2" ──► Queue: orders-2
  └────────────────┘

  Or use the Consistent Hash Exchange plugin:
  - Hash of routing key determines which queue gets the message
  - Simulates Kafka-style partitioning but is not native

  KEY DIFFERENCE:
  Kafka: partitioning is a first-class concept
  RabbitMQ: sharding is an afterthought/plugin
```

### 6.4 Exactly-Once Semantics

```
  THE PROBLEM:
  ━━━━━━━━━━━
  Producer sends message → Broker receives → ACK gets lost → Producer retries
  → Broker now has DUPLICATE message.

  Or: Consumer reads message → processes → commits offset → CRASH before ACK
  → Rebalance → New consumer reads same message → DUPLICATE processing.

  KAFKA'S SOLUTION:
  ━━━━━━━━━━━━━━━━
  1. Idempotent Producer (PID + sequence number):
     Each producer gets a unique PID. Each message gets a sequence number.
     Broker deduplicates: if it sees PID=5, seq=42 twice, it ignores the second.

     producer = kafka.producer({ idempotent: true });
     // Now retries won't cause duplicates

  2. Transactions (atomic writes across topics/partitions):
     const tx = await producer.transaction();
     await tx.send({ topic: 'A', messages: [...] });
     await tx.send({ topic: 'B', messages: [...] });
     await tx.sendOffsets({ /* commit consumer offsets */ });
     await tx.commit();
     // All or nothing -- if any fails, all are rolled back

  3. Read-process-write pattern:
     Consumer reads from topic A → processes → writes to topic B
     + commits consumer offset in the SAME transaction
     = exactly-once end-to-end

  RABBITMQ'S APPROACH:
  ━━━━━━━━━━━━━━━━━━━
  RabbitMQ does NOT have native exactly-once semantics.

  Best you can do:
  1. Publisher confirms (at-least-once delivery to broker)
  2. Consumer ACK (at-least-once processing)
  3. Idempotency at application level:
     - Use messageId to deduplicate
     - Use database unique constraints
     - Use Redis SETNX for idempotency keys

     channel.consume('queue', async (msg) => {
       const msgId = msg.properties.messageId;

       // Check if already processed (idempotency key)
       const exists = await redis.get(`processed:${msgId}`);
       if (exists) {
         channel.ack(msg); // Already processed, skip
         return;
       }

       await processMessage(msg);
       await redis.set(`processed:${msgId}`, '1', 'EX', 86400);
       channel.ack(msg);
     });
```

### 6.5 Dead Letter Queues in Both Systems

```
  RABBITMQ DLX (Native):
  ━━━━━━━━━━━━━━━━━━━━━
  Messages go to DLX when:
  1. Consumer rejects/nacks with requeue=false
  2. Message TTL expires
  3. Queue max-length exceeded

  ┌──────────┐     ┌──────────┐     ┌───────────┐
  │ Producer │────►│ Main     │     │ DLX       │
  │          │     │ Exchange │     │ Exchange  │
  └──────────┘     └────┬─────┘     └─────┬─────┘
                        │                 │
                   ┌────▼─────┐     ┌─────▼──────┐
                   │ Main     │     │ Dead Letter │
                   │ Queue    │────►│ Queue       │
                   │          │nack │             │
                   └──────────┘     └─────────────┘

  Setup:
  await channel.assertQueue('main-queue', {
    durable: true,
    deadLetterExchange: 'dlx',
    deadLetterRoutingKey: 'failed',
  });
  await channel.assertExchange('dlx', 'direct', { durable: true });
  await channel.assertQueue('dead-letter-queue', { durable: true });
  await channel.bindQueue('dead-letter-queue', 'dlx', 'failed');


  KAFKA (Manual Implementation):
  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  Kafka has no native DLQ. Common patterns:

  Pattern 1: Error Topic
  ┌──────────┐     ┌──────────────┐     ┌────────────────┐
  │ Consumer │────►│ Process msg  │────►│ Success?       │
  └──────────┘     └──────────────┘     └───┬────────────┘
                                            │
                               Yes ─────────┤──────── No
                               │            │          │
                          commit offset     │    ┌─────▼──────┐
                                            │    │ Publish to │
                                            │    │ error topic│
                                            │    └────────────┘

  Pattern 2: Retry Topics with Backoff
  ┌──────────────┐     ┌──────────────┐     ┌──────────────┐
  │ main-topic   │────►│ retry-1      │────►│ retry-2      │────► DLT
  │              │fail │ (1 min delay)│fail │ (5 min delay)│fail
  └──────────────┘     └──────────────┘     └──────────────┘
```

### 6.6 Backpressure Handling

```
  KAFKA (Pull Model -- Natural Backpressure):
  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  Consumer controls the pace. It calls poll() when ready.
  If consumer is slow, it just polls less frequently.
  Messages stay in the partition (they don't pile up in consumer memory).

  ┌────────────────┐     poll()     ┌──────────┐
  │ Partition      │◄──────────────│ Consumer │
  │ [m1][m2]..     │  "give me 10" │ (busy)   │
  │ [m3][m4]..     │               │          │
  │ [m5][m6]..     │               │ ... done │
  │ (all safe on   │◄──────────────│ "10 more"│
  │  disk)         │               └──────────┘
  └────────────────┘

  Risk: If consumer falls too far behind, it may exceed retention
  and lose messages. Monitor consumer lag!

  RABBITMQ (Push Model -- Prefetch Controls Backpressure):
  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  Broker pushes messages to consumer. Without prefetch, a slow
  consumer gets flooded with messages in its buffer.

  channel.prefetch(10);  // Max 10 unacknowledged messages

  ┌─────────────┐  push (10 max)  ┌──────────┐
  │ Queue       │────────────────►│ Consumer │
  │ [m1]..[m50] │                 │ buffer:  │
  │             │                 │ [10 msgs]│
  │ Remaining   │   ack 1 msg    │          │
  │ 40 messages │◄────────────── │          │
  │ wait in     │  push 1 more   │          │
  │ queue       │────────────────►│          │
  └─────────────┘                 └──────────┘

  prefetch=1  → fair dispatch, one at a time (slowest, fairest)
  prefetch=10 → buffer 10, good balance
  prefetch=0  → unlimited (dangerous! can OOM the consumer)
```

---

## 7. Interview Questions (Scenario-Based)

### Q1: "Your system processes 1M events/sec. Which do you choose and why?"

**Answer: Kafka.**

Kafka was designed for this scale. Key reasons:

- **Append-only log on disk**: Kafka writes sequentially to disk, which is extremely fast (sequential disk I/O can match network speed). It doesn't do random I/O like a database.
- **Zero-copy transfer**: Kafka uses the OS `sendfile()` syscall to transfer data from disk to network without copying through application memory.
- **Batching**: Producers batch hundreds of messages into a single network request. Consumers fetch large batches in one poll.
- **Partitioning**: 1M events/sec across 100 partitions = 10K events/sec per partition, easily handled by a single broker.

```
  Sizing estimate:
  - 1M events/sec, average 1 KB per event
  - Throughput: ~1 GB/sec
  - 3 brokers, replication factor 2
  - Each broker handles: ~333K writes + 667K reads per sec
  - 50 partitions per broker (150 total)
  - This is well within Kafka's proven capabilities

  RabbitMQ at this scale? Possible but painful:
  - Would need extreme clustering and sharding
  - Message routing overhead adds up
  - Per-message ACK becomes a bottleneck
  - Not designed for this throughput profile
```

---

### Q2: "You need to replay last 24 hours of events after a bug fix. Which supports this?"

**Answer: Kafka.** This is one of Kafka's defining features.

```js
// Reset consumer group offset to 24 hours ago
// Option 1: Using kafka-consumer-groups CLI tool
// kafka-consumer-groups --bootstrap-server localhost:9092 \
//   --group payment-processors \
//   --topic order-events \
//   --reset-offsets --to-datetime 2026-04-23T00:00:00.000 \
//   --execute

// Option 2: Programmatically in KafkaJS
const admin = kafka.admin();
await admin.connect();

// Find offsets for 24 hours ago
const targetTimestamp = Date.now() - 24 * 60 * 60 * 1000;

const offsets = await admin.fetchTopicOffsetsByTimestamp('order-events', targetTimestamp);
// Returns: [{ partition: 0, offset: '45230' }, { partition: 1, offset: '38901' }, ...]

// Reset consumer group offsets
await admin.setOffsets({
  groupId: 'payment-processors',
  topic: 'order-events',
  partitions: offsets,
});

// Now restart consumers -- they'll re-read from 24 hours ago
```

RabbitMQ cannot do this natively. Once messages are acknowledged, they are permanently deleted from the queue.

---

### Q3: "You have 50 microservices that need event-driven communication. Design the architecture."

**Answer: Use Kafka as the event backbone with RabbitMQ for specific task-queue use cases.**

```
  ┌─────────────────────────────────────────────────────────────────┐
  │                    Event-Driven Architecture                    │
  │                                                                 │
  │  ┌──────────────────────────────────────────────────────────┐  │
  │  │                   KAFKA (Event Bus)                      │  │
  │  │                                                          │  │
  │  │  Topics:                                                 │  │
  │  │  ┌─────────────┐ ┌─────────────┐ ┌─────────────┐       │  │
  │  │  │user-events  │ │order-events │ │payment-events│       │  │
  │  │  └─────────────┘ └─────────────┘ └─────────────┘       │  │
  │  │  ┌─────────────┐ ┌─────────────┐ ┌─────────────┐       │  │
  │  │  │inventory-   │ │shipping-    │ │notification- │       │  │
  │  │  │events       │ │events       │ │events        │       │  │
  │  │  └─────────────┘ └─────────────┘ └─────────────┘       │  │
  │  │                                                          │  │
  │  │  Any service can produce or consume any topic.           │  │
  │  │  Each service has its own consumer group.                │  │
  │  │  Full event history retained for replay.                 │  │
  │  └──────────────────────────────────────────────────────────┘  │
  │                              │                                  │
  │                              │ notification-events              │
  │                              ▼                                  │
  │  ┌──────────────────────────────────────────────────────────┐  │
  │  │              RABBITMQ (Task Queues)                       │  │
  │  │                                                          │  │
  │  │  Notification service consumes from Kafka, then          │  │
  │  │  dispatches individual tasks to RabbitMQ:                │  │
  │  │                                                          │  │
  │  │  Exchange: notifications                                 │  │
  │  │  ├── Queue: email-queue     → 5 email workers            │  │
  │  │  ├── Queue: sms-queue       → 3 SMS workers              │  │
  │  │  ├── Queue: push-queue      → 3 push notification workers│  │
  │  │  └── Queue: slack-queue     → 1 Slack worker             │  │
  │  │                                                          │  │
  │  │  Each worker processes, ACKs, message deleted.           │  │
  │  │  DLQ for failed notifications.                           │  │
  │  │  Priority queues for urgent messages.                    │  │
  │  └──────────────────────────────────────────────────────────┘  │
  └─────────────────────────────────────────────────────────────────┘

  Why this hybrid:
  - Kafka: single source of truth, event history, multi-consumer,
    high throughput, replay capability
  - RabbitMQ: per-task routing, priorities, retries with DLQ,
    acknowledgment guarantees for delivery tasks
```

---

### Q4: "A consumer is processing messages too slowly, causing a growing backlog. How do you handle this in Kafka vs RabbitMQ?"

**Kafka approach:**

```
  1. Add more consumers to the consumer group (up to # partitions).

     Before: 2 consumers, 6 partitions
     C1 ← P0, P1, P2  (overloaded)
     C2 ← P3, P4, P5

     After: 6 consumers, 6 partitions
     C1 ← P0    C2 ← P1    C3 ← P2
     C4 ← P3    C5 ← P4    C6 ← P5

  2. If you need more parallelism than partitions, increase partitions.
     (But you cannot decrease partitions later -- plan carefully!)

  3. Optimize consumer: use batch processing (eachBatch instead of
     eachMessage), increase fetch size, reduce processing time.

  4. Monitor consumer lag:
     kafka-consumer-groups --describe --group my-group
     Shows: CURRENT-OFFSET, LOG-END-OFFSET, LAG per partition.
```

**RabbitMQ approach:**

```
  1. Add more consumers (competing consumers pattern). No partition
     limit -- you can add as many consumers as needed.

  2. Tune prefetch count:
     prefetch=1  → fair but slow (one at a time)
     prefetch=50 → faster (buffer 50 messages per consumer)

  3. If queue is growing dangerously:
     - Set max-length (drop or dead-letter overflow messages)
     - Set message TTL (expire old messages)
     - Use lazy queues (store messages on disk, not RAM)
       channel.assertQueue('big-queue', { arguments: { 'x-queue-mode': 'lazy' } });
```

---

### Q5: "You're designing an audit logging system. Every action in the system must be recorded immutably and queryable for 7 years. Which do you pick?"

**Answer: Kafka as the ingestion layer, with long-term storage.**

```
  ┌──────────┐     ┌────────────────┐     ┌──────────────────┐
  │ All 50   │────►│ Kafka Topic:   │────►│ Kafka Connect    │
  │ services │     │ audit-events   │     │ S3 Sink          │
  │          │     │ (retain 30d)   │     │ (Parquet format) │
  └──────────┘     └────────┬───────┘     └──────────────────┘
                            │                       │
                            │               ┌───────▼───────┐
                            │               │ S3 / HDFS     │
                            │               │ (7 year store)│
                            │               └───────┬───────┘
                            │                       │
                            ▼                       ▼
                   ┌────────────────┐      ┌──────────────┐
                   │ Elasticsearch  │      │ Athena /     │
                   │ (recent search)│      │ BigQuery     │
                   └────────────────┘      │ (historical) │
                                           └──────────────┘

  Why Kafka:
  - Immutable log (messages can't be modified after writing)
  - Ordering guaranteed per partition (chronological per entity)
  - High throughput (all 50 services writing audit events)
  - Multiple consumers: real-time search + long-term archival
  - Kafka Connect ecosystem for automatic archival to S3
```

---

### Q6: "Design a system where Service A publishes an event and needs to know that Service B has successfully processed it. Which would you use?"

**Answer: RabbitMQ is more natural here (RPC pattern), but Kafka can work too.**

**RabbitMQ -- Request/Reply (RPC) pattern:**

```js
// Service A (Caller)
const correlationId = uuid();
const replyQueue = await channel.assertQueue('', { exclusive: true, autoDelete: true });

// Listen for reply
channel.consume(replyQueue.queue, (msg) => {
  if (msg.properties.correlationId === correlationId) {
    const result = JSON.parse(msg.content.toString());
    console.log('Service B response:', result);
    // { status: 'processed', orderId: '123' }
  }
}, { noAck: true });

// Send request
channel.sendToQueue('service-b-queue', Buffer.from(JSON.stringify({ action: 'process', data: {...} })), {
  correlationId,
  replyTo: replyQueue.queue,
});
```

```js
// Service B (Responder)
channel.consume('service-b-queue', async (msg) => {
  const request = JSON.parse(msg.content.toString());
  const result = await processRequest(request);

  // Reply to the caller
  channel.sendToQueue(msg.properties.replyTo, Buffer.from(JSON.stringify(result)), {
    correlationId: msg.properties.correlationId,
  });

  channel.ack(msg);
});
```

**Kafka alternative -- Correlation via reply topic:**

```js
// Service A publishes to "requests" topic, includes a correlation ID.
// Service A also subscribes to "responses" topic.
// Service B consumes "requests", processes, publishes result to "responses"
//   with the same correlation ID.
// Service A matches the correlation ID to the original request.

// This works but is more complex. RabbitMQ's built-in RPC pattern is simpler
// for this specific use case.
```

---

## 8. Quick Reference Cheat Sheet

```
  WHEN TO USE WHAT -- ONE LINE ANSWERS:
  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Event streaming / data pipeline      → Kafka
  Task queue / job processing           → RabbitMQ
  Need message replay                   → Kafka
  Complex routing (patterns, priority)  → RabbitMQ
  > 100K msg/sec sustained              → Kafka
  RPC / request-reply                   → RabbitMQ
  Event sourcing / CQRS                 → Kafka
  Email / notification sending          → RabbitMQ
  Log aggregation                       → Kafka
  Exactly-once semantics                → Kafka
  Simple setup, low ops overhead        → RabbitMQ
  Multi-team consuming same events      → Kafka
  Dead letter handling (native)         → RabbitMQ
  Long-term event retention             → Kafka
  Both? Use Kafka as event bus +        → Hybrid
    RabbitMQ for task dispatch
```

---

## 9. Running Locally (Docker Compose)

```yaml
# docker-compose.yml
version: '3.8'

services:
  # ====== KAFKA (KRaft mode, no ZooKeeper) ======
  kafka:
    image: confluentinc/cp-kafka:7.6.0
    ports:
      - "9092:9092"
    environment:
      KAFKA_NODE_ID: 1
      KAFKA_PROCESS_ROLES: broker,controller
      KAFKA_CONTROLLER_QUORUM_VOTERS: 1@kafka:29093
      KAFKA_LISTENERS: PLAINTEXT://0.0.0.0:9092,CONTROLLER://0.0.0.0:29093
      KAFKA_ADVERTISED_LISTENERS: PLAINTEXT://localhost:9092
      KAFKA_LISTENER_SECURITY_PROTOCOL_MAP: PLAINTEXT:PLAINTEXT,CONTROLLER:PLAINTEXT
      KAFKA_CONTROLLER_LISTENER_NAMES: CONTROLLER
      KAFKA_LOG_DIRS: /tmp/kraft-logs
      CLUSTER_ID: MkU3OEVBNTcwNTJENDM2Qk

  kafka-ui:
    image: provectuslabs/kafka-ui:latest
    ports:
      - "8080:8080"
    environment:
      KAFKA_CLUSTERS_0_NAME: local
      KAFKA_CLUSTERS_0_BOOTSTRAPSERVERS: kafka:9092

  # ====== RABBITMQ ======
  rabbitmq:
    image: rabbitmq:3.13-management
    ports:
      - "5672:5672"   # AMQP
      - "15672:15672" # Management UI
    environment:
      RABBITMQ_DEFAULT_USER: guest
      RABBITMQ_DEFAULT_PASS: guest
```

```bash
docker compose up -d

# Kafka UI:    http://localhost:8080
# RabbitMQ UI: http://localhost:15672  (guest/guest)
```

---

## 10. Summary

| You need... | Pick... | Because... |
|---|---|---|
| Process once, delete | RabbitMQ | Built for task queues |
| Event log, replay | Kafka | Immutable, retained commit log |
| Complex routing | RabbitMQ | Exchanges, bindings, patterns |
| High throughput | Kafka | Partitions, batching, zero-copy |
| Simple request/reply | RabbitMQ | Native RPC pattern |
| Multi-consumer same events | Kafka | Consumer groups, independent reads |
| Exactly-once | Kafka | Idempotent producer + transactions |
| Priority queues | RabbitMQ | Native priority support |
| Both patterns | Hybrid | Kafka as event bus + RabbitMQ for tasks |

The best architectures often use **both** -- Kafka as the event backbone (source of truth, high throughput, replay) and RabbitMQ for specific task-queue workloads (routing, priorities, retries, DLQ). They complement each other rather than compete.
