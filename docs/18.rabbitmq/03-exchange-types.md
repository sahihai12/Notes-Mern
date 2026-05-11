---
id: exchange-types
title: "Exchange Types: Routing Mastery"
---

# Exchange Types: The Heart of RabbitMQ Routing

> Every message in RabbitMQ goes through an **Exchange** first. The exchange is the brain — it decides which queue(s) get the message based on its type and the binding rules.

## 1. Exchange Types Overview

| Type | Routing Logic | Use Case |
|------|--------------|----------|
| **Direct** | Exact routing key match | Task routing by type |
| **Fanout** | Broadcast to ALL bound queues | Notifications, events |
| **Topic** | Wildcard pattern matching (`*`, `#`) | Microservice event routing |
| **Headers** | Message header matching | Complex multi-attribute routing |
| **Default `""`** | Queue name = routing key | Simple point-to-point |

---

## 2. Direct Exchange

Routes messages where **binding key exactly matches** the routing key.

```mermaid
graph LR
    P[Producer] --> |routing_key=error| E[Direct Exchange]
    E --> |binding: error| Q1[error_queue ✅]
    E --> |binding: info| Q2[info_queue ✗]
    E --> |binding: warning| Q3[warn_queue ✗]
```

**Use case:** Log level routing — errors go to alerting, info goes to analytics.

```js
// Publisher
ch.publish('direct_logs', 'error', Buffer.from('DB connection failed!'), {
  persistent: true,
});

// Consumer: Only errors
await ch.bindQueue('error_logs', 'direct_logs', 'error');
```

---

## 3. Fanout Exchange

**Broadcasts every message to ALL bound queues.** Routing key is completely ignored.

```mermaid
graph LR
    P[Producer] --> E[Fanout Exchange]
    E --> Q1[email_queue ✅]
    E --> Q2[sms_queue ✅]
    E --> Q3[push_queue ✅]
```

**Use case:** User signup — send welcome email, SMS verification, analytics event, CRM update. All services get the same event.

---

## 4. Topic Exchange

Routes by **wildcard pattern matching**. Routing keys are dot-separated words like `order.us.created`.

```
Wildcard rules:
  *  (star)  = matches exactly ONE word
  #  (hash)  = matches ZERO or MORE words

Examples:
  "order.*.created"  → matches "order.us.created", "order.eu.created"
  "order.#"          → matches "order", "order.us", "order.us.created"
  "#.error"          → matches "app.error", "app.db.error", "error"
```

```mermaid
graph LR
    P[Producer: order.us.created] --> E[Topic Exchange]
    E --> |order.*.created| Q1[new_orders ✅]
    E --> |order.#| Q2[all_orders ✅]
    E --> |order.eu.*| Q3[eu_orders ✗]
```

**Use case:** Microservice event routing — services subscribe only to events they care about.

---

## 5. Headers Exchange

Routes by **message headers** instead of routing keys. Uses `x-match` to control matching:
- `x-match: all` → ALL specified headers must match (AND)
- `x-match: any` → at least ONE header must match (OR)

**Use case:** Document processing where routing depends on format, department, and priority.

---

## 6. Default Exchange (Nameless `""`)

Built-in direct exchange that auto-binds every queue by name. `sendToQueue('my_queue', msg)` is actually `publish('', 'my_queue', msg)`.

```js
// These two are equivalent:
ch.sendToQueue('task_queue', Buffer.from('hello'));
ch.publish('', 'task_queue', Buffer.from('hello'));
```

---

## 💡 Topic-Wise Interview Prep

### Q1: When would you use a Topic exchange vs a Direct exchange?
**Answer:** Use **Direct** when you have a fixed set of routing keys (e.g., log levels: error, info, warning). Use **Topic** when routing keys have a hierarchy and consumers want to subscribe to patterns (e.g., `order.us.*` for all US orders, `order.#` for all orders globally). Topic is more flexible but slightly slower due to pattern matching.

### Q2: Can one queue receive messages from multiple exchanges?
**Answer:** Yes! A queue can be bound to multiple exchanges simultaneously. For example, `notification_queue` can receive from a fanout `user_events` exchange AND a topic `order_events` exchange. The queue aggregates messages from all bound exchanges.

---

**Next Step:** [Message Lifecycle: Publish, Route, Ack](./04-message-lifecycle.md)
