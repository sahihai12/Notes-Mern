---
slug: mongodb-container
title: "Running MongoDB Container"
---

# 🍃 MongoDB in Docker (The Easy Way)

> **Teacher's Secret:** Installing MongoDB on a laptop is a pain. You have to manage background services and config files. In Docker, it's just one command!

## 1. Starting the Database
```bash
docker run -d -p 27017:27017 --name my-mongo mongo
```

---

## 2. Going Inside (mongo shell)
To run commands directly on the database:
```bash
docker exec -it my-mongo mongosh
```
- **docker exec:** Run a command inside an *already running* container.
- **mongosh:** The MongoDB Shell.

### Try these inside:
```javascript
show dbs
use my_test_db
db.users.insertOne({name: "Sahil"})
db.users.find()
```

---

## 3. Important: Secret Keys (ENV)
Sometimes databases need a password. We pass these using `-e` (Environment Variables).
```bash
docker run -d -e MONGO_INITDB_ROOT_USERNAME=admin -e MONGO_INITDB_ROOT_PASSWORD=secret mongo
```

---

## 💡 Interview Prep: The Layman Summary
| Topic | Layman Way (The Analogy) | Technical Example |
| :--- | :--- | :--- |
| **`docker run` vs `exec`** | `run` is like creating a new person. `exec` is like walking up to a person who is already there and asking them to do a task. | `run` creates a new instance; `exec` runs a process in an existing container. |
| **Env Variables (`-e`)** | Like giving a waiter "Special Instructions" before they go to the kitchen (e.g., "No Salt"). | Passing configuration to the entrypoint process. |

---

**Next Step:** [Mapping phpMyAdmin with MySQL](./09-phpmyadmin-mapping.md)
