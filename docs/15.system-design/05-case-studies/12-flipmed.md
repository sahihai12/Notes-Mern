---
id: flipmed
title: "Case Study: FlipMed & Customer Issues"
---

# 🏥 Machine Coding Cases: FlipMed & Ticketing

> **Teacher's Secret:** Machine Coding rounds (Flipkart/PhonePe) don't just want clean code—they want **Extensibility**. Can you add a new "Specialist" in 5 minutes?

## 1. FlipMed (Healthcare Scheduling)
**The Goals:** Patients book slots. Doctors provide specialties.
**LHD Strategy:**
- **Availability Manager:** Map of `Date -> List<Slot>`.
- **Ranking Strategy:** Shows doctors based on rating or price.

```mermaid
graph TD
    P[Patient] --> B[Booking Service]
    B -- "Strategy" --> R[Reviews Ranking]
    B -- "Check Slots" --> A[Availability Manager]
```

---

## 2. The Code (TypeScript / Node.js)

```typescript
interface DoctorRankingStrategy {
    rank(doctors: Doctor[]): Doctor[];
}

class RatingRanking implements DoctorRankingStrategy {
    rank(docs: Doctor[]) {
        return docs.sort((a, b) => b.rating - a.rating);
    }
}

class Clinic {
    private slots = new Map<string, Slot[]>();
    
    bookSlot(date: string, time: string) {
        // Concurrency: Use a localized lock or Mongo Atomic Update
        const daySlots = this.slots.get(date) || [];
        const slot = daySlots.find(s => s.time === time);
        if (slot && slot.isFree) {
            slot.isFree = false;
            return true;
        }
        return false;
    }
}
```

---

## 💡 Interview Prep: The Layman Summary
**Question: How do you handle a "Full" clinic in FlipMed?**
**Answer:** "It’s like a restaurant reservation. If every table is booked for 7 PM, the waiter simply says: 'Sorry, we are full, but we have a spot at 8 PM.' In code, we check the `isFree` flag. If false, we return 'Alternative Slots'."

---

**[← Back to Intro](../01-intro.md)** | **[Mastery Home](../../15.system-design/01-intro.md)**
