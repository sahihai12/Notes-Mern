---
id: type-narrowing
title: Type Narrowing & Guards
---

# Type Narrowing & Guards

> Having a union type like `string | number` is great, but how do you actually use it? You "narrow" the type down to a single possibility.

## 1. The `typeof` Guard (Primitives)
Used to check for basic JS types: `string`, `number`, `boolean`, `object`, etc.

```typescript
function printId(id: string | number) {
  if (typeof id === "string") {
    // In this block, TS knows 'id' is a string
    console.log(id.toUpperCase());
  } else {
    // In this block, TS knows 'id' is a number
    console.log(id.toFixed(2));
  }
}
```

## 2. The `instanceof` Guard (Classes)
Used to check if an object is an instance of a specific class. Helpful in MERN for error handling.

```typescript
try {
  // some code
} catch (err) {
  if (err instanceof Error) {
    console.log(err.message);
  }
}
```

## 3. Custom Type Guards (is operator)
Sometimes you need a more complex check. You can define a function that "proves" a type.

```typescript
function isUser(obj: any): obj is User {
  return "name" in obj && "email" in obj;
}

if (isUser(input)) {
  console.log(input.email); // Safe!
}
```

## 4. Truthiness & Equality Narrowing
TS also narrows based on logical checks.
```typescript
function debug(val: string | null) {
  if (!val) return; // Narrows: 'val' is definitely 'string' now
  console.log(val.trim());
}
```

---

## Interview Prep
**Q1: What is a "User-Defined Type Guard"?**
**Answer:** It's a function whose return type is a "type predicate" (e.g., `arg is TargetType`). If the function returns true, TypeScript narrows the type of the argument in that block.

**Q2: How does TypeScript handle narrowing for values that could be `null` or `undefined`?**
**Answer:** It uses "truthiness" checks. If you check `if (val)`, TypeScript automatically removes `null` and `undefined` from the type possibilities in the following block.

---

**Next Step:** [Generics Mastery](./06-generics-mastery.md)
