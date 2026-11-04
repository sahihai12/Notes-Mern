---
id: hash-overview
title: Hash Table / HashMap — Overview
sidebar_label: 0. Overview
---

# 🗂️ Hash Table / HashMap — Overview

> **Definition:** A hash table stores key-value pairs by running the key through a **hash function** that maps it to an array index. Average-case lookup, insert, and delete are all **O(1)** — making it the single most useful data structure for counting, grouping, and de-duplicating data in interview problems.

---

## Patterns in this topic

```mermaid
flowchart TD
    HT["Hash Table / HashMap"]
    HT --> F["#️⃣ Frequency & Counting"]
    HT --> T["➕ Two Sum Variants"]
    HT --> G["🧺 Grouping"]
    HT --> L["📏 Longest / Shortest"]
    HT --> D["🏗️ HashMap Design"]
    F --> F1["Top-K frequent"]
    F --> F2["First non-repeating char"]
    T --> T1["Two sum"]
    T --> T2["Subarray sum equals k"]
    G --> G1["Group anagrams"]
    L --> L1["Longest consecutive sequence"]
    L --> L2["Longest subarray with sum k"]
    D --> D1["Chaining implementation"]
```

---

## Pages in this topic

| # | Page | What you learn |
|---|---|---|
| 1 | [Frequency & Counting](./01-frequency-counting.md) | Build a frequency map; extract Top-K with a heap |
| 2 | [Two Sum Variants](./02-two-sum-variants.md) | Complement lookup; prefix-sum + map |
| 3 | [Grouping](./03-grouping.md) | Canonical keys to bucket items |
| 4 | [Longest / Shortest](./04-longest-shortest.md) | Set-based O(n) streaks; prefix-sum balance map |
| 5 | [HashMap Design](./05-design.md) | Implement chaining from scratch |

---

## JavaScript notes

> Use **`Map`** for arbitrary keys and insertion-order guarantee. Use **`Set`** for uniqueness checks. Use plain objects (`{}`) only for string keys when you need JSON-style access.
>
> ```js
> const freq = new Map();
> freq.set("a", (freq.get("a") ?? 0) + 1);
> ```

---

**Start:** [Frequency & Counting →](./01-frequency-counting.md)
