---
id: date-operators-11
title: Date Operators
---

# Date Operators

> Time-series analysis and date manipulation are core requirements for modern APIs. MongoDB provides powerful operators to extract components or calculate durations.

## core Date Operators
MongoDB stores dates as 64-bit integers. These operators help you "unpack" that data.

    a. $dateToString
        - Converts a date object into a readable string format.
        - **Use Case:** Grouping data by "YYYY-MM" for monthly reports.
        ```javascript
        { $dateToString: { format: "%Y-%m-%d", date: "$timestamp" } }
        ```

    b. $dateDiff
        - Calculates the duration between two dates in a specific unit (years, days, etc.).
        - **Use Case:** Calculating a user's age or subscription tenure.
        ```javascript
        { $dateDiff: { startDate: "$dob", endDate: "$$NOW", unit: "year" } }
        ```

    c. $year / $month / $dayOfMonth
        - Extracts the specific numerical part of a date.
        ```javascript
        { $month: "$createdAt" } // Returns 1-12
        ```

    d. $dateFromString
        - Converts a string representation of a date back into a Date object.
        ```javascript
        { $dateFromString: { dateString: "2024-12-25" } }
        ```

## ISODate Format Reference
Understanding how dates look in BSON is essential for correct filtering.

| Format Example | Timezone / Offset |
| :--- | :--- |
| `ISODate("...T18:30:00Z")` | **UTC** (Coordinated Universal Time) |
| `ISODate("...T18:30:00+05:30")` | **IST** (Indian Standard Time) |

---

## Interview Prep
**Q1: What is the purpose of the `$$NOW` variable in aggregation?**
**Answer:** `$$NOW` provides the current system time at the start of the aggregation pipeline. This ensures that every document processed in that batch uses the exact same "Current Time" for calculations.

**Q2: How do you find documents created on a specific day of the week?**
**Answer:** You can use the `$dayOfWeek` operator, which returns a number from 1 (Sunday) to 7 (Saturday).
---

**[← Previous Step](./10-string-operators.md)** | **[Next Step: (Continues)](./12-array-operators.md) →**
