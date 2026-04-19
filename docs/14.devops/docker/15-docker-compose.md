---
slug: docker-compose
title: "Docker Compose (Orchestrating Apps)"
---

# 🚢 Docker Compose: The Fleet Commander

> **Teacher's Secret:** Running one container is easy. But imagine you have a **Node.js app**, a **MongoDB database**, and a **Redis cache**. Typing 3 separate `docker run` commands and connecting them manually is like trying to juggle 3 chainsaws. **Docker Compose** is the "Orchestra Conductor" that starts them all with one single command.

## 1. Why Docker Compose?
Instead of memorizing long commands, we write everything in a single **YAML** file.
- It manages **Dependencies** (Don't start the App until the Database is ready!).
- It creates a **Private Network** automatically so your App can talk to the Database using just the name `db`.

---

## 2. The `docker-compose.yml` File
Here is a professional setup for a Node.js + MongoDB app:

```yaml
version: '3.8'

services:
  app:
    build: .
    ports:
      - "3000:3000"
    environment:
      - MONGO_URL=mongodb://db:27017/myapp
    depends_on:
      - db

  db:
    image: mongo:latest
    ports:
      - "27017:27017"
    volumes:
      - mongo-data:/data/db

volumes:
  mongo-data:
```

---

## 3. Essential Commands
| Command | What it does |
| :--- | :--- |
| `docker-compose up -d` | Starts everything in the background (Detached). |
| `docker-compose down` | Stops and **removes** all containers and networks. |
| `docker-compose logs -f` | Follow the logs of ALL your services at once. |
| `docker-compose ps` | Show the status of your "Fleet." |

---

## 💡 Interview Prep: The Layman Summary
| Topic | Layman Way (The Analogy) | Technical Way (The Dev) |
| :--- | :--- | :--- |
| **Docker Compose** | Like a "Remote Control" for your entire entertainment system (TV, Soundbar, Console). One button turns everything on. | A tool for defining and running multi-container Docker applications. |
| **`depends_on`** | Like saying: "Don't start cooking the pasta until the water is boiling." | Ensures service startup order in the compose file. |

---

**Next Track:** [System Design Mastery](../../15.system-design/01-intro.md)
