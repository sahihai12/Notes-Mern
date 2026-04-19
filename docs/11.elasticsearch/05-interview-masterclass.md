---
id: elastic-interview
title: ElasticSearch Interview Masterclass
---

# ElasticSearch Interview Masterclass

> This final module covers advanced architecture, performance tuning, and high-frequency ElasticSearch interview questions.

## 🚀 Advanced Search Concepts

### Q1: What is "Relevance Scoring" (_score) in ElasticSearch?
**Answer:** ElasticSearch uses the **BM25 algorithm** (Best Matching 25) to calculate how well a document matches a query. It considers factors like:
- **Term Frequency (TF):** How many times the word appears in the document.
- **Inverse Document Frequency (IDF):** How rare the word is across the whole index.

### Q2: What is the "Split Brain" problem in ElasticSearch?
**Answer:** This happens in a cluster when nodes lose network connectivity and split into two separate groups. Each group might elect its own "Master" node.
- **Solution:** Ensure that the `discovery.zen.minimum_master_nodes` setting is set to a "Quorum" (N/2 + 1).

### Q3: How do you handle pagination for large datasets (Deep Pagination)?
**Answer:** Standard `from` and `size` are expensive because ElasticSearch has to fetch and sort results from all shards.
- **Solution:** Use the **Search After** API. It provides a "live" pointer to the last result, making it much more memory-efficient for thousands of pages.

### Q4: Explain the difference between Sharding and Replication.
- **Sharding:** Divides the data. Used for **Scalability**. (More data = More shards).
- **Replication:** Copies the data. Used for **High Availability** and **Read Performance**.

---

## 🏛️ Deployment & Health

### Q5: What are Cluster States (Green, Yellow, Red)?
- **Green:** All primary and replica shards are active.
- **Yellow:** All primary shards are active, but some replica shards are not (e.g., node down). Cluster is functional but not fully redundant.
- **Red:** One or more primary shards are missing. Data is missing and parts of the index are unreachable.

---

**[← Back to Start](../7.databases/1.intro.md)** | **[Back to Databases List](../7.databases/1.intro.md)**
