---
id: structural
title: Structural Design Patterns
---

# 🏗️ Structural Patterns (Connecting the Blocks)

> **Teacher's Secret:** Structural patterns are like the **Glue** of your code. They help different classes work together smoothly, even if they weren't designed to!

## 1. Proxy Pattern (The Bodyguard)
**Simple English:** A middleman that controls access to the "Real" object. 
- **Real-World Case:** **Caching or Security**. Instead of hitting the real Data Server every time, the Proxy checks if the answer is already in memory first.

```mermaid
graph LR
    User --> Proxy[Proxy Object]
    Proxy -- "Validated?" --> Real[Real Service]
```

```typescript
interface Service { run(): void; }

class RealService implements Service {
    run() { console.log("Heavy task running..."); }
}

class ProxyService implements Service {
    private realService = new RealService();
    run() {
        if (this.isAuthenticated()) {
            this.realService.run();
        }
    }
    private isAuthenticated() { return true; }
}
```

---

## 2. Facade Pattern (The Front Desk)
**Simple English:** Providing a "Simple" interface to a "Complex" sub-system. 
- **Real-World Case:** **Home Theater**. To watch a movie, you need to turn on the TV, the Soundbar, and the DVD Player. A **Facade** gives you one button: `watchMovie()`.

```typescript
class HomeTheaterFacade {
    watchMovie() {
        tv.on();
        soundbar.setVolume(20);
        dvdPlayer.play();
    }
}
```

---

## 3. Adapter Pattern (The Multi-Plug)
**Simple English:** Switching the interface so it fits!
- **Real-World Case:** Your app expects `JSON`, but an old 3rd-party API gives you `XML`. The **Adapter** converts it behind the scenes.

```mermaid
graph LR
    App --> Adapter
    Adapter -- "Converts" --> Legacy[Legacy XML API]
```

---

## 💡 Interview Prep: The Layman Summary
**Question: What is the main difference between Proxy and Facade?**
**Answer:** "A **Proxy** is like a security guard standing in front of ONE door (one object). A **Facade** is like a friendly receptionist at a hotel front desk who handles 10 different departments for you so you don't have to talk to all of them."

---

**Next Step:** [Behavioral Patterns (Strategy, Chain of Responsibility)](./behavioral.md)
