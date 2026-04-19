---
slug: ocp
title: "O: Open/Closed Principle"
---

# 🔓 O - Open/Closed Principle (OCP)

> **Teacher's Secret:** This is the most "Protective" design pattern. It says: **"Don't touch working code."** When you want to add a new feature, don't open the original file and add an `if/else`. Instead, write **New Code** that plugs into the existing system.

## 1. The Official Rule
**"Software entities should be open for extension, but closed for modification."**

- **Open for Extension:** You should be able to make the class do new things.
- **Closed for Modification:** You should not have to rewrite the original class to do those new things.

---

## 2. Real-World Analogy: The Wall Socket
Think of the **Electric Wall Socket** in your house.
- It is **Closed for Modification**: You don't drill a hole in the wall and rewire the whole house just to use a new Toaster.
- It is **Open for Extension**: You use a "Plug." Any device with a standard plug (Interface) can get power. Whether it's a Phone, a TV, or a Hairdryer, the Wall Socket doesn't change!

---

## 3. Mermaid Diagram: Payment System OCP
```mermaid
flowchart TD
    subgraph Closed[Core System]
        Processor[PaymentProcessor]
    end
    subgraph Open[Extensions]
        Processor --> P1[PayPal Plugin]
        Processor --> P2[Stripe Plugin]
        Processor --> P3[Crypto Plugin]
    end
```

---

## 4. Code Lab: The Area Calculator
### ❌ Violation (Modifying old code)
Every time we add a new shape (Circle, Triangle), we have to open this class and add a new `else if`. This is dangerous because we might break the existing "Square" logic.
```javascript
class AreaCalculator {
    calculate(shape) {
        if (shape.type === "square") {
            return shape.size * shape.size;
        } else if (shape.type === "circle") {
            return Math.PI * shape.radius * shape.radius;
        }
    }
}
```

### ✅ Clean OCP (Extending with Objects)
Now, any new shape just needs a `calculateArea()` method. The `AreaProcessor` never has to change again.
```javascript
class Square { calculateArea() { ... } }
class Circle { calculateArea() { ... } }

class AreaProcessor {
    getTotalArea(shapes) {
        return shapes.reduce((total, shape) => {
            return total + shape.calculateArea(); // Polymorphism! ✅
        }, 0);
    }
}
```

---

## 💡 Interview Prep: The Layman Summary
| Layman Way (The Analogy) | Technical Component | Why do it? |
| :--- | :--- | :--- |
| **A Phone Case**. You add protection and style (Extension) without taking the phone apart (Modification). | **Polymorphism** and **Interfaces**. | Zero risk of breaking features that are already tested and working "in production." |

---

**Next Step:** [L: Liskov Substitution Principle](./03-lsp.md)
