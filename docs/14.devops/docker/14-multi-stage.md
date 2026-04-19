---
slug: multi-stage
title: "Multi-Stage Dockerfiles (Advanced)"
---

# 🏗️ Multi-Stage Builds (The Pro Secret)

> **Teacher's Secret:** When you build a house, you need heavy machinery like cranes and bulldozers. But once the house is finished, you **don't need the crane sitting in your living room**. Multi-stage builds let you use big tools to build the app, then throw them away and keep only the finished product.

## 1. The Problem: Bloated Images
If you build a React app, you need **Node.js** (100MB+) to compile it. But the final product is just a bunch of **Static HTML/CSS** (1MB) that only needs **NGINX** (5MB).
A normal Dockerfile would be 105MB+. A Multi-stage one will be **6MB**.

---

## 2. The Multi-Stage Recipe
```dockerfile
# --- STAGE 1: The Kitchen (Builder) ---
FROM node:18-alpine AS builder
WORKDIR /app
COPY . .
RUN npm install
RUN npm run build # Creates a 'dist' or 'build' folder

# --- STAGE 2: The Service Table (Production) ---
FROM nginx:alpine
# Copy ONLY the 'dist' folder from the previous stage
COPY --from=builder /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

---

## 3. Why is this better?
1.  **Tiny Images:** Smaller images = cheaper cloud storage.
2.  **Security:** Your production server doesn't even have `npm` or `git` installed. Zero tools for a hacker to use!
3.  **Faster CI/CD:** Pulling a 6MB image is much faster than pulling a 105MB one.

---

## 💡 Interview Prep: The Layman Summary
| Topic | Layman Way (The Analogy) | Technical Way (The Dev) |
| :--- | :--- | :--- |
| **Multi-Stage** | Like a chef preparing food in a big kitchen, but serving it to the customer on a small clean plate. | Using multiple `FROM` statements to separate the build environment from the runtime environment. |
| **`COPY --from`** | Taking only the finished dish from the chef and leaving the dirty pans behind. | Selectively copying artifacts from an intermediate build stage. |

---

**[← Back to Linux Mastery](../../14.devops/linux/01-fundamentals.md)** | **[DevOps Home](../../14.devops/docker/01-basics.md)**
