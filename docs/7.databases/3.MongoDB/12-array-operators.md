---
id: array-operators-12
title: Array Mastery
---

# Array Mastery

> Arrays are a core part of the document model. Mastering array operators is critical for working with nested lists like "Tags," "Grades," or "Order Items."

## Primary Array Operators
These operators allow you to query and manipulate nested lists efficiently.

    a. $size
        - Matches documents where an array has exactly the specified number of elements.
        - **Note:** Exact match only.
        ```javascript
        { subjects: { $size: 5 } }
        ```

    b. $elemMatch
        - Ensures that at least one array element satisfies **all** the criteria.
        - **Use Case:** Finding a specific nested object (e.g., Math Grade A).
        ```javascript
        { results: { $elemMatch: { subject: "Math", grade: "A" } } }
        ```

    c. $push / $addToSet
        - `$push`: Appends an item to an array (allows duplicates).
        - `$addToSet`: Appends an item only if it doesn't already exist (unique only).
        ```javascript
        { $addToSet: { tags: "Urgent" } }
        ```

    d. $slice (Projection)
        - Limits the number of array elements returned to the application.
        ```javascript
        { $project: { comments: { $slice: -3 } } }
        ```

    e. $pop / $pull
        - `$pop`: Removes the first (-1) or last (1) element.
        - `$pull`: Removes all elements matching a specific condition.
        ```javascript
        { $pull: { scores: { $lt: 40 } } }
        ```

## Summary Table
| Goal | Operator | Implementation Example |
| :--- | :--- | :--- |
| **Add Unique** | `$addToSet` | `{ $addToSet: { tags: "New" } }` |
| **Filtered Search** | `$elemMatch` | `{ list: { $elemMatch: { ... } } }` |
| **Get Last N** | `$slice` | `{ field: { $slice: -5 } }` |

---

## Interview Prep
**Q1: What is the difference between querying `tags: "A"` and `tags: ["A"]`?**
**Answer:** The first query (`tags: "A"`) matches if "A" is **one of the elements** in the tags array. The second query (`tags: ["A"]`) matches only if the array **is exactly** `["A"]` and contains nothing else.

**Q2: When should you use `$elemMatch`?**
**Answer:** You should use `$elemMatch` when you need to match multiple conditions against a **single nested object** within an array. Without it, MongoDB might incorrectly match a document where one object satisfies the first condition and a different object satisfies the second.
---

**[← Previous Step](./11-date-operators.md)** | **[Next Step: (Continues)](./13-conditional-operators.md) →**
