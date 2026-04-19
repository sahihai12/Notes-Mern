---
id: logger
title: Design Logger System (LLD)
---

# 📝 Design Logger System (LLD)

> **Teacher's Secret:** A Logger is like a **Diary** for your application. We use the **Chain of Responsibility** so that "Info" handlers can pass the baton to "Error" handlers.

## 1. Key Patterns
- **Singleton:** One global logger instance for the whole app.
- **Chain of Responsibility:** Passing logs from INFO -> DEBUG -> ERROR based on severity.

---

## 2. Visually Explained (The Chain)

```mermaid
flowchart TD
    Log[Incoming Log Msg] --> Info{Is INFO?}
    Info -->|Yes| P1[Log to Console]
    Info -->|No| Debug{Is DEBUG?}
    Debug -->|Yes| P2[Log to File]
    Debug -->|No| Error{Is ERROR?}
    Error -->|Yes| P3[Send Email Notify]
    P1 --> Done([Process Complete])
    P2 --> Done
    P3 --> Done
```

---

## 3. The Code (TypeScript / Node.js)

```typescript
enum LogLevel { INFO = 1, DEBUG = 2, ERROR = 3 }

abstract class AbstractLogger {
    protected next?: AbstractLogger;
    
    setNext(next: AbstractLogger) { this.next = next; }

    log(level: LogLevel, msg: string) {
        if (this.canHandle(level)) {
            this.write(msg);
        }
        if (this.next) {
            this.next.log(level, msg);
        }
    }
    protected abstract canHandle(level: LogLevel): boolean;
    protected abstract write(msg: string): void;
}

class InfoLogger extends AbstractLogger {
    protected canHandle(l: LogLevel) { return l === LogLevel.INFO; }
    protected write(m: string) { console.log("INFO: " + m); }
}
```

---

## 💡 Interview Prep: The Layman Summary
**Question: Why did you use a 'Chain' instead of just one big 'switch' statement?**
**Answer:** "If we use a `switch`, every time we want to add a new level (like 'WARNING'), we have to change the main code. With a **Chain**, we just plug in a new link! It makes the system very flexible and 'Open for Extension'."

---

**Next Step:** [Design Chess & Snakes and Ladders](../06-lld-games/1-chess-tic-tac-toe.md)
