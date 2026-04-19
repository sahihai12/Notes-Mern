---
id: complex-relationships
title: Complex Relationships
---

# Complex Relationships

> ElasticSearch is not a relational database, so handling "User belongs to Team" or "Order has many Items" requires some special tricks.

## 1. The "Flattening" Problem
By default, ElasticSearch flattens objects inside arrays. 
If you have an array of items:
- Item 1: Name="Apple", Price=10
- Item 2: Name="Pear", Price=20

ElasticSearch sees it as: `names=["Apple", "Pear"]`, `prices=[10, 20]`. 
**The Bug:** If you search for an item that is "Apple AND Price is 20", it will find this document even though no such single item exists!

---

## 2. Nested Types (The Solution)
Mapping a field as **Nested** tells ElasticSearch to treat each item in the array as its own hidden sub-document. This preserves the connection between "Name" and "Price."

```json
"mappings": {
  "properties": {
    "items": { "type": "nested" }
  }
}
```

**Visually Explained:**
Imagine the "Main Document" is a box, and inside it are smaller, independent boxes for each item.

```mermaid
graph TD
    A[Order #123] --> B[Nested Item 1: Apple]
    A --> C[Nested Item 2: Pear]
```

---

## 3. Join Types (Parent-Child)
If you have data that changes very frequently (like "User Comments" on a "Post"), re-indexing the entire "Post" every time a comment is added is expensive. 

**Join types** allow you to link two separate documents in the **same index** as Parent and Child. 
- You update the Child (Comment) without touching the Parent (Post).
- **Pro:** Fast updates.
- **Con:** Searching across them is significantly slower.

---

## 💡 Topic-Wise Interview Prep

### Q1: Why should you avoid "Joins" in ElasticSearch if possible?
**Answer:** Because joins are computationally expensive in a distributed system. Every time you search for a child, ElasticSearch has to perform a "Lookup" across different shards. Denormalizing (copying data so it lives together) is almost always faster.

### Q2: What is the main drawback of the "Nested" type?
**Answer:** Every time you update one small field in a nested object, ElasticSearch has to re-index the **entire parent document** and all its nested children. If you have 1000 nested items, a single update becomes very heavy.

---

**Next Step:** [Aggregations & Analytics: Powering Dashboards](./11-aggregations.md)
