---
id: string-operators-10
title: String Operators
---

# String Operators

> String operators allow for robust manipulation and cleaning of textual data during the aggregation phase.

## core String Operators
These operators provide functionality similar to standard JavaScript string methods.

    a. $concat
        - Concatenates multiple strings into one.
        ```javascript
        { $concat: ["$firstName", " ", "$lastName"] }
        ```

    b. $toUpper / $toLower
        - Converts a string to all uppercase or lowercase letters.
        ```javascript
        { $toLower: "$email" }
        ```

    c. $substrCP
        - Extracts a substring based on Unicode code point (CP) positions.
        - **Note:** Always use the `CP` version to support multi-byte characters (Emojis).
        ```javascript
        { $substrCP: ["$description", 0, 100] }
        ```

    d. $trim
        - Removes whitespace from the start and end of a string.
        ```javascript
        { $trim: { input: "$userName" } }
        ```

    e. $split
        - Splits a string into an array of substrings based on a delimiter.
        ```javascript
        { $split: ["$email", "@"] }
        ```

## Summary Table
| Operator | Function | Implementation Example |
| :--- | :--- | :--- |
| **`$strLenCP`** | Gets character count. | `{ $strLenCP: "$name" }` |
| **`$indexOfCP`** | Finds first match position. | `{ $indexOfCP: ["$email", "@"] }` |
| **`$replaceAll`** | Replaces all occurrences. | `{ $replaceAll: { input: "$s", find: ".", replacement: "-" } }` |

---

## Interview Prep
**Q1: What is the difference between `$substr` and `$substrCP`?**
**Answer:** `$substr` counts bytes, which can "cut" multi-byte Unicode characters (like Emojis) in half, leading to corruption. `$substrCP` counts code points, which correctly handles Unicode. Always use the `CP` version in production.

**Q2: How do you extract the domain part of an email in MongoDB?**
**Answer:** You can use `$split` to divide the email by the `@` symbol, and then use `$arrayElemAt` to get the second part (index 1).
---

**[← Previous Step](./09-arithmetic-operators.md)** | **[Next Step: (Continues)](./11-date-operators.md) →**
