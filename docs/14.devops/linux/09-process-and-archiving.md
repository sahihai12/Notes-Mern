---
slug: process-and-archiving
title: "Process Mastery & Archiving (tar)"
---

# 🕵️ Processes & Archiving

> **Teacher's Secret:** A Linux server is like a busy hive. Thousands of "Bee" (Processes) are working at the same time. Sometimes a bee dies but stays in the hive (Zombie), or a bee loses its queen (Orphan). You need to manage them!

## 1. Monitoring Processes
- **`top`**: The "Task Manager." Shows real-time CPU and RAM usage.
- **`ps aux`**: A "Snapshot" of every single thing running on the server right now.
- **`systemd` vs `SysVinit`**: 
  - **`systemd`**: The modern engine (Fast, handles many tasks at once). Uses `systemctl`.
  - **`init`**: The old engine (Runs tasks one-by-one). Found in older versions of Linux.

---

## 2. Process Types (The Interview Favorites)
- **Zombie Process (`<defunct>`)**: A child process that has finished its job (died) but its parent hasn't acknowledged it yet. It takes up a slot in the "Process Table" but uses no CPU.
- **Orphan Process**: A child process whose parent died or finished before it. The system automatically gives it a "Foster Parent" (usually the first process, PID 1).

---

## 3. Archiving & Compression (tar)
In DevOps, we never move individual files; we bundle them.
- **`tar -cvf backup.tar /my-data`**: **C**reate a **V**erbose **F**ile (The Bundle).
- **`tar -czvf backup.tar.gz /my-data`**: The **-z** adds **Gzip** compression to make the file tiny.
- **`tar -xvf backup.tar`**: **X**tract (Extract) the contents.

---

## 💡 Interview Prep: The Layman Summary
| Topic | Layman Way (The Analogy) | Technical Way (The Dev) |
| :--- | :--- | :--- |
| **Zombie Process** | Like a person who finished their shift but still hasn't clocked out. They are just standing in the doorway. | A process that has completed execution but still has an entry in the process table. |
| **`tar` vs `gzip`** | `tar` is like putting items in a box. `gzip` is like using a vacuum sealer to suck the air out of that box. | `tar` is for archiving (bundling); `gzip` is for compression (reducing size). |

---

**Next Step:** [Package Management & Connectivity](./10-package-management.md)
