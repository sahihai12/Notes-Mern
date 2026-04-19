---
slug: branching-strategies
title: "Git Branching Strategies (GitFlow)"
---

# 🌿 Git Branching Strategies

> **Teacher's Secret:** Working on a project with 50 developers without a strategy is like trying to drive 50 cars on a 1-lane road. You **will** crash! A strategy is the "Traffic Rules" that keep everyone moving.

## 1. Why do we need a Strategy?
- To prevent code conflicts.
- To ensure only "Tested" code reaches the production server.
- To allow multiple features to be built at the same time.

---

## 2. Strategy A: GitFlow (The Classic)
Ideal for large teams with scheduled releases.

- **Main Branch:** The "Holy" code. It matches exactly what is running on the live website.
- **Develop Branch:** The "Testing Lab." All features are merged here first.
- **Feature Branches:** Your personal space. You build one feature here and merge it back to `develop`.
- **Hotfix Branches:** The "Emergency Room." Used to fix a critical bug in production immediately.

---

## 3. Strategy B: Trunk-Based (The Modern)
Ideal for fast-moving startups and **Continuous Deployment**.

- Developers merge their small changes **directly** into the `main` branch multiple times a day.
- **Rule:** The code must be so small that it can't break anything, or it must be hidden behind a **Feature Flag**.

---

## 💡 Interview Prep: The Layman Summary
| Topic | Layman Way (The Analogy) | Technical Example |
| :--- | :--- | :--- |
| **GitFlow** | Like a Movie Studio. You film many "Scenes" (Features), edit them together in a "Master Cut" (Develop), and then release the "Movie" (Main). | High-discipline, multi-step branching model for release cycles. |
| **Feature Flags** | Like a light switch in a house. You can install the wiring (Code), but the light (Feature) stays off until you flip the switch. | Toggles used to enable/disable features without redeploying code. |

---

**Next Step:** [Git Mastery: Pro Tips & Conflict Resolution](./03-pro-tips.md)
