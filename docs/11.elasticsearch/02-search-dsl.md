---
id: elastic-dsl
title: Search DSL & Queries
---

# Search DSL & Queries

> ElasticSearch provides a powerful JSON-based Query DSL (Domain Specific Language) to define queries.

## 1. Leaf vs Compound Queries
- **Leaf Queries:** Look for a particular value in a particular field (e.g., `match`, `term`, `range`).
- **Compound Queries:** Wrap other leaf or compound queries to combine their results (e.g., `bool`).

## 2. Common Query Types
```json
// Match Query (Analyzed: good for full-text)
GET /products/_search
{
  "query": {
    "match": { "name": "Apple iPhone" }
  }
}

// Term Query (Not Analyzed: good for exact IDs/Keywords)
GET /products/_search
{
  "query": {
    "term": { "status": "active" }
  }
}
```

## 3. The `bool` Query (Boolean Logic)
The `bool` query allows you to combine multiple conditions:
- **must:** Must appear in matching documents.
- **must_not:** Must NOT appear in matching documents.
- **should:** If it matches, the relevance score increases.
- **filter:** Must appear, but does not affect the score (faster caching).

---

## 💡 Topic-Wise Interview Prep

### Q1: What is the difference between `match` and `term` queries?
**Answer:** `match` query is **analyzed**, meaning the input string is tokenized (e.g., "Web Developer" -> "web", "developer") before searching. `term` query is **not analyzed**, meaning it looks for the exact string, character for character. Use `term` for statuses or IDs, and `match` for descriptions.

### Q2: Why is the `filter` clause inside a `bool` query faster than `must`?
**Answer:** Because `filter` clauses satisfy a "Yes/No" condition and do not calculate a relevance score. ElasticSearch also caches the results of filters, making repeated queries much faster.

---

**Next Step:** [Inverted Index & Analyzers](./03-inverted-index-analyzers.md)
