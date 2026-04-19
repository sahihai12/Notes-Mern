---
slug: custom-images
title: "Creating Custom Docker Images"
---

# 🏗️ Writing your First Dockerfile

> **Teacher's Secret:** Until now, we used images built by others. Now, we will build our own! A **Dockerfile** is just a "Recipe Card" for Docker. You tell it: "Start with some flour (OS), add some eggs (Code), and bake it (Build)."

## 1. The Recipe: Dockerfile
Imagine you have a folder with an `index.html`.
```dockerfile
# 1. Use a base image (The Foundation)
FROM nginx:alpine

# 2. Copy your website files into the container
COPY . /usr/share/nginx/html

# 3. Expose the port (Optional documentation)
EXPOSE 80
```

---

## 2. The Cooking: Build & Tag
To turn this recipe into a real image:
```bash
# Build it and name it 'my-web-site'
docker build -t my-web-site:v1 .

# Run your custom creation!
docker run -d -p 9000:80 my-web-site:v1
```
- **-t (Tag):** Give your image a name and a version (`v1`).
- **. (Dot):** Search for the Dockerfile in the current folder.

---

## 💡 Interview Prep: The Layman Summary
| Topic | Layman Way (The Analogy) | Technical Way (The Dev) |
| :--- | :--- | :--- |
| **Dockerfile** | A written sequence of instructions to bake a specific cake. | A text document containing all commands to build an image. |
| **`COPY . .`** | Moving your ingredients from your shopping bag into the mixing bowl. | Copying files from the host build context into the image filesystem. |
| **Layers** | Each instruction in the recipe adds a layer. If you change only the last step, you don't have to restart from the beginning. | Docker's Union File System (AUFS/Overlay2) caches each instruction as a layer. |

---

**Next Step:** [Dockerizing a Node.js Application](./13-node-deployment.md)
