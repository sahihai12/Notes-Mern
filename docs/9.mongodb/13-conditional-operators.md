---
id: conditional-operators-13
title: Conditional Logic
---

# Conditional Logic

> Conditional operators allow you to add "If-Then-Else" logic directly into your database transformations, categorizing data on the fly.

## primary Logic Operators
These allow for branching logic inside your aggregation pipelines.

    a. $cond
        - The standard "If-Else" operator.
        - **Logic:** `{ if: &lt;condition&gt;, then: <result>, else: <result> }`.
        ```javascript
        status: {
          $cond: { if: { $gte: ["$score", 40] }, then: "Pass", else: "Fail" }
        }
        ```

    b. $switch
        - Used for **multiple conditions** to avoid messy nesting of `$cond`.
        - **Use Case:** Implementing complex grading systems (A, B, C, F).
        ```javascript
        grade: {
          $switch: {
            branches: [
              { case: { $gte: ["$score", 90] }, then: "A" },
              { case: { $gte: ["$score", 80] }, then: "B" }
            ],
            default: "F"
          }
        }
        ```

    c. $ifNull
        - Provides a "fallback" value if a field is `null` or non-existent.
        ```javascript
        middleName: { $ifNull: ["$middle_name", "N/A"] }
        ```

## Comparison Summary
| Feature | Operator | Use Case |
| :--- | :--- | :--- |
| **Simple If-Else** | `$cond` | Binary flags (Pass/Fail). |
| **Multiple Cases** | `$switch` | Complex categorization. |
| **Default Value** | `$ifNull` | Data sanitization. |

---

## Interview Prep
**Q1: What is the benefit of `$switch` over nested `$cond` operators?**
**Answer:** `$switch` is much more readable and easier to maintain when dealing with three or more conditions. Nested `$cond` operators can quickly become a "Pyramid of Doom" that is hard to debug.

**Q2: How do you handle missing fields in a report without breaking the pipeline?**
**Answer:** You can use `$ifNull` to provide a default value (like `0` or `"Unknown"`) for any field that might be missing or null in the document.
---

**[← Previous Step](./12-array-operators.md)** | **[Next Step: (Continues)](./14-update-operations-depth.md) →**
