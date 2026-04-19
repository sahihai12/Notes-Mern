---
id: unions-intersections
title: Unions & Intersections
---

# Unions & Intersections

> These operators allow you to combine existing types to create complex, flexible data structures—perfect for handling the dynamic nature of a MERN application.

## 1. Union Types (|)
The **OR** operator. A value can be one of several types.

```typescript
let id: string | number;
id = "usr_123"; // Valid
id = 456;      // Valid
```

**Real Scenario:** React State for a user that hasn't loaded yet.
```typescript
const [user, setUser] = useState<User | null>(null);
```

## 2. Intersection Types (&)
The **AND** operator. A value must combine all properties of the intersected types.

```typescript
interface HasName { name: string }
interface HasAge  { age: number }

type Person = HasName & HasAge;

const arjun: Person = {
  name: "Arjun",
  age: 24
};
```

## 3. Intersection in MERN (Express Example)
Combining your base request type with a user object added by an authentication middleware.

```typescript
type AuthenticatedRequest = Request & {
  user: {
    id: string;
    role: string;
  }
};
```

---

## Interview Prep
**Q1: What happens if you intersect two types that have same-named properties with different types?**
**Answer:** It results in the type `never`. You cannot have a value that is simultaneously a `string` and a `number`.

**Q2: How do you handle union types in a function when you need to access properties specific to one type?**
**Answer:** You use **Type Narrowing** (e.g., `typeof` or `instanceof`) to verify which type you are currently working with.

---

**Next Step:** [Type Narrowing & Guards](./05-type-narrowing.md)
