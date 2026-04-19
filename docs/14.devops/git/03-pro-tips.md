---
slug: pro-tips
title: "Git Pro Tips & Conflict Resolution"
---

# 🚀 Git Pro Tips & Conflict Handling

> **Teacher's Secret:** Every developer makes mistakes. A Junior developer panics when there is a merge conflict. A Senior developer just smiles and uses the right tools to fix it.

## 1. The "Wait, I'm not done!" Tool (Stash)
**Scenario:** You are working on a feature, and suddenly your boss says: *"Stop everything! There is a bug on the home page!"*
- You don't want to commit your messy, half-done code.
- **Solution:** `git stash`. It takes your current changes and puts them in a "Secret Pocket."
- After you fix the bug, use `git stash pop` to put your messy code back into your editor.

---

## 2. The "Oops, I made a typo" Tool (Amend)
**Scenario:** You just committed code, but you realized you forgot to add a file or made a typo in the commit message.
- **Solution:** `git add forgot_this_file.txt` followed by `git commit --amend --no-edit`.
- This "Edits" your last commit instead of creating a new one. **(Note: Only do this if you haven't pushed yet!)**

---

## 3. Resolving Merge Conflicts
**The Analogy:** Imagine two people writing on the **same line** of a physical piece of paper at the same time. The paper becomes unreadable.
- **How to fix:**
  1. Git will mark the area with `<<<<<<< HEAD` and `=======`.
  2. You must manually delete the code you don't want.
  3. Delete the Git markers (`<<<<`, `====`, `>>>>`).
  4. `git add .` and `git commit`. Done!

---

## 4. Cleaning up your History
Instead of a long, messy log, use:
```bash
git log --oneline --graph --all
```
This shows your branch history as a beautiful "Tree" in your terminal.

---

## 💡 Interview Prep: The Layman Summary
| Topic | Layman Way (The Analogy) | Technical Way (The Dev) |
| :--- | :--- | :--- |
| **Merge Conflict** | Like two editors trying to rewrite the same sentence in a book. The author must choose which sentence is better. | Occurs when Git cannot automatically reconcile differences between two commits. |
| **Git Stash** | Like pausing a video game. You save your progress and can come back to it later. | Temporarily shelves changes that you've made to your working copy so you can work on something else. |

---

**Next Step:** [Docker Mastery: Docker Compose Orchestration](../docker/15-docker-compose.md)
