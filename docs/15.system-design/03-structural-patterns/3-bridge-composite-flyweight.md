---
slug: bridge-composite-flyweight
title: "Structural: Bridge, Composite & Flyweight"
---

# 🌉 Bridge, Composite & Flyweight

> **Teacher's Secret:** These three patterns solve the "Giant Class Problem." **Bridge** separates parts so they can grow independently. **Composite** treats one item and a group of items exactly the same. **Flyweight** is all about saving RAM by sharing data.

## 1. Bridge Pattern (The Decoupler)
Use this to separate an **Abstraction** from its **Implementation**.

- **The Problem:** You have `Circle` and `Square` shapes. You want to support `Red` and `Blue` colors. Using inheritance, you get 4 classes: `RedCircle`, `BlueCircle`, `RedSquare`, `BlueSquare`. If you add a `Green` color, you have to add 2 more classes. This is an "Explosion" of classes!
- **The Solution:** Create a `Shape` class that has a **Reference** to a `Color` interface. Now you can add colors or shapes independently.
- **Analogy:** A **Switch and a Lightbulb**. The switch doesn't care if the bulb is LED, Halogen, or smart-bulb. They are "Bridged" by a standard socket.

---

## 2. Composite Pattern (The Tree)
Use this to build a part-whole hierarchy (Trees).

- **The Problem:** You have a **File System**. A `Folder` contains multiple `Files`. 
- **The Solution:** Make `File` and `Folder` implement the same `FileSystemItem` interface. Now, when you call `getSize()`, the folder just loops through its children and calls their `getSize()`. The user doesn't care if they are touching a single file or a folder.
- **Analogy:** A **Company Hierarchy**. A `Manager` is an employee, and a `Developer` is an employee. You can give a "Task" to either. If you give it to a Manager, they divide it among their team.

---

## 3. Flyweight Pattern (The RAM Saver)
Use this to share common data between thousands of objects.

- **The Problem:** You are building a game like **Total War** with 10,000 soldiers. Every soldier has a "Texture" (Image) that takes 5MB. 10,000 * 5MB = **50GB RAM!** Your app will crash.
- **The Solution:** Store the 5MB Texture **once** in a "Flyweight Factory." The 10,000 soldiers just have a "Pointer" to that one image.
- **Analogy:** **Public Transportation**. Instead of 1,000 people owning 1,000 cars, they all share one Bus. It saves "Space" on the road.

---

## 💡 Interview Prep: The Layman Summary
| Pattern | Layman Way (The Analogy) | When to use it? |
| :--- | :--- | :--- |
| **Bridge** | A **Remote Control** and a **TV**. You can upgrade the remote without changing the TV, and vice versa. | When you want to avoid a permanent binding between an abstraction and its implementation. |
| **Composite** | A **Russian Nesting Doll**. The big doll and the tiny doll are both "Dolls." | When you want clients to be able to ignore the difference between compositions of objects and individual objects. |
| **Flyweight** | **Digital Fonts**. Every letter 'A' in this document doesn't store its own design. They all just point to the 'A' design in the Font File. | When an application uses a vast number of objects and memory is a concern. |

---

**Next Track:** [LLD Behavioral Patterns: Strategy & Observer](../04-behavioral-patterns/1-strategy-observer.md)
