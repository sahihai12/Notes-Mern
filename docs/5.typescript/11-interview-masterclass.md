---
id: interview-masterclass
title: Interview Masterclass
---

# Interview Masterclass

> This final module covers the "Hard Parts" of TypeScript—the topics that separate a junior developer from a senior MERN engineer.

## 1. any vs unknown vs never
This is the #1 most asked TS question.

- **`any`:** Disables all type checking. **DANGEROUS.** Avoid as much as possible.
- **`unknown`:** The "Safe Any". You can't do anything with an `unknown` value until you perform a type check (narrowing).
- **`never`:** Represents a value that should never exist. Used for functions that throw errors or exhaustive checks in `switch` statements.

## 2. Exhaustive Checking with `never`
Ensures you handled every case in a Union.

```typescript
type Action = "CREATE" | "DELETE" | "UPDATE";

function handle(action: Action) {
  switch (action) {
    case "CREATE": return;
    case "DELETE": return;
    case "UPDATE": return;
    default:
      const _exhaustiveCheck: never = action;
      return _exhaustiveCheck;
  }
}
```
*If you add "READ" to `Action`, TS will throw an error at `_exhaustiveCheck` because `action` could now be "READ", not `never`.*

## 3. `as const` (Literal Types)
Makes an entire object or array read-only and its types literal.

```typescript
const Colors = {
  Primary: "#ff0000",
  Secondary: "#00ff00"
} as const;

// Colors.Primary is type "#ff0000", not just 'string'.
```

## 4. Branding (Opaque Types)
A technique to ensure two types with the same structure aren't accidentally mixed (e.g., `UserId` vs `PostId`).

```typescript
type Brand<K, T> = K & { __brand: T };
type UserId = Brand<string, "UserId">;
type PostId = Brand<string, "PostId">;
```

---

## Final Interview Tips
- **Always mention Strict Mode:** "I always enable `strict: true` to ensure the highest level of safety."
- **Inference over Annotation:** "I prefer to let TypeScript infer types where possible to keep the code readable."
- **Avoid Type Assertions:** "I try to use Type Guards instead of `as` assertions, as guards are checked at runtime."

---

**[← Back to Overview](./01-installation-ecosystem.md)** | **[Back to Modules List](./01-installation-ecosystem.md)**
