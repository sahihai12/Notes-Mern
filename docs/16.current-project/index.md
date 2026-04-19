---
sidebar_position: 1
title: Overview & System Design
slug: system-architecture
---

# 🌍 Complete System Design

This documentation covers the real-world production architecture of the 1data project. The system is designed as a distributed, event-driven microservices architecture to handle large-scale data processing and enrichment.

## 🧩 End-to-End Flow
1. **User Authentication:** User authenticates via React UI (`data`) -> `auth-rbac-licensing` (RBAC). UI stores the RS256 JWT.
2. **Action Triggered:** User uploads a 50k item BOM to `1data-backend`.
3. **Queue Ingestion:** `1data-backend` stores raw data in MongoDB and chunks/publishes it to Kafka.
4. **Data Enrichment Cycle:** `1data-backend` identifies missing items. Passes requests to `mpn-enrichment`. The investigator fetches data via Puppeteer/LLMs and replies to Kafka.
5. **Report Generation:** User wants a summary. `1data-backend` pushes to Kafka. `1data-swift` builds the PDF and uploads to S3. User downloads from the S3 pre-signed URL.

## 🔄 Inter-Service Communication
The entire nervous system runs on **Kafka (Event-Driven Architecture)** and **REST**.
* **Synchronous (REST):** Authentication, CRUD operations, fast searches (Elasticsearch).
* **Asynchronous (Kafka):** Heavy data lifting, PDF generation, LLM scraping, pending item retries.

## ⚡ Scaling Strategy
* **Horizontal Scaling:** All Node.js backend services and NestJS can be scaled horizontally behind an API Gateway/Load Balancer.
* **Topic Partitioning:** Kafka topics are partitioned. As load increases, we increase partitions and spin up more consumer PODs (e.g., 5 instances of `1data-swift` rendering 5 different PDFs simultaneously).
* **Failure Isolation:** If `mpn-enrichment` goes down, BOMs stay in "Pending" state in MongoDB. The rest of the API remains functionally responsive.

## 🧠 Design Decisions
* **Why Microservices vs Monolith:** Separation of CPU-bound tasks (Puppeteer rendering) and I/O bound tasks (Express request handling). A monolith would crash the API server during PDF generation.
* **Why Queues (Kafka):** Decouples timing. The user doesn't wait 10 minutes on a loading screen. They get a WebSocket or polling update later.

## 🔥 Top Interview Questions & Answers (System Level)

#### Q1: Design this system from scratch: How would you handle a 5GB BOM upload?
**Answer:** I wouldn't use standard memory buffers. I would implement **Stream Processing**. 
1. **Ingestion:** Use `multer` with disk storage to save the file to a temporary location.
2. **Streaming Parser:** Use a library like `csv-parser` or `xlsx` in streaming mode to read the file row-by-row.
3. **Queueing:** As we read, we push chunks of 1,000 rows into **Kafka**.
4. **Processing:** Multiple consumer instances pull these chunks in parallel. This prevents any single server from running out of RAM (OOM) and allows us to process files of theoretically infinite size.

#### Q2: Scaling: How would you scale to 10x current traffic (e.g., from 10k to 100k BOMs/day)?
**Answer:** I would focus on **Horizontal Scaling and Performance Bottlenecks**:
1. **KEDA (Kubernetes Event-driven Autoscaling):** Scale the number of consumer pods based on "Kafka Consumer Lag" rather than CPU usage. If the queue is growing, spin up more workers.
2. **Database Sharding:** If MongoDB write locks become a bottleneck, I'd implement sharding based on `tenantId` or `companyId`.
3. **Read Replicas:** Use MongoDB secondary nodes for heavy analytical queries (like Risk Metrics) to keep the primary node free for writes.
4. **Analytics Database:** For long-term historical data, I would move matched metrics to a columnar database like **ClickHouse** which is optimized for aggregation over millions of rows.

#### Q3: Reliability: What happens if Kafka goes down?
**Answer:** This would be a major outage for async tasks. To build resilience:
1. **Fallback Persistence:** If the Kafka producer fails, we can store the "Job Request" in a `FailedJobs` collection in MongoDB.
2. **Cron Reconciliation:** A background Node-cron task scans for "PENDING" jobs in MongoDB that haven't had a Kafka message emitted. It attempts to re-publish them once Kafka is back online.
3. **Consumer Idempotency:** When Kakfa recovers, it might re-send the same message. Our services check the `PdfGenerationJob` or `BomLine` status before processing to ensure we don't do the same work twice.

#### Q4: Architecture: Why Microservices instead of a Monolith for this project?
**Answer:** Separation of **Resource Profiles**.
* The **Backend** is I/O intensive (mostly database calls).
* **mpn-enrichment** and **1data-swift** are CPU and Memory intensive (Headless Chrome).
In a monolith, a single user generating a massive PDF would consume all CPUs, slowing down the login and API requests for everyone else. By splitting these, we can give the PDF worker 4GB of RAM and 4 CPUs, while the Backend stays light at 512MB RAM.

---

### 🗺️ System Architecture Diagram

```mermaid
graph TD
    Client[React Frontend / data] -->|Auth| RBAC[auth-rbac-licensing]
    Client -->|Upload/API| Backend[1data-backend]
    Backend -->|Save File| S3[AWS S3]
    Backend -->|Persistence| Mongo[(MongoDB)]
    Backend -->|Search| Elastic[Elasticsearch]
    
    Backend -->|Events| Kafka{Kafka Broker}
    
    Kafka -->|Enrichment Request| Enrich[mpn-enrichment-service]
    Enrich -->|LLM/Scraping| Web((Web))
    Enrich -->|Completed| Kafka
    
    Kafka -->|PDF Request| Swift[1data-swift]
    Swift -->|Puppeteer| PDF[PDF Engine]
    PDF -->|Upload Result| S3
```
