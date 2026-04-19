---
id: getting-started
title: Getting Started
---

# Getting Started (Next.js 15+)

> Next.js is the most popular React framework for building full-stack web applications. Version 15+ marks the stability of the **App Router**, a new paradigm for building React apps.

## 1. Why Next.js? (The Modern Edge)
While React is a library for building UIs, Next.js is a framework that handles:
- **Routing:** Built-in file-based routing.
- **Rendering:** Server-Side Rendering (SSR) and Static Site Generation (SSG).
- **Data Fetching:** Simplified server-side fetching.
- **Optimization:** Automatic image, font, and script optimization.

## 2. Installation
You can start a new Next.js 15 project using `create-next-app`.

```bash
npx create-next-app@latest my-app
```
**Recommended Settings for MERN:**
- **TypeScript:** Yes
- **ESLint:** Yes
- **Tailwind CSS:** Yes
- **App Router:** **Yes** (Required for modern Next.js)
- **Turbopack:** Yes

## 3. Project Structure (App Router)
In Next.js 15, the `app/` directory is the heart of your application.
- `app/layout.tsx`: The root layout shared across all pages.
- `app/page.tsx`: The homepage (index route).
- `public/`: Static assets like images.

---

## 💡 Topic-Wise Interview Prep

### Q1: What is Next.js, and how does it differ from React?
**Answer:** Next.js is a React framework developed by Vercel that adds server-side rendering, static site generation, and many other features to React. While React is a library for building user interfaces, Next.js provides the infrastructure (routing, data fetching, optimization) to build production-ready full-stack applications.

### Q2: What are the key advantages of Next.js over vanilla React?
**Answer:**
1. **SEO:** Pre-renders HTML on the server, making it searchable by all crawlers.
2. **Performance:** Automatic code splitting and built-in image/font optimization.
3. **Full-Stack:** API routes and Server Actions allow you to handle backend logic in the same project.
4. **UX:** Prefetching pages with `next/link` makes navigation feel instantaneous.

### Q3: Explain the difference between SSR, SSG, and CSR.
- **SSR (Server-Side Rendering):** Generates HTML on **each request**. Best for user-specific dynamic data.
- **SSG (Static Site Generation):** Generates HTML at **build time**. Fastest for static content (like blogs).
- **CSR (Client-Side Rendering):** Standard React behavior—HTML is rendered in the **browser**.

### Q4: How does API Routing work in Next.js?
**Answer:** Next.js allows you to create API endpoints by creating a `route.ts` file inside the `app/api/` directory. These are serverless functions that can handle GET, POST, PUT, and DELETE requests just like an Express server.

### Q5: What deployment options are available?
**Answer:** While you can deploy on any Node.js server (AWS, DigitalOcean), **Vercel** is the native deployment platform for Next.js, providing automatic deployments, Edge function support, and global CDN caching out-of-the-box.

---

**Next Step:** [Routing & Layouts](./02-routing-layouts.md)

