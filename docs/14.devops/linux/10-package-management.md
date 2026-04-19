---
slug: package-management
title: "Package Management & Services"
---

# 📦 Packages, Services & Connectivity

> **Teacher's Secret:** Before you can build an app, you need tools. **Package Managers** are like the "App Store" for Linux, and **Services** are the background workers (like a chef in the kitchen) that keep your apps running 24/7.

## 1. Package Managers (The App Stores)
Depending on your Linux version, you use a different "Store."

| Manager | System | Common Commands |
| :--- | :--- | :--- |
| **apt** | Ubuntu/Debian | `sudo apt update`, `sudo apt install nginx` |
| **yum / dnf** | CentOS/RHEL | `sudo yum update`, `sudo yum install git` |
| **wget / curl** | All Systems | used to download files directly from a URL. |

### wget vs curl
- **`wget <url>`**: Simply downloads the file to your folder.
- **`curl <url>`**: "Fetches" the content. By default, it prints the HTML to your screen. (Use `curl -o filename <url>` to save it).

---

## 2. Managing Services (systemctl)
Once an app (like Nginx) is installed, you need to manage its "Work Status."
- **`systemctl start <service>`**: Turn it ON.
- **`systemctl stop <service>`**: Turn it OFF.
- **`systemctl status <service>`**: Is it working or holding an error?
- **`systemctl restart <service>`**: Turn it off and back on (The "Reset").
- **`systemctl enable <service>`**: Make sure it starts automatically when the server reboots.

---

## 3. Remote Connectivity (The DevOps Essentials)
- **`ping google.com`**: Check if you are connected to the internet.
- **`ssh-keygen`**: Create a security key for password-less login.
- **`ssh ubuntu@1.2.3.4`**: Teleport into a remote server.

---

## 💡 Interview Prep: The Layman Summary
| Topic | Layman Way (The Analogy) | Technical Way (The Dev) |
| :--- | :--- | :--- |
| **`start` vs `enable`** | `start` is like turning on the TV now. `enable` is like setting the TV to turn on automatically every morning at 7 AM. | `start` affects the current session; `enable` affects the boot-time configuration. |
| **`apt` vs `dpkg`** | `apt` is like the App Store (it finds and downloads everything for you). `dpkg` is like a file you downloaded from a website; you have to install it manually. | `apt` handles dependencies automatically; `dpkg` is a low-level tool for individual .deb files. |

---

**Next Track:** [Networking Mastery](../networking/01-osi-model.md)
