---
slug: google-docs
title: "Real-World: Build Google Docs (LLD/HLD)"
---

# 📝 System Design: Google Docs

> **Teacher's Secret:** Google Docs is not just a "Text Editor." It's a **Conflict Resolution Machine**. The magic is how 10 people can type in the same sentence at the same time without the document breaking.

## 1. High-Level Architecture (HLD)
To handle real-time editing, we need a "Stateful" connection. We use **WebSockets** for bi-directional communication.

### Mermaid Diagram: Data Flow
```mermaid
flowchart TD
    U1[User A: Editor] -->|Keystroke| LB[Load Balancer]
    U2[User B: Editor] -->|Keystroke| LB
    LB --> WS[WebSocket Server]
    WS -->|Conflict Logic| OT{OT Engine}
    OT -->|BroadCast| Redis[(Redis Pub/Sub)]
    OT -->|Persist| DB[(Document DB)]
    Redis -->|Push| WS
```

---

## 2. The Core Problem: Concurrency
If User A and User B both type at index 5:
- **User A:** Types "Hello" at index 5.
- **User B:** Types "World" at index 5.
Who wins? In a normal system, the last one to save overwrites the first. In Google Docs, we use **Operational Transformation (OT)**.

### Operational Transformation (OT)
- **Analogy:** Like two people editing a physical paper. If I say "Add a comma at line 2" and you add a word at line 1, my "Line 2" has now moved to "Line 3." The OT engine **transforms** my request to "Add a comma at line 3" so it stays correct.

---

## 3. Low-Level Design (LLD)
How do we structure the classes inside the server?

```mermaid
flowchart TD
    Doc[Document] -->|has| Con[Content]
    Doc -->|processes| Op{Operation}
    Op -->|contains| Type[Index, Type, Value]
    Server[OT Server] -->|transforms| Op
    Server -->|syncs| Doc
```

---

## 💡 Interview Prep: The Layman Summary
| Component | Layman Way (The Analogy) | Technical Component |
| :--- | :--- | :--- |
| **Conflict Resolution** | Like two people texting. If you both send "How are you?" at the same time, the "Order" doesn't matter as long as both see both messages. | Operational Transformation (OT) or CRDT (Conflict-Free Replicated Data Types). |
| **Real-time Sync** | Like a **Walkie-Talkie**. As soon as you speak, everyone else hears you instantly. | WebSockets (Full-duplex communication). |
| **Snapshotting** | Like taking a "Picture" of the document every 10 minutes so you don't have to replay 1 million keystrokes to load it. | Database Snapshots for performance optimization. |

---

**Next Step:** [Food Delivery & Quick Commerce: Zomato & Zepto](./2-zomato-zepto.md)
