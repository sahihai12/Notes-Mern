---
id: data-modeling-mapping
title: Data Modeling & Mapping
---

# Data Modeling & Mapping

> Does ElasticSearch need a schema like MySQL? By default, no. But in production, you **MUST** define one to prevent data chaos.

## 1. Dynamic vs Explicit Mapping
- **Dynamic Mapping:** If you send a new field, ElasticSearch "guesses" the type. It’s great for prototyping but dangerous for production.
- **Explicit Mapping:** You tell ElasticSearch exactly which fields are integers, text, or dates. This saves space and ensures search accuracy.

```json
// Example of Explicit Mapping
PUT /my_index
{
  "mappings": {
    "properties": {
      "product_id": { "type": "keyword" },
      "price": { "type": "float" },
      "description": { "type": "text" }
    }
  }
}
```

---

## 2. Index Templates (Automation)
If you build a logging app, you might create a new index every day (`logs-2024-04-19`, `logs-2024-04-20`). 
Instead of setting up mapping for each one manually, you create an **Index Template**. 

**Visually Explained:**
The Manager (Master Node) watches for new indexes. If the name matches `logs-*`, it automatically applies your pre-defined mapping.

```mermaid
graph LR
    A[New Index: logs-01] --> B{Template: logs-*}
    B --> C[Apply Mapping & Settings]
```

---

## 3. Aliases (The "Switchboard")
An **Alias** is a "Nickname" for an index. 
- You point your MERN app to an alias named `current_products`.
- Behind the scenes, the alias points to `products_v1`.
- If you need to upgrade, you create `products_v2` and simply "switch" the alias. **Zero downtime!**

---

## 💡 Topic-Wise Interview Prep

### Q1: What is "Coercion" in ElasticSearch?
**Answer:** It is a feature where ElasticSearch tries to "fix" data types. For example, if a field is defined as an `integer` but you send "5" (a string), ElasticSearch will convert it to a number. This can be helpful but also leads to hidden bugs if not used carefully.

### Q2: Why would you use the Elastic Common Schema (ECS)?
**Answer:** Because it standardizes field names. If everyone uses `user.name` instead of `username` or `u_name`, it becomes much easier to build dashboards that work across many different applications.

---

**Next Step:** [Search Mastery: Query Types & Fuzziness](./09-search-mastery.md)
