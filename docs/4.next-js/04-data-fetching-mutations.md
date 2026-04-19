---
id: data-fetching-mutations
title: Data Fetching & Mutations
---

# Data Fetching & Mutations

> In Next.js 15, data fetching is more powerful because it happens directly inside your components on the server.

## 1. The Modern Way (Server Actions)
Server Actions allow you to handle data mutations without creating manual API endpoints.

```tsx
// app/posts/create/page.tsx
export default function CreatePost() {
  async function action(formData: FormData) {
    "use server"; // Marks this as a server-side action
    const title = formData.get("title");
    await db.post.create({ data: { title } });
  }

  return (
    <form action={action}>
      <input name="title" />
      <button type="submit">Create</button>
    </form>
  );
}
```

## 2. Legacy vs Modern Fetching
| Feature | Next.js 12 (Pages) | Next.js 15 (App) |
| :--- | :--- | :--- |
| **Static Data** | `getStaticProps` | `fetch(url, { cache: 'force-cache' })` |
| **Dynamic Data** | `getServerSideProps` | `fetch(url, { cache: 'no-store' })` |
| **Incremental** | `revalidate` prop | `next: { revalidate: 60 }` |

---

## 💡 Topic-Wise Interview Prep

### Q1: Explain "The Next.js Way" of fetching data.
**Answer:** In traditional React, we use `useEffect` to fetch data *after* the client renders. In Next.js, we fetch data *on the server* before the page is sent. This removes loading flickers and improves SEO.

### Q2: What are getStaticProps and getServerSideProps?
**Answer:** These are legacy functions from the Pages Router. 
- **getStaticProps**: Fetches data at build time (Static).
- **getServerSideProps**: Fetches data on every request (Dynamic).
*In the App Router, these are replaced by the standard `fetch` API with specific caching options.*

### Q3: What is ISR (Incremental Static Regeneration)?
**Answer:** ISR allows you to update static pages *after* you've built your site. You specify a `revalidate` time (e.g., 60 seconds), and Next.js will rebuild the page in the background as requests come in.

### Q4: How does getStaticPaths work with dynamic routes?
**Answer:** In the Pages Router, `getStaticPaths` is used to tell Next.js which dynamic paths (like `/blog/1`, `/blog/2`) should be pre-rendered at build time. In the App Router, this is replaced by `generateStaticParams`.

---

**Next Step:** [Interview Masterclass](./05-interview-masterclass.md)

