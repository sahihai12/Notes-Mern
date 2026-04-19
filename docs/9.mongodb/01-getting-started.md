---
id: 01-getting-started
title: Getting Started
---

# Getting Started

> This guide is structured as a progressive learning path to master Document Databases, covering everything from basic installation to advanced enterprise security.

## Learning Roadmap

To master MongoDB in a structured way, follow this sequential 24-module series:

### Phase I: Foundations & CRUD
1.  **[Getting Started](./01-getting-started.md)**: Introduction and concepts.
2.  **[Installation & Configuration](./02-installation-config.md)**: Setup, Shell (mongosh), and Compass.
3.  **[Data Types](./03-data-types.md)**: BSON types, ObjectIds, and Decimals.
4.  **[Schema Validation](./04-schema-validation.md)**: `$jsonSchema` and app-layer validation.
5.  **[CRUD Fundamentals](./05-crud-fundamentals.md)**: Basic Insert, Read, Update, and Delete.
6.  **[Comparison & Logical Operators](./06-comparison-logical-operators.md)**: `$gt`, `$lt`, `$and`, `$or` logic.

### Phase II: Advanced Querying
7.  **[Evaluation Operators](./07-evaluation-operators.md)**: `$regex`, `$expr`, and Text Search.
8.  **[Type & Element Operators](./08-type-operators.md)**: `$type` and `$exists`.
9.  **[Arithmetic Operators](./09-arithmetic-operators.md)**: Mathematical precision in queries.
10. **[String Operators](./10-string-operators.md)**: Manipulating text data.
11. **[Date Operators](./11-date-operators.md)**: Time-series analysis.
12. **[Array Mastery](./12-array-operators.md)**: Handling nested lists.
13. **[Conditional Logic](./13-conditional-operators.md)**: `$cond` and `$switch`.

### Phase III: Engineering & Modeling
14. **[Update Operations in Depth](./14-update-operations-depth.md)**: Atomic increments and array updates.
15. **[Write Concerns & Atomicity](./15-write-concerns-atomicity.md)**: Journaling and Transactions.
16. **[Data Modeling & Relationships](./16-data-modeling-relationships.md)**: 1:1, 1:N, and Referencing logic.
17. **[Cursor Mastery & Pagination](./17-cursor-mastery.md)**: Sorting, Skipping, and Pointers.

### Phase IV: Optimization & Advanced Features
18. **[Indexes & Optimization](./18-indexes-optimization.md)**: Compound, TTL, and Partial indexing.
19. **[Geospatial Mastery](./19-geospatial-mastery.md)**: Location-based queries.
20. **[Capped Collections](./20-capped-collections.md)**: Circular buffer logging.
21. **[Backup & Recovery](./21-backup-restore.md)**: Safety and restoration.

### Phase V: Security & Enterprise
22. **[Security & Roles](./22-security-basics.md)**: User creation and RBAC.
23. **[LDAP & Kerberos](./23-ldap-kerberos.md)**: Enterprise authentication.
24. **[Queryable Encryption](./24-queryable-encryption.md)**: v8.0 Zero-Trust implementation.

---

## 📂 Aggregation Mastery (Sub-Series)
Check the dedicated subdirectory for the complete Aggregation pipeline guide:
1.  **[Pipeline Basics](./aggregation/01-pipeline-basics.md)**
2.  **[Bucketing Operators](./aggregation/02-bucket-operators.md)**
3.  **[Field Manipulation](./aggregation/03-addFields-unwind.md)**
4.  **[Output & Union](./aggregation/04-out-merge-unionWith.md)**
5.  **[Multi-Facet & Data Fill](./aggregation/05-facet-fill.md)**
6.  **[Aggregation Masterclass](./aggregation/06-aggregation-masterclass.md)**
---

## 💡 Topic-Wise Interview Prep

### Q1: What is a Document Database and how is it different from a Relational Database?
**Answer:** A Document Database (like MongoDB) stores data in flexible, JSON-like documents rather than fixed tables and rows. The main difference is the **Schema Flexibility**—you can add new fields to a document without affecting other documents in the same collection.

### Q2: What are some use cases where MongoDB is preferred over MySQL?
**Answer:** MongoDB is preferred for:
1. **Unstructured Data:** Like product catalogs or social media posts where attributes vary.
2. **Rapid Development:** When the schema is still evolving.
3. **High Scalability:** When you need to handle massive volumes of data via horizontal sharding.

---

**Next Step:** [Installation & Configuration](./02-installation-config.md) →
