---
slug: installation
title: "Installation & Basic Commands"
---

# 🚀 Docker Installation & Basic Commands

> **Teacher's Secret:** Before we build our own images, let's learn how to drive the Docker ship. Docker commands are very logical. You search, you pull, you run.

## 1. Installation Tip (Mac/Windows)
Just install **Docker Desktop**. It includes the Docker CLI and the UI.
Check if it's working:
```bash
docker --version
```

---

## 2. The Core Workflow
1.  **Search:** Look for an image in the Docker Hub (The "Global Storage").
2.  **Pull:** Download the image to your machine.
3.  **Run:** Start a container based on that image.

```bash
docker pull hello-world
docker run hello-world
```

---

## 3. Essential Management Commands
- **docker ps:** Show only **Running** containers.
- **docker ps -a:** Show **ALL** containers (even the ones that stopped).
- **docker images:** Show all the "Blueprints" (images) I have downloaded.
- **docker stop `<id>`:** Stop a running container.

---

## 💡 Interview Prep: The Layman Summary
| Command | Layman Way (The Analogy) | Technical Example |
| :--- | :--- | :--- |
| **`docker run`** | Like buying a flat-pack furniture box AND putting it together. | Combines `docker create` and `docker start`. |
| **`docker images`** | Looking at your photo album (Blueprints). | Lists all images in your local repository. |
| **`docker ps`** | Like looking out the window to see who is currently in the office. | Lists active containers in the system. |

---

**Next Step:** [BusyBox vs Alpine in Docker](./03-alpine-vs-busybox.md)
