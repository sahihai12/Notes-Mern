---
id: installation-config-02
title: Installation & Configuration
---

# Installation & Configuration

> Setting up your environment correctly is the first step toward database mastery. This guide covers local installation and the modern MongoDB Shell (mongosh).

## 1. Local Installation
MongoDB should be installed as a background service so it is always available.

    a. macOS (Homebrew)
        - The fastest way to install on Mac.
        ```bash
        brew tap mongodb/brew
        brew install mongodb-community@8.0
        ```
    b. Windows (MSI)
        - Download the MSI from the MongoDB Website.
        - **Note:** Ensure you check "Install MongoDB as a Service".
    c. Linux (APT/YUM)
        - Follow the official distro-specific guides.

## 2. Using the MongoDB Shell (mongosh)
The shell is your primary command-line interface for interacting with the database.

    a. Starting the Shell
        - Simply type `mongosh` in your terminal.
        ```bash
        mongosh "mongodb://localhost:27017"
        ```
    b. Database Basics
        - `show dbs`: List all databases.
        - `use school`: Switch to (or create) the `school` database.
        - `db`: Check which database you are currently using.

## 3. Compass (GUI)
- If you prefer a visual interface, download **MongoDB Compass**.
- It allows you to visualize schemas, build aggregations, and analyze performance without typing commands.

---

---

## Interview Prep
**Q1: How do you verify if the MongoDB service is running on your machine?**
**Answer:** On Mac/Linux, use `brew services list` or `systemctl status mongod`. On Windows, check the "Services" app for "MongoDB".

**Q2: What is the default port for MongoDB?**
**Answer:** The default port is `27017`.
---

**[← Previous Step](./01-getting-started.md)** | **[Next Step: (Continues)](./03-data-types.md) →**
