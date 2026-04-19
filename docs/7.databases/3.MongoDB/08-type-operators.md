---
id: type-operators-08
title: Type & Element Operators
---

# Type & Element Operators

> These operators are essential for querying schema-less data where fields might have different types or be entirely missing.

## Core Core Operators
These help you handle the "Flexible" nature of document databases.

    a. $exists
        - Selects documents that contain the field, even if the value is `null`.
        - **Logic:** `{ field: { $exists: &lt;boolean&gt; } }`.
        ```javascript
        { guardian_phone: { $exists: false } }
        ```

    b. $type
        - Selects documents where the value of a field matches a specific BSON type.
        - **Logic:** `{ field: { $type: &lt;string | number | array&gt; } }`.
        ```javascript
        { score: { $type: "string" } }
        ```

    c. Searching Multiple Types
        - You can pass an array of type names to find any match.
        ```javascript
        { zip_code: { $type: ["string", "int"] } }
        ```

## Summary Table
| Operator | Use Case | Implementation Example |
| :--- | :--- | :--- |
| **`$exists: true`** | Finding documents with a specific key. | `{ email: { $exists: true } }` |
| **`$exists: false`** | Finding documents missing a key. | `{ discount: { $exists: false } }` |
| **`$type: "array"`** | Finding fields containing lists. | `{ tags: { $type: "array" } }` |
| **`$type: "number"`** | Finding any numeric type. | `{ price: { $type: "number" } }` |

---

## Interview Prep
**Q1: How do you find fields that exist but carry no data?**
**Answer:** You can combine `$exists` and `$type` to find these records. For example: `{ field: { $exists: true, $type: "null" } }` finds fields that were explicitly set to null.

**Q2: What is the performance impact of using `$type`?**
**Answer:** If the field is indexed, `$type` can use that index efficiently to narrow down documents. However, it's always better to enforce schema consistency to avoid the need for type-checking in production.
---

**[← Previous Step](./07-evaluation-operators.md)** | **[Next Step: (Continues)](./09-arithmetic-operators.md) →**
