---
id: elastic-inverted-index
title: Inverted Index & Analyzers
---

# Inverted Index & Analyzers

> The "Magic" of ElasticSearch's speed lies in the **Inverted Index**.

## 1. What is an Inverted Index?
In a book, the index at the back tells you which page a word appears on. ElasticSearch does the same for millions of documents.
- Instead of: Document -> Content
- It stores: **Term -> List of Documents containing it**

## 2. The Analysis Process
When you index a document, it goes through an **Analyzer**:
1. **Character Filters:** Remove HTML tags, map characters.
2. **Tokenizer:** Splits text into words (tokens).
3. **Token Filters:** Lowercase, remove "stop words" (a, an, the), or apply Stemming (running -> run).

## 3. Standard Analyzer vs. custom
- **Standard:** The default. Splitting at word boundaries, lowercasing.
- **English:** Adds stemming and stopwords removal.
- **Keyword:** Treats the whole string as a single token.

---

## 💡 Topic-Wise Interview Prep

### Q1: How does the Inverted Index make ElasticSearch fast?
**Answer:** It completely avoids scanning documents. If you search for "Apple," ElasticSearch immediately looks up the "Apple" key in the Inverted Index and gets the exact list of document IDs where it exists. This makes search speed independent of the total data volume.

### Q2: What is Stemming in the context of Analyzers?
**Answer:** Stemming is the process of reducing a word to its root form. For example, "fishing," "fished," and "fishes" all reduce to "fish." This ensures that a search for "fish" will return documents containing any of those variations.

---

**Next Step:** [Data Modeling (Mappings)](./04-data-modeling.md)
