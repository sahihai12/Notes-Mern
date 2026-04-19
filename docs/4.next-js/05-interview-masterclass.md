---
id: next-interview
title: Interview Masterclass
---

# Interview Masterclass (Final Review)

> This module covers global components, performance optimizations, and testing strategies in Next.js.

## 🌉 Global Components

### Q1: Explain the `next/image` component and its benefits.
**Answer:** The `next/image` component optimizes images automatically by:
- **Resizing:** Serving the correct size for the device.
- **Lazy Loading:** Loading images only when they enter the viewport.
- **Modern Formats:** Serving WebP or AVIF if supported by the browser.

### Q2: How would you handle Authentication in Next.js?
**Answer:**
- **NextAuth.js (Auth.js):** The standard for OAuth, sessions, and JWT.
- **Middleware:** Use middleware to protect whole route segments by checking for session cookies at the "Edge".

## 🏎️ Performance & Optimization

### Q3: What are some ways to optimize Next.js performance?
**Answer:**
1. Use **Server Components** to reduce client JavaScript.
2. Use **next/image** for responsive image loading.
3. Implement **Streaming** with `loading.tsx` to show UI instantly while data fetches.
4. Use **PPR (Partial Prerendering)** for static shells with dynamic holes.

### Q4: How does automatic code splitting work?
**Answer:** Next.js automatically splits your JavaScript by **Page**. This means when you visit `/about`, the browser only downloads the code for that page, not the entire application.

## 🧪 Testing & Deployment

### Q5: How do you perform testing in a Next.js application?
**Answer:**
- **Unit/Integration:** Jest + React Testing Library.
- **End-to-End (E2E):** Cypress or Playwright.
- **Server components:** Test by mocking the fetching logic or using integration tests that run in a Node environment.

### Q6: What deployment options are available?
**Answer:** **Vercel** is the recommended platform as it optimizes for Next.js features like ISR and Edge Middleware. However, you can also deploy to AWS (using OpenNext), Docker, or any standard Node.js server.

---

**[← Back to Start](./01-getting-started.md)** | **[Back to Modules List](./01-getting-started.md)**
