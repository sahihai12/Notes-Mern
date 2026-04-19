---
slug: visitor-template-null
title: "Behavioral: Template, Visitor & Null Object"
---

# 🎨 Template, Visitor & Null Object

> **Teacher's Secret:** These patterns are the "Polish" of System Design. A **Template** defines the steps of a recipe but lets others choose the ingredients. A **Visitor** lets you add new powers to old classes without touching them. A **Null Object** is a "Safe Dummy" that prevents your app from crashing.

## 1. Template Method Pattern (The Skeleton)
Use this to define the **Algorithm Structure** and let subclasses fill in the blanks.

- **The Problem:** You have a `data miner` that reads `CSV` and `PDF`. The steps are always: **Open File ➡ Read Data ➡ Close File**. Only "Read Data" is different for each file.
- **The Solution:** Create a `BaseMiner` with a method `mine()`. This method calls `open()`, `parse()`, and `close()`. Subclasses only implement `parse()`. No one can change the *Order* of the steps.
- **Analogy:** A **Cookie Recipe**. The recipe says: "Preheat Oven ➡ Mix Dough ➡ Bake." You can choose Chocolate Chips or Oatmeal, but you MUST follow the steps in order.

---

## 2. Visitor Pattern (The Guest Power)
Use this to separate an algorithm from the object structure on which it operates.

- **The Problem:** You have a `Document` with `Text`, `HTML`, and `Link` elements. You want to add a feature to "Export as XML." If you add `toXML()` to every class, you pollute them.
- **The Solution:** Create an `ExporterVisitor` that "Visits" each element and handles the logic externally.
- **Analogy:** A **Home Inspector**. When an inspector visits your house, they check the plumbing and the wiring. They add the "Expertise" (Algorithm) to your house without your house having to know how to inspect itself.

---

## 3. Null Object Pattern (The Anti-Pattern Fix)
Use this to avoid `if (object != null)` checks everywhere.

- **The Problem:** If a user doesn't have a **Discount Coupon**, your code might crash when it tries to call `coupon.getDiscount()`. You have to add `if (coupon)` everywhere.
- **The Solution:** Create a `NullCoupon` class that implements the `ICoupon` interface but returns `0` discount. Now your code always works because there is always an object.
- **Analogy:** A **Placeholder Image**. If your profile picture fails to load, the website shows a grey "Default Avatar." This prevents the layout from breaking.

---

## 💡 Interview Prep: The Layman Summary
| Pattern | Layman Way (The Analogy) | When to use it? |
| :--- | :--- | :--- |
| **Template** | A **Pre-Filled Form**. You can fill in your name and address, but you can't move the boxes around. | When you want to allow subclasses to refine specific steps of an algorithm without changing its structure. |
| **Visitor** | A **Tourist visiting a Museum**. The tourist (Visitor) brings the camera and the eyes (Logic) to the museum (Object). | When you want to perform operations on all elements of a complex data structure. |
| **Null Object** | A **Dummy Key** for a car. It fits in the lock, but it doesn't start the engine. It's better than having no key at all. | When you want to treat non-existing objects the same as existing ones. |

---

**Next Track:** [Real-World Case Study: Google Docs Architecture](../05-case-studies/1-google-docs.md)
