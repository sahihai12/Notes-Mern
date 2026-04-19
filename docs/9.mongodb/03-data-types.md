---
id: data-types-03
title: Data Types
---

# Data Types

> Understanding how data is stored (BSON types) is essential for efficient database design. MongoDB uses BSON (Binary JSON), which supports more types than standard JSON.

## BSON Data Types
BSON (Binary JSON) extends the JSON model to provide additional data types and efficiency.

    a. String
        - UTF-8 encoded text.
        ```json
        { "name": "Sahil" }
        ```

    b. Integer (Int32 & Long)
        - `NumberInt(25)` for 32-bit integers.
        - `NumberLong("9223372036854775807")` for 64-bit integers.
        ```json
        { "age": NumberInt(25) }
        ```

    c. Double
        - 64-bit floating point numbers.
        ```json
        { "score": 95.5 }
        ```

    d. Decimal128
        - High-precision decimals. 
        - **Best for Financial/Money data** to avoid rounding errors.
        ```json
        { "balance": NumberDecimal("125.50") }
        ```

    e. Date
        - 64-bit integer representing milliseconds since Unix epoch.
        ```json
        { "createdAt": ISODate("2024-04-19T13:45:00Z") }
        ```

    f. ObjectId
        - Small, unique, and fast-to-generate 12-byte identifier.
        - Contains timestamp, machine ID, process ID, and counter.
        ```json
        { "_id": ObjectId("65f1...") }
        ```

    g. Array
        - Ordered lists of values.
        ```json
        { "tags": ["Math", "Coding"] }
        ```

    h. Object (Embedded Document)
        - Nested documents.
        ```json
        { "address": { "city": "Mumbai" } }
        ```

## Summary Table
| Type | Use Case | Implementation |
| :--- | :--- | :--- |
| **Decimal128** | Currency/Money. | `NumberDecimal("10.50")` |
| **ObjectId** | Primary Keys. | `ObjectId()` |
| **Int32** | Small numbers. | `NumberInt(25)` |

---

## Interview Prep
**Q1: Why should we use Decimal128 for financial data instead of Double?**
**Answer:** Standard Doubles can suffer from floating-point rounding errors (e.g., 0.1 + 0.2 != 0.3). Decimal128 provides 128-bit decimal precision, making it safe for currency calculations.

**Q2: What are the components of an ObjectId?**
**Answer:** An ObjectId is a 12-byte value consisting of a 4-byte timestamp (seconds since epoch), a 5-byte random value unique to the machine and process, and a 3-byte incrementing counter.
---

**[← Previous Step](./02-installation-config.md)** | **[Next Step: (Continues)](./04-schema-validation.md) →**
