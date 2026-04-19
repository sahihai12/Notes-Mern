---
slug: ssh-and-security
title: "SSH Mastery & Security"
---

# 🔑 SSH & Key-Based Security

> **Teacher's Secret:** Connecting to a server with a **Password** is like using a physical door key. If someone steals it, they can get in. **SSH Keys** are like a "Biometric Scanner." Only the person with the "Matching Fingerprint" (Private Key) can enter.

## 1. How it Works: The Magic Pair
- **Public Key:** Like a **Padlock**. You put it on the server door. You don't care if people see it.
- **Private Key:** Like the **Secret Key**. You keep it on your laptop and NEVER share it.

If your laptop has the Private Key that matches the Padlock (Public Key), the door opens!

---

## 2. The DevOps Workflow
To connect to an AWS server or any remote Linux box without a password:

1.  **Generate Keys:**
    ```bash
    ssh-keygen -t rsa -b 4096 -C "your_email@example.com"
    ```
    This creates `id_rsa` (Private) and `id_rsa.pub` (Public) in your `~/.ssh/` folder.

2.  **Upload the Padlock:**
    Copy the content of `id_rsa.pub` into the file `/home/ubuntu/.ssh/authorized_keys` on the server.

3.  **Connect:**
    ```bash
    ssh -i ~/.ssh/id_rsa ubuntu@your-server-ip
    ```

---

## 3. SSH Best Practices
- **Disable Root Login:** Never allow the "King" (root) to login via SSH.
- **Change Default Port:** Change from Port **22** to something secret (like 2222) to avoid hackers.

---

## 💡 Interview Prep: The Layman Summary
| Topic | Layman Way (The Analogy) | Technical Way (The Dev) |
| :--- | :--- | :--- |
| **Public vs Private** | Public is the **Lock**; Private is the **Key**. | Asymmetric encryption using RSA or Ed25519 algorithms. |
| **Passphrase** | Like adding a PIN code to your car key. Even if someone steals the key, they can't start the car. | Encrypting the private key file on disk for extra security. |

---

**Next Step:** [Linux Admin: Monitoring & Automation](./07-monitoring-and-automation.md)
