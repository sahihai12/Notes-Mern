---
id: interview-masterclass
title: "Interview Masterclass"
---

# RabbitMQ Interview Masterclass

> This is your cheat sheet for senior-level interviews. Each question includes what to say, what diagram to draw, and how to impress the interviewer.

---

## Q1: "Explain RabbitMQ architecture in 2 minutes"

**What to draw on the whiteboard:**

```mermaid
graph LR
    P[Producer] --> |routing_key| E[Exchange]
    E --> |binding rule| Q1[Queue 1]
    E --> |binding rule| Q2[Queue 2]
    Q1 --> C1[Consumer A]
    Q2 --> C2[Consumer B]
```

**What to say:**
> "RabbitMQ is a message broker that implements AMQP. Producers send messages to **Exchanges**, not directly to queues. Exchanges route messages to **Queues** based on **Bindings** and **routing keys**. Consumers pull from queues and send **acknowledgments**. This decouples producers from consumers — they don't know about each other. RabbitMQ supports 4 exchange types: Direct (exact match), Fanout (broadcast), Topic (wildcard patterns), and Headers (header-based)."

---

## Q2: "How does RabbitMQ guarantee message delivery?"

**What to draw:**

```mermaid
graph TD
    A["1. Durable Exchange"] --> B["2. Durable Queue"]
    B --> C["3. Persistent Message (disk)"]
    C --> D["4. Publisher Confirms"]
    D --> E["5. Manual Consumer Ack"]
    E --> F["6. Idempotent Consumer"]
    
    style A fill:#4CAF50,color:#fff
    style B fill:#4CAF50,color:#fff
    style C fill:#4CAF50,color:#fff
    style D fill:#2196F3,color:#fff
    style E fill:#2196F3,color:#fff
    style F fill:#FF9800,color:#fff
```

**What to say:**
> "You need ALL six layers. Durable exchanges and queues survive broker restarts. Persistent messages are written to disk. Publisher confirms let the producer know the broker received the message. Manual consumer acks ensure messages stay in the queue until successfully processed. And idempotent consumers handle duplicates, because at-least-once delivery can send the same message twice."

---

## Q3: "Kafka vs RabbitMQ — when do you pick which?"

**What to draw:**

```mermaid
graph TD
    Q{"Need replay/reprocessing?"} --> |YES| K[Kafka]
    Q --> |NO| Q2{"Need >100K msg/sec?"}
    Q2 --> |YES| K
    Q2 --> |NO| Q3{"Complex routing? Priorities?"}
    Q3 --> |YES| R[RabbitMQ]
    Q3 --> |NO| Q4{"Task queue? Process once?"}
    Q4 --> |YES| R
    Q4 --> |NO| Q5{"Event sourcing?"}
    Q5 --> |YES| K
    Q5 --> |NO| Either[Either works]
    
    style K fill:#FF5722,color:#fff
    style R fill:#4CAF50,color:#fff
```

**What to say:**
> "Kafka is a distributed commit log — messages are retained, consumers can replay. Best for event streaming, high throughput, and audit trails. RabbitMQ is a smart message broker — messages are deleted after ack, but you get sophisticated routing (topic patterns, priorities, DLX). Best for task queues, complex routing, and RPC. In our project, we use Kafka for event-driven communication between microservices because we need replay capability and multiple consumer groups reading the same events independently."

---

## Q4: "Design a retry system with DLX"

**What to draw:**

```mermaid
graph LR
    MQ["Main Queue"] --> |"fail #1"| R1["Retry Queue 5s"]
    R1 --> |TTL expires| MQ
    MQ --> |"fail #2"| R2["Retry Queue 15s"]
    R2 --> |TTL expires| MQ
    MQ --> |"fail #3"| R3["Retry Queue 30s"]
    R3 --> |TTL expires| MQ
    MQ --> |"fail #4"| DLQ["Dead Letter Queue ⚠️"]
    DLQ --> Alert["Ops Alert"]
    
    style DLQ fill:#f44336,color:#fff
```

**What to say:**
> "Each retry queue is a normal queue with no consumers, a TTL matching the delay, and its DLX pointing back to the main exchange. When a message fails, I ack the original and republish to the appropriate retry queue with an incremented `x-retry-count` header. When TTL expires, the message automatically dead-letters back to the main queue. After max retries, it goes to a permanent DLQ that we monitor with alerts."

---

## Q5: "How do you handle duplicate messages?"

**What to draw:**

```mermaid
flowchart TD
    M[Message arrives] --> E{Extract messageId}
    E --> C{Already in DB?}
    C --> |YES| SKIP[Ack & Skip]
    C --> |NO| TX[BEGIN Transaction]
    TX --> R[Record messageId in DB]
    R --> P[Process message]
    P --> COMMIT[COMMIT]
    COMMIT --> ACK[Ack message]
    
    style SKIP fill:#FF9800,color:#fff
    style ACK fill:#4CAF50,color:#fff
```

**What to say:**
> "Since RabbitMQ guarantees at-least-once delivery, duplicates are possible. I use an idempotent consumer pattern. Every message has a unique `messageId`. Before processing, I check a `processed_messages` table. If found, I ack and skip. If not, I process the message and record the ID inside a database transaction for atomicity. For faster checks, I can use Redis `SET messageId EX 86400 NX` instead of a database."

---

## Q6: "Your RabbitMQ node dies. How do you prevent data loss?"

**What to draw:**

```mermaid
graph TD
    subgraph "Quorum Queue - Raft Consensus"
        N1["Node 1 (Leader) ✓"] <--> N2["Node 2 (Follower) ✓"]
        N1 <--> N3["Node 3 (Follower) ✓"]
        N2 <--> N3
    end
    
    LB["HAProxy / Load Balancer"] --> N1
    LB --> N2
    LB --> N3
    
    APP[Application] --> LB
```

**What to say:**
> "I use **Quorum Queues** which replicate messages across 3+ nodes using Raft consensus. A write is confirmed only after a majority (2 out of 3) has the message. If one node dies, the remaining two elect a new leader with zero message loss. Combined with publisher confirms and manual consumer acks, this gives us a complete zero-loss pipeline. The application connects through a load balancer so it auto-routes to surviving nodes."

---

## Q7: "Design an order processing system with RabbitMQ"

**What to draw:**

```mermaid
graph TD
    API[API Gateway] --> OS[Order Service]
    OS --> |order.created| TE["Topic Exchange: order_events"]
    
    TE --> |"order.*.created"| PQ[Payment Queue]
    TE --> |"order.*.created"| IQ[Inventory Queue]
    
    PQ --> PS[Payment Service]
    IQ --> IS[Inventory Service]
    
    PS --> |payment.completed| TE
    IS --> |inventory.reserved| TE
    
    TE --> |"payment.*.completed"| SQ[Shipping Queue]
    TE --> |"inventory.*.reserved"| SQ
    
    SQ --> SS[Shipping Service]
    SS --> |order.shipped| TE
    
    PQ -.-> DLQ1[DLQ]
    IQ -.-> DLQ2[DLQ]
    SQ -.-> DLQ3[DLQ]
    
    style DLQ1 fill:#f44336,color:#fff
    style DLQ2 fill:#f44336,color:#fff
    style DLQ3 fill:#f44336,color:#fff
```

**What to say:**
> "I use a single topic exchange. Order Service publishes `order.us.created`. Payment and Inventory both subscribe to `order.*.created` and process in parallel. Shipping Service subscribes to both `payment.*.completed` and `inventory.*.reserved` — it only ships when both signals arrive. Each service has its own DLQ for fault isolation. All messages are persistent with publisher confirms. I use `orderId` as the partition key for ordering and as the dedup key for idempotency."

---

## Q8: "How do you scale RabbitMQ consumers?"

**What to say:**
> "RabbitMQ distributes messages round-robin to competing consumers on the same queue. To scale: 1) Add more consumer instances (same code, Kubernetes `--replicas=10`). 2) Tune prefetch (if tasks are lightweight, increase from 1 to 10-50). 3) Optimize consumer code (batch DB writes, proper async). 4) For extreme scale, shard by routing key — `orders.us` → `us_queue` with dedicated US consumers, `orders.eu` → `eu_queue` with EU consumers."

---

## Quick Reference Card

| Concept | One-liner for interview |
|---------|------------------------|
| **Exchange** | Router that decides which queue gets the message |
| **Direct** | Exact routing key match → one queue |
| **Fanout** | Broadcast to ALL queues |
| **Topic** | Wildcard pattern matching (`*` = one word, `#` = zero+) |
| **Prefetch** | How many unacked msgs a consumer can hold |
| **DLX** | Where dead/failed messages go |
| **Publisher Confirms** | Broker tells producer "got it" |
| **Quorum Queue** | Raft-replicated queue for HA |
| **Stream** | Kafka-like append-only log in RabbitMQ |
| **At-least-once** | Never lost, may duplicate → idempotent consumer |

---

**📚 For the full comprehensive reference:** [RabbitMQ Complete Guide](./01-rabbitmq.md)
