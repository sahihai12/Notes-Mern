---
sidebar_position: 3
title: 🛡️ rbac (auth-rbac-licensing)
---

# 🛡️ auth-rbac-licensing (rbac)

## 1. 🎯 Purpose
* **Core Security Layer:** Manages Authentication (AuthN), Authorization (AuthZ), and Licensing (Subscription usage).
* **Problem Solved:** Centralizes complex hierarchical permission logic so that business services (like `1data-backend`) can remain stateless and "security-blind."

## 2. 🏗️ Architecture Overview
* **Framework:** NestJS (Enterprise Node.js framework).
* **Pattern:** Clean Architecture with **CQRS** (Command Query Responsibility Segregation).
* **Communication:** Decoupled via RS256 JWTs and Kafka event broadcasting.

## 3. 🧠 Core Logic & Senior Patterns

### 🔐 Asymmetric Authentication (RS256)
* **The Pattern:** Instead of a shared secret (HS256), this service uses a Private Key to sign JWTs and exposes a Public Key for other services.
* **Staff Engineer Takeaway:** This eliminates networking overhead. Downstream services can verify tokens locally without ever talking to the RBAC service during an API request.

### 🏢 Hierarchical Multi-Tenancy
* **Isolation Strategy:** Implements "Sites" within "Organizations". All data is partitioned by `tenantId`.
* **Logic:** Permissions are evaluated through a chain: `User` -> `Role` -> `Permission` -> `Feature`.

### 📊 Licensing & Metering
* **Quota Enforcement:** Tracks real-time usage (e.g., number of BOMs uploaded) against the user's plan limits.
* **Consistency:** Uses a dedicated Metering Client to ensure usage records are credited asynchronously without blocking administrative actions.

## 4. ⚙️ Tech Stack & Why
* **NestJS/CQRS:** Essential for maintaining a security service. Segregates "Write" logic (changing permissions) from "Read" logic (checking access).
* **Redis:** High-speed storage for OTP (One-Time Passwords).
* **MongoDB:** Chosen for its flexibility in modeling complex, nested permission arrays and site configurations.

---

### 🔥 Interview Questions & Answers (Senior Staff Level)

#### Q1: Tradeoff: Why use RS256 (Asymmetric) instead of HS256 (Symmetric) JWTs?
**Answer:** In a microservices architecture, **RS256 is superior for decoupling**. With HS256, every single service (Backend, PDF, AI) would need to share a secret key with the RBAC service to verify tokens. This is a massive security risk; if one service is compromised, the entire authentication system is broken. With RS256, only the RBAC service has the **Private Key** (to sign). All other services only have the **Public Key** (to verify). They can verify the token locally without any network calls to the identity service, and without risks of key leakage.

#### Q2: Security: How do you handle "Instant Revocation" (Logout) with stateless JWTs?
**Answer:** Since JWTs are stateless and immutable until they expire, we use a **two-layered approach**:
1. **Short-lived Access Tokens:** We keep access tokens short (e.g., 15 minutes). For most cases, the user just waits for the token to expire.
2. **Redis Revocation List:** For high-security "hard logouts," we store the `jti` (unique JWT ID) in a Redis "Blacklist" set with an expiry matching the token's remaining TTL. Downstream services check this cache before granting access. This combines the performance of statelessness with the control of statefulness.

#### Q3: Database: MongoDB is NoSQL, but RBAC is relational. Why did you choose Mongo?
**Answer:** While the relationships (User -> Role) are relational, the **permission sets are highly unstructured and hierarchical**. A user might have specific "Feature Overrides" or "Menu Visibility" that change frequently. MongoDB's document model allows us to embed these complex permission trees directly into the user or organization document, avoiding expensive 7-table JOINs that a traditional SQL DB would require on every request.

#### Q4: Scaling: What happens if the RBAC service goes down?
**Answer:** This is a "Critical Path" service. To scale and ensure reliability:
1. **Horizontal Scaling:** We run multiple pods of the RBAC service behind a load balancer.
2. **Public Key Caching:** Downstream services cache the Public Key. Even if RBAC is temporarily down, existing users with valid JWTs can still access the Backend because the Backend doesn't need to "talk" to RBAC to verify the signature.

### 👶 Layman Explanation
The **Bouncer and the Ticketing System**. It checks your ID, gives you a highly secure wristband (JWT), and tracks if your VIP pass has run out of points (Licensing). The wristband is special—it can be checked by any guard in the building without them having to call the front office.
