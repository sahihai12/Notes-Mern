---
slug: users
title: "User & Group Management"
---

# 👥 Users, Groups & Security

> **Teacher's Secret:** A Linux server is like a big **Office Building**. Not everyone has a key to every room. You (The Admin) decide who is a "Manager" (Group) and who is just a "Guest" (User).

## 1. Creating Identity
- **useradd:** Create a new person in the office. (`useradd ansible`).
- **groupadd:** Create a new department. (`groupadd devops`).
- **passwd:** Give the user a key (Password).

### Real-World Case: Adding a New Joiner
A new DevOps engineer named "Rahul" joins your team. You need to give him a user and put him in the `sudo` and `devops` groups.
```bash
sudo useradd rahul
sudo usermod -aG devops,sudo rahul # -aG means 'Append to Groups'
```

---

## 2. Investigating Users
- **id vagrant:** Who is this person? What groups are they in?
- **last:** Who was the last person to enter the office (login)?
- **lsof -u rahul:** What files is Rahul touching right now? (List Open Files).

### Important Files
- **/etc/passwd:** The "ID Database" of the system.
- **/etc/group:** The list of all departments (Groups).

---

## 💡 Interview Prep: The Layman Summary
| Topic | Layman Way (The Analogy) | Technical Way (The Dev) |
| :--- | :--- | :--- |
| **Secondary Groups (`-aG`)** | Like a person having a gym membership AND a library card. They belong to both. | A user has one primary GID and multiple supplementary group IDs. |
| **User Deletion (`-r`)** | `userdel -r` is like firing someone and cleaning out their desk too. Without `-r`, you fire them but leave their stuff in the office. | `userdel -r` deletes the user and their home directory. Without it, the home directory remains. |

---

**Next Step:** [Permissions & Admin](./04-permissions.md)
