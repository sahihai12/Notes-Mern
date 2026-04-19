---
slug: variables-and-logic
title: "Bash Scripting: Variables & Logic"
---

# 🤖 Variables, Logic & Loops

> **Teacher's Secret:** A basic script is just a list of commands. A **Smart Script** can make decisions. Imagine a script that only deletes files IF they are older than 30 days. That requires Logic!

## 1. Variables (The Containers)
In Bash, we don't use `let` or `const`. We just write the name.
- **Rule:** No spaces around the `=` sign!
```bash
NAME="Sahil"
echo "Hello $NAME" # Use $ to read the variable
```

---

## 2. Conditionals (The Decision Maker)
The `if/else` block allows your script to branch.
```bash
if [ "$USER" == "root" ]; then
  echo "You are the Boss!"
else
  echo "You are a regular User."
fi
```
**Teacher's Tip:** Notice the spaces inside the brackets `[ ... ]`. If you forget them, the script will crash!

---

## 3. Loops (Doing Repetitive Work)
Imagine you want to create 5 backup folders.
```bash
for i in {1..5}
do
   mkdir "backup_$i"
   echo "Created backup number $i"
done
```

---

## 4. Exit Codes (Success vs Failure)
Every command in Linux returns a "hidden number" when it finishes.
- **0:** Everything is Success (Green light).
- **Not 0:** Something went wrong (Red light).
- You can check this using `echo $?`.

---

## 💡 Interview Prep: The Layman Summary
| Topic | Layman Way (The Analogy) | Technical Example |
| :--- | :--- | :--- |
| **Variables** | Like labeling a box "Toys". You can put anything inside the box, but the label stays the same. | Storage for strings or numbers that can be reused in the script. |
| **Loops** | Like a teacher telling a student: "Write 'I will not talk' 100 times on the board." | Automating repetitive actions like bulk file renaming or multi-server updates. |

---

**Next Step:** [Real-World Bash Projects](./04-real-world-scripts.md)
