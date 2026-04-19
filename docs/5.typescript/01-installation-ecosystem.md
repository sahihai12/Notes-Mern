---
id: ts-installation
title: Installation & Ecosystem
---

# Installation & Ecosystem

> TypeScript isn't just a language; it's a compiler and a set of tools designed to make JavaScript safer and more scalable. Understanding the ecosystem is the first step to mastery.

## 1. Installation
TypeScript runs on Node.js. You can install it globally to use `tsc` anywhere, but installing it locally per project is the professional standard.

```bash
# Global installation (for quick scripts)
npm install -g typescript

# Local installation (Recommended for MERN projects)
npm install --save-dev typescript
```

## 2. The TypeScript Compiler (tsc)
The `tsc` command transforms TypeScript (.ts) into browser-readable JavaScript (.js).

- `tsc index.ts`: Compiles a specific file.
- `tsc --init`: Creates a `tsconfig.json` file to manage project-wide settings.
- `tsc -w`: Starts "Watch Mode" to re-compile whenever you save a file.

## 3. The `tsconfig.json` (The Brain of TS)
This file tells TypeScript how strict to be and where to output the JavaScript.

**Key Compiler Options for MERN:**
- `target`: Which version of JS to generate (typically `ESNext` or `ES6`).
- `module`: Module system (typically `CommonJS` for Node or `ESNext` for React).
- `strict`: **Always set to true.** This enables all type-checking features.
- `outDir`: Where the compiled `.js` files go (e.g., `./dist`).

---

## Interview Prep
**Q1: What is the purpose of `target` in `tsconfig.json`?**
**Answer:** It specifies the ES version of JavaScript the compiler will output. For example, if you set it to `ES5`, `tsc` will transpile your modern arrow functions into regular functions so they can run in older browsers.

**Q2: Why should we prefer local installation over global?**
**Answer:** Local installation ensures that everyone working on the project uses the same version of TypeScript, preventing "it works on my machine" issues.

---

**Next Step:** [Basic Types & Inference](./02-basic-types-inference.md)