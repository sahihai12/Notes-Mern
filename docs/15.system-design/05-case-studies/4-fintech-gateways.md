---
slug: fintech-gateways
title: "Real-World: Payments & Notifications"
---

# 💳 Fintech: Payment Gateways & Notifications

> **Teacher's Secret:** In Fintech, the most important rule is **"Don't Lose Data."** If a user's payment is successful, but your server crashes before saving it, you are in big trouble. We use **Idempotency** and **Distributed Transactions** to stay safe.

## 1. Payment Gateway: Flow (HLD)
How does money move from User ➡ Merchant ➡ Bank?

### Mermaid Diagram: Payment Flow
```mermaid
flowchart TD
    U[User] -->|Pay ₹500| P[Payment Service]
    P -->|Save Pending| D[(Database)]
    P -->|Request| B{Bank API}
    B -->|Success| P
    P -->|Update Completed| D
    P -->|Display| UI([Success Screen])
```

- **Idempotency:** If the user clicks "Pay" twice by mistake, the **Request ID** ensures the bank only charges them once.
- **Webhook:** If the bank takes 5 minutes to process, it sends a "Webhook" notification to our server later to confirm.

---

## 2. Notification Engine (HLD)
Sending 1 million emails/SMS shouldn't slow down your website.

### Mermaid Diagram: Notification Architecture
```mermaid
flowchart TD
    App[Main App] -->|Event| Queue[[Kafka / RabbitMQ]]
    Queue -->|Consume| Worker[Notification Worker]
    Worker -->|Send| P1[Email: SendGrid]
    Worker -->|Send| P2[SMS: Twilio]
    Worker -->|Send| P3[Push: Firebase]
```
- **Async Processing:** The app just drops the message in a **Queue** and forgets it. The **Workers** handle the slow job of sending the actual emails.

---

## 3. Discount Coupon Engine (LLD)
How do we validate a coupon like `SAVE50`?

```mermaid
flowchart TD
    Coupon[Coupon Object] -->|validates| Logic{Is Valid?}
    Logic -->|Yes| Strat[Strategy]
    Strat -->|Apply Flat| F[Flat Discount]
    Strat -->|Apply %| P[% Discount]
    F --> Total([Bill Updated])
    P --> Total
```

---

## 💡 Interview Prep: The Layman Summary
| Concept | Layman Way (The Analogy) | Technical Component |
| :--- | :--- | :--- |
| **Idempotency** | Like a **Light Switch**. If you flip it "On," it stays on. Even if you flip it again, it's still On. | Ensures that an operation can be performed multiple times without changing the result. |
| **Queues** | Like a **Post Box**. You drop your letter and walk away. The postman picks it up and delivers it later. | Asynchronous messaging (Kafka/RabbitMQ). |
| **Dead Letter Queue** | Like a "Lost and Found" box. If a letter can't be delivered, it's put here so a human can check why. | A queue for messages that cannot be processed successfully. |

---

**Next Step:** [Expenses & Logic: Splitwise & Vending Machines](./5-splitwise-vending.md)
