---
slug: srp
title: "S: Single Responsibility Principle"
---

# 🚀 S - Single Responsibility Principle (SRP)

> **Teacher's Secret:** A class should be like a **Specialized Doctor**. If you have a heart problem, you go to a Cardiologist, not a "General Human Mechanic" who also fixes sinks and paints houses. If a class does too much, changing one thing might break everything else.

## 1. The Official Rule
**"A class should have one, and only one, reason to change."**

This doesn't mean a class can only have one method. It means all methods in the class should be related to a **Single Purpose**.

---

## 2. Real-World Analogy: The Swiss Army Knife vs. The Scalpel
- **Violation:** A Swiss Army Knife tries to be a knife, a saw, a bottle opener, and a screwdriver. It's "Okay" at everything but "Great" at nothing. If the saw blade rusts, you might have to throw away the whole tool.
- **SRP Followed:** A **Surgeon's Scalpel**. It has one job: cutting precisely. If it gets dull, you replace the blade. The handle doesn't care.

---

## 3. Mermaid Diagram: SRP in Action
```mermaid
flowchart TD
    classDef violation fill:#f96,stroke:#333,stroke-width:2px;
    classDef good fill:#9f6,stroke:#333,stroke-width:2px;

    V[User Class: logic + db + email]:::violation
    
    S1[User: logic]:::good
    S2[UserRepository: database]:::good
    S3[EmailService: notifications]:::good

    V -->|Refactor| S1
    V -->|Refactor| S2
    V -->|Refactor| S3
```

---

## 4. Code Lab: The User Service
### ❌ Violation (The "God" Class)
This class handles authentication, database saving, AND email sending.
```javascript
class UserService {
    async signup(userData) {
        // 1. Validation Logic
        if (!userData.email.includes("@")) throw new Error("Invalid email");

        // 2. Database Logic
        await db.users.insert(userData);

        // 3. Email Logic
        await smtp.send("Welcome!", userData.email);
    }
}
```

### ✅ Clean SRP (Separated Concerns)
Now, if you switch from MySQL to MongoDB, you only touch `UserRepository`. If you switch from SMTP to SendGrid, you only touch `EmailService`.
```javascript
class User {
    constructor(data) { this.data = data; }
    validate() { /* validation logic */ }
}

class UserRepository {
    save(user) { /* database logic */ }
}

class EmailService {
    sendWelcome(email) { /* email logic */ }
}
```

---

## 💡 Interview Prep: The Layman Summary
| Layman Way (The Analogy) | Technical Component | Why do it? |
| :--- | :--- | :--- |
| **A Professional Chef**. One guy handles the grill, one handles salads. | **Separation of Concerns (SoC)**. | Easier to test, lower risk of "Butterfly Effect" bugs. |

---

**Next Step:** [O: Open/Closed Principle](./02-ocp.md)
