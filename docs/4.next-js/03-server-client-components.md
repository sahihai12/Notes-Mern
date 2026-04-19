---
id: server-client-components
title: Server vs Client Components
---

# Server vs Client Components

> Next.js 15 uses **React Server Components (RSC)**. This means your components are server-first by default.

## 1. Server Components (The Default)
Server Components fetch data and secrets without sending extra JavaScript to the browser.

```tsx
// app/users/page.tsx (Server Component)
import { db } from '@/lib/db';

export default async function UserList() {
  const users = await db.user.findMany(); // Direct DB access!

  return (
    <ul>
      {users.map(u => <li key={u.id}>{u.name}</li>)}
    </ul>
  );
}
```

## 2. Client Components ("use client")
Enable interactivity (states, effects, clicks) by adding the directive at the top.

```tsx
"use client"; // Required for interactivity

import { useState } from 'react';

export default function Counter() {
  const [count, setCount] = useState(0);

  return (
    <button onClick={() => setCount(count + 1)}>
      Count: {count}
    </button>
  );
}
```

## 3. The Comparison Table
| Feature | Server Components | Client Components |
| :--- | :--- | :--- |
| **Execution** | Runs **once** on the server. | Runs on server (pre-render) and client. |
| **Data Fetching** | `async/await` directly. | `useEffect` or React Query. |
| **Interactivity** | None (No `onClick`). | Full (States, Effects, Hooks). |
| **Security** | Safe for API keys / Secrets. | Keys are exposed in the browser. |

---

## 💡 Topic-Wise Interview Prep

### Q1: Why are Server Components better for performance?
**Answer:** Because they render on the server and send **Zero JavaScript** to the client. The browser only receives the pre-rendered HTML/Data, which significantly reduces the bundle size and improves the "Time to Interactive" (TTI).

### Q2: What is Middleware in Next.js?
**Answer:** Middleware allows you to run code **before** a request is completed. You can use it for redirects, authentication checks, or rewriting paths. It runs on the "Edge", making it very fast.

### Q3: How do you handle Route-based Code Splitting?
**Answer:** In Next.js, code splitting is **automatic**. Each route only downloads the JavaScript required for that specific page. You can further optimize heavy components using **Dynamic Imports** (`next/dynamic`).

### Q4: How do you handle Error Boundaries in the App Router?
**Answer:** By creating an `error.tsx` file in a route segment. Next.js will automatically catch any errors in its children and display the UI in `error.tsx`, allowing the rest of the app to remain functional.

---

**Next Step:** [Data Fetching & Mutations](./04-data-fetching-mutations.md)
