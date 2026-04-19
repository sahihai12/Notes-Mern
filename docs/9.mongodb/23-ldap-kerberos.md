---
id: ldap-kerberos-23
title: LDAP & Kerberos
---

# LDAP & Kerberos

> Enterprise environments use centralized systems to manage thousands of users. MongoDB integrates with these systems for secure authentication.

## core Enterprise Protocols

    a. LDAP (User Management)
        - **Lightweight Directory Access Protocol** acts as a centralized "Company Phonebook".
        - **Logic:** MongoDB verifies passwords against the LDAP server and maps LDAP Groups to MongoDB Roles.
        - **Use Case:** Automating access for a new employee based on their department.

    b. Kerberos (Ticket-Based)
        - Provides secure, **Password-less** authentication through Single Sign-On (SSO).
        - **Logic:** You log into your OS, receive a "Ticket," and MongoDB accepts that Ticket.
        - **Security:** Passwords never travel across the network.

## Comparison Summary
| Protocol | Best For | Technical Note |
| :--- | :--- | :--- |
| **LDAP** | Identity Management | Stores User/Group metadata. |
| **Kerberos** | High-Security SSO | Prevents password theft. |

---

## Interview Prep
**Q1: What is the benefit of integrating MongoDB with LDAP?**
**Answer:** It centralizes user management. When an employee leaves the company and is removed from the central LDAP directory, their access to the MongoDB database is automatically revoked without needing manual DB changes.

**Q2: How does Kerberos improve security compared to standard password login?**
**Answer:** Kerberos uses cryptographically secure tickets. The user's password is never actually sent over the network, which protects against "Man-in-the-Middle" attacks and password sniffing.
---

**[← Previous Step](./22-security-basics.md)** | **[Next Step: (Continues)](./24-queryable-encryption.md) →**
