---
slug: volume-mapping
title: "Volume Mapping in Docker"
---

# 💾 Volume Mapping (Persistence)

> **Teacher's Secret:** Containers are like **Ice Sculptures**. They are beautiful, but they melt when you stop them. If you save a file inside a container and stop it, that file is **Gone Forever**. Volumes are the "External Hard Drive" that keeps your data safe.

## 1. The Concept: -v HostPath:ContainerPath
We connect a folder on your **Real Laptop** (Host) to a folder inside the **Container**.
Now, even if the container "melts" (is deleted), the data stays safe on your laptop!

```bash
# Map my 'website' folder to NGINX's display folder
docker run -d -p 8080:80 -v /users/sahil/my-site:/usr/share/nginx/html nginx
```

---

## 2. Why do we need this?
1.  **Persistence:** Your database (MongoDB/MySQL) needs to keep your data even if the container restarts.
2.  **Live Development:** You can change your code on your laptop, and the container sees it **instantly** without a rebuild!

---

## 💡 Interview Prep: The Layman Summary
| Topic | Layman Way (The Analogy) | Technical Example |
| :--- | :--- | :--- |
| **Volumes** | Like a person moving into a house but bringing their own furniture. If they move out, the furniture follows them. | Mapping host directories to container mount points for data persistence. |
| **Ephemeral State** | A whiteboard. You write on it, but when the class is over, it gets erased. | The temporary writable layer of a container that is lost upon deletion. |

---

**Next Step:** [Docker Container Cleanup](./06-cleanup.md)
