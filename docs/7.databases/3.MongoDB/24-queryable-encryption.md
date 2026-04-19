---
id: queryable-encryption-24
title: Queryable Encryption
---

# Queryable Encryption

> Queryable Encryption (QE) is a groundbreaking security feature (v6.0+) that allows searching encrypted data without the database server ever seeing the plaintext.

## Zero-Trust Security
Unlike "Encryption at Rest," QE protects data while it is in Use (in memory and during processing).

    a. Client-Side Logic
        - Encryption and Decryption happen on the **Application Server**.
        - The Database Server only sees "blind" ciphertext.
        
    b. Query Support
        - **Equality:** Find exact matches on encrypted fields.
        - **Range (v8.0+):** Find numerical ranges on encrypted data.

    c. Key Management Service (KMS)
        - Pairs with cloud providers (AWS KMS, Azure Key Vault, Google Cloud KMS).
        - Your Master Keys are never stored on the MongoDB server.

## Comparison: QE vs. At-Rest
| Layer | Data Status on Server | Access Control |
| :--- | :--- | :--- |
| **Encryption at Rest** | Plaintext in Memory. | DBAs can see data. |
| **Queryable Encryption** | Always Ciphertext. | Only the App (with Keys) can see data. |

---

## Interview Prep
**Q1: How does Queryable Encryption differ from standard Encryption at Rest?**
**Answer:** Encryption at Rest only protects data on the disk. Queryable Encryption protects data in the database's memory as well. Even the Database Administrator (DBA) cannot see the actual data—only the application with the decryption keys can.

**Q2: What is the "crypt_shared" library in the context of Queryable Encryption?**
**Answer:** It is a dynamic library provided by MongoDB that handles the complex encryption logic on the client side. The MongoDB driver uses this library to automatically encrypt queries and decrypt results.
---

**[← Previous Step](./23-ldap-kerberos.md)** | **[Back to Roadmap](./01-getting-started.md)**
