---
id: update-operations-depth-14
title: Update Operations in Depth
---

# Update Operations in Depth

> Beyond basic replacements, MongoDB provides atomic operators to modify specific fields, work with numeric increments, and manage nested arrays.

## 1. Field Update Operators

    a. $inc
        - Increments a field by a specified value (positive or negative).
        ```javascript
        db.products.updateOne({ _id: 1 }, { $inc: { stock: -1 } })
        ```
    b. $min / $max
        - Only updates the field if the specified value is less than ($min) or greater than ($max) the current value.
        ```javascript
        db.users.updateOne({ _id: 1 }, { $max: { high_score: 1200 } })
        ```
    c. $rename
        - Renames an existing field.
        ```javascript
        db.users.updateMany({}, { $rename: { "fname": "firstName" } })
        ```
    d. $unset
        - Deletes a specific field from a document.

## 2. Array Update Operators

    a. $push
        - Appends a value to an array.
    b. $pop
        - Removes the first (-1) or last (1) element from an array.
    c. $pull
        - Removes all array elements that match a specific criteria.
    d. $addToSet
        - Adds a value to an array **only if it does not already exist** (prevents duplicates).

## 3. The "Upsert" Option
- `upsert: true`: If no document matches the filter, MongoDB **creates** a new document using the filter and the update operators.
```javascript
db.logs.updateOne({ date: "2024-04-19" }, { $inc: { visits: 1 } }, { upsert: true })
```

---

## Interview Prep
**Q1: What is the benefit of using `$inc` instead of reading, modifying, and saving a document?**
**Answer:** `$inc` is an **atomic operation**. It ensures that if two users update the stock simultaneously, both increments are counted correctly. Reading and writing manually could lead to "Race Conditions."

**Q2: When should you use `$addToSet` instead of `$push`?**
**Answer:** Use `$addToSet` when you want to treat an array like a **Set**—ensuring every item in the list is unique (e.g., adding user interest tags).
---

**[← Previous Step](./13-conditional-operators.md)** | **[Next Step: (Continues)](./15-write-concerns-atomicity.md) →**
