---
id: inverted-index-analyzers
title: Inverted Index & Analyzers
---

# Inverted Index & Analyzers

> How does ElasticSearch search millions of documents in milliseconds? It doesn't look through documents; it looks through a **giant index of words**.

## 1. The Inverted Index (Visual)
Normal databases map **Document ID -> Content**. 
An Inverted Index maps **Content (Words) -> Document IDs**.

If we have two documents:
1. "MERN is Awesome"
2. "React is Awesome"

The Inverted Index looks like this:
- **Awesome:** [1, 2]
- **MERN:** [1]
- **React:** [2]
- **is:** [1, 2]

When you search for "React", ElasticSearch checks the index and instantly knows the answer is Document 2!

```mermaid
graph TD
    subgraph "Inverted Index"
    Word1[React] --> ID1[Doc 2]
    Word2[Awesome] --> ID2[Doc 1, Doc 2]
    end
```

---

## 2. Analyzers: The "Cleaning" Process
Before a word goes into the Inverted Index, it must be cleaned. This is called **Analysis**.

1.  **Character Filters:** Remove HTML tags (e.g., `<b>` -> empty).
2.  **Tokenizer:** Split sentences into words (e.g., "MERN Stack" -> ["MERN", "Stack"]).
3.  **Token Filters:** Lowercase everything, remove common words like "is/the" (Stop words), and perform "Stemming" (e.g., "Running" -> "Run").

### The _analyze API
You can test this process directly in the Kibana console:
```json
GET /_analyze
{
  "analyzer": "standard",
  "text": "The Quick Brown FOX is running!"
}
// Result: ["quick", "brown", "fox", "run"]
```

---

## 3. doc_values: Sorting & Aggregations
While the Inverted Index is great for **searching**, it is very bad for **Sorting** or **Aggregating**. 

**doc_values** is a "Columnar" version of your data stored alongside the index. It is optimized for reading values down a column rather than across a row.

---

## 💡 Topic-Wise Interview Prep

### Q1: What is the main difference between "Text" and "Keyword" types?
**Answer:** **Text** fields go through an Analyzer and are stored in the Inverted Index (useful for searching). **Keyword** fields are stored exactly as they are without analysis (useful for sorting, filtering, and aggregations).

### Q2: Why can't you search for "running" and find "run" without an analyzer?
**Answer:** Because the Inverted Index stores exact matches. If the analyzer didn't "Stem" the word "running" down to "run" before storing it, a search for the exact word "run" would fail.

---

**Next Step:** [Data Modeling & Mapping: Templates, Aliases, & Coercion](./08-data-modeling-mapping.md)
