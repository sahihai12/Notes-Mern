---
slug: redirections-piping
title: "Redirections & Piping (The Ninja Skill)"
---

# 🔀 Redirections & Piping

> **Teacher's Secret:** In Linux, every command has an **Input** and an **Output**. Think of it like a plumbing system. Redirections let you point the pipe to a file, and Piping lets you connect two commands together.

## 1. Redirections (Output to File)
Instead of printing everything to the screen, you can save it.

| Command | Symbol | What it does |
| :--- | :--- | :--- |
| **Standard Out** | `>` | **Overwrites** the file. (Deletes old content). |
| **Append Out** | `>>` | **Appends** to the file. (Adds to the bottom). |
| **Standard Error** | `2>` | Redirects only the **Errors** (e.g., if a file is missing). |
| **Both** | `&>` | Redirects both the regular output and errors. |

### The "Black Hole" (/dev/null)
If you want to run a command but vanish its output forever:
```bash
sudo apt update > /dev/null 2>&1
```

---

## 2. Piping (Connecting Commands)
The Pipe (`|`) takes the output of the first command and hands it directly to the second.

### Popular Piping Combos:
- **`ls | wc -l`**: Count the number of files in a folder. (`wc -l` means "Word Count Lines").
- **`ls | grep hosts`**: List all files but only show the one named 'hosts'.
- **`cat /etc/passwd | awk -F':' '{print $1}'`**: Take the user database and print only the usernames.

---

## 💡 Interview Prep: The Layman Summary
| Topic | Layman Way (The Analogy) | Technical Way (The Dev) |
| :--- | :--- | :--- |
| **`>` vs `>>`** | `>` is like painting a wall white and then drawing. `>>` is like adding a new sticky note to a board. | `>` truncates the existing file; `>>` appends to the end of the file. |
| **Piping (`|`)** | Like an assembly line. Worker A builds the part, then hands it to Worker B for painting. | Connects the `stdout` of the first process to the `stdin` of the second. |

---

**Next Step:** [Processes & Archiving](./09-process-and-archiving.md)
