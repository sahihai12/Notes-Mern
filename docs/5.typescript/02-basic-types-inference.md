---
id: basic-types-inference
title: Basic Types & Inference
---

# Basic Types & Inference

> TypeScript's greatest strength is its ability to understand your code without you explicitly telling it everything. This is called Type Inference.

## 1. The Primitives
These are the building blocks of any TypeScript application.

```typescript
let username: string = "Arjun";
let age: number = 24;
let isStudent: boolean = true;
let scores: number[] = [90, 85, 88]; // Array of numbers
```

## 2. Type Inference: The "Lazy" Developer's Best Friend
You don't always need to specify the type. TS is smart enough to guess it from the initial value.

```typescript
let city = "Mumbai"; // TS infers this as 'string'
// city = 10; // Error: Type 'number' is not assignable to type 'string'
```

**Best Practice:** Only explicitly type when TS cannot infer it (like empty arrays or function parameters).

## 3. The Object Model
Typing objects ensures you don't access properties that don't exist.

```typescript
const user: { name: string; age: number } = {
  name: "Aditi",
  age: 22
};
```

## 4. Special Types: Tuple & Enum
- **Tuple:** Fixed-length array with fixed types at each position.
  ```typescript
  let coordinate: [number, number] = [12.5, 77.3];
  ```
- **Enum:** A way to define named constants.
  ```typescript
  enum Status { Active, Inactive, Pending }
  let userStatus: Status = Status.Active;
  ```

---

## Interview Prep
**Q1: What is the difference between explicit typing and type inference?**
**Answer:** Explicit typing is when you manually define the type (e.g., `: string`). Type inference is when the compiler automatically determines the type based on the assigned value. Modern TS best practice is to rely on inference for local variables to keep code clean.

**Q2: When should you use a Tuple over a regular Array?**
**Answer:** Use a Tuple when you know exactly how many elements the collection should have and what their types are at specific positions (e.g., `[latitude, longitude]`).

---

**Next Step:** [Interfaces vs Type Aliases](./03-interfaces-vs-types.md)
