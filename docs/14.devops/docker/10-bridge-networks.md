---
slug: bridge-networks
title: "Custom Bridge Networks"
---

# 🌉 Custom Bridge Networks (Private Parties)

> **Teacher's Secret:** By default, all containers are in the same "Hallway." But for high security, you want to create a **Private Room** (Network) where only your Web App and your DB can talk to each other.

## 1. Why create a network?
In the "Default" network, containers can't find each other by **Name**. You have to use their scary, changing IP addresses.
In a **Custom Network**, Docker gives you a "Private DNS." You just type `mysql-db` and Docker finds it!

---

## 2. Setting it up
```bash
# 1. Create the room
docker network create my-social-network

# 2. Put the DB inside
docker run -d --name db --network my-social-network -e MYSQL_ROOT_PASSWORD=secret mysql

# 3. Put the App inside
docker run -d --name web-app --network my-social-network my-custom-app
```
Now, `web-app` can talk to `db` simply by using the word `db`!

---

## 💡 Interview Prep: The Layman Summary
| Topic | Layman Way (The Analogy) | Technical Way (The Dev) |
| :--- | :--- | :--- |
| **Bridge Network** | Like a router in your house that lets your laptop talk to your TV. | A software-defined network that allows containers on the same host to communicate. |
| **User-Defined Bridge** | A VIP lounge where only invited guests can chat. | Provides automatic DNS resolution between containers. |

---

**Next Step:** [WordPress, MySQL and phpMyAdmin](./11-wordpress-setup.md)
