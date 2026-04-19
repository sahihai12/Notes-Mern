---
slug: cidr-subnetting
title: "CIDR & Subnetting (The Modern Standard)"
---

# 🌐 CIDR & Subnetting

> **Teacher's Secret:** The old "Class" system was like fixed-size boxes. If you had 300 employees, you were forced to buy a "Class B" box that holds 65,000 people. That's a huge waste of money! **CIDR** is like a custom box that fits exactly what you need.

## 1. Why CIDR? (Classless Inter-Domain Routing)
In the 90s, the internet almost ran out of IP addresses. CIDR was invented to allow us to chop IPs into any size we want, not just "Small, Medium, or Large."

---

## 2. The Slash Notation (e.g., /24)
Instead of typing `255.255.255.0`, we just type `/24`.
- **The Number** tells you how many bits are "Locked" (The Network Part) and how many are "Free" (The Host Part).

| CIDR Prefix | Equivalent Subnet Mask | Total Available IPs | Real-World Use |
| :--- | :--- | :--- | :--- |
| **/32** | 255.255.255.255 | 1 | A single specific server. |
| **/24** | 255.255.255.0 | 256 | A small office or a subnet. |
| **/16** | 255.0.0.0 | 65,536 | A standard AWS VPC size. |
| **/8** | 255.0.0.0 | 16 Million | A massive corporate network. |

---

## 3. Real-World Case: Docker & AWS
When you create a project in AWS (VPC) or a custom network in Docker, you **must** specify a CIDR range.
- **Example:** `10.0.0.0/16`. This gives your project 65,000 possible internal IP addresses for your microservices.

---

## 💡 Interview Prep: The Layman Summary
| Topic | Layman Way (The Analogy) | Technical Way (The Dev) |
| :--- | :--- | :--- |
| **CIDR** | Like being able to buy exactly the amount of land you need for your house, instead of having to buy an entire city block. | A method for allocating IP addresses that replaces the rigid A/B/C class system. |
| **Subnetting** | Like taking one big house and dividing it into smaller apartments. | Dividing a large network into smaller segments to improve security and performance. |

---

**Next Step:** [Linux Admin: SSH & Security](../linux/06-ssh-and-security.md)
