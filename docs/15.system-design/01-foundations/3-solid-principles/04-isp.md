---
slug: isp
title: "I: Interface Segregation Principle"
---

# 🍴 I - Interface Segregation Principle (ISP)

> **Teacher's Secret:** This is the **"Menu"** principle. When you go to a burger joint, you don't want to see the "Plumbing Repair Costs" or the "Manager's Salary" on the menu. You only want the food. In coding, don't force a class to depend on methods it will never use.

## 1. The Official Rule
**"A client should never be forced to depend on methods it does not use."**

Instead of one giant "Fat" interface, we should split it into many smaller, specific "Role" interfaces.

---

## 2. Real-World Analogy: The Restaurant Menu
Imagine a **Universal Menu** that every restaurant in the world MUST use.
- A **Coffee Shop** would have to list: `Espresso`, `Latte`, `Pasta`, `Sushi`, and `Steak`.
- The barista has to constanty say: "We don't do steak. We don't do sushi."
- This is a waste of time and creates confusion. **ISP says: Give the Coffee Shop a 'Drink Menu' and the Steakhouse a 'Meat Menu'.**

---

## 3. Mermaid Diagram: Interface Splitting
```mermaid
flowchart TD
    classDef violation fill:#f96,stroke:#333;
    classDef good fill:#9f6,stroke:#333;

    Fat[Giant Interface: Read + Write + Delete]:::violation
    
    I1[IReader: Read only]:::good
    I2[IWriter: Write only]:::good
    I3[IDeleter: Delete only]:::good

    SmartComponent --> I1
    AdminComponent --> I1
    AdminComponent --> I2
    AdminComponent --> I3
```

---

## 4. Code Lab: The Smart Printer
### ❌ Violation (Forcing useless methods)
A simple "Old Printer" only knows how to print. But since it uses the `IMachine` interface, it's forced to implement `scan()` and `fax()`, even if it does nothing with them.
```javascript
// Fat Interface
interface IMachine {
    print();
    scan();
    fax();
}

class OldPrinter implements IMachine {
    print() { console.log("Printing..."); }
    scan() { /* Not supported, but must implement */ }
    fax() { /* Not supported, but must implement */ }
}
```

### ✅ Clean ISP (Specific Roles)
We split the responsibilities. The "Old Printer" only plugs into what it actually does.
```javascript
interface IPrinter { print(); }
interface IScanner { scan(); }

class OldPrinter implements IPrinter {
    print() { console.log("Printing..."); }
}

class SuperMachine implements IPrinter, IScanner {
    print() { ... }
    scan() { ... }
}
```

---

## 💡 Interview Prep: The Layman Summary
| Layman Way (The Analogy) | Technical Component | Why do it? |
| :--- | :--- | :--- |
| **A Custom Playlist**. You only want 5 songs, not the entire 10,000-song library. | **Fine-grained Interfaces**. | Reduces "Fat" classes and makes the code much more decoupled and reusable. |

---

**Next Step:** [D: Dependency Inversion Principle](./05-dip.md)
