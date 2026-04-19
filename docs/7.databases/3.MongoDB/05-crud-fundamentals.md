---
id: crud-fundamentals-05
title: CRUD Fundamentals
---

# CRUD Fundamentals

> CRUD stands for Create, Read, Update, and Delete. These are the four basic operations of any database system.

## 1. Create (Insert)
Adding new documents to a collection.

    a. db.collection.insertOne()
        - Adds a single document.
        ```javascript
        db.users.insertOne({ name: "Sahil", age: 25 })
        ```
    b. db.collection.insertMany()
        - Adds an array of documents.
        ```javascript
        db.users.insertMany([{ name: "Arjun" }, { name: "Aditi" }])
        ```

## 2. Read (Find)
Retrieving documents from a collection.

    a. db.collection.find()
        - Returns a cursor to the matching documents.
        ```javascript
        db.users.find({ name: "Sahil" })
        ```
    b. db.collection.findOne()
        - Returns the first document that matches the criteria.

## 3. Update
Modifying existing documents.

    a. db.collection.updateOne()
        - Updates the first document that matches the filter.
        ```javascript
        db.users.updateOne({ name: "Sahil" }, { $set: { age: 26 } })
        ```
    b. db.collection.updateMany()
        - Updates all documents that match the filter.

## 4. Delete
Removing documents from a collection.

    a. db.collection.deleteOne()
        - Removes the first document that matches the filter.
    b. db.collection.deleteMany()
        - Removes all documents that match the filter.
        ```javascript
        db.users.deleteMany({ age: { $lt: 18 } })
        ```

---

## Interview Prep
**Q1: What is the return value of `insertOne()`?**
**Answer:** It returns an object containing `acknowledged: true` and the `insertedId` of the new document.

**Q2: What happens if you use `update()` without the `$set` operator?**
**Answer:** **Danger!** Without `$set`, the entire document is replaced by the new object you provided, deleting all other existing fields in that document.
---

**[← Previous Step](./04-schema-validation.md)** | **[Next Step: (Continues)](./06-comparison-logical-operators.md) →**
