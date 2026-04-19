---
id: security-basics-22
title: Security & Roles
---

# Security & Roles

> Security in MongoDB is built on the principle of "Least Privilege." You should only grant users the specific permissions they need for their job.

## 1. Authentication (Who are you?)
By default, anyone can connect to a local MongoDB. In production, you must enable **SCRAM** (Salted Challenge Response Authentication Mechanism).
- **Process:** Create an admin user first, then enable authorization in the `mongod.conf`.

## 2. RBAC (What can you do?)
**Role-Based Access Control (RBAC)** allows you to assign specific roles to users.

    a. Built-in Roles
        - `read`: Read-only access to a database.
        - `readWrite`: Full access to modify data in a database.
        - `dbAdmin`: Permission to manage indexes and stats.
        - `userAdmin`: Permission to create/remove other users.

    b. Custom Roles
        - You can define granular permissions if built-in roles are too broad.

## 3. SSL/TLS (Encryption in Transit)
- **Concept:** SSL/TLS encrypts the connection between your application and the database.
- **Why it matters:** Prevents attackers from "sniffing" your data as it travels across the network.
- **Implementation:** Requires a Certificate (.pem) and must be enabled in the configuration file.

---

## Technical Summary
| Security Layer | Role | Example Command |
| :--- | :--- | :--- |
| **User Creation** | Identity. | `db.createUser({ user: "sahil", ... })` |
| **Roles** | Authorization. | `roles: [{ role: "readWrite", db: "test" }]` |
| **SSL/TLS** | Network Privacy. | `--tlsMode requireTLS` |

---

## Interview Prep
**Q1: What is the first thing you should do after installing MongoDB for a production server?**
**Answer:** Enable Authentication and Authorization. Create an administrative user with the `root` role and ensure that the database requires a password for all connections.

**Q2: What is the difference between Authentication and Authorization?**
**Answer:** **Authentication** verifies who the user is (Login/Password). **Authorization** determines what that user is allowed to do (Permissions/Roles).
---

**[← Previous Step](./21-backup-restore.md)** | **[Next Step: (Continues)](./23-ldap-kerberos.md) →**
