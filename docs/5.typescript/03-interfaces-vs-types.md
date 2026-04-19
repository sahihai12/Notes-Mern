---
id: interfaces-vs-types
title: Interfaces vs Type Aliases
---

# Interfaces vs Type Aliases

> One of the most common interview questions: "Should I use `interface` or `type`?" The short answer: It's 2024, they are mostly the same, but with subtle differences.

## 1. Interface: The Object Specialist
Interfaces are primarily used to define the shape of an object or a class implementation.

```typescript
interface User {
  name: string;
  age: number;
}

// Can be extended via 'extends'
interface Employee extends User {
  salary: number;
}
```

## 2. Type Alias: The Versatile All-Rounder
Type aliases can represent anything: objects, primitives, unions, or intersections.

```typescript
type ID = string | number; // Union
type User = {
  name: string;
  age: number;
};

// Can be extended via '&' (Intersection)
type Employee = User & { salary: number };
```

## 3. The Key Differences
| Feature | Interface | Type Alias |
| :--- | :--- | :--- |
| **Declaration Merging** | Yes (Can define it twice, they merge). | No (Will throw an error). |
| **Unions/Primitives** | No. | Yes. |
| **Extensibility** | `extends` (Clear syntax). | `&` (Intersection). |

## 4. Real-World Decision Rule
- Use **Interface** for React component Props or Class models (easier for others to extend).
- Use **Type** for complex logic, Unions (like `Status = 'active' | 'inactive'`), or when you need primitives.

---

## Interview Prep
**Q1: What is Declaration Merging in Interfaces?**
**Answer:** If you define two interfaces with the same name, TypeScript automatically merges them into one. This is very useful for adding types to third-party libraries. Type aliases cannot do this.

**Q2: Can an interface extend a type?**
**Answer:** Yes, an interface can extend a type alias if the type alias defines an object shape.

---

**Next Step:** [Unions & Intersections](./04-unions-intersections.md)
