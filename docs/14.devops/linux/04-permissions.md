---
slug: permissions
title: "Permissions & Admin"
---

# 🛡️ File Permissions & Sudo

> **Teacher's Secret:** Permissions are like the "Access Badge" for a room. In Linux, everything is a number: **4 (Read)**, **2 (Write)**, and **1 (Execute)**. If you have all three, you have **7**!

## 1. The 4-2-1 Rule
- **4:** Read (Can see the content).
- **2:** Write (Can change the content).
- **1:** Execute (Can run it like a program).

### Combinations:
- `4 + 2 + 1 = 7`: Full Power!
- `4 + 1 = 5`: Read & Run (Like a script).
- `4 + 2 = 6`: Read & Write (Like a config file).

### Real-World Case: Securing a Folder
You have a folder `/opt/devops`. You want **Ansible** (User) to own it, and the **Devops** (Group) to be able to read everything.
```bash
sudo chown -R ansible:devops /opt/devops
sudo chmod -R 750 /opt/devops # User=7, Group=5, Others=0
```

---

## 2. sudo: The Super-User Power
Normal users don't have permission to install apps or delete system files. They must "borrow" power using `sudo`.

- **sudo -i:** Become the **Root** (King) of the system.
- **visudo:** Securely edit who is allowed to use `sudo`.

---

## 💡 Interview Prep: The Layman Summary
| Topic | Layman Way (The Analogy) | Technical Way (The Dev) |
| :--- | :--- | :--- |
| **`chown` vs `chmod`** | `chown` is changing **who owns** the car. `chmod` is deciding **who has the key** to drive it. | Chown changes the UID/GID of a file. Chmod changes the permission bits (rwx). |
| **Why `755`?** | It means "I can do anything, but my friends can only see and run it." | Owner has 7 (rwx), Group/Others have 5 (r-x). Common for executable directories. |

---

**Next Step:** [Processes & Services](./05-processes.md)
