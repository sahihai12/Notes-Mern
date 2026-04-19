---
id: out-merge-unionWith
title: Output & Union
---

# Output & Union

> Persistence and cross-collection analysis are vital for reports and data migrations.

## persistence Stages
These stages define where your aggregation results will be stored.

    a. $out
        - Writes documents to a new or existing collection.
        - **Warning:** Destructive. It replaces the entire target collection with the new data.
        ```javascript
        { $out: "archive_students_2023" }
        ```

    b. $merge
        - Writes documents to a target collection with "Upsert" logic.
        - **Advantage:** Preserves existing data and only updates fields that changed.
        ```javascript
        {
          $merge: {
            into: "student_summaries",
            on: "_id",
            whenMatched: "merge",
            whenNotMatched: "insert"
          }
        }
        ```

## Cross-Collection Union

    a. $unionWith
        - Combines results from the current collection with documents from another collection.
        - **Use Case:** Merging "Active" and "Archived" employee data for a global report.
        ```javascript
        { $unionWith: { coll: "archived_employees" } }
        ```

## Summary Table
| Operator | Goal | Strategy |
| :--- | :--- | :--- |
| **`$out`** | Full Overwrite. | One-time backups or massive exports. |
| **`$merge`** | Targeted Update. | On-demand Materialized Views. |
| **`$unionWith`** | Merge Streams. | Unified reporting across collections. |

---

## Interview Prep
**Q1: Why is `$merge` preferred over `$out` for Materialized Views?**
**Answer:** `$out` is a "heavy" operation because it replaces the entire collection, which can cause downtime and is slow for large datasets. `$merge` allows for incremental updates, only changing what is necessary, which is much faster and safer.

**Q2: How does `$merge` compare to `$lookup` in terms of performance architecture?**
**Answer:** `$lookup` is a real-time join that happens every time a user runs a query (expensive). `$merge` is used to create a pre-computed view. Accessing pre-computed data created via `$merge` is hundreds of times faster than recalculating a `$lookup` join on the fly.
---

**[← Previous Step](./03-addFields-unwind.md)** | **[Next Step: (Continues)](./05-facet-fill.md) →**
