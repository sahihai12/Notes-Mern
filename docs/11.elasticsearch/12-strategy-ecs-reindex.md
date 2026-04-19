---
id: strategy-ecs-reindex
title: "Data Strategy: Reindexing & ECS"
---

# Data Strategy: Reindexing & ECS

> As your application grows, your data needs to evolve. ElasticSearch provides tools to move data smoothly and standardize how it looks.

## 1. Reindex API (The "Move" Command)
In ElasticSearch, you **cannot** update the mapping of an existing field. If you accidentally mapped `Price` as a `String` and want to change it to a `Float`, you must move your data to a new index.

```json
POST /_reindex
{
  "source": { "index": "old_products" },
  "dest": { "index": "new_products" }
}
```

**Visually Explained:**
ElasticSearch reads every document from the old index and recreates it in the new one. If you have an **Alias** pointing to the old index, you can just "flip" it to the new one once the reindex is finished!

```mermaid
graph LR
    A[Old Index] -- Reindex API --> B[New Index]
    C[Alias: /current] -. points to .-> A
    B -- Flip! --> C
```

---

## 2. Elastic Common Schema (ECS)
Imagine you have an app written in Python and another in Node.js. 
- Python logs uses `user_id`.
- Node.js logs uses `userId`.

When you try to build a dashboard in Kibana, this is a nightmare. **ECS** is a set of "Best Practice" rules for field names. 
- **Rule:** Always use `user.id`. 
- **Rule:** Always use `client.ip`.

By following ECS, any dashboard or security rule you build will work for **any** app in your company.

---

## 💡 Topic-Wise Interview Prep

### Q1: Does the Reindex API delete the old index?
**Answer:** **No.** It only copies the data. Once you have verified that the data is correct in the new index, you must manually delete the old one to save disk space.

### Q2: Why is "ECS" important for Security (SIEM)?
**Answer:** Because security threats are detected by looking for patterns (like "Too many login failures"). If every app uses different field names for "login status," the AI engine won't be able to detect the threat. ECS provides a single "Universal Language" for security.

---

**Next Step:** [Final ElasticSearch Interview Masterclass](./13-interview-masterclass.md)
