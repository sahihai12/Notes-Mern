---
id: design-ds
title: Design Data Structures (HashMap & Heap)
---

# 🧠 Designing Data Structures from Scratch

> **Teacher's Secret:** Most developers just use `Map`. But an Interviewer wants to know: Do you actually understand how the "Cogs and Gears" move inside?

## 1. Design HashMap
**The Goal:** Store Key-Value pairs with $O(1)$ lookup time.
**The Engineering:**
1.  **Hash Function:** Converts a Key into an Integer Index.
2.  **Collision Handling (Chaining):** Each bucket is a Linked List.

```mermaid
graph LR
    Key[Key: 'Sahil'] -- "Hash Code % Size" --> B[Index: 4]
    B -- "Store in Array" --> D[Node: Sahil -> 99]
    D -- "Next (Collision)" --> E[Node: Ravi -> 88]
```

---

## 2. The Code (TypeScript / Node.js)

```typescript
class MyHashMap<K, V> {
    private buckets: Array<Array<[K, V]>> = new Array(16).fill(null).map(() => []);

    private getIndex(key: K): number {
        // Simple hashing logic
        const hash = String(key).length; 
        return hash % this.buckets.length;
    }

    put(key: K, value: V) {
        const index = this.getIndex(key);
        const bucket = this.buckets[index];
        // Check if key exists, update or push
        const existing = bucket.find(([k]) => k === key);
        if (existing) existing[1] = value;
        else bucket.push([key, value]);
    }
}
```

---

## 💡 Interview Prep: The Layman Summary
**Question: What is 'Rehashing' in a HashMap?**
**Answer:** "Imagine a classroom with 10 desks. If 20 students show up, it’s too crowded! 'Rehashing' is when the teacher moves everyone into a giant hall with 50 desks. In code, when the capacity is 75% full, we double the array size."

---

**Next Step:** [Case Studies: FlipMed & Customer Issues](../05-case-studies/12-flipmed.md)
