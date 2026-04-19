---
slug: fundamentals
title: "Linux Filters & Stream Editing"
---

# 🛠️ Linux Filters (The Data Sifters)

> **Teacher's Secret:** Imagine you have a giant sack of grain (Data) mixed with stones. A **Filter** is the sieve that lets the grain through but keeps the stones out. In Linux, we use these to find exactly what we need in thousands of lines of logs.

## 1. grep: The Data Finder
Search for a specific word in a file or entire folder.
- `grep -i "word" file`: **Ignore Case** (Lowercase/Uppercase).
- `grep -r "word" /etc/*`: **Recursive** (Search inside all files in a folder).
- `grep -v "word" file`: **Invert** (Show everything EXCEPT this word).
- `grep -R SELINUX /etc/`: Detailed recursive search.

---

## 2. Searching Files: find vs locate
- **`find /etc -name "filename*"`**: The most accurate search. It scans the files in real-time.
- **`locate filename`**: Much faster because it uses a pre-built database.
  - **Important:** If you just created a file, `locate` won't find it until you run **`updatedb`** to refresh the database.

---

## 2. sed & awk: The Scalpels
While `grep` finds data, `sed` and `awk` **Transform** it.

### sed (Stream Editor)
**Simple English:** Find and Replace words globally.
```bash
# Global replace 'coronaVirus' with 'covid' in a file
sed -i 's/coronaVirus/covid/g' news.txt
```

### awk (The Column Specialist)
**Simple English:** Print specific columns (fields) of a file.
```bash
# Print only the 1st field (Username) of the password file
awk -F':' '{print $1}' /etc/passwd
```

---

## 💡 Interview Prep: The Layman Summary
| Topic | Layman Way (The Analogy) | Technical Way (The Dev) |
| :--- | :--- | :--- |
| **Piping (`\|`)** | Like a water pipe. The water from Tap A flows into Filter B. | Taking the output of Output A and giving it as input to Command B. |
| **sed vs vim** | Vim is like opening a book and using a pen. Sed is like sending a robot to change one word in 1000 books without opening them. | Vim is an interactive editor. Sed is a non-interactive stream editor for automation. |

---

**Next Step:** [File Readers & Navigation](./02-readers.md)
