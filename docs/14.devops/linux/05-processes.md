---
slug: processes
title: "Processes & Services"
---

# ⚙️ Managing Processes & Services

> **Teacher's Secret:** A Linux system is like a busy **Heart**. Some processes are the heartbeat (Services), while some are just temporary thoughts (Commands). If a process "dies" but doesn't leave, it's a **Zombie**! 🧟

## 1. systemctl: The Service Manager
In DevOps, we don't just "run" apps; we manage them as **Services** so they auto-restart.
- `systemctl start apache2`: Start the engine.
- `systemctl status apache2`: Check if the engine is running.
- `systemctl enable apache2`: Ensure it starts automatically when the server boots.

---

## 2. Process Investigation
- **top:** The "Task Manager" of Linux. Shows real-time CPU/RAM usage.
- **ps aux:** Snapshot of all running processes. Use `grep` to find yours.
- **PPID & PID:** Every process has an ID (PID) and a Parent (PPID).

### 🧟 Zombie vs 👶 Orphan
- **Zombie:** A process that is dead but still has an entry in the system table because its parent hasn't "acknowledged" its death.
- **Orphan:** A process whose parent died, so it is now adopted by the `systemd` (PID 1) process.

---

## 3. tar & gzip: The Luggage
Before sending files over the network, we "Pack" them (`tar`) and "Zip" them (`gzip`).
```bash
# Create a compressed backup of the logs
tar -czvf logs_backup.tar.gz /var/log/nginx
```

---

## 💡 Interview Prep: The Layman Summary
| Topic | Layman Way (The Analogy) | Technical Way (The Dev) |
| :--- | :--- | :--- |
| **Zombie Process** | Like a person who has checked out of a hotel but their name is still on the room door. | A process that has completed execution but still has an entry in the process table. |
| **`systemctl reload`** | Like a chef changing the recipe without closing the kitchen. | Re-reads the configuration file without stopping the service. |

---

**Next Step:** [Networking for DevOps: The OSI Model](../../14.devops/networking/01-osi-model.md)
