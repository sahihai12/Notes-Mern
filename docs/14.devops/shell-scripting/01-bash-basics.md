---
slug: bash-basics
title: "Bash Scripting (The Automation Magic)"
---

# 📜 Bash Scripting & Automation

> **Teacher's Secret:** Imagine you have to bake 1,000 cakes. Doing it manually is exhausting. Automation is like building a **Cake Robot**. You write the instructions once, and the robot does all the work while you drink coffee.

## 1. What is Automation?
Automation in Linux is about writing a sequence of commands in a file so that the computer can run them all at once.
- **The File:** We save these instructions in a `.sh` file.
- **The Header:** We start the file with `#!/bin/bash` (The Shebang). It tells the computer: *"Hey, use the Bash engine to read this!"*

---

## 2. Your First Script
Create a file called `setup.sh`:
```bash
#!/bin/bash
echo "Starting automation..."
mkdir -p devops_project
cd devops_project
touch README.md config.json
echo "Project setup complete!"
```

### How to run it?
You can't just run it; you need to give the script **Permission** to execute (Remember the **4-2-1** rule?).
```bash
chmod +x setup.sh # Give it the '1' (Execute) power
./setup.sh
```

---

## 3. Editors: vi vs vim
- **vi (The Elder):** Minimal, stable, and available on EVERY Linux server in the world. Even if the server is half-broken, `vi` will work.
- **vim (The Professional):** "Vi IMproved." It has colors, search highlights, and advanced tools for developers.

---

## 💡 Interview Prep: The Layman Summary
| Topic | Layman Way (The Analogy) | Technical Way (The Dev) |
| :--- | :--- | :--- |
| **Why Bash Scripting?** | Like writing a "To-Do List" for a robot so it can work while you sleep. | Used for automating repetitive tasks like backups, deployments, and logs. |
| **The Shebang (`#!`)** | The "Language Tag" on a book. It tells you if you should read it in English or Spanish. | Specifies the interpreter that should execute the script. |

---

**Next Step:** [Vim & Nano: Terminal Editors](./02-terminal-editors.md)
