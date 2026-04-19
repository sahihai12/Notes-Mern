---
id: backup-restore-21
title: Backup & Recovery
---

# Backup & Recovery

> Core DevOps skills for database engineers involve protecting data from accidental deletion or hardware failure.

## Primary Backup Tools
MongoDB provide utilities for data mobility and safety.

    a. mongodump
        - Exports data from a running database into **BSON** dump files.
        ```bash
        mongodump --db=school_db --out=/backups/ --gzip
        ```

    b. mongorestore
        - Imports the BSON data back into the database.
        - **Note:** Use `--drop` to clean the current collection before restoring.
        ```bash
        mongorestore --db=school_db --drop /backups/school_db
        ```

    c. mongoexport / mongoimport
        - Used for **JSON** or **CSV** formats.
        - **Warning:** These do not preserve every BSON data type (best for external reporting).

## Strategy: Point-in-Time Recovery (PITR)
- **Concept**: Restore a full backup and then "replay" the **Oplog** (Operation Log) entries up to a specific millisecond.
- **Benefit**: Ensures zero data loss even if a failure happens between backups.

---

## Interview Prep
**Q1: What is the difference between mongodump and mongoexport?**
**Answer:** `mongodump` creates a binary BSON backup that preserves all MongoDB data types perfectly. `mongoexport` creates a human-readable JSON/CSV file but might lose precision in complex types like Dates or Decimal128.

**Q2: How do you perform a backup without downtime on a very large database?**
**Answer:** You can use `mongodump` on a secondary node of a replica set to avoid putting load on the primary. For extremely large datasets, filesystem snapshots (like LVM or EBS) are used for near-instant backups.
---

**[← Previous Step](./20-capped-collections.md)** | **[Next Step: (Continues)](./22-security-basics.md) →**
