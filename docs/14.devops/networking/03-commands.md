---
slug: commands
title: "Network Troubleshooting Commands"
---

# 🛠️ The DevOps Network Toolkit

> **Teacher's Secret:** Being a DevOps engineer means you are a **Detective**. When a website is down, you need to find out: Is the server dead? Is the port closed? Or is the DNS lying?

## 1. Is the Server Alive?
- **ping google.com:** Send a "Hello" and wait for a "Hi back."
- **mtr / traceroute:** See exactly which cities/routers your data travels through to reach the destination.

---

## 2. Is the Port Open?
- **telnet 192.168.1.1 80:** Try to "Knock on the door" of a specific port.
- **nmap localhost:** Scan the server to see a list of ALL open doors (ports). **(The #1 Tool for Security)**.
- **netstat -antp:** Show "Who is talking to whom?" right now on my server.

---

## 3. Dealing with Names (DNS)
- **dig www.google.com:** The modern way to ask "What is the IP of this name?"
- **nslookup:** The older, simpler version of `dig`.

---

## 💡 Interview Prep: The Layman Summary
| Command | Layman Way (The Analogy) | Technical Example |
| :--- | :--- | :--- |
| **`nmap`** | Like walking around a building and checking every window to see if it's locked. | Scanning for open ports and vulnerable services. |
| **`ip addr`** | Looking at your own ID card to see your home address. | Verifying the local IP assigned to a NIC (Network Interface Card). |
| **`dig`** | Calling the phonebook directory to look up a number. | Querying DNS Name Servers for A/CNAME/MX records. |

---

**Next Step:** [Docker Hero Series: The Basics](../../14.devops/docker/01-basics.md)
