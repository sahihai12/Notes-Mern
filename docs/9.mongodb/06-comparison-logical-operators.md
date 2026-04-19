---
id: comparison-logical-operators-06
title: Comparison & Logical Operators
---

# Comparison & Logical Operators

> These operators are the building blocks of precise querying. They allow you to filter data based on numeric ranges and complex logical rules.

## 1. Comparison Operators
Used to compare the value of a field with a specified value.

    a. $gt (Greater Than) & $gte (Greater Than or Equal)
        ```javascript
        { price: { $gt: 500 } }
        ```
    b. $lt (Less Than) & $lte (Less Than or Equal)
        ```javascript
        { age: { $lt: 18 } }
        ```
    c. $in (In Array)
        - Matches any value that exists in the specified array.
        ```javascript
        { status: { $in: ["Active", "Pending"] } }
        ```
    d. $nin (Not In Array)
        - Matches values that do NOT exist in the array.

## 2. Logical Operators
Used to combine multiple query conditions together.

    a. $and
        - Joins query clauses with a logical AND.
        ```javascript
        { $and: [{ category: "Electronics" }, { price: { $gt: 100 } }] }
        ```
    b. $or
        - Joins query clauses with a logical OR.
        ```javascript
        { $or: [{ status: "A" }, { qty: { $lt: 30 } }] }
        ```
    c. $not
        - Inverts the effect of a query expression.
        ```javascript
        { price: { $not: { $gt: 100 } } }
        ```
    d. $nor
        - Joins clauses with a logical NOR (returns docs that fail all conditions).

---

## Grouping Summary
| Logic | Operator | Implementation |
| :--- | :--- | :--- |
| **Greater than** | `$gt` | `{ field: { $gt: val } }` |
| **Match List** | `$in` | `{ field: { $in: [...] } }` |
| **Either Match** | `$or` | `{ $or: [ {c1}, {c2} ] }` |

---

## Interview Prep
**Q1: What is the difference between `$in` and `$or`?**
**Answer:** `$in` is used to compare a **single field** against multiple possible values. `$or` is used to combine **multiple different fields** or conditions (e.g., "Find docs where name is X OR age is Y").

**Q2: Implicit AND vs Explicit `$and`—When to use which?**
**Answer:** MongoDB uses an implicit AND for multiple comma-separated fields `{ a: 1, b: 2 }`. You only need the explicit `$and` operator when you have multiple conditions on the same field, such as `{ $and: [ { price: { $gt: 10 } }, { price: { $lt: 20 } } ] }`.
---

**[← Previous Step](./05-crud-fundamentals.md)** | **[Next Step: (Continues)](./07-evaluation-operators.md) →**
