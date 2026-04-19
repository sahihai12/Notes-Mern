---
id: producer-mastery
title: Producer Mastery
---

# Producer Mastery (Data Safety)

> In Kafka, the Producer is like a **Courier**. Depending on how careful you want to be, you can tell the courier to just drop the package at the gate or wait for a signed receipt.

## 1. The Acknowledgement Levels (acks)
How do you know Kafka actually "got" your message? You use the `acks` config:

- **acks=0 (Zero Fire):** The producer sends the message and doesn't wait for any answer. Fast, but dangerous (High data loss).
- **acks=1 (Leader Only):** The producer waits for the **Leader** to say "Got it!". Safe if the follower dies, but risky if the Leader dies before syncing.
- **acks=all (Complete Safety):** The producer waits for the **Leader AND all ISRs** to confirm. This is the only way to ensure 100% data safety.

---

## 2. Retries & Backoff
What if the network blips for a second? 
- **Retries:** The producer will automatically try again (Default is practically infinite in modern Kafka).
- **Retry Backoff:** How long to wait between tries (e.g., `100ms`).

---

## 3. Idempotent Producer (The Hero)
Imagine a "blip" happens: The producer sends money, the server gets it, but the "Success" message gets lost in the mail. The producer **sends it again**.
**Outcome:** You paid $100 twice! ❌

By setting `enable.idempotence=true`, Kafka gives every message a **Sequence Number**. If the same number arrives twice, Kafka says: "Oh, I already have this!", and throws the duplicate away.

```mermaid
graph LR
    P[Producer] -- "Msg Seq: 1" --> B[(Broker)]
    B -- "Network Error (Ack Lost)" --> P
    P -- "Msg Seq: 1 (Retry)" --> B
    B -- "Wait! I already have Seq 1" --> X[Drop Duplicate]
```

---

## 💡 Topic-Wise Interview Prep

### Q1: When would you use `acks=1`?
**Answer:** For non-critical data where speed is important—like **User Activity Tracking** or **Logging**. Losing 1 out of 10,000 logs is okay, but you don't want your website to slow down waiting for every log to be confirmed.

### Q2: What is the downside of setting `acks=all`?
**Answer:** **Higher Latency.** The producer has to wait for multiple servers to talk to each other and write to disk before it can send the next message.

---

**Next Step:** [Consumer Groups & Rebalancing](./05-consumer-mastery.md)
