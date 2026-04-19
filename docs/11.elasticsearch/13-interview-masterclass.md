---
id: elastic-mastery-interview
title: Final Interview Masterclass
---

# ElasticSearch Masterclass (Final Review)

> Congratulations! You have completed the 13-Module ElasticSearch Hero-to-Mastery course. This guide is your ultimate review sheet for the most common MERN and DevOps interview questions.

## 🌉 The Big Concepts

### Q1: What is "Near Real-Time" (NRT) in ElasticSearch?
**Answer:** Document changes are not visible to search immediately. By default, it takes **1 second** for the engine to "refresh" the index and make the new data searchable. You can change this using `refresh_interval`.

### Q2: What is the difference between an Index and a Shard?
**Answer:** An **Index** is a logical namespace (like a "Database"). A **Shard** is the physical worker (the "Building") that actually stores a piece of that index's data. An index is made up of one or more shards.

### Q3: Explain "Optimistic Concurrency Control" using versions.
**Answer:** Every document has a `_seq_no`. When you update, you send the `seq_no` you saw. If the server’s number is higher (meaning someone else updated it while you were thinking), the server rejects your update.

### Q4: When would you use a "Nested" object instead of a flat array?
**Answer:** When you need to maintain the relationship between fields within an object. If you have an array of "Reviewers" and you need to search for "User Sahil AND Rating 5", a flat array might accidentally match Sahil's old Review 1 and someone else's 5-star Review 2. A Nested type solves this.

### Q5: How do "doc_values" help with Kibana dashboards?
**Answer:** Kibana dashboards rely on **Aggregations** (like Count, Sum, Avg). The Inverted Index is slow for these, but `doc_values` stores data in columns, allowing ElasticSearch to scan thousands of prices or dates extremely fast.

## 🏆 Final Checklist
1. [x] Can you explain **Sharding vs Replication**?
2. [x] Do you know the difference between **Match** and **Term**?
3. [x] Can you test an analyzer using the **_analyze API**?
4. [x] Do you understand **Aliases** and **Reindexing**?
5. [x] Can you build a **Terms Aggregation**?

---

**[← Back to Start](../7.databases/1.intro.md)** | **[Back to Databases List](../7.databases/1.intro.md)**
