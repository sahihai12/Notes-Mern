---
slug: port-mapping
title: "Port Mapping in Docker"
---

# 🔌 Port Mapping (opening the Doors)

> **Teacher's Secret:** A Docker container is like a **House inside a Wall**. It has its own doors (Ports), but they are hidden from the outside world. To let visitors in, we must "Map" a hole in the Wall to a door in the House.

## 1. The Concept: -p Host:Container
Imagine your NGINX server is running inside the container on port **80**. But your laptop (The Host) also has its own ports. 
If we map `8080:80`, it means: "If someone visits `localhost:8080` on my laptop, shoot them directly into port `80` of the container."

```bash
docker run -d -p 8080:80 nginx
```

---

## 2. Why do we need this?
- **Isolation:** You can run 5 different NGINX containers, all using port 80 *inside* themselves, but mapped to 8081, 8082, 8083 *outside*.
- **Security:** You only open the doors you actually want the world to see.

---

## 💡 Interview Prep: The Layman Summary
| Topic | Layman Way (The Analogy) | Technical Example |
| :--- | :--- | :--- |
| **Port Mapping** | Like a call center. You dial one main number (Host Port), and they transfer you to an extension (Container Port). | Forwarding an external network port to an internal port on the container. |
| **`-d` Flag** | Like starting a car and letting it idle while you walk away to do other work. | Running the container in "Detached" mode (Background). |

---

**Next Step:** [Volume Mapping in Docker](./05-volume-mapping.md)
