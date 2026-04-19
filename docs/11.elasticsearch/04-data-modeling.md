---
id: elastic-data-modeling
title: Data Modeling (Mappings)
---

# Data Modeling (Mappings)

> Mappings in ElasticSearch define how a document, and the fields it contains, are stored and indexed. Think of it as the "Schema" of ElasticSearch.

## 1. Dynamic vs Explicit Mapping
- **Dynamic Mapping:** ElasticSearch automatically detects the data type (e.g., if you send an integer, it sets it to `long`).
- **Explicit Mapping:** You define the types yourself. This is highly recommended for production to avoid incorrect indexing.

## 2. Important Core Field Types
- **text:** Used for full-text search (Analyzed).
- **keyword:** Used for filtering, sorting, and aggregations (Not Analyzed).
- **date:** Standard date format support.
- **nested:** Important for arrays of objects.

```json
// Example Explicit Mapping
PUT /my-index
{
  "mappings": {
    "properties": {
      "full_name": { "type": "text" },
      "user_id": { "type": "keyword" },
      "created_at": { "type": "date" }
    }
  }
}
```

## 3. The `nested` Field Problem
By default, arrays of objects are flattened in ElasticSearch. If you need to search for multiple fields *within the same object* of an array, you must use the `nested` type.

---

## 💡 Topic-Wise Interview Prep

### Q1: What happens if you try to change the mapping of an existing field?
**Answer:** You **cannot** change the mapping of an existing field in an index. To change it, you must create a new index with the correct mapping and use the **Reindex API** to move the data.

### Q2: What is a `keyword` field type and when would you use it over `text`?
**Answer:** A `keyword` field is not analyzed (it doesn't go through the tokenizer). It is used for exact matches, filtering (like product categories), sorting, and aggregations. Use `text` for things users will search for via full strings (like a blog post body).

---

**Next Step:** [ElasticSearch Interview Masterclass](./05-interview-masterclass.md)
