---
slug: zomato-zepto
title: "Real-World: Zomato & Zepto (Logistics)"
---

# 🛵 Food Delivery & Quick Commerce

> **Teacher's Secret:** Building Zomato is a **Matching Problem**. You have to match a User, a Restaurant, and a Delivery Partner in real-time. Building Zepto is an **Inventory Problem**. You need to know exactly which "Dark Store" has milk in stock right now.

## 1. Zomato: Request Flow
How does a biryani order reach your door?

### Mermaid Diagram: Order Fulfillment
```mermaid
flowchart TD
    User[User App] -->|Order| LB[Load Balancer]
    LB --> OrderS[Order Service]
    OrderS -->|Process| PayS[Payment Gateway]
    OrderS -->|Find Rider| Dispatcher{Rider Dispatcher}
    Dispatcher -->|Geo-Search| Redis[(Redis Geo-Spatial)]
    OrderS -->|Ping| Rest[Restaurant App]
    Rest -->|Accept| OrderS
    Dispatcher -->|Assign| Rider([Delivery Partner])
```

---

## 2. Zepto: Inventory & 10-Min Delivery
The challenge isn't the bike speed; it's the **Dark Store** efficiency.

- **Dark Store:** A micro-warehouse dedicated only to online orders. 
- **Inventory Service:** Must have **Strong Consistency**. If there is only 1 milk packet left, two users shouldn't be able to buy it.
- **Micro-Services:**
  - **Catalog Service:** Product details.
  - **Inventory Service:** Real-time stock counts.
  - **Cart Service:** Locking items for 5 minutes during checkout.

---

## 3. Low-Level Design (LLD)
A core part of these apps is the **Rider Tracking**.

```mermaid
flowchart TD
    Rider[Rider Profile] -->|location| Loc[Current Location]
    Rider -->|status| Status{Idle / Busy}
    Dispatcher[Dispatcher Service] -->|finds| Rider
    Dispatcher -->|assigns| Order[Active Order]
    Order -->|updates| Status
```

---

## 💡 Interview Prep: The Layman Summary
| Problem | Layman Way (The Analogy) | Technical Component |
| :--- | :--- | :--- |
| **Finding Riders** | Like a person shouting in a playground: "Who is closest to the slide?" | **Redis Geo-Spatial** (GEORADIUS) for proximity search. |
| **Inventory Lock** | Like putting a shirt in your physical cart in a store. No one else can take it while you are walking to the counter. | **Distributed Locking** or Transactional DB updates. |
| **ETA Calculation** | Like a GPS guessing when you'll reach home based on traffic. | Google Maps Distance Matrix API or internal Routing Engines. |

---

**Next Step:** [Audio & Dating: Spotify & Tinder](./3-spotify-tinder.md)
