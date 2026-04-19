---
id: routing-layouts
title: Routing & Layouts
---

# Routing & Layouts

> In Next.js 15, routing is defined by the file system. Every folder inside the `app/` directory represents a route segment.

## 1. Defining Routes
Every folder with a `page.tsx` becomes a route.
- `app/dashboard/page.tsx` -> `/dashboard`
- `app/blog/[id]/page.tsx` -> `/blog/123` (Dynamic Route)

## 2. Layouts vs Templates
- **Layouts:** Persistent UI (Sidebars, Navs). They **do not re-render** when navigating between sibling pages.
- **Templates:** New instance created on each navigation. Useful for entrance animations.

## 3. SEO & Metadata
Instead of `next/head`, modern Next.js uses the **Metadata API**.
```tsx
export const metadata = {
  title: 'My Awesome Page',
  description: 'Built with Next.js 15',
}
```

## 4. Partial Prerendering (PPR)
PPR is a new rendering model that allows you to combine static and dynamic content on the same page. You can pre-render the "static shell" while streaming the "dynamic holes" (like a user's cart or profile).

---

## 💡 Topic-Wise Interview Prep

### Q1: How does Next.js handle routing?
**Answer:** Next.js uses **File-Based Routing**. Folders are used to define routes, and special files (like `page.tsx`, `layout.tsx`, `loading.tsx`) are used to define the UI and behavior of those routes. Brackets `[slug]` are used for dynamic segments.

### Q2: What is the `next/link` component?
**Answer:** It's a React component that extends the HTML `<a>` tag to provide **prefetching** and client-side navigation. It automatically starts loading the target page's code in the background as soon as the link enters the viewport.

### Q3: How do you handle Metadata and SEO in modern Next.js?
**Answer:** Instead of the legacy `next/head` component, we use the **Metadata API**. We export a `metadata` object (for static) or a `generateMetadata` function (for dynamic) from a layout or page. This ensures all tags are correctly generated in the `<head>`.

### Q4: How do you create a custom 404 page?
**Answer:** By creating a `not-found.tsx` file in your route folder. Next.js will automatically render this whenever the `notFound()` function is triggered or a route doesn't exist.

### Q5: What is PPR (Partial Prerendering)?
**Answer:** PPR allows a single route to have both static and dynamic parts. The static parts are served instantly from a CDN, while dynamic parts are "streamed" in as they resolve on the server, providing the fastest possible user experience.

---

**Next Step:** [Server vs Client Components](./03-server-client-components.md)

