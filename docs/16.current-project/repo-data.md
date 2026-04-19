---
sidebar_position: 4
title: 🖥️ data (Frontend)
---

# 🖥️ data (Next.js Frontend)

## 1. 🎯 Purpose
* **The Intelligence Hub:** The primary user interface for risk analysis, component matching, and supply chain visualization.
* **Modern Interface:** Built to provide a "Single Pane of Glass" view for complex BOM lifecycles.

## 2. 🏗️ Architecture Overview
* **Framework:** Next.js (App Router).
* **Styling:** Tailwind CSS + Shadcn UI.
* **State Management:** Zustand (Client state) + React Query (Server state).

## 3. 🧠 Core Logic & Senior Patterns

### 🔄 React Query (Server State Management)
* **The Pattern:** Instead of manual `useEffect` fetches, the project uses TanStack Query.
* **Staff Engineer Takeaway:** This provides automatic caching, background re-fetching, and deduplication of API calls. It ensures that if multiple components need the same BOM data, only one network request is made.

### 🔌 Real-Time WebSocket Integration
* **Pattern:** Integration with `socket.io-client`.
* **Utility:** Mandatory for long-running jobs. It listens for `job_progress`, `job_completed`, and `notification` events emitted by the backend services, updating the UI in real-time without manual page refreshes.

### ⚡ Performance & Scalability
* **Virtualization:** Uses rendering libraries to handle tables with 10k+ rows. Only the rows visible on the screen are rendered in the DOM, preventing browser crashes on large datasets.
* **Skeleton States:** Implements proactive UI loading states to improve perceived performance during heavy data fetches.

## 4. 🚀 Optimizations Done
* **SSR/SSG Split:** Non-sensitive pages (Landing) are server-side rendered for SEO, while the dashboard (Data) is client-side rendered for high-interactivity.
* **Atomic Component Design:** Highly reusable UI components based on a custom Design System built over Shadcn.

---

### 🔥 Interview Questions & Answers (Senior Staff Level)

#### Q1: Performance/Scaling: How do you render a BOM table with 100,000 items without crashing the browser?
**Answer:** We use **DOM Virtualization** (via `@tanstack/react-virtual`). Instead of rendering all 100,000 rows at once into the DOM (which would consume massive memory and cause the browser's main thread to hang), we only render the rows currently visible in the user's viewport (e.g., 20 rows). As the user scrolls, we swap the data in those 20 rows. This keeps the DOM nodes constant and the scroll performance smooth regardless of dataset size.

#### Q2: UX/Real-time: How do you handle long-running background tasks on the UI?
**Answer:** We use a combination of **WebSockets (Socket.io)** and **Optimistic UI**. When a user starts a process (like Enrichment), we immediately add an "In Progress" badge to the item. The Backend then emits progress events (e.g., `job_progress: 45%`) via WebSockets. React Query listens to these socket events to update the local cache, ensuring the UI reflects the real-time state of the backend workers without requiring a page refresh.

#### Q3: Architecture: Why choose React Query instead of standard Redux for state management?
**Answer:** Redux is better for global client-side state (e.g., UI themes, complex local filters). However, for **Server State Management**, React Query is vastly superior. It handles caching, background re-fetching ("stale-while-revalidate"), and automatic deduplication of requests out-of-the-box. In this project, where we have many components needing the same BOM data, React Query ensures we only hit the API once and provides standardized `isLoading` and `error` states that reduce boilerplate.

#### Q4: Security: How do you prevent unauthorized users from seeing specific dashboard routes?
**Answer:** We use **Next.js Middleware**. Before a page is even rendered, the middleware checks for a valid RS256 JWT in the user's cookies. If the token is missing or expired, the user is redirected to `/login` immediately. On the client side, we also use a `useAuth` hook that wraps sensitive components, checking the user's "Permissions" object returned by the RBAC service to ensure they have the `view_bom` scope.

### 👶 Layman Explanation
The **Dashboard of a Rocket Ship**. It connects to all the engines (Backends) and shows you exactly what's happening with every part in real-time. It's built to stay fast even when you're looking at thousands of sensors at once. It's smart enough to update itself automatically whenever a worker in the engine room finishes a task.
