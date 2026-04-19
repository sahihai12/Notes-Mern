---
id: uber
title: Design Uber (LLD)
---

# 🚕 Design Uber (LLD): Drivers & Rides

> **Teacher's Secret:** Designing Uber is about managing **Movement**. The biggest challenge is finding the right "Moving Dot" (Driver) for a "Waiting Dot" (Rider) in milliseconds.

## 1. How do we find drivers? (GeoHashing)
Instead of searching every driver on earth, we divide the world into tiny **Cells** (GeoHashes). We only search the 9 cells surrounding the Rider. In Node.js, we often use libraries like `node-geohash` to handle this.

---

## 2. Visually Explained (The Matching Flow)

```mermaid
flowchart TD
    Rider[Rider] -->|Request Ride| Backend[Uber Backend]
    Backend -->|Lookup Cell| Geo{GeoHash Search}
    Geo -->|9 Cells| Drivers[Nearby Drivers]
    Backend -->|Dispatch| D{Driver #402}
    D -->|Accept| Backend
    Backend -->|Confirm| Success([Driver Arriving!])
```

---

## 3. The Code (TypeScript / Node.js)

```typescript
interface PricingStrategy {
    calculateFare(distance: number, time: number): number;
}

class StandardPricing implements PricingStrategy {
    calculateFare(d: number, t: number) { return d * 10 + t * 2; }
}

class SurgePricing implements PricingStrategy {
    calculateFare(d: number, t: number) { return (d * 10 + t * 2) * 1.5; }
}

class Trip {
    constructor(private pricing: PricingStrategy) {}
    getEstimatedFare(dist: number, time: number) {
        return this.pricing.calculateFare(dist, time);
    }
}
```

---

## 💡 Interview Prep: The Layman Summary
**Question: How does Uber find me when I'm moving?**
**Answer:** "Think of a giant globe divided into millions of small boxes. Every driver sends their location to Uber every 3 seconds. Uber just looks into the 'Box' you are currently in. It's like finding a friend in a crowded mall by narrowing it down to one store."

---

**Next Step:** [BookMyShow LLD](./10-bookmyshow.md)
