---
slug: terminal-editors
title: "Vim & Nano (Terminal Editors)"
---

# 📝 Vim & Nano: Editing in the Terminal

> **Teacher's Secret:** When you are SSH'ed into a server in the cloud, you don't have VS Code. You have to edit files using only your keyboard. This is where **Vim** and **Nano** become your best friends.

## 1. nano (The Beginner's Choice)
Nano is straightforward. It works exactly like a simple notepad.
- **How to open:** `nano filename.txt`
- **How to save:** Press `Ctrl + O` (Write **O**ut), then `Enter`.
- **How to exit:** Press `Ctrl + X`.

---

## 2. vim (The Professional's Powerhouse)
Vim is like a high-performance sports car. It's difficult to learn, but once you master it, you can edit code faster than anyone else.

### The 3 Modes of Vim
Vim starts in **Normal Mode**. You cannot type here!
1.  **Insert Mode:** To start typing, press `i`.
2.  **Normal Mode:** To stop typing and give commands, press `Esc`.
3.  **Command Mode:** To save or quit, press `:` while in Normal Mode.

### Essential Vim Commands (The "Survivor" Kit)
| Target | Command (Type this after `:`) |
| :--- | :--- |
| **Save & Quit** | `:wq` (Write and Quit) |
| **Quit without saving** | `:q!` (Force quit) |
| **Search** | `/word_to_find` |
| **Undo** | Press `u` (in Normal Mode) |
| **Delete a Line** | Press `dd` (in Normal Mode) |

---

## 3. Which one should I use?
- use **Nano** for quick, simple config changes.
- use **Vim** for writing scripts and mastering the terminal.

---

## 💡 Interview Prep: The Layman Summary
| Topic | Layman Way (The Analogy) | Technical Example |
| :--- | :--- | :--- |
| **Why terminal editors?** | Like fixing a car engine through the exhaust pipe. You can't see the whole car, but you can fix the parts that matter. | Allows editing configuration files directly on a remote server via SSH. |
| **Vim Modes** | Like a **Game Controller**. One button moves you (Normal), another button lets you "Shoot" (Insert). | Prevents accidental edits and allows for complex string manipulations via keyboard shortcuts. |

---

**Next Step:** [Bash Essentials: Variables & Logic](./03-variables-and-logic.md)
