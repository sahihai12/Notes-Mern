---
slug: intro
title: "PM2: Process Manager (The Guardian)"
---

# 💂‍♂️ PM2: The Guardian of your Node App

> **Teacher's Secret:** If your Node.js app is a **Baby**, PM2 is the **Nanny**. If the baby falls (crashes), the nanny picks it up instantly and makes sure it keeps playing. Without PM2, if your app crashes at 3 AM, it stays dead until you wake up!

## 1. What is PM2?
PM2 is a **Production Process Manager**. Its main job is to keep your application alive **24/7**.

### Core Commands:
- `pm2 start server.js`: Put your app under the nanny's care.
- `pm2 list`: See all the apps the nanny is watching.
- `pm2 stop <id>`: Tell the app to take a nap.
- `pm2 monit`: Real-time dashboard to see CPU/RAM (The "Baby Monitor").

---

## 2. The Power of Cluster Mode
Normally, a Node.js app runs on only **one core** of your CPU. If you have a 4-core CPU, 75% of your power is wasted!
**Cluster Mode** allows PM2 to start 4 copies of your app. If one copy crashes, the other 3 keep serving customers.

```bash
# Run as many instances as you have CPU cores
pm2 start server.js -i max
```

---

## 3. The Ecosystem File
Instead of typing long commands, we use a `ecosystem.config.js` file. It's like a **Contract** that tells PM2 exactly how to launch your app (Environment variables, Logs, Autorestart).

---

## 💡 Interview Prep: The Layman Summary
| Topic | Layman Way (The Analogy) | Technical Way (The Dev) |
| :--- | :--- | :--- |
| **Why PM2?** | Because you don't want to sit in front of your computer all night clicking "Refresh" if the app dies. | High availability and automatic restart on crash or server reboot. |
| **Cluster Mode** | Like having 4 cashiers at a billing counter instead of one. No one has to wait! | Horizontal scaling across multiple CPU cores within a single host. |

---

**Next Step:** [Git Mastery: Version Control Basics](../../14.devops/git/01-vcs.md)
