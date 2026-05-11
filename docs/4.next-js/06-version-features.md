---
id: nextjs-version-features
title: Next.js Version Features & What's New
---

# Next.js Version Features & What's New

> A comprehensive guide to how Next.js evolved from version 12 to 15 -- each release making the framework faster, simpler, and more powerful.

---

## 1. Next.js 12 (October 2021) -- The Speed Foundation

Next.js 12 laid the groundwork for the modern Next.js we know today. The biggest change was under the hood: a brand-new Rust-based compiler.

### Rust Compiler (SWC) Replacing Babel

Next.js replaced Babel with **SWC**, a Rust-based compiler that is **12x faster** than Babel for transpilation and **5x faster** for minification.

```js
// next.config.js -- SWC is enabled by default in Next.js 12+
// No configuration needed! Just upgrade and enjoy the speed.
module.exports = {
  // SWC handles: JSX transforms, TypeScript, styled-jsx, and more
  // Babel is only used if you have a custom .babelrc
};
```

**Impact:** Build times dropped dramatically. A project that took 60s to build might now take 5s.

### Middleware (Edge Functions)

Middleware lets you run code **before** a request is completed -- at the Edge, close to the user.

```ts
// middleware.ts (root of the project)
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  // Example: redirect unauthenticated users
  const token = request.cookies.get("auth-token");

  if (!token && request.nextUrl.pathname.startsWith("/dashboard")) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*"],
};
```

**Use cases:** Authentication, A/B testing, geo-redirects, bot detection, rate limiting.

### React Server Components (Alpha)

Next.js 12 introduced an experimental preview of React Server Components. This was just the beginning -- it would become the default in Next.js 13.

```js
// next.config.js (Next.js 12 -- experimental)
module.exports = {
  experimental: {
    serverComponents: true,
  },
};
```

### URL Imports

Import ES modules directly from URLs (like CDNs), similar to Deno.

```js
// next.config.js
module.exports = {
  experimental: {
    urlImports: ["https://cdn.skypack.dev"],
  },
};

// Then in your code:
import confetti from "https://cdn.skypack.dev/canvas-confetti";
```

### Bot-Aware ISR Fallback

Next.js 12 could detect bots (search engine crawlers) and serve them fully rendered pages instead of the loading fallback, improving SEO for ISR pages.

---

## 2. Next.js 13 (October 2022) -- The App Router Revolution

This was the **biggest architectural change** in Next.js history. The App Router introduced a completely new way to build applications.

### App Router (`app/` directory) vs Pages Router

The new `app/` directory introduced file-system-based routing with a folder-per-route convention.

```
# Pages Router (old)                    # App Router (new)
pages/                                  app/
  index.tsx          -> /                 page.tsx           -> /
  about.tsx          -> /about            about/
  blog/                                     page.tsx         -> /about
    index.tsx        -> /blog             blog/
    [slug].tsx       -> /blog/:slug         page.tsx         -> /blog
  _app.tsx           -> Layout              [slug]/
  _document.tsx      -> HTML doc              page.tsx       -> /blog/:slug
  404.tsx            -> Not found          layout.tsx         -> Root layout
                                           not-found.tsx     -> Not found
```

**Key difference:** In the App Router, every route is a **folder** containing special files (`page.tsx`, `layout.tsx`, `loading.tsx`, `error.tsx`).

### React Server Components by Default

Every component in the `app/` directory is a **Server Component** by default. This means:
- Zero JavaScript shipped to the browser for that component
- Direct access to databases, file systems, and environment variables
- No `useState`, `useEffect`, or browser APIs (unless you opt into client)

```tsx
// app/users/page.tsx -- This is a Server Component by default
// No "use client" needed. This code NEVER runs in the browser.
import { db } from "@/lib/db";

export default async function UsersPage() {
  // Direct database call -- no API route needed!
  const users = await db.user.findMany();

  return (
    <div>
      <h1>Users ({users.length})</h1>
      <ul>
        {users.map((user) => (
          <li key={user.id}>{user.name}</li>
        ))}
      </ul>
    </div>
  );
}
```

### Server Components vs Client Components (`"use client"`)

```tsx
// app/components/LikeButton.tsx -- Client Component
"use client"; // This directive makes it a Client Component

import { useState } from "react";

export default function LikeButton() {
  const [likes, setLikes] = useState(0);

  return (
    <button onClick={() => setLikes(likes + 1)}>
      Likes: {likes}
    </button>
  );
}
```

```tsx
// app/posts/[id]/page.tsx -- Server Component using a Client Component
import { db } from "@/lib/db";
import LikeButton from "@/app/components/LikeButton";

export default async function PostPage({ params }: { params: { id: string } }) {
  const post = await db.post.findUnique({ where: { id: params.id } });

  return (
    <article>
      <h1>{post.title}</h1>       {/* Server-rendered, zero JS */}
      <p>{post.content}</p>        {/* Server-rendered, zero JS */}
      <LikeButton />               {/* Client Component, ships JS */}
    </article>
  );
}
```

**Rule of thumb:** Keep components as Server Components unless they need interactivity (state, effects, event handlers, browser APIs).

### Nested Layouts (`layout.tsx`)

Layouts wrap their child segments and **persist across navigations** (no re-renders).

```tsx
// app/layout.tsx -- Root Layout (required)
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <nav>Site Navigation</nav>
        {children}
        <footer>Site Footer</footer>
      </body>
    </html>
  );
}
```

```tsx
// app/dashboard/layout.tsx -- Nested layout for /dashboard/*
export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex">
      <aside>
        <nav>Dashboard Sidebar</nav>
      </aside>
      <main>{children}</main>
    </div>
  );
}
```

```tsx
// app/dashboard/settings/page.tsx
// This page gets: RootLayout > DashboardLayout > SettingsPage
export default function SettingsPage() {
  return <h1>Settings</h1>;
}
```

### Loading UI (`loading.tsx`)

Instant loading states powered by React Suspense. Just create the file and Next.js handles the rest.

```tsx
// app/dashboard/loading.tsx
export default function Loading() {
  return (
    <div className="animate-pulse">
      <div className="h-8 bg-gray-200 rounded w-1/3 mb-4" />
      <div className="h-4 bg-gray-200 rounded w-full mb-2" />
      <div className="h-4 bg-gray-200 rounded w-2/3" />
    </div>
  );
}
```

The loading UI is shown **instantly** while `page.tsx` fetches data. No loading state management needed.

### Error Handling (`error.tsx`)

Granular error boundaries with recovery capabilities.

```tsx
// app/dashboard/error.tsx
"use client"; // Error components must be Client Components

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div>
      <h2>Something went wrong!</h2>
      <p>{error.message}</p>
      <button onClick={() => reset()}>Try again</button>
    </div>
  );
}
```

**How it works:** If `page.tsx` throws an error, `error.tsx` catches it without crashing the entire app. The layout remains intact.

### New `next/image` (No More Wrapper Div)

```tsx
// Next.js 12 (old) -- wrapped in extra <span> and <div>
import Image from "next/image";
// Rendered: <span><img ... /></span> -- extra wrapper elements

// Next.js 13+ (new) -- clean output
import Image from "next/image";
// Rendered: <img ... /> -- just the image, nothing extra

export default function Avatar() {
  return (
    <Image
      src="/avatar.jpg"
      alt="User avatar"
      width={64}
      height={64}
      className="rounded-full" // className goes directly on <img>
    />
  );
}
```

### New `next/font` (Zero Layout Shift)

Fonts are downloaded at build time and self-hosted. No external network requests, no layout shift.

```tsx
// app/layout.tsx
import { Inter, Roboto_Mono } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const robotoMono = Roboto_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-roboto-mono",
});

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${robotoMono.variable}`}>
      <body className={inter.className}>{children}</body>
    </html>
  );
}
```

### New `next/link` (No More `<a>` Tag)

```tsx
// Next.js 12 (old) -- required <a> inside <Link>
import Link from "next/link";
<Link href="/about"><a className="text-blue-500">About</a></Link>

// Next.js 13+ (new) -- <a> is rendered automatically
import Link from "next/link";
<Link href="/about" className="text-blue-500">About</Link>
```

### Turbopack (Alpha)

A new Rust-based bundler by the creator of webpack, designed to be the successor to webpack.

```bash
# Start dev server with Turbopack
next dev --turbo
```

---

## 3. Next.js 14 (October 2023) -- Stability & Server Actions

Next.js 14 focused on stabilizing the features introduced in 13 and making Server Actions production-ready.

### Server Actions (Stable) -- `"use server"`

Server Actions allow you to mutate data by calling server-side functions directly from your components. No API routes needed.

```tsx
// app/actions.ts -- Separate file for reusable Server Actions
"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";

export async function createPost(formData: FormData) {
  const title = formData.get("title") as string;
  const content = formData.get("content") as string;

  await db.post.create({
    data: { title, content },
  });

  revalidatePath("/posts");
  redirect("/posts");
}

export async function deletePost(id: string) {
  await db.post.delete({ where: { id } });
  revalidatePath("/posts");
}
```

```tsx
// app/posts/new/page.tsx -- Using Server Action in a form
import { createPost } from "@/app/actions";

export default function NewPostPage() {
  return (
    <form action={createPost}>
      <input name="title" placeholder="Post title" required />
      <textarea name="content" placeholder="Write your post..." required />
      <button type="submit">Create Post</button>
    </form>
  );
}
```

```tsx
// app/components/DeleteButton.tsx -- Using Server Action with bind
"use client";

import { deletePost } from "@/app/actions";
import { useTransition } from "react";

export default function DeleteButton({ postId }: { postId: string }) {
  const [isPending, startTransition] = useTransition();

  return (
    <button
      disabled={isPending}
      onClick={() => startTransition(() => deletePost(postId))}
    >
      {isPending ? "Deleting..." : "Delete"}
    </button>
  );
}
```

### Partial Prerendering (Preview)

PPR combines static and dynamic rendering in a **single route**. The static shell is served instantly, and dynamic parts stream in.

```tsx
// app/product/[id]/page.tsx
import { Suspense } from "react";

// The static shell (header, layout, product info) is pre-rendered at build time
// The dynamic parts (reviews, recommendations) stream in at request time

export default function ProductPage({ params }: { params: { id: string } }) {
  return (
    <div>
      <h1>Product Details</h1>                    {/* Static -- instant */}
      <ProductInfo id={params.id} />              {/* Static -- instant */}

      <Suspense fallback={<ReviewsSkeleton />}>
        <Reviews productId={params.id} />         {/* Dynamic -- streams in */}
      </Suspense>

      <Suspense fallback={<RecommendationsSkeleton />}>
        <Recommendations productId={params.id} /> {/* Dynamic -- streams in */}
      </Suspense>
    </div>
  );
}
```

### Metadata API Improvements

```tsx
// app/blog/[slug]/page.tsx
import type { Metadata, ResolvingMetadata } from "next";

// Dynamic metadata based on route params
export async function generateMetadata(
  { params }: { params: { slug: string } },
  parent: ResolvingMetadata
): Promise<Metadata> {
  const post = await fetch(`https://api.example.com/posts/${params.slug}`).then(
    (res) => res.json()
  );

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: [post.coverImage],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      images: [post.coverImage],
    },
  };
}

export default async function BlogPost({ params }: { params: { slug: string } }) {
  const post = await fetch(`https://api.example.com/posts/${params.slug}`).then(
    (res) => res.json()
  );

  return <article>{/* ... */}</article>;
}
```

### Turbopack Improvements

Next.js 14 brought **53% faster** local server startup and **94% faster** code updates with Turbopack compared to webpack.

```bash
# Local dev with Turbopack -- significantly faster HMR
next dev --turbo
```

---

## 4. Next.js 15 (October 2024) -- React 19 & Caching Overhaul

Next.js 15 brought React 19 support, fixed the controversial caching defaults, and stabilized Turbopack.

### React 19 Support

```tsx
// React 19 features available in Next.js 15

// 1. useActionState -- replaces useFormState
"use client";
import { useActionState } from "react";
import { submitForm } from "@/app/actions";

export default function ContactForm() {
  const [state, formAction, isPending] = useActionState(submitForm, {
    message: "",
  });

  return (
    <form action={formAction}>
      <input name="email" type="email" required />
      <button type="submit" disabled={isPending}>
        {isPending ? "Sending..." : "Submit"}
      </button>
      {state.message && <p>{state.message}</p>}
    </form>
  );
}
```

```tsx
// 2. useFormStatus -- show loading state in child components
"use client";
import { useFormStatus } from "react-dom";

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button type="submit" disabled={pending}>
      {pending ? "Submitting..." : "Submit"}
    </button>
  );
}
```

```tsx
// 3. useOptimistic -- optimistic UI updates
"use client";
import { useOptimistic } from "react";
import { addTodo } from "@/app/actions";

export default function TodoList({ todos }: { todos: Todo[] }) {
  const [optimisticTodos, addOptimisticTodo] = useOptimistic(
    todos,
    (state, newTodo: string) => [...state, { id: crypto.randomUUID(), text: newTodo, pending: true }]
  );

  async function action(formData: FormData) {
    const text = formData.get("text") as string;
    addOptimisticTodo(text);       // Instantly show in UI
    await addTodo(formData);       // Actually save to DB
  }

  return (
    <div>
      <form action={action}>
        <input name="text" placeholder="New todo..." />
        <button type="submit">Add</button>
      </form>
      <ul>
        {optimisticTodos.map((todo) => (
          <li key={todo.id} style={{ opacity: todo.pending ? 0.5 : 1 }}>
            {todo.text}
          </li>
        ))}
      </ul>
    </div>
  );
}
```

### Turbopack Stable for Dev

Turbopack is now stable for development. No more `--turbo` flag needed (it is still opt-in but production-ready).

```bash
# Turbopack is now the recommended dev bundler
next dev --turbopack

# Benchmark improvements:
# - Up to 76% faster local server startup
# - Up to 96% faster code updates (Fast Refresh)
# - Up to 45% faster initial route compile
```

### Enhanced `fetch()` Caching (No More Aggressive Caching!)

**This was the most requested change.** In Next.js 14, `fetch()` cached results by default, causing confusion. In Next.js 15, `fetch()` is **no longer cached by default**.

```tsx
// Next.js 14 behavior (old -- aggressive caching)
fetch("https://api.example.com/data");
// Equivalent to: fetch(url, { cache: "force-cache" })
// Data was cached forever unless you opted out!

// Next.js 15 behavior (new -- no caching by default)
fetch("https://api.example.com/data");
// Equivalent to: fetch(url, { cache: "no-store" })
// Fresh data on every request by default!

// To cache in Next.js 15, you must be explicit:
fetch("https://api.example.com/data", { cache: "force-cache" });

// Or use time-based revalidation:
fetch("https://api.example.com/data", {
  next: { revalidate: 3600 }, // Revalidate every hour
});
```

### `unstable_after` API

Run code **after** the response has been sent to the user. Perfect for logging, analytics, or cleanup tasks that should not slow down the response.

```tsx
// app/api/submit/route.ts
import { unstable_after as after } from "next/server";

export async function POST(request: Request) {
  const data = await request.json();

  // Process the main request
  const result = await processOrder(data);

  // This runs AFTER the response is sent to the user
  after(async () => {
    await logAnalytics({ event: "order_placed", data });
    await sendConfirmationEmail(data.email);
    await updateInventory(data.items);
  });

  // User gets the response immediately -- does not wait for after()
  return Response.json({ success: true, orderId: result.id });
}
```

### `next/form` Component

A new form component that enhances the native `<form>` with client-side navigation and prefetching.

```tsx
// app/search/page.tsx
import Form from "next/form";

export default function SearchPage() {
  return (
    <div>
      {/* This form navigates to /search?q=... using client-side navigation */}
      {/* It also prefetches the loading.tsx and layout.tsx of the target route */}
      <Form action="/search">
        <input name="q" placeholder="Search..." />
        <button type="submit">Search</button>
      </Form>
    </div>
  );
}

// Benefits over regular <form>:
// 1. Client-side navigation (no full page reload)
// 2. Prefetches the target route's shared UI
// 3. Falls back to native form on slow connections
```

### Async Request APIs

In Next.js 15, `cookies()`, `headers()`, `params`, and `searchParams` are now **async**.

```tsx
// Next.js 14 (old -- synchronous)
import { cookies, headers } from "next/headers";

export default function Page() {
  const cookieStore = cookies();
  const headersList = headers();
  const token = cookieStore.get("token");
  // ...
}

// Next.js 15 (new -- async)
import { cookies, headers } from "next/headers";

export default async function Page() {
  const cookieStore = await cookies();
  const headersList = await headers();
  const token = cookieStore.get("token");
  // ...
}
```

```tsx
// Params and searchParams are also async in Next.js 15
// Next.js 14 (old)
export default function Page({
  params,
  searchParams,
}: {
  params: { id: string };
  searchParams: { q: string };
}) {
  console.log(params.id);
  console.log(searchParams.q);
}

// Next.js 15 (new)
export default async function Page({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ q: string }>;
}) {
  const { id } = await params;
  const { q } = await searchParams;
}
```

### `instrumentation.ts` (Stable)

A hook that runs when a new Next.js server instance starts. Useful for setting up monitoring, tracing, or OpenTelemetry.

```ts
// instrumentation.ts (root of project)
export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    // Set up server-side monitoring
    const { initMonitoring } = await import("./lib/monitoring");
    initMonitoring();
  }

  if (process.env.NEXT_RUNTIME === "edge") {
    // Edge-specific setup
  }
}
```

### Improved Self-Hosting Support

Next.js 15 makes self-hosting easier with better control over `Cache-Control` headers and a dedicated configuration for image optimization.

```js
// next.config.js -- self-hosting improvements
module.exports = {
  // Customize cache headers for self-hosted deployments
  expireTime: 3600, // CDN cache time in seconds

  images: {
    // Use Sharp for image optimization in self-hosted environments
    loader: "default",
    // Control cache TTL for optimized images
    minimumCacheTTL: 60,
  },
};
```

---

## 5. Before vs After Comparisons

### Routing: Pages Router --> App Router

```tsx
// BEFORE: Pages Router
// pages/blog/[slug].tsx
import { GetServerSideProps } from "next";

export const getServerSideProps: GetServerSideProps = async ({ params }) => {
  const post = await fetch(`https://api.example.com/posts/${params?.slug}`);
  const data = await post.json();
  return { props: { post: data } };
};

export default function BlogPost({ post }: { post: Post }) {
  return (
    <article>
      <h1>{post.title}</h1>
      <p>{post.content}</p>
    </article>
  );
}
```

```tsx
// AFTER: App Router
// app/blog/[slug]/page.tsx
export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await fetch(`https://api.example.com/posts/${slug}`).then(r => r.json());

  return (
    <article>
      <h1>{post.title}</h1>
      <p>{post.content}</p>
    </article>
  );
}
```

**What changed:** No more `getServerSideProps`. The component itself is async. Fewer lines, simpler mental model.

### Data Fetching: getServerSideProps/getStaticProps --> async Server Components

```tsx
// BEFORE: getStaticProps with ISR
// pages/products.tsx
export const getStaticProps = async () => {
  const res = await fetch("https://api.example.com/products");
  const products = await res.json();

  return {
    props: { products },
    revalidate: 60, // ISR: regenerate every 60 seconds
  };
};

export default function Products({ products }: { products: Product[] }) {
  return (
    <div>
      {products.map((p) => (
        <div key={p.id}>{p.name} - ${p.price}</div>
      ))}
    </div>
  );
}
```

```tsx
// AFTER: Server Component with revalidation
// app/products/page.tsx
export default async function Products() {
  const products = await fetch("https://api.example.com/products", {
    next: { revalidate: 60 }, // Same ISR behavior
  }).then((res) => res.json());

  return (
    <div>
      {products.map((p) => (
        <div key={p.id}>{p.name} - ${p.price}</div>
      ))}
    </div>
  );
}
```

**What changed:** Data fetching moved INTO the component. No separate export function. The component is the data fetcher.

### API Routes: `pages/api/` --> Route Handlers (`app/api/route.ts`)

```ts
// BEFORE: API Route
// pages/api/users.ts
import type { NextApiRequest, NextApiResponse } from "next";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === "GET") {
    const users = await db.user.findMany();
    res.status(200).json(users);
  } else if (req.method === "POST") {
    const user = await db.user.create({ data: req.body });
    res.status(201).json(user);
  } else {
    res.setHeader("Allow", ["GET", "POST"]);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
```

```ts
// AFTER: Route Handler
// app/api/users/route.ts
import { NextResponse } from "next/server";

export async function GET() {
  const users = await db.user.findMany();
  return NextResponse.json(users);
}

export async function POST(request: Request) {
  const body = await request.json();
  const user = await db.user.create({ data: body });
  return NextResponse.json(user, { status: 201 });
}

// No need to handle method checking -- Next.js routes to the right function
// Unsupported methods automatically return 405
```

**What changed:** Each HTTP method is a separate exported function. Uses Web standard Request/Response APIs. Cleaner and more predictable.

### Layouts: `_app.tsx` Wrapping --> Nested `layout.tsx`

```tsx
// BEFORE: _app.tsx -- one global wrapper
// pages/_app.tsx
import type { AppProps } from "next/app";
import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";
import "@/styles/globals.css";

export default function App({ Component, pageProps }: AppProps) {
  // Every page gets the same layout -- no easy way to have different layouts
  return (
    <div>
      <Navbar />
      <div className="flex">
        <Sidebar />
        <Component {...pageProps} />
      </div>
    </div>
  );
}

// Workaround for per-page layouts was messy:
// Component.getLayout = (page) => <DashboardLayout>{page}</DashboardLayout>
```

```tsx
// AFTER: Nested layouts -- each segment has its own layout
// app/layout.tsx
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  );
}

// app/dashboard/layout.tsx -- only wraps /dashboard/* pages
export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex">
      <Sidebar />
      <main>{children}</main>
    </div>
  );
}

// app/marketing/layout.tsx -- different layout for /marketing/* pages
export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="max-w-4xl mx-auto">
      {children}
    </div>
  );
}
```

**What changed:** Layouts are colocated with routes. Different sections of the app can have completely different layouts without hacks.

### Loading States: Custom Hooks --> `loading.tsx`

```tsx
// BEFORE: Manual loading state management
// pages/dashboard.tsx
import { useState, useEffect } from "react";

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("/api/dashboard")
      .then((res) => res.json())
      .then((data) => {
        setData(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err);
        setLoading(false);
      });
  }, []);

  if (loading) return <Skeleton />;
  if (error) return <ErrorMessage error={error} />;

  return <DashboardContent data={data} />;
}
```

```tsx
// AFTER: Just create loading.tsx -- that's it
// app/dashboard/loading.tsx
export default function Loading() {
  return <Skeleton />;
}

// app/dashboard/page.tsx
export default async function Dashboard() {
  const data = await fetch("https://api.example.com/dashboard").then(r => r.json());
  return <DashboardContent data={data} />;
}

// loading.tsx is shown instantly while page.tsx awaits data
// No useState, no useEffect, no manual loading state
```

### Error Handling: Custom Error Pages --> `error.tsx` with Recovery

```tsx
// BEFORE: Basic error page, no recovery
// pages/500.tsx
export default function Custom500() {
  return <h1>500 - Server Error</h1>;
  // No way to retry. User must refresh the entire page.
}
```

```tsx
// AFTER: Granular error boundary with retry
// app/dashboard/error.tsx
"use client";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div>
      <h2>Failed to load dashboard</h2>
      <p>{error.message}</p>
      <button onClick={reset}>Retry</button>
      {/* Layout and navigation remain intact! */}
    </div>
  );
}
```

### Forms & Mutations: API Route + Fetch --> Server Actions

```tsx
// BEFORE: Create API route, then call it from client
// pages/api/contact.ts
export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).end();
  const { name, email, message } = req.body;
  await db.contact.create({ data: { name, email, message } });
  res.status(200).json({ success: true });
}

// pages/contact.tsx
"use client";
import { useState } from "react";

export default function ContactPage() {
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(Object.fromEntries(formData)),
    });
    setLoading(false);
  }

  return (
    <form onSubmit={handleSubmit}>
      <input name="name" required />
      <input name="email" type="email" required />
      <textarea name="message" required />
      <button disabled={loading}>{loading ? "Sending..." : "Send"}</button>
    </form>
  );
}
```

```tsx
// AFTER: Server Action -- no API route needed
// app/contact/page.tsx
import { db } from "@/lib/db";
import { revalidatePath } from "next/cache";

export default function ContactPage() {
  async function submitContact(formData: FormData) {
    "use server";
    await db.contact.create({
      data: {
        name: formData.get("name") as string,
        email: formData.get("email") as string,
        message: formData.get("message") as string,
      },
    });
    revalidatePath("/contact");
  }

  return (
    <form action={submitContact}>
      <input name="name" required />
      <input name="email" type="email" required />
      <textarea name="message" required />
      <button type="submit">Send</button>
    </form>
  );
}

// No API route. No useState. No fetch(). No e.preventDefault().
// Works without JavaScript (progressive enhancement).
```

---

## 6. Pages Router vs App Router -- Detailed Comparison

| Feature | Pages Router (`pages/`) | App Router (`app/`) |
| :--- | :--- | :--- |
| **Default rendering** | Client Components | Server Components |
| **Data fetching** | `getServerSideProps`, `getStaticProps` | `async` components with `fetch()` |
| **Layouts** | `_app.tsx` (single global) | Nested `layout.tsx` per route segment |
| **Loading states** | Manual (`useState` + `useEffect`) | `loading.tsx` (automatic Suspense) |
| **Error handling** | `_error.tsx` (global) | `error.tsx` (per route segment, with recovery) |
| **Streaming** | Not supported | Built-in with `loading.tsx` and Suspense |
| **Metadata/SEO** | `next/head` component | `metadata` export or `generateMetadata()` |
| **Data mutations** | API routes + `fetch()` | Server Actions (`"use server"`) |
| **Route groups** | Not possible | `(groupName)` folders |
| **Parallel routes** | Not possible | `@slot` convention |
| **Intercepting routes** | Not possible | `(.)`, `(..)`, `(...)` conventions |
| **Not found page** | `404.tsx` | `not-found.tsx` (per segment) |
| **Middleware** | Supported | Supported (same) |
| **Static generation** | `getStaticPaths` | `generateStaticParams` |
| **Revalidation** | `revalidate` in `getStaticProps` | `fetch` option or `revalidatePath()`/`revalidateTag()` |
| **API routes** | `pages/api/handler.ts` | `app/api/route.ts` (Route Handlers) |
| **JS shipped to client** | All component code | Only Client Components |
| **Colocation** | Files = routes | Folders = routes (colocate components, tests, styles) |
| **TypeScript** | Supported | Better built-in type safety |

**When to use which:**
- **Pages Router:** Legacy projects, simple apps, or if you are comfortable with the old patterns.
- **App Router:** All new projects. Better performance, simpler data fetching, and access to all modern features.

---

## 7. Feature Comparison Table Across Versions

| Feature | Next.js 12 | Next.js 13 | Next.js 14 | Next.js 15 |
| :--- | :---: | :---: | :---: | :---: |
| **Rust Compiler (SWC)** | Stable | Stable | Stable | Stable |
| **Middleware** | Stable | Stable | Stable | Stable |
| **App Router** | -- | Beta | Stable | Stable |
| **Server Components** | Alpha | Stable | Stable | Stable |
| **Nested Layouts** | -- | Stable | Stable | Stable |
| **`loading.tsx`** | -- | Stable | Stable | Stable |
| **`error.tsx`** | -- | Stable | Stable | Stable |
| **Server Actions** | -- | Alpha | Stable | Stable |
| **Turbopack** | -- | Alpha | Beta | Stable (dev) |
| **`next/font`** | -- | Stable | Stable | Stable |
| **Metadata API** | -- | Stable | Improved | Stable |
| **Partial Prerendering** | -- | -- | Preview | Beta |
| **React 19** | -- | -- | -- | Stable |
| **`next/form`** | -- | -- | -- | Stable |
| **Async request APIs** | -- | -- | -- | Stable |
| **`unstable_after`** | -- | -- | -- | Experimental |
| **`instrumentation.ts`** | -- | -- | -- | Stable |
| **Default fetch caching** | N/A | `force-cache` | `force-cache` | `no-store` |
| **Bundler** | Webpack | Webpack (Turbo alpha) | Webpack (Turbo beta) | Turbopack (dev) |

---

## 8. Migration Tips

### Step-by-Step: Pages Router --> App Router

**Step 1: Create the `app/` directory and root layout.**

Both routers can coexist, so you can migrate incrementally.

```tsx
// app/layout.tsx -- REQUIRED first step
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
```

**Step 2: Move pages one at a time.**

```
# Move pages/about.tsx to the App Router:
# 1. Create app/about/page.tsx
# 2. Move the component code
# 3. Delete pages/about.tsx
# 4. Test
```

**Step 3: Convert data fetching.**

```tsx
// BEFORE: pages/posts.tsx
export const getServerSideProps = async () => {
  const posts = await fetch("https://api.example.com/posts").then(r => r.json());
  return { props: { posts } };
};
export default function Posts({ posts }) {
  return posts.map(p => <div key={p.id}>{p.title}</div>);
}

// AFTER: app/posts/page.tsx
export default async function Posts() {
  const posts = await fetch("https://api.example.com/posts").then(r => r.json());
  return posts.map(p => <div key={p.id}>{p.title}</div>);
}
```

**Step 4: Replace `_app.tsx` with `layout.tsx`.**

Move global styles, providers, and shared UI from `_app.tsx` into `app/layout.tsx`.

```tsx
// BEFORE: pages/_app.tsx
import "@/styles/globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

export default function App({ Component, pageProps }) {
  return (
    <ThemeProvider>
      <Navbar />
      <Component {...pageProps} />
    </ThemeProvider>
  );
}

// AFTER: app/layout.tsx
import "@/styles/globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <ThemeProvider>
          <Navbar />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
```

**Step 5: Convert API routes to Route Handlers or Server Actions.**

```ts
// BEFORE: pages/api/newsletter.ts
export default async function handler(req, res) {
  if (req.method === "POST") {
    await subscribe(req.body.email);
    res.json({ success: true });
  }
}

// AFTER (Option A): Route Handler -- app/api/newsletter/route.ts
export async function POST(request: Request) {
  const { email } = await request.json();
  await subscribe(email);
  return Response.json({ success: true });
}

// AFTER (Option B): Server Action -- app/actions.ts (preferred for forms)
"use server";
export async function subscribeToNewsletter(formData: FormData) {
  await subscribe(formData.get("email") as string);
}
```

**Step 6: Update `next/head` to Metadata API.**

```tsx
// BEFORE: pages/about.tsx
import Head from "next/head";

export default function About() {
  return (
    <>
      <Head>
        <title>About Us</title>
        <meta name="description" content="Learn about our company" />
      </Head>
      <h1>About Us</h1>
    </>
  );
}

// AFTER: app/about/page.tsx
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about our company",
};

export default function About() {
  return <h1>About Us</h1>;
}
```

### Migration Checklist

- [ ] Create `app/layout.tsx` with `<html>` and `<body>` tags
- [ ] Move global CSS imports to the root layout
- [ ] Migrate providers (Theme, Auth, etc.) to the root layout
- [ ] Convert pages one at a time (`pages/x.tsx` --> `app/x/page.tsx`)
- [ ] Replace `getServerSideProps` with `async` Server Components
- [ ] Replace `getStaticProps` with `fetch()` + `{ cache: "force-cache" }` or `{ next: { revalidate: N } }`
- [ ] Replace `getStaticPaths` with `generateStaticParams`
- [ ] Replace `next/head` with `metadata` export or `generateMetadata()`
- [ ] Convert API routes to Route Handlers or Server Actions
- [ ] Replace `useRouter` from `next/router` with `next/navigation` hooks
- [ ] Add `"use client"` to components that use hooks, event handlers, or browser APIs
- [ ] Remove `_app.tsx`, `_document.tsx` once fully migrated
- [ ] Test everything -- especially data fetching and navigation behavior

---

**[← Back to Interview Masterclass](./05-interview-masterclass.md)** | **[Back to Getting Started](./01-getting-started.md)**
