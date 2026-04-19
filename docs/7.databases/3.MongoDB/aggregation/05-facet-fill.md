---
id: facet-fill
title: Multi-Facet & Data Fill
---

# Multi-Facet & Data Fill

> Advanced aggregation allows for complex multi-analysis and data repair within a single query execution.

## Parallel Processing
The `$facet` stage allows you to run multiple independent pipelines within a single aggregation stage.

    a. $facet Overview
        - **Logic:** It creates a "snapshot" of data and allows you to run different analytics simultaneously (e.g., Counts, Averages, and Top Items).
        - **Use Case:** Building a single response for a dashboard header.
        ```javascript
        {
          $facet: {
            avgAge: [ { $group: { _id: null, avg: { $avg: "$age" } } } ],
            totalCount: [ { $count: "total" } ]
          }
        }
        ```

## Data Repair Logic
The `$fill` stage is used to populate missing or null values in documents.

    a. $fill Techniques
        - `value`: Fills nulls with a constant.
        - `locf`: Last Observation Carried Forward (copies from previous doc).
        - `linear`: Calculates a value based on neighbors (Numeric only).
        ```javascript
        {
          $fill: {
            sortBy: { date: 1 },
            output: { status: { method: "locf" } }
          }
        }
        ```

## Comparison Summary
| Feature | $facet | $fill |
| :--- | :--- | :--- |
| **Logic** | Parallel processing. | Data repair & gap-filling. |
| **Use Case** | Dashboards. | Time-series sanitation. |

---

## Interview Prep
**Q1: What are the main limitations of the `$facet` stage?**
**Answer:** The primary limitations are memory and the 16MB BSON limit. Every sub-pipeline draws from the same pool of RAM, and the final combined result must fit within a single 16MB document, or the query will crash.

**Q2: When should you use `$fill` with the `linear` method?**
**Answer:** You should use `linear` when dealing with numeric sequences where a missing value can be logically estimated based on the values before and after it (e.g., Temperature readings or Stock prices).
---

**[← Previous Step](./04-out-merge-unionWith.md)** | **[Next Step: (Continues)](./06-aggregation-masterclass.md) →**
