---
id: design-patterns
title: "Design Patterns & Scenarios"
---

# Design Patterns & Real-World Scenarios

> These are the patterns you'll use daily in production and the ones interviewers love to ask about. Each pattern includes a visual diagram and when to use it.

## 1. Work Queue (Competing Consumers)

Distribute tasks among multiple workers for parallel processing. Each task is delivered to **exactly one** worker.

```mermaid
graph TD
    P[Producer] --> Q[task_queue]
    Q --> W1[Worker 1: T1, T4]
    Q --> W2[Worker 2: T2, T5]
    Q --> W3[Worker 3: T3, T6]
```

**When to use:** CPU-heavy tasks (image processing, PDF generation, video encoding). Scale by adding more workers.

```js
// Same code, just run multiple instances
await ch.assertQueue('work_queue', { durable: true });
await ch.prefetch(1); // Fair dispatch

ch.consume('work_queue', async (msg) => {
  await doWork(JSON.parse(msg.content.toString()));
  ch.ack(msg);
}, { noAck: false });
```

---

## 2. Pub/Sub (Fanout Broadcast)

Broadcast messages to **all** subscribers. Every service gets every message.

```mermaid
graph TD
    P[Order Service] --> FE[Fanout Exchange: order_events]
    FE --> Q1[email_queue]
    FE --> Q2[inventory_queue]
    FE --> Q3[analytics_queue]
    Q1 --> S1[Email Service]
    Q2 --> S2[Inventory Service]
    Q3 --> S3[Analytics Service]
```

**When to use:** User signup (email + SMS + analytics), order placed (payment + inventory + notification).

---

## 3. Topic-Based Routing

Fine-grained routing with wildcard patterns. Services subscribe only to events they care about.

```mermaid
graph TD
    P[Producer: order.us.created] --> TE[Topic Exchange: events]
    TE --> |"order.us.*"| Q1[US Orders ✅]
    TE --> |"order.#"| Q2[All Orders ✅]
    TE --> |"order.eu.*"| Q3[EU Orders ✗]
    TE --> |"#.created"| Q4[Creation Audit ✅]
```

**When to use:** Microservice event routing where different services need different subsets of events.

---

## 4. RPC (Request/Reply)

Synchronous-style communication over async messaging. Client sends request with `correlationId` and `replyTo`, server responds.

```mermaid
sequenceDiagram
    participant C as Client
    participant RQ as rpc_queue
    participant S as Server
    participant RR as reply_queue
    
    C->>RQ: Request (correlationId=abc, replyTo=reply_queue)
    RQ->>S: Deliver request
    S->>S: Process
    S->>RR: Response (correlationId=abc)
    RR->>C: Deliver response
```

**When to use:** Service needs a response (user lookup, price calculation). Prefer HTTP for simple cases — use RPC over RabbitMQ when you need queuing, retry, and decoupling.

---

## 5. Retry with Exponential Backoff

Automatically retry failed messages with increasing delays before giving up.

```mermaid
graph LR
    MQ[Main Queue] --> |"fail #1"| D1["Delay 1s"]
    D1 --> |TTL expires| MQ
    MQ --> |"fail #2"| D2["Delay 2s"]
    D2 --> |TTL expires| MQ
    MQ --> |"fail #3"| D3["Delay 4s"]
    D3 --> |TTL expires| MQ
    MQ --> |"fail #4"| DLQ[Dead Letter Queue]
```

**When to use:** External API calls that may be temporarily unavailable, transient database errors, rate-limited services.

---

## 6. Saga Pattern (Distributed Transactions)

Manage multi-service transactions using choreography. Each service listens for events and publishes results.

```mermaid
sequenceDiagram
    participant OS as Order Service
    participant PS as Payment Service
    participant IS as Inventory Service
    
    OS->>PS: order.created
    PS->>PS: Charge card
    alt Payment Success
        PS->>IS: payment.completed
        IS->>IS: Reserve stock
        alt Stock Available
            IS->>OS: inventory.reserved
            OS->>OS: Confirm order ✅
        else Out of Stock
            IS->>PS: inventory.failed
            PS->>PS: Refund payment
            IS->>OS: inventory.failed
            OS->>OS: Cancel order ❌
        end
    else Payment Failed
        PS->>OS: payment.failed
        OS->>OS: Cancel order ❌
    end
```

**When to use:** Multi-service workflows (order → payment → inventory → shipping) where you need rollback/compensation on failure.

---

## 7. Delayed Messages (Schedule for Later)

Send a message now, process it after a delay. Uses DLX + TTL trick.

```mermaid
graph LR
    P[Producer] --> DQ["Delay Queue (no consumers, TTL=30s)"]
    DQ --> |"TTL expires → DLX"| PQ[Processing Queue]
    PQ --> C[Consumer]
```

**When to use:** Send reminder emails after 30 minutes, expire trials after 14 days, schedule retries.

---

## 8. Monolith to Microservices Migration

Use the **Strangler Fig Pattern** with RabbitMQ to gradually extract services.

```mermaid
graph TD
    subgraph "Phase 1: Add RabbitMQ"
        M1[Monolith] --> |publishes events| RMQ1[RabbitMQ]
    end
    
    subgraph "Phase 2: Extract Services"
        M2[Monolith - smaller] --> RMQ2[RabbitMQ]
        RMQ2 --> ES[Email Service - new]
        RMQ2 --> NS[Notification Service - new]
    end
    
    subgraph "Phase 3: Fully Decoupled"
        OS[Order Service] --> RMQ3[RabbitMQ]
        RMQ3 --> PS[Payment Service]
        RMQ3 --> IS[Inventory Service]
        RMQ3 --> ES2[Email Service]
    end
```

**Key tips:**
- Start with events that have clear boundaries (emails, notifications)
- Use topic exchanges from the start for flexibility
- Keep messages backward-compatible (add fields, never remove)
- Adding a new consumer NEVER affects existing consumers

---

## 💡 Topic-Wise Interview Prep

### Q1: Design an order processing system with RabbitMQ.
**Answer:** Use a **topic exchange** (`order_events`). Order Service publishes `order.us.created`. Payment Service binds `order.*.created` → charges card → publishes `payment.completed`. Inventory Service binds `order.*.created` → reserves stock → publishes `inventory.reserved`. Shipping Service waits for both events. Each service has its own DLQ. All messages are persistent + confirmed. Use `orderId` as dedup key for idempotency.

### Q2: How would you implement a notification system that sends email, SMS, and push for every event?
**Answer:** Use a **fanout exchange**. Each notification channel (Email, SMS, Push) has its own queue bound to the fanout exchange. When any event is published, ALL three queues get a copy. Each service consumes independently and can be scaled independently. If SMS service is slow, it doesn't affect Email or Push.

---

**Next Step:** [Interview Masterclass](./10-interview-masterclass.md)
