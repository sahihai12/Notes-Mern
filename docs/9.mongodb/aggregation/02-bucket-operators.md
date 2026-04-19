---
id: bucket-operators
title: Bucketing Operators
---

# Bucketing Operators

> Bucketing is used to group documents into range-based categories. It is essential for data visualization (bar charts) and statistical analysis.

## Primary Bucketing Stages
These operators automate the process of categorizing numerical or date-based data.

    a. $bucket
        - Categorizes documents based on user-defined boundaries.
        ```javascript
        {
          $bucket: {
            groupBy: "$age",
            boundaries: [ 0, 18, 50, 100 ],
            default: "Senior"
          }
        }
        ```

    b. $bucketAuto
        - Automatically determine boundaries to create an even distribution of documents across a specified number of buckets.
        ```javascript
        {
          $bucketAuto: {
            groupBy: "$price",
            buckets: 4
          }
        }
        ```

## Comparison Table
| Feature | $bucket | $bucketAuto |
| :--- | :--- | :--- |
| **Logic** | Explicitly defined by you. | Calculated dynamically. |
| **Boundaries** | Fixed (0-18, etc). | Adjusted for balance. |
| **Use Case** | Known categories (Age groups). | Unknown distributions (Tiers). |

---

## Interview Prep
**Q1: What is the computational advantage of using `$bucket`?**
**Answer:** `$bucket` is highly optimized for range-based grouping. If the field being grouped is already indexed or sorted, the aggregation engine can identify bucket boundaries much faster than a generic hash-based grouping.

**Q2: What happens if a document doesn't fit into any `$bucket` boundary?**
**Answer:** If you have defined a `default` field, the document goes there. If you don't have a `default` and a document doesn't fit, the entire aggregation pipeline will throw an error.
---

**[← Previous Step](./01-pipeline-basics.md)** | **[Next Step: (Continues)](./03-addFields-unwind.md) →**
