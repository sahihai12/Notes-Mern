---
id: automation-procedures-triggers
title: Automation (Procedures & Triggers)
---

# Automation (Procedures & Triggers)

> Why do manually what the database can do for you? Automation helps keep your logic close to your data.

## 1. Stored Procedures (The "Function")
A Stored Procedure is essentially a function that lives in the database. 
- **Use Case:** A complex task like "Process Order" that involves updating 5 different tables. No need to send 5 commands from Node.js; just call one procedure.

```sql
DELIMITER //
CREATE PROCEDURE ProcessOrder(IN orderId INT)
BEGIN
    UPDATE orders SET status = 'Processed' WHERE id = orderId;
    UPDATE inventory i JOIN order_items oi ON i.id = oi.product_id 
        SET i.stock = i.stock - oi.qty WHERE oi.order_id = orderId;
END //
DELIMITER ;

-- Calling it from your MERN app:
CALL ProcessOrder(12345);
```

## 2. Triggers (The "Watcher")
A Trigger is a script that runs **automatically** when an event (Insert, Update, or Delete) happens.
- **Use Case: Audit Logs.** Every time a user's balance is changed, log it in a separate `audit_log` table for safety.

```mermaid
graph LR
    A[Update Balance] --> B{Trigger: AFTER UPDATE}
    B --> C[(Audit Table)]
    B --> D[Main Balance Updated]
```

### Example: Audit Tracking
```sql
CREATE TRIGGER log_price_change
BEFORE UPDATE ON products
FOR EACH ROW
BEGIN
    IF OLD.price <> NEW.price THEN
        INSERT INTO price_history(product_id, old_price, new_price)
        VALUES (OLD.id, OLD.price, NEW.price);
    END IF;
END;
```

---

## 💡 Topic-Wise Interview Prep

### Q1: What is the main difference between a Procedure and a Function?
**Answer:** A **Function** must return exactly one value and can be used inside a `SELECT` statement (like `ABS()` or `UPPER()`). A **Stored Procedure** can return multiple values (or none) and is called using the `CALL` keyword.

### Q2: Why should you go easy on Triggers?
**Answer:** Triggers are hidden. If you have too many, it becomes very hard to debug your database because "magic" things happen automatically every time you update a row. They can also slow down write operations significantly.

---

**Next Step:** [Scaling (Table Partitioning)](./18-table-partitioning.md)
