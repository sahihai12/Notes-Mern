---
slug: cleanup
title: "Docker Container Cleanup"
---

# 🧹 Docker Cleanup (Stop the Junk)

> **Teacher's Secret:** Every time you run `docker run`, a new container is created. If you do this 50 times, you have 50 "Ghost" containers eating your disk space. You need to keep your workspace clean!

## 1. Removing Containers
- **docker rm `<id>`:** Delete a specific container. It must be **stopped** first.
- **docker rm -f `<id>`:** Force delete a running container (The "Emergency Exit").

---

## 2. Removing Images
- **docker rmi `<image_name>`:** Delete the blueprint if you don't need it anymore.

---

## 3. The "Nuclear" Option (Prune)
Sometimes you just want to delete EVERYTHING that is not being used right now.
```bash
docker system prune
```
**Warning:** This will delete all stopped containers, unused networks, and dangling images. Use with caution!

---

## 💡 Interview Prep: The Layman Summary
| Topic | Layman Way (The Analogy) | Technical Example |
| :--- | :--- | :--- |
| **Dangling Images** | Like scrap wood left over after building a table. You can't use it for anything else. | Layers that have no relationship to any tagged images. |
| **`docker rm` vs `rmi`** | `rm` is throwing away the coffee cup. `rmi` is throwing away the coffee machine. | `rm` deletes resources; `rmi` deletes the base image. |

---

**Next Step:** [Running Python Container with Volume Mapping](./07-python-container.md)
