---
id: utility-types
title: Utility Types
---

# Utility Types

> TypeScript provides several built-in global types to facilitate common type transformations. These are essential for keeping your MERN codebase DRY (Don't Repeat Yourself).

## 1. Partial`<T>` & Required`<T>`
- **Partial:** Makes all properties of T optional. (Perfect for **Update** logic).
- **Required:** Makes all properties of T required.

```typescript
interface User { id: string; name: string; age?: number; }

const updateUser = (data: Partial<User>) => { /* ... */ };
updateUser({ name: "Arjun" }); // Valid!
```

## 2. Pick`<T, K>` & Omit`<T, K>`
- **Pick:** Select a subset of properties from T.
- **Omit:** Select all properties from T except for a few.

```typescript
type UserPreview = Pick<User, "id" | "name">;
type UserWithoutID = Omit<User, "id">;
```

## 3. Record`<K, T>`
Defines an object with keys of type K and values of type T.

```typescript
type UserCache = Record<string, User>;

const cache: UserCache = {
  "user_1": { id: "1", name: "Sahil" }
};
```

## 4. Exclude`<T, U>` & Extract`<T, U>`
Mainly used for Union types.
- **Exclude:** Removes types from T that are assignable to U.
- **Extract:** Keeps types from T that are assignable to U.

```typescript
type Status = "active" | "inactive" | "pending";
type ActiveStatus = Exclude<Status, "pending">; // 'active' | 'inactive'
```

---

## Interview Prep
**Q1: In an Express controller, which Utility type would you use for the `req.body` of a PATCH request?**
**Answer:** `Partial<T>`. Since a PATCH request usually only contains the fields being updated, making all fields optional is the correct approach.

**Q2: How do you make all fields in an interface immutable?**
**Answer:** Use the `Readonly<T>` utility type, e.g., `const config: Readonly<Config> = { ... }`.

---

**Next Step:** [TypeScript & React](./08-typescript-react.md)
