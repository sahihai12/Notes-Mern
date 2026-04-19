---
id: evaluation-operators-07
title: Evaluation Operators
---

# Evaluation Operators

> Evaluation operators allow you to evaluate complex logic or regex against documents. They are powerful but must be used carefully to avoid performance issues.

## Primary Operators
These operators allow for advanced matching logic beyond simple equality.

    a. $regex
        - Matches string fields to a specific pattern.
        - **Note:** Only use `^` (prefix search) to ensure index usage.
        ```javascript
        { name: { $regex: /^Arj/ } }
        ```

    b. $expr
        - Allows the use of aggregation expressions within a regular query.
        - **Use Case:** Comparing two different fields in the exact same document.
        ```javascript
        { $expr: { $gt: ["$spent", "$budget"] } }
        ```

    c. $mod
        - Matches numbers based on the remainder of a division (Modulo).
        - **Use Case:** Finding even/odd IDs or batching data.
        ```javascript
        { student_id: { $mod: [2, 0] } }
        ```

    d. $jsonSchema
        - Validates documents against a specific JSON Schema structure.
        ```javascript
        { $jsonSchema: { required: ["email"] } }
        ```

    e. $text
        - Performs a specialized search on fields indexed with a "text" index.
        ```javascript
        { $text: { $search: "database" } }
        ```

## Summary Table
| Operator | Description | Implementation Example |
| :--- | :--- | :--- |
| **`$regex`** | Pattern matching strings. | `{ field: { $regex: /pattern/ } }` |
| **`$expr`** | Internal field comparisons. | `{ $expr: { $gt: ["$a", "$b"] } }` |
| **`$mod`** | Remainder matching. | `{ age: { $mod: [2, 1] } }` |

---

## Interview Prep
**Q1: Why is the `$where` operator considered dangerous?**
**Answer:** `$where` allows JavaScript strings but kills performance as it cannot use indexes and starts a JS engine for every single document. Always use `$expr` instead.

**Q2: How do you optimize a `$regex` query for production?**
**Answer:** Always use a prefix search (`^`). For example, `/^abc/` is index-friendly, while `/abc/` causes a full collection scan.
---

**[← Previous Step](./06-comparison-logical-operators.md)** | **[Next Step: (Continues)](./08-type-operators.md) →**
