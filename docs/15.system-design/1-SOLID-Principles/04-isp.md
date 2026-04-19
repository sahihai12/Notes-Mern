---
id: isp
title: Interface Segregation Principle (ISP)
---

# 🚀 I - Interface Segregation Principle (ISP)

> **Teacher's Secret:** Have you ever seen a remote control with 100 buttons when you only use 3? It’s confusing, right? ISP is about giving your code only the "buttons" it actually needs to press.

## 1. The Core Idea
"Clients should not be forced to depend upon interfaces that they do not use."

### Real-World Analogy: The Restaurant Menu
Imagine you go to a coffee shop and they have a "Master Menu" that includes Coffee, Pizza, Car Repairs, and Haircuts. 
Even though you only want coffee, you have to read the entire menu and might accidentally try to order a "Medium Roast Haircut." 
**ISP says: Give the customer a Coffee Menu.**

---

## 2. Visually Explained (UML)

```mermaid
classDiagram
    interface Printer { +print() }
    interface Scanner { +scan() }
    interface FaxMaster { +fax() }
    
    class BasicInkjet { +print() }
    class OfficeGiant { +print() +scan() +fax() }
    
    Printer <|-- BasicInkjet
    Printer <|-- OfficeGiant
    Scanner <|-- OfficeGiant
    FaxMaster <|-- OfficeGiant
```

---

## 3. The Code (TypeScript / Node.js)

```typescript
// ❌ BAD: One giant interface forces every printer to handle Faxing.
interface IMachine {
    print(): void;
    scan(): void;
    fax(): void;
}

class SimplePrinter implements IMachine {
    print() { console.log("Printing..."); }
    scan() { /* ❌ Error: I can't scan! */ }
    fax() { /* ❌ Error: I can't fax! */ }
}

// ✅ GOOD: Split into specialized interfaces (Segregation).
interface IPrinter { print(): void; }
interface IScanner { scan(): void; }
interface IFax     { fax(): void; }

class SimplePrinter implements IPrinter {
    print() {
        console.log("Printing clearly! Only what I need.");
    }
}

class SuperMachine implements IPrinter, IScanner, IFax {
    print() { /* ... */ }
    scan() { /* ... */ }
    fax() { /* ... */ }
}
```

---

## 💡 Interview Prep: The Layman Summary
**Question: Why is ISP important?**
**Answer:** "Imagine a giant toolkit. If you only need a hammer, but your boss says you MUST carry a 50kg chainsaw too because it's part of the 'Standard Tool Set,' you'll get tired fast. ISP allows us to give developers a lightweight hammer they can actually use."

---

**Next Step:** [Dependency Inversion Principle (DIP)](./dip.md)
