---
id: generics-mastery
title: Generics Mastery
---

# Generics Mastery

> Generics are the "Parameters for Types". They allow you to build components and functions that work with multiple types without sacrificing safety.

## 1. Why do we need Generics?
Imagine an API wrapper. You want it to return a payload, but the payload structure changes depending on the endpoint.

**Without Generics (Bad):** You'd use `any` and lose all safety.
**With Generics (Good):** You define a placeholder `<T>`.

```typescript
interface ApiResponse<T> {
  data: T;
  status: number;
  message: string;
}

const userRes: ApiResponse<User> = { /* ... */ };
const postRes: ApiResponse<Post> = { /* ... */ };
```

## 2. Generic Functions
The type is determined when the function is called.

```typescript
function getFirstElement<T>(arr: T[]): T {
  return arr[0];
}

const firstNum = getFirstElement([1, 2, 3]); // Type is 'number'
const firstStr = getFirstElement(["a", "b"]); // Type is 'string'
```

## 3. Generic Constraints (extends)
You can limit what `<T>` can be.

```typescript
interface Lengthy { length: number }

function logLength<T extends Lengthy>(item: T) {
  console.log(item.length);
}

logLength("Hello"); // Valid
logLength([1, 2]);  // Valid
// logLength(5);    // Error: number doesn't have 'length'
```

## 4. Generics in React (MERN Case)
Typing a reusable data-fetching hook.

```typescript
function useFetch<T>(url: string) {
  const [data, setData] = useState<T | null>(null);
  // ... fetch logic
  return { data };
}
```

---

## Interview Prep
**Q1: What is the main benefit of using Generics over the `any` type?**
**Answer:** Generics provide meaningful type safety. While `any` tells TS to stop checking, Generics maintain the relationship between input and output types, ensuring that if you pass a `User`, you get back a `User` (and its properties).

**Q2: How do you add more than one generic parameter?**
**Answer:** You can separate them with commas, e.g., `function convert<T, U>(input: T): U { ... }`.

---

**Next Step:** [Utility Types](./07-utility-types.md)
