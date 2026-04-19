---
id: document-mastery
title: Advanced Document Ops
---

# Advanced Document Ops

> In a real-world MERN app, you rarely update one document at a time. You usually handle data in "Bulk."

## 1. The Bulk API (Speed is King)
If you have 10,000 products to import, sending 10,000 separate requests to ElasticSearch will be very slow. 

The **Bulk API** allows you to send a single large JSON file containing hundreds of actions (Index, Delete, Update) in one go.

```json
// Example of a Bulk request body
{ "index" : { "_index" : "products", "_id" : "1" } }
{ "name" : "Apple iPhone 15" }
{ "delete" : { "_index" : "products", "_id" : "2" } }
```

**Why it works:** It reduces the "Network Overhead." The coordinating node only have to route/confirm once for the entire batch.

---

## 2. Update/Delete by Query
Sometimes you need to change thousands of documents based on a condition—for example: *"Mark all orders from December as ARCHIVED."*

```bash
POST /orders/_update_by_query
{
  "script": {
    "source": "ctx._source.status = 'ARCHIVED'"
  },
  "query": {
    "match": { "month": "December" }
  }
}
```

**Visually Explained:**
ElasticSearch takes a "Snapshot" of your data, finds everything that matches your query, and updates them in the background.

```mermaid
graph LR
    A[Query] --> B[Find Documents]
    B --> C[Take Snapshot]
    C --> D[Update Documents]
```

---

## 💡 Topic-Wise Interview Prep

### Q1: What happens if one item fails in a Bulk request?
**Answer:** The request does **not** stop. ElasticSearch will process all other items and return a list of successes and failures. You must check the response in your Node.js code to handle the specific items that failed.

### Q2: Is `_update_by_query` an "Atomic" operation?
**Answer:** **No.** It iterates through documents. If another process changes a document while the query is running, you might get a version conflict. It is best used for non-critical maintenance tasks.

---

**Next Step:** [The Engine: Inverted Index & Analyzers](./07-inverted-index-analyzers.md)
