---
id: typescript-node-express
title: TypeScript with Node & Express
---

# TypeScript with Node & Express

> Moving to the backend, TypeScript ensures that your data flow is safe from the API route all the way to the database.

## 1. Installation of Types
Node and Express were originally written in JavaScript. To use them with TS, you must install their type definitions.

```bash
npm install --save-dev @types/node @types/express
```

## 2. Typing Request & Response
You can import `Request` and `Response` types from `express` to type your controllers.

```typescript
import { Request, Response } from 'express';

export const getUser = (req: Request, res: Response) => {
  const userId = req.params.id;
  res.status(200).json({ id: userId });
};
```

## 3. Typing Custom Request Body (The "MERN" Way)
Express's `Request` type is generic: `Request<Params, ResBody, ReqBody, Query>`.

```typescript
interface CreateUserDto {
  name: string;
  email: string;
}

export const createUser = (
  req: Request<{}, {}, CreateUserDto>, 
  res: Response
) => {
  const { name, email } = req.body; // Properly typed!
};
```

## 4. Middleware Typing
The `RequestHandler` type is a shortcut for middleware functions.

```typescript
import { RequestHandler } from 'express';

const authMiddleware: RequestHandler = (req, res, next) => {
  // logic
  next();
};
```

---

## Interview Prep
**Q1: How do you add custom properties (like `user`) to the Express Request object?**
**Answer:** The best way is through **Declaration Merging**. You create a `.d.ts` file that extends the `Express` namespace's `Request` interface with your custom fields.

**Q2: What is a DTO and why is it useful in TypeScript?**
**Answer:** DTO stands for "Data Transfer Object". It defines the shape of data sent over the network. In TS, using DTO types for `req.body` ensures that your logic doesn't accidentally use fields that aren't being sent by the client.

---

**Next Step:** [Declaration Files & Globals](./10-declaration-files.md)
