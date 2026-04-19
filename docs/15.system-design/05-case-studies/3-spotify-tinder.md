---
slug: spotify-tinder
title: "Real-World: Spotify & Tinder"
---

# 🎵 Music Streaming & 💘 Dating Apps

> **Teacher's Secret:** Spotify is about **Streaming & Search**. You need to deliver high-quality audio without lag. Tinder is about **Geo-Matching**. You need to show people who are physically close and haven't seen each other before.

## 1. Spotify: Music Flow (HLD)
How does a song get from a server to your ears?

### Mermaid Diagram: Audio Streaming
```mermaid
flowchart TD
    User[User App] -->|Play Request| LB[Load Balancer]
    LB --> MetaS[Metadata Service]
    MetaS -->|Lookup| DB[(SQL: Artist/Album DB)]
    LB --> CDN{CDN: Content Delivery Network}
    CDN -->|Streaming Audio| User
    User -->|Log Activity| Analytics[Kafka: Listen History]
```

- **Metadata:** Store song names, artist info in MySQL/Postgres.
- **Audio Files:** Large chunks of binary data. We don't store these in a DB. We put them in **AWS S3** and use a **CDN** (like Cloudflare) to bring the file closer to the user.

---

## 2. Tinder: Proximity Matching (HLD)
The secret of Tinder is the **Geo-Sharding**.

### Mermaid Diagram: Matching Flow
```mermaid
flowchart TD
    User[User App] -->|Swipe| LB[Load Balancer]
    LB --> MatchS[Matching Service]
    MatchS -->|Get Local| Redis[(Redis GeoIndex)]
    MatchS -->|Check Seen| Bloom{Bloom Filter}
    MatchS -->|Store Result| MatchDB[(NoSQL: Swipe DB)]
```

- **Redis GEORADIUS:** Find 50 people within 10km of coordinates (X, Y).
- **Bloom Filter:** A fast way to check: *"Has this user already swiped on this person?"* If yes, don't show them again. This is much faster than checking the main database for every swipe.

---

## 3. Low-Level Design (LLD)
How do we model a "Swipe"?

```mermaid
flowchart TD
    Profile[User Profile] -->|performs| Swipe[Swipe Result]
    Swipe -->|includes| Choice{Like / Dislike}
    Engine[Match Engine] -->|monitors| Swipe
    Engine -->|triggers| Notify([Notification])
```

---

## 💡 Interview Prep: The Layman Summary
| Problem | Layman Way (The Analogy) | Technical Component |
| :--- | :--- | :--- |
| **Why CDNs?** | Like a Pizza chain. The "Headquarters" is far, but there is a "Local Branch" in your neighborhood to deliver the pizza hot. | Content Delivery Network (reduces latency by caching files near users). |
| **Matching Logic** | Like a "Speed Dating" event. You only talk to people in the same room (Geo) who you haven't talked to before (Bloom Filter). | Redis Geo-Spatial + Bloom Filters. |
| **Streaming Lag** | Like a "Buffer" in a movie. You download the next 10 seconds while watching the first 10. | Chunked transfer encoding / HLS (HTTP Live Streaming). |

---

**Next Step:** [Fintech: Payment Gateways & Coupon Engines](./4-fintech-gateways.md)
