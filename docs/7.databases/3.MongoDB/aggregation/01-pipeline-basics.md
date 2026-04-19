---
id: pipeline-basics
title: Pipeline Basics
---

# Pipeline Basics

> Aggregation is a "Conveyor Belt" processing framework. It allows transforming, filtering, and grouping data as it passes through various stages.

## core Pipeline Stages
Each stage performs a specific operation and passes the result to the next stage.

    a. $match
        - Filters documents like a standard query.
        - **Best Practice:** Always place first to leverage indexes.
        ```javascript
        { $match: { status: "active" } }
        ```

    b. $project
        - Reshapes documents by adding, removing, or renaming fields.
        ```javascript
        { $project: { fullName: { $concat: ["$fn", " ", "$ln"] } } }
        ```

    c. $group
        - Aggregates documents by a key and calculates summaries (sums, averages).
        ```javascript
        { $group: { _id: "$city", count: { $sum: 1 } } }
        ```

    d. $lookup
        - Performs a left outer join with another collection.
        ```javascript
        { $lookup: { from: "inventory", localField: "item", foreignField: "sku", as: "docs" } }
        ```

    e. $unwind
        - Flattens an array field, creating a document for each element.
        ```javascript
        { $unwind: "$sizes" }
        ```

## Summary Table
| Stage | Purpose | Performance |
| :--- | :--- | :--- |
| **`$match`** | Filtering. | **High** (Use indexes). |
| **`$sort`** | Reordering. | **Medium** (100MB RAM limit). |
| **`$group`** | Summarizing. | **Manual** (Requires Accumulators). |

---

## Interview Prep
**Q1: What is the most important rule for aggregation performance?**
**Answer:** The "Filter Early" rule. Always place `$match` and `$limit` at the beginning of the pipeline to reduce the number of documents processed in more expensive stages like `$lookup` or `$group`.

**Q2: Can an aggregation pipeline utilize indexes?**
**Answer:** Yes, but only in the early stages. If the first stage is a `$match` or a `$sort`, it can use standard indexes. Once the data is transformed by other stages, subsequent stages generally cannot use indexes.
---

**[← Back to Mongo Overview](../01-getting-started.md)** | **[Next Step: (Continues)](./02-bucket-operators.md) →**
