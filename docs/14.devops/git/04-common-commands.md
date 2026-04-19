---
slug: common-commands
title: "Git Commands Cheatsheet"
---

# 🛠️ Common Git Commands

> **Teacher's Secret:** You don't need to memorize 100 commands. In a real DevOps job, you will use the same 10 commands 90% of the time. This page is your "Cheat Sheet."

## 1. The "Starting Point" Commands
- **`git init`:** Start a new empty timeline (repository) in your folder.
- **`git clone <url>`:** Download a copy of someone else's timeline to your machine.

---

## 2. The Daily Workflow (The Big 3)
1. **`git add .`:** Stage your changes (Put them in the "Packing Box").
2. **`git commit -m "msg"`:** Lock the box and add a label (Save the snapshot).
3. **`git push origin <branch>`:** Send the box to the cloud (GitHub).

---

## 3. Merging vs Rebasing (The Interview Topic)
Both are used to combine changes from two branches, but they do it differently.

### Git Merge
- **Analogy:** Like combining two books into one. The history of both books is preserved, but you might see a "Merge Commit" in the timeline.
- **Command:** `git merge feature-branch`

### Git Rebase
- **Analogy:** Like taking the pages you wrote in Book B and "Moving" them to the end of Book A. It makes the timeline look like a single straight line.
- **Command:** `git rebase main`

---

## 4. Advanced "Saving" Commands
- **`git pull --rebase`:** Download the latest code and "Replay" your work on top of it (Keeps history clean).
- **`git reset --soft HEAD~1`:** "Un-commit" your last snapshot but keep your work in the editor.
- **`git reset --hard HEAD~1`:** **Danger!** Deletes your last commit AND all your work. No undo!
- **`git cherry-pick <hash>`:** "Copy-paste" a specific commit from one branch to another.

---

## 💡 Interview Prep: The Layman Summary
| Command | Layman Way (The Analogy) | Technical Example |
| :--- | :--- | :--- |
| **Merge vs Rebase** | Merge is "Combining histories"; Rebase is "Rewriting history." | Merge preserves context; Rebase creates a linear history. |
| **`git pull`** | Syncing your local book with the library's copy. | Fetches changes and merges them into the current branch. |
| **`git checkout`** | Like a time traveler jumping to a specific date in history. | Switches between different branches or commits. |

---

**Next Track:** [PM2 Process Manager](../pm2/01-intro.md)
