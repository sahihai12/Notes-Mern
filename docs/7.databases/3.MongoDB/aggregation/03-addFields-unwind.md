---
id: addFields-unwind
title: Field Manipulation
---

# Field Manipulation

> These operators allow you to reshape documents mid-transformation, handling arrays and injecting computed data.

## core Manipulation Stages

    a. $addFields
        - Injects new fields into documents without removing existing ones.
        ```javascript
        { $addFields: { totalPrice: { $add: ["$price", "$tax"] } } }
        ```

    b. $unwind
        - Flattens an array field, creating a separate document for each array element.
        - **Use Case:** Processing individual items in a student's `subjects` list.
        ```javascript
        { $unwind: "$subjects" }
        ```

    c. $replaceRoot
        - Replaces the entire top-level document with a sub-document.
        - **Logic:** Promoting a nested object to be the new root.
        ```javascript
        { $replaceRoot: { newRoot: "$profileDetails" } }
        ```

## Comparison Summary
| Stage | Logic | Best For |
| :--- | :--- | :--- |
| **`$addFields`** | Merge new data. | Calculated fields. |
| **`$unwind`** | Deconstruct arrays. | Normalizing list data. |
| **`$replaceRoot`** | Schema promotion. | Deeply nested objects. |

---

## Interview Prep
**Q1: What is the difference between `$project` and `$addFields`?**
**Answer:** `$project` requires you to explicitly list every field you want to keep; anything not listed is removed. `$addFields` keeps all original fields and only adds or modifies the ones you specify.

**Q2: In what scenario would you use `preserveNullAndEmptyArrays` with `$unwind`?**
**Answer:** By default, `$unwind` removes documents where the array is empty or null. You use `preserveNullAndEmptyArrays: true` if you want to keep the parent document in the pipeline even if it has no items in that array.
---

**[← Previous Step](./02-bucket-operators.md)** | **[Next Step: (Continues)](./04-out-merge-unionWith.md) →**
