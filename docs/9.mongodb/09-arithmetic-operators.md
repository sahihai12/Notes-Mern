---
id: arithmetic-operators-09
title: Arithmetic Operators
---

# Arithmetic Operators

> Precision math is critical for databases handling financial or inventory data. These operators allow you to perform calculations directly on the server.

## core Math Operators
MongoDB provides a full set of operators to perform arithmetic during aggregation.

    a. $add
        - Adds numbers or dates together.
        ```javascript
        { $add: ["$price", "$tax"] }
        ```

    b. $subtract
        - Subtracts one value from another.
        ```javascript
        { $subtract: ["$total", "$discount"] }
        ```

    c. $multiply
        - Multiplies numbers together.
        ```javascript
        { $multiply: ["$price", "$quantity"] }
        ```

    d. $divide
        - Divides one number by another.
        ```javascript
        { $divide: ["$total_marks", "$subjects_count"] }
        ```

    e. $round
        - Rounds a number to a specific decimal place.
        ```javascript
        { $round: ["$balance", 2] }
        ```

## Summary Table
| Operator | Function | Implementation Example |
| :--- | :--- | :--- |
| **`$abs`** | Absolute value. | `{ $abs: -5 } -> 5` |
| **`$ceil`** | Smallest integer >= value. | `{ $ceil: 7.1 } -> 8` |
| **`$floor`** | Largest integer &le; value. | `{ $floor: 7.9 } -> 7` |

---

## Interview Prep
**Q1: Why should you perform mathematical calculations in the database instead of the application?**
**Answer:** Performing math in the database (Aggregation) reduces network payload by sending only the final result. It also ensures data consistency and can leverage server-side precision (like Decimal128).

**Q2: What happens when you use `$add` with a Date object?**
**Answer:** Adding a number to a Date in MongoDB adds that number of **milliseconds** to the date.
---

**[← Previous Step](./08-type-operators.md)** | **[Next Step: (Continues)](./10-string-operators.md) →**
