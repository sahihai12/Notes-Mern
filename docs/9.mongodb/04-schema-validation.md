---
id: schema-validation-04
title: Schema Validation
---

# Schema Validation

> Ensuring data quality is critical for production systems. MongoDB supports schema validation at the database level, which can be combined with application-layer checks.

## Database Level: $jsonSchema
MongoDB allows you to enforce a schema at the database level using `$jsonSchema`. This ensures that even direct shell updates follow your data rules.

    a. Implementation
        - Defined when creating a collection or via `collMod`.
        - Prevents "Dirty Data" from being inserted.
        
    b. Example: Student Collection
        ```javascript
        db.createCollection("students", {
          validator: {
            $jsonSchema: {
              bsonType: "object",
              required: ["name", "email", "age"],
              properties: {
                name: { bsonType: "string" },
                email: { bsonType: "string", pattern: "^.+@.+$" },
                age: { bsonType: "int", minimum: 18, maximum: 60 }
              }
            }
          }
        });
        ```

## Application Level Validation
In Node.js, we validate data before it even reaches the database for faster feedback and better developer experience.

    a. Zod (TypeScript-First)
        - Provides schema declaration and type safety in one go.
        ```typescript
        import { z } from "zod";

        const StudentSchema = z.object({
          name: z.string().min(2),
          email: z.string().email(),
          age: z.number().int().min(18).max(60),
        });

        const result = StudentSchema.safeParse(req.body);
        ```

    b. DTOs with Class-Validator
        - Used frequently in NestJS or structured Express apps.
        ```typescript
        import { IsString, IsEmail, IsInt, Min, Max } from 'class-validator';

        export class CreateStudentDto {
          @IsString() name: string;
          @IsEmail() email: string;
          @IsInt() @Min(18) @Max(60) age: number;
        }
        ```

## Comparison Table
| Level | Tools | Pros | Cons |
| :--- | :--- | :--- | :--- |
| **Database** | `$jsonSchema` | Guaranteed integrity regardless of source. | Harder to update; generic errors. |
| **Application** | Zod, DTOs | Best Developer Experience (DX). | Doesn't protect against direct scripts. |

---

## Interview Prep
**Q1: What are the two main ways to validate data in a MERN stack application?**
**Answer:** The two ways are Database Validation (using `$jsonSchema`) and Application Validation (using libraries like Zod or Joi).

**Q2: When would you choose $jsonSchema over application-level validation?**
**Answer:** You should use `$jsonSchema` when you have multiple different applications accessing the same database and you want to ensure a single "Source of Truth" for data integrity.
---

**[← Previous Step](./03-data-types.md)** | **[Next Step: (Continues)](./05-crud-fundamentals.md) →**
