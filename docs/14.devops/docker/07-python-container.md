---
slug: python-container
title: "Python Container with Volume Mapping"
---

# 🐍 Python Container (Practical Example)

> **Teacher's Secret:** Why install Python 3.12 on your laptop when you can just "Run" it in a container? This keeps your machine clean and avoids the "Python Version Nightmare."

## 1. Running a Simple Python Script
Imagine you have a file `hello.py` on your laptop.
```python
print("Hello from inside the Container!")
```

To run this without installing Python:
```bash
docker run -v $(pwd):/app -w /app python:3.9 python hello.py
```
- `-v $(pwd):/app`: Connect my current folder to `/app` inside the container.
- `-w /app`: Tell Docker to start in that folder ("Working directory").

---

## 2. Interactive Python (REPL)
Want to just play with Python?
```bash
docker run -it python:3.9
```
- `-it`: **Interactive Terminal**. Now you are inside the "Brain" of the container.

---

## 💡 Interview Prep: The Layman Summary
| Topic | Layman Way (The Analogy) | Technical Example |
| :--- | :--- | :--- |
| **Interactive Mode (`-it`)** | Like picking up the phone and having a conversation. | Allocating a pseudo-TTY and keeping stdin open. |
| **WorkDir (`-w`)** | Telling a worker exactly which room to go into before they start their job. | Setting the base directory for subsequent commands. |

---

**Next Step:** [Running MongoDB Container](./08-mongodb-container.md)
