---
sidebar_position: 2
title: 📦 1data-backend
---

# 📦 1data-backend

## 1. 🎯 Purpose
* **Core Orchestrator:** Acts as the "Main Brain" of the system. It handles the API surface, business logic for BOMs, and manages the lifecycle of asynchronous processing jobs.
* **Problem Solved:** Coordinates multiple specialized microservices (AI, PDF, Search) to process complex electronic component data without blocking the user interface.

## 2. 🏗️ Architecture Overview
* **Pattern:** Event-Driven Microservices (Choreography Saga Pattern).
* **High-Level Flow:** 
  1. API receives a request (e.g., "Optimize BOM").
  2. Backend validates permissions via **rbac** service.
  3. Job is pushed to **Kafka**.
  4. Specialized **Consumers** process the job in the background.
  5. Updates are sent to the user via **WebSockets** and **Notifications**.

## 3. 🔁 Data Flow (The "Intelligence" Pipeline)
1. **Upload Phase:** Streams file data using `multer` (disk storage) to S3.
2. **Parsing (Phase 1):** `BomUploadConsumer` parses rows. It attempts matching against local MongoDB and Elasticsearch.
3. **Partial Resolution:** Items that cannot be matched are flagged as `AWAITING_ENRICHMENT`.
4. **Enrichment (Phase 2):** Job is handed off to `mpn-enrichment` (AI Service).
5. **Finalization:** `EnrichmentTrackerConsumer` listens for external completion, re-triggers matching, and marks the BOM as `COMPLETED`.

## 4. 🧠 Core Logic & Senior-Level Patterns
### ⚡ Asynchronous Job Orchestration (Kafka)
* **Idempotency Guaradians:** Uses in-memory `Set` and database state checks (`processedJobs`) to ensure a BOM is never processed twice in case of Kafka re-deliveries.
* **Graceful Degradation:** Consumers monitor `isShuttingDown` signals to stop processing mid-batch during pod deployments, preventing data corruption.

### 🛡️ Long-Running Job Stability (The "Heartbeat" Pattern)
* **The Problem:** Processing a 100k row BOM can take minutes. If the consumer doesn't "talk" to Kafka, the broker thinks it's dead and triggers a "rebalance" (stopping everything).
* **The Solution:** Implemented a `withHeartbeat` utility. While the CPU is busy parsing or the network is busy with S3, a background `setInterval` sends manual heartbeats to Kafka every 5-15 seconds.

## 5. 🗄️ Database Design
* **MongoDB (Mongoose):** Flexible schemas for diverse component attributes.
* **Elasticsearch:** Dedicated engine for fuzzy-matching Manufacturer Part Numbers (MPNs) across millions of records.
* **Redis:** Caching session info and frequently accessed component metadata.

## 6. ⚙️ Tech Stack & Why
* **Node.js (TypeScript):** Efficient I/O for file streaming and high-concurrency API requests.
* **Tsyringe:** Dependency injection for cleaner, testable architecture.
* **KafkaJS:** Robust, high-throughput messaging.

## 7. 🚀 Optimizations Done
* **Bulk Database Ops:** Uses `bulkWrite` for high-velocity ingestion (1000s of rows per second).
* **Stream-Based Processing:** Uses `csv-parser` and `xlsx` streaming to handle multi-GB files without hitting OOM (Out of Memory) errors.
* **Differentiated Timeouts:** 
    * Standard consumers: 45s session timeout.
    * Optimization/PDF consumers: 120s session timeout (handling heavier computations).

## 8. ⚠️ Current Limitations
* **Node.js Event Loop:** While I/O is non-blocking, heavy parsing (CPU-bound) can still momentarily lag the event loop if not careful.
* **Mongo Write Locks:** High concurrency on a single BOM document (`pendingItems` updates) can cause contention.

## 9. 💡 What Can Be Improved
* **Worker Threads:** Move heavy parsing/logic from the main event loop to `worker_threads` to keep the API perfectly responsive.
* **Temporal.io:** Replace manual status tracking with a workflow engine like Temporal for even more robust long-running job management.

---

### 🔥 Interview Questions & Answers (Senior Staff Level)

#### Q1: Design-based: How would you design the resume/pause feature for a 1M row BOM upload?
**Answer:** I would implement a **Chunked Checkpoint System**. Instead of a single 1M row process, I'd split the file into chunks (e.g., 5,000 rows each). Each chunk is a separate Kafka message. We'd maintain a `processing_metadata` document in MongoDB that tracks exactly which chunk IDs have been committed. If the system pauses, we stop pulling new messages. On resume, we query the DB for the last successful chunk offset and resume from there. This makes the system resilient to pod restarts.

#### Q2: Tradeoff: Why Kafka instead of RabbitMQ for tracking pending items?
**Answer:** Kafka provides **Durability and Replayability**. RabbitMQ deletes messages after they are acknowledged. In a system where enrichment (AI) or matching might take a long time or fail, we need the ability to "rewind" the stream or re-process messages from 2 days ago if a bug is found in the matching logic. Additionally, Kafka's partitioning allows us to scale processing power strictly by adding more consumer instances, which is perfect for bursty BOM upload traffic.

#### Q3: Debugging: A BOM upload is stuck at 99%. Walk me through your debugging steps.
**Answer:** 
1. **Database Check:** I'd query the `bom_lines` collection for `bomId` where `matchedStatus` is not `MATCHED` or `NOT_MATCHED`. 
2. **Consumer Lag Monitoring:** I'd check the Kafka Consumer Group lag for the `enrichment-tracker-consumer`. If the lag is 0, the message was "processed" but potentially moved to a Dead Letter Queue (DLQ).
3. **Log Correlation:** I'd use the `jobId` to search centralized logs (Winston/ELK) to see if a specific row crashed the worker (e.g., a malformed string causing a regex timeout).
4. **AI Queue:** Often, the 99% mark is where we wait for the final LLM response. I'd verify if the AI service has a backlog.

### 🧠 Deep-Dive: Failure Handling
* **What happens if MongoDB goes down mid-upload?** The Kafka consumer will fail to commit the offset. Because we use `autoCommit: false`, the message will remain in the topic. When Mongo comes back up, the consumer will re-read the message and retry the process. This ensures **At-Least-Once** delivery.

### 👶 Layman Explanation
Think of the Backend as a **Busy Chef**. When a huge order (BOM) comes in, the Chef doesn't do everything themselves. They write the order on a ticket and pin it to a board (**Kafka**). Specialized helpers (AI, PDF workers) take the tickets, do the work, and put the finished plates on a counter. The Chef just keeps an eye on the board and tells the customer when the meal is ready.
