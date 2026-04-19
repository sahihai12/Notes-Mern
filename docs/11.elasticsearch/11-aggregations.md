---
id: aggregations
title: Aggregations & Analytics
---

# Aggregations & Analytics

> Searching is finding a needle in a haystack. **Aggregations** are for looking at the whole haystack and saying, "How much does it weigh?"

## 1. Metric Aggregations (The Math)
Metric aggregations calculate numbers from your fields (must be numbers or dates). 
Examples: `sum`, `avg`, `min`, `max`, `stats`.

```json
// Example: Get the average price of all products
"aggs": {
  "avg_price": {
    "avg": { "field": "price" }
  }
}
```

---

## 2. Bucket Aggregations (The Grouping)
Bucket aggregations do not calculate math; they create "Buckets" (Groups). 

- **Terms Aggregation:** Group by category (e.g., "Electronics", "Clothing").
- **Date Histogram:** Group by time (e.g., "Sales per month").

```mermaid
graph TD
    A[All Data] --> B[Bucket: Mobile]
    A --> C[Bucket: Laptop]
    B --> D[Count: 50]
    C --> E[Count: 20]
```

---

## 3. Sub-Aggregations (The Multi-Level Power)
This is where it gets interesting. You can put an aggregation **inside** another one. 
**Example:** *"Group products by Category, and for EACH category, calculate the Average Price."*

```json
"aggs": {
  "categories": {
    "terms": { "field": "category.keyword" },
    "aggs": {
      "avg_price_per_category": {
        "avg": { "field": "price" }
      }
    }
  }
}
```

---

## 💡 Topic-Wise Interview Prep

### Q1: What is the "Global Aggregation" used for?
**Answer:** Most aggregations are filtered by your query. If you search for "Apple," the total sales aggregation will only show Apple's sales. A **Global Aggregation** ignores the query and calculates math on the *entire* index, regardless of what the user is searching for (useful for sidebar filters).

### Q2: Why are aggregations slow on the "Text" data type?
**Answer:** Because `Text` fields are analyzed and split into multiple words. To aggregate correctly, ElasticSearch needs a single, stable value. You should always use the `Keyword` sub-field for aggregations.

---

**Next Step:** [Data Strategy: Reindexing & Common Schema (ECS)](./12-strategy-ecs-reindex.md)
