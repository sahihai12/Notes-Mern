---
id: aggregation-masterclass
title: Aggregation Masterclass
---

# Aggregation Masterclass

> This Masterclass guide is designed for high-level study and revision, focusing on the architectural logic and performance of complex data pipelines.

## 1. The "Conveyor Belt" Logic
Aggregation works like a conveyor belt. Each stage takes a batch of documents, transforms them, and passes them to the next.

    a. Stage Dependency
        - The order of stages is the most important factor for speed.
        - **Rule:** Filter data as early as possible.
        
    b. Disk vs RAM
        - Stages like `$group` and `$sort` have a 100MB RAM limit.
        - **Optimization:** Use `{ allowDiskUse: true }` to process massive datasets.

## 2. Accumulators (Within $group)
Accumulators calculate summaries for each group of documents.

    a. Math: $sum, $avg, $min, $max
        - Calculate totals, averages, and boundaries.

    b. Collection: $push, $addToSet
        - Bundles data into arrays (unique or including duplicates).

    c. Position: $first, $last, $top, $bottom
        - Captures documents at the boundaries of a sorted stream.

## 3. High-Level Performance Analysis

    a. $group vs $bucket (Computation)
        - **$group** uses a hash table in RAM (O(N) computation).
        - **$bucket** is optimized for range-based grouping and can be significantly faster if the field is indexed/sorted.

    b. The Speed of $facet
        - **Pro:** Faster than separate queries because it performs a "Single-Pass" over the input data.
        - **Con:** Limited by the 16MB final document cap and total RAM consumption of sub-pipelines.

    c. Architecture: $lookup vs $merge
        - **$lookup:** Real-time join (Expensive O(N*M) calculation). Use for sporadic live-data needs.
        - **$merge:** Backend "Materialized View" strategy. Pre-calculates the join and saves it. Use for dashboards and high-traffic reports.

---

## Interview Prep
**Q1: How do you explain `$replaceRoot` vs `$push` for data reshaping?**
**Answer:** `$replaceRoot` is for **Data Promotion**—it takes a nested object and makes it the new main document. `$push` is for **Data Collection**—it takes values from many documents and bundles them into a single array field.

**Q2: What is the "ESR Rule" for optimizing aggregation performance?**
**Answer:** While ESR is primarily for standard indexes, it applies here too. Ensure your pipeline starts with **Equality** matches (`$match`), followed by **Sort** (`$sort`), and finally any **Range** filters to ensure the most efficient index usage at the start of the belt.

**Q3: How do you prevent an aggregation pipeline from crashing due to memory limits?**
**Answer:** You can use `{ allowDiskUse: true }` to allow stages like `$group` and `$sort` to spill over to the disk if they exceed 100MB of RAM. Additionally, always place `$match` first to reduce the memory working set.
---

**[← Previous Step](./05-facet-fill.md)** | **[Back to MongoDB Roadmap](../01-getting-started.md)** | **[Back to Databases Overview](../../7.databases/1.intro.md)**
