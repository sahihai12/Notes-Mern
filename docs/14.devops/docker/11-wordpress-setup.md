---
slug: wordpress-setup
title: "WordPress, MySQL & phpMyAdmin"
---

# 📝 Full Practical (WordPress 3-Tier Setup)

> **Teacher's Secret:** Now we are playing with the big boys! We will build a complete Website (WordPress), a Database (MySQL), and a UI (phpMyAdmin) all working together in their own private network.

## 1. The Strategy
We will create a network called `wp-network`. Everything will live inside it.

```bash
# 1. Create the Private Network
docker network create wp-network

# 2. Launch the Secure Database
docker run -d --name mysql-db --network wp-network -e MYSQL_ROOT_PASSWORD=secret -e MYSQL_DATABASE=wordpress mysql:5.7

# 3. Launch WordPress (Connect to mysql-db)
docker run -d --name my-site --network wp-network -p 8080:80 -e WORDPRESS_DB_HOST=mysql-db -e WORDPRESS_DB_PASSWORD=secret wordpress

# 4. Launch phpMyAdmin (Connect to mysql-db)
docker run -d --name pma --network wp-network -p 8081:80 -e PMA_HOST=mysql-db phpmyadmin
```

---

## 2. Testing the Result
1.  **Visit `localhost:8080`**: You will see the WordPress Setup Screen!
2.  **Visit `localhost:8081`**: You can see the database tables that WordPress just created.

---

## 💡 Interview Prep: The Layman Summary
| Topic | Layman Way (The Analogy) | Technical Example |
| :--- | :--- | :--- |
| **Multi-Container Apps** | Like a kitchen: One person shops (DB), one cooks (App), one serves (Web). They must talk! | A microservices architecture where services communicate via service discovery. |
| **DB Host** | The address of the warehouse where all your goods are stored. | The hostname or IP of the database service provider. |

---

**Next Step:** [Custom Images & NGINX Setup](./12-custom-images.md)
