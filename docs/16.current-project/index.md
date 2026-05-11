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

#### Q5: Two users submit BOM optimization at the same time. User B has to wait 15 minutes for User A to finish. Why does this happen and how do you fix it?

**Answer:** This is a **sequential processing bottleneck** in our Kafka consumer.

**Root Cause:** In `bom-optimization-consumer.service.ts`, the consumer is configured with:
```js
await this.consumer.run({
  partitionsConsumedConcurrently: 1, // ← Only processes ONE job at a time
  eachBatch: async ({ batch }) => {
    for (const message of batch.messages) {
      await this.processSingleOptimizationJob(job, keepAlive); // Blocks until done
    }
  }
});
```

**What happens:**
```
User A → POST /optimize → Kafka → Consumer picks it up → 15 min processing ⏳
User B → POST /optimize → Kafka → Message sits in queue WAITING for A to finish
```

The HTTP endpoint is fine (returns 202 immediately), but the background consumer processes jobs **one at a time** because:
1. `partitionsConsumedConcurrently: 1` — consumer handles one partition at a time
2. If the topic has few partitions, all jobs queue behind each other
3. Node.js single-threaded nature — even with concurrency > 1, CPU-heavy optimization starves the event loop

**Fix 1: Increase Kafka Partitions + Consumer Concurrency**
```bash
# Increase topic partitions (one-time operation)
kafka-topics.sh --alter --topic bom-optimization --partitions 6
```
```js
// Update consumer config
await this.consumer.run({
  partitionsConsumedConcurrently: 6, // ← Now handles 6 jobs in parallel
  eachBatch: async ({ batch }) => { ... }
});
// Note: risk-metrics consumer already uses partitionsConsumedConcurrently: 3
```

**Fix 2: Worker Threads (offload CPU work from event loop)**
```js
const { Worker } = require('worker_threads');

async processSingleOptimizationJob(job) {
  return new Promise((resolve, reject) => {
    const worker = new Worker('./optimization-worker.js', {
      workerData: { bomId: job.bomId, options: job.options }
    });
    worker.on('message', resolve);
    worker.on('error', reject);
  });
  // Main thread is FREE to pick up User B's job immediately
}
```

**Fix 3: Horizontal Scaling — Multiple Server Instances**
```
Consumer Group: bom-optimization-group
├── Server 1 → Partition 0, 1  (User A's BOM)
├── Server 2 → Partition 2, 3  (User B's BOM)
└── Server 3 → Partition 4, 5  (User C's BOM)
```
```bash
pm2 start server.js -i 4  # 4 instances, Kafka auto-distributes partitions
```

**Best approach:** Combine all three — increase partitions, use worker threads for CPU-heavy `optimizeBom()` logic, and scale horizontally with PM2/Kubernetes.

---

#### Q6: You have 50 Million records in MongoDB. Your processing loop crashes with OOM, queries take 30 seconds, and the API is slow. How do you optimize?

**Answer:** This requires optimization at **three layers**: the loop, the query, and the API.

**Layer 1: Fix the Processing Loop (OOM crash)**
```js
// ❌ CRASHES — loads 50M documents into memory at once
const allItems = await BomLine.find({}); // 💥 OOM — tries to load ~40GB into RAM
for (const item of allItems) {
  await processItem(item);
}

// ✅ Cursor-based streaming — uses ~50MB RAM regardless of collection size
const cursor = BomLine.find({}).lean().cursor({ batchSize: 500 });
for await (const item of cursor) {
  await processItem(item);
}

// ✅ Even better: Range-based pagination (fast at any offset)
let lastId = null;
while (true) {
  const query = lastId ? { _id: { $gt: lastId } } : {};
  const batch = await BomLine.find(query).sort({ _id: 1 }).limit(1000).lean();
  if (batch.length === 0) break;
  await Promise.all(batch.map(processItem));
  lastId = batch[batch.length - 1]._id;
}
// Uses _id index — O(log n) at every page, never slows down
```

**Layer 2: Fix Slow Queries (30 seconds → 3ms with Indexes)**
```js
// ❌ SLOW: Full collection scan on 50M records
const results = await BomLine.find({ bomId: bomId, status: 'matched' })
  .sort({ updatedAt: -1 });

// Debug with explain()
const stats = await BomLine.find({ bomId: bomId, status: 'matched' })
  .explain('executionStats');
// totalDocsExamined: 50000000 ← FULL SCAN! No index!
// executionTimeMillis: 30000

// ✅ Create compound index (follow ESR rule: Equality → Sort → Range)
db.bomlines.createIndex({ bomId: 1, status: 1, updatedAt: -1 });

// After index:
// totalDocsExamined: 150 ← Only scanned matching docs!
// executionTimeMillis: 3
```

**Index types we use in 1data:**
```js
// Compound index for BOM queries
db.bomlines.createIndex({ bomId: 1, status: 1, updatedAt: -1 });

// Partial index — only index active optimizations (saves 90% space)
db.optimizations.createIndex(
  { status: 1, createdAt: -1 },
  { partialFilterExpression: { status: { $in: ['PENDING', 'PROCESSING'] } } }
);
// Indexes only ~1% of documents instead of all 50M

// TTL index — auto-delete old temp data
db.uploadChunks.createIndex({ createdAt: 1 }, { expireAfterSeconds: 86400 });

// Text index for search
db.bomlines.createIndex({ mpn: 'text', description: 'text' });
```

**Index anti-patterns to avoid:**
```js
// ❌ DON'T: Index every field separately
db.bomlines.createIndex({ bomId: 1 });
db.bomlines.createIndex({ status: 1 });
db.bomlines.createIndex({ updatedAt: 1 });
// 3 indexes use 3x RAM and slow down every write

// ✅ DO: One compound index serves multiple query patterns
db.bomlines.createIndex({ bomId: 1, status: 1, updatedAt: -1 });
// Serves: find({bomId}), find({bomId, status}), find({bomId, status}).sort({updatedAt})

// ❌ DON'T: Use $ne (can't use indexes efficiently)
db.bomlines.find({ status: { $ne: 'deleted' } }); // Scans almost everything

// ✅ DO: Rewrite as positive match
db.bomlines.find({ status: { $in: ['matched', 'pending', 'unmatched'] } });
```

**Layer 3: Make the API Fast**
```js
// ❌ SLOW: Fetches all fields + N+1 queries
const lines = await BomLine.find({ bomId });
for (const line of lines) {
  line.supplier = await Supplier.findById(line.supplierId); // N extra queries!
}

// ✅ FAST: Projection + $lookup + lean + cursor pagination
app.get('/api/bom/:bomId/lines', async (req, res) => {
  const { cursor, limit = 50 } = req.query;

  // Check Redis cache first
  const cacheKey = `bom:${req.params.bomId}:lines:${cursor || 'first'}`;
  const cached = await redis.get(cacheKey);
  if (cached) return res.json(JSON.parse(cached)); // 1ms!

  // Optimized aggregation
  const query = cursor ? { _id: { $gt: new ObjectId(cursor) }, bomId } : { bomId };
  const lines = await BomLine.aggregate([
    { $match: query },
    { $sort: { _id: 1 } },
    { $limit: limit + 1 },
    { $lookup: {
      from: 'suppliers',
      localField: 'supplierId',
      foreignField: '_id',
      as: 'supplier',
      pipeline: [{ $project: { name: 1, rating: 1 } }]
    }},
    { $unwind: { path: '$supplier', preserveNullAndEmptyArrays: true } },
    { $project: { mpn: 1, quantity: 1, price: 1, status: 1, supplier: 1 } }
  ]);

  const hasNext = lines.length > limit;
  if (hasNext) lines.pop();

  const result = {
    data: lines,
    nextCursor: hasNext ? lines[lines.length - 1]._id : null,
  };

  await redis.setex(cacheKey, 300, JSON.stringify(result)); // Cache 5 min
  res.json(result);
});
```

**Layer 4: Bulk Operations (for loop performance)**
```js
// ❌ SLOW: 50K individual writes (50K round-trips to MongoDB)
for (const line of optimizedLines) {
  await BomOptLine.updateOne({ _id: line._id }, { $set: line });
}

// ✅ FAST: Single bulk write (1 round-trip)
await BomOptLine.bulkWrite(
  optimizedLines.map(line => ({
    updateOne: { filter: { _id: line._id }, update: { $set: line } }
  })),
  { ordered: false } // Unordered = parallel execution inside MongoDB
);
// 50K updates: 45 seconds → 2 seconds
```

**Performance summary for our 1data project:**
| Optimization | Before | After |
|-------------|--------|-------|
| Add compound index on bomLines | 30s query | 3ms |
| `.lean()` + `.select()` projection | 50ms | 15ms |
| Fix N+1 with `$lookup` | 15ms + 50 queries | 15ms (1 query) |
| Redis caching | 15ms | 1ms (cache hit) |
| `bulkWrite` instead of loop | 45s for 50K writes | 2s |
| Cursor streaming for 50M records | OOM crash | ~50MB RAM |
| Cursor pagination instead of skip/offset | Degrades at high pages | Constant speed |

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
