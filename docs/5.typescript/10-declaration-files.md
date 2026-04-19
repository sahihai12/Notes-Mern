---
id: declaration-files
title: Declaration Files & Globals
---

# Declaration Files & Globals

> Declaration files (`.d.ts`) allow you to provide type information for code that isn't written in TypeScript, or to define project-wide global types.

## 1. What are `.d.ts` files?
These files contain only type declarations—no executable code. They are used by the TypeScript compiler to understand the "shape" of external code.

## 2. Using `@types` Packages
Most popular JavaScript libraries have community-maintained type definitions in the DefinitelyTyped repository. You install them via:
```bash
npm install --save-dev @types/lodash
```

## 3. Creating Custom Declarations
If you're using a niche JS library that has no types, you can create your own:

```typescript
// ambient.d.ts
declare module 'my-legacy-lib' {
  export function doSomething(val: string): void;
}
```

## 4. Extending Global Types (Express User Example)
A common MERN task is adding a `user` to `req`.

```typescript
// types/express/index.d.ts
declare global {
  namespace Express {
    interface Request {
      user?: {
        id: string;
        role: string;
      }
    }
  }
}
```
*Note: You must include this path in your `tsconfig.json` under `typeRoots` or `include`.*

---

## Interview Prep
**Q1: What is the difference between a `.ts` file and a `.d.ts` file?**
**Answer:** A `.ts` file contains both code and types and is compiled into `.js`. A `.d.ts` file contains **only** type declarations and is used only by the compiler for type checking; it is ignored during the actual generation of JavaScript code.

**Q2: When would you use `declare global`?**
**Answer:** When you need to add types to the global scope that are accessible anywhere in the project without importing them, such as custom properties on the `window` object or the Node.js `process` object.

---

**Next Step:** [Interview Masterclass](./11-interview-masterclass.md)
