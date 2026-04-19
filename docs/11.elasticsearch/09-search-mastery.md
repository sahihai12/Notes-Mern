---
id: search-mastery
title: Search Mastery
---

# Search Mastery

> Welcome to the core of ElasticSearch. In this guide, we will learn how to build a search bar that understands what users want, even when they make typos.

## 1. Match vs. Term (The "Must-Know")
This is the single most important concept in ElasticSearch:

- **Term Query:** Search for an **Exact Value**. It does NOT go through an analyzer. It’s for internal IDs, status codes (`'active'`), or prices.
- **Match Query:** Search for a **Concept**. It runs your text through an analyzer. If you search for "The Running Man", it will find docs with "run".

**The Rule:** Use **Term** for `Keyword` fields; use **Match** for `Text` fields.

---

## 2. Multi-Match & Range
In a MERN store, you want one search bar to check both the `Title` and the `Description`.

```json
GET /products/_search
{
  "query": {
    "multi_match": {
      "query": "laptop",
      "fields": ["title", "description"]
    }
  }
}
```

For filters (like "Price between $100 and $500"), we use **Range**:
```json
{
  "range": {
    "price": { "gte": 100, "lte": 500 }
  }
}
```

---

## 3. Fuzziness (Handling Typos)
What if the user types "Lapptop"? A normal database results in 0 results. 
ElasticSearch uses **Fuzziness** (based on "Levenshtein Edit Distance") to find words that are *similar*.

```json
"query": {
  "match": {
    "title": {
      "query": "lapptop",
      "fuzziness": "AUTO"
    }
  }
}
```

```mermaid
graph LR
    A[Lapptop] -- "1 Edit" --> B[Laptop]
    B -- "Match Found" --> C[Success!]
```

---

## 💡 Topic-Wise Interview Prep

### Q1: What does "Fuzziness: AUTO" mean?
**Answer:** It automatically adjusts the allowed "edits" based on the word length. Short words (3 letters) allow 0 edits; medium words (3-5 letters) allow 1 edit; long words (5+ letters) allow 2 edits. This prevents "car" from accidentally matching "cat."

### Q2: Why is a Term query faster than a Match query?
**Answer:** Because it skips the entire analysis step. It doesn't have to clean the text, lowercase it, or stem it. It just looks for an exact bit-by-bit match in the index.

---

**Next Step:** [Complex Relationships: Nested Types & Joins](./10-complex-relationships.md)
