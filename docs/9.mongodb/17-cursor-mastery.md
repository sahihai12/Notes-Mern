---
id: cursor-mastery-17
title: Cursor Mastery & Pagination
---

# Cursor Mastery & Pagination

> When you run a `find()` query, MongoDB doesn't return all documents at once. Instead, it returns a **Cursor**, which is a pointer to the result set.

## 1. What is a Cursor?
- **Concept:** A cursor allows you to iterate through results without loading the entire dataset into RAM at once.
- **Methods:**
    - `hasNext()`: Returns true if there are more documents.
    - `next()`: Returns the next document.
    - `forEach()`: Iterates through all documents.

## 2. Sorting & Limit
- **.sort()**: Orders the documents (1 for Ascending, -1 for Descending).
- **.limit()**: Restricts the number of documents returned.
```javascript
db.users.find().sort({ age: -1 }).limit(10)
```

## 3. Pagination (Skip & Limit)
Pagination allows users to view data in "pages".
- **Page 1:** `.limit(10)`
- **Page 2:** `.skip(10).limit(10)`
- **Page 3:** `.skip(20).limit(10)`

---

## Performance Tip: The Cost of Skip
| Method | Performance Impact |
| :--- | :--- |
| **.limit()** | **High efficiency**; stops searching once limit is met. |
| **.skip()** | **Low efficiency**; MongoDB must still scan through the "skipped" items to find the starting point. |
| **Cursor-based** | **Best Practice**; filter by the `_id` of the last item on the previous page instead of using `.skip()`. |

---

## Interview Prep
**Q1: Why is large `.skip()` values avoided in production?**
**Answer:** Because `.skip(10000)` requires MongoDB to physically walk through ten thousand documents before returning the first result, which consumes CPU and I/O. For deep pagination, it's better to use "Range-based" pagination (filtering by `_id > lastSeenId`).

**Q2: What happens to a cursor if the underlying data changes during iteration?**
**Answer:** This is known as the "Halloween Problem." A cursor might return the same document twice if an update moves that document further down the index. MongoDB uses **Snapshot Isolation** in transactions to prevent this.
---

**[← Previous Step](./16-data-modeling-relationships.md)** | **[Next Step: (Continues)](./18-indexes-optimization.md) →**
