---
slug: phpmyadmin-mapping
title: "phpMyAdmin & MySQL Mapping"
---

# 🔗 Connecting Containers (phpMyAdmin & MySQL)

> **Teacher's Secret:** Databases like MySQL are powerful but boring to look at (just a black screen). **phpMyAdmin** is like the "Admin UI" for your database. But how do they talk to each other when they are in different "Apartments" (Containers)?

## 1. Step 1: Start MySQL
```bash
docker run -d --name db-mysql -e MYSQL_ROOT_PASSWORD=mysecret mysql:8.0
```

---

## 2. Step 2: Start phpMyAdmin & Link it
We need to tell phpMyAdmin which server to connect to using an environment variable.
```bash
docker run -d -p 8081:80 --name my-admin --link db-mysql:db -e PMA_HOST=db-mysql phpmyadmin
```
- **PMA_HOST:** Tell phpMyAdmin the name of the database container.
- **-p 8081:80:** Visit `localhost:8081` to see your database UI!

---

## 💡 Interview Prep: The Layman Summary
| Topic | Layman Way (The Analogy) | Technical Example |
| :--- | :--- | :--- |
| **Container Linking** | Like a guest (phpMyAdmin) knowing the room number of the security guard (MySQL). | DNS resolution of container names within the default bridge network. |
| **Environment Variables** | The "Settings" you choose for a new app on your phone. | Configuration parameters passed to the container's entrypoint script. |

---

**Next Step:** [Custom Bridge Networks](./10-bridge-networks.md)
