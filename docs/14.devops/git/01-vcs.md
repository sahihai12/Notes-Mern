---
slug: vcs
title: "Git & Version Control"
---

# 📜 Git & The Time Machine

> **Teacher's Secret:** Have you ever saved a file as `final_v1.js`, then `final_v2_really_final.js`? **Git** is the solution. It's like a **Time Machine** for your code. You can travel back to any version at any time!

## 1. What is VCS?
**Version Control System (VCS)** tracks every single change you make to your code.
- **Centralized (SVN):** One main "Library" file. If the internet goes down, you can't work.
- **Distributed (Git):** Everyone has a **Full Copy** of the entire library on their own machine. Safe and fast!

---

## 2. Git vs GitHub
- **Git:** The actual Time Machine tool on your laptop.
- **GitHub:** The "Google Drive" where you store your Time Machine backups so your friends can see them.

---

## 3. Basic Workflow
1.  **Modify:** Change your code.
2.  **Stage (`git add`):** Prepare the changes (Putting them in a box).
3.  **Commit (`git commit`):** Seal the box with a note ("Fixed the login bug").
4.  **Push (`git push`):** Send the box to the cloud (GitHub).

---

## 💡 Interview Prep: The Layman Summary
| Topic | Layman Way (The Analogy) | Technical Way (The Dev) |
| :--- | :--- | :--- |
| **Commit** | Like hitting the "Save" button in a video game at a checkpoint. | A snapshot of the entire repository at a specific point in time. |
| **Branch** | Like a "Parallel Universe." You can try a new feature without breaking the main game. | A pointer to a specific commit, allowing isolated development. |

---

**Next Step:** [Linux Mastery: Fundamentals](../../14.devops/linux/01-fundamentals.md)
