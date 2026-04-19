---
slug: node-deployment
title: "Dockerizing a Node.js App"
---

# 🚀 Deploying a Node.js App in Docker

> **Teacher's Secret:** Node.js apps are tricky because they rely on **node_modules**. If you try to run your laptop's modules inside a Linux container, it might crash! We always want to "Build" the modules inside the container.

## 1. The Expert Dockerfile for Node
```dockerfile
# 1. Use Node base image (Alpine version for speed!)
FROM node:18-alpine

# 2. Create the App directory
WORKDIR /usr/src/app

# 3. Copy package files first
COPY package*.json ./

# 4. Install dependencies (This layer is cached!)
RUN npm install

# 5. Copy the rest of the source code
COPY . .

# 6. Open the port
EXPOSE 3000

# 7. Start the app
CMD ["node", "server.js"]
```

---

## 2. Why copy `package.json` separately? (Caching)
If you change your code (e.g., `server.js`), but your dependencies (e.g., `express`) are the same, Docker will **skip** the `npm install` step! This saves you minutes of waiting.

---

## 💡 Interview Prep: The Layman Summary
| Topic | Layman Way (The Analogy) | Technical Way (The Dev) |
| :--- | :--- | :--- |
| **WORKDIR** | Putting your tools and wood in a specific workshop room before starting the work. | Setting the execution context for all subsequent `RUN` and `CMD` commands. |
| **`CMD` vs `RUN`** | `RUN` is baking the cake. `CMD` is the instruction to "Serve the cake" when the guest arrives. | `RUN` executes during build time; `CMD` executes at runtime when the container starts. |

---

**Next Step:** [Multi-Stage Dockerfile Explained](./14-multi-stage.md)
