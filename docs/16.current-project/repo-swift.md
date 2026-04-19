---
sidebar_position: 6
title: 🚀 1data-swift (PDF Generator)
---

# 🚀 1data-swift (PDF Worker)

## 1. 🎯 Purpose
* **High-Latency Specialist:** Dedicated service for generating complex, multi-page PDF reports (BOM Analysis, Usage Reports).
* **Isolation of Concerns:** Moving heavy PDF rendering (Headless Chrome) out of the main API server to prevent resource exhaustion (OOM/CPU spikes).

## 2. 🏗️ Architecture Overview
* **Runtime:** Node.js with Puppeteer.
* **Orchestration:** Kafka Consumer (Pull-based work model).
* **Messaging:** Communicates status back to the user via Socket.io and persistent Notifications.

## 3. 🧠 Core Logic & Senior Patterns

### 💓 Manual Kafka Heartbeat Logic
* **Challenge:** Rendering a 100-page PDF can take 60+ seconds. Kafka's default session timeout is often shorter, leading to constant rebalances.
* **Solution:** The `processPdfJob` includes a `safeHeartbeat` utility. This function is called recursively during the PDF generation lifecycle to signal to the Kafka broker that the consumer is healthy and still working on a valid task.

### 🛡️ Duplicate Suppression (Idempotency)
* **Status Guard:** Before starting a job, the service queries `PdfGenerationJob.findOne({ jobId })`. If the status is already `completed`, it skips processing. This is critical for handling Kafka's "at least once" delivery guarantee.

### 📄 Multi-Variant Rendering
* **Lite vs. Detailed:** Decoupled handlers (`processPdfJob` vs `processLitePdfJob`) allow for different resource allocation. Lite reports skip heavy data-joining, providing faster "snapshots" for the user.

## 4. 🗄️ Database Design
* **Job Tracking:** `PdfGenerationJob` model tracks `jobId`, `status` (processing/failed/completed), and `s3` public links.
* **Notification System:** Integrates with a shared `Notification` schema to alert users when their report is ready for download.

## 5. 🚀 Optimizations Done
* **Tailwind Inlining:** Templates (EJS) use pre-compiled CSS to ensure fast, consistent rendering inside Puppeteer.
* **Memory Management:** browser instances are recycled, and graceful shutdown logic ensures `closeBrowser()` is called to prevent ghost processes.
* **Socket Broadcasting:** Uses `socketService.sendToRoom(jobId, ...)` to target specific users/tabs with progress percentage updates.

---

### 🔥 Interview Questions & Answers (Senior Staff Level)

#### Q1: Performance/Reliability: How do you keep the Kafka consumer alive during a 5-minute PDF generation job?
**Answer:** This is a classic "Long-Running Task" problem in Kafka. If a single `eachMessage` call takes longer than the `max.poll.interval.ms`, Kafka thinks the consumer is hung and triggers a rebalance. In our system, we use a **Manual Heartbeat Pattern**. Inside the Puppeteer rendering loop, we periodically call `await heartbeat()`. This signals the Kafka broker that the consumer is still alive even though it hasn't finished the current message yet. We also increase the `sessionTimeout` to 120s for this specific service.

#### Q2: Tradeoff: Why use Puppeteer for PDFs instead of a native Node library like PDFKit?
**Answer:** The primary reason is **Consistency and Developer Velocity**. With Puppeteer, we can use our existing HTML/CSS skills and the **Tailwind CSS** system to design reports. Native PDF libraries require manual coordinate-based drawing (e.g., `text(x, y)`), which is extremely slow to develop and change. Puppeteer allows us to "print" the exact same high-quality dashboard the user sees on the screen into a PDF format, preserving complex layouts like Flexbox and Grid.

#### Q3: Scaling: If 1,000 users request a PDF at once, how do you prevent the server from crashing?
**Answer:** We use **Kafka Partitioning and Consumer Concurrency**. 
1. **Queueing:** Instead of processing on request, we queue every job in Kafka. This provides "Natural Backpressure"—the system only works as fast as its resources allow.
2. **Horizontal Scaling:** Since the service is stateless, we can spin up 10 more instances of the `1data-swift` pod.
3. **Concurrency Limits:** Every instance is configured with a `maxConcurrentJobs` limit (e.g., 2) to prevent it from exhausting the container's RAM, as Puppeteer is memory-intensive.

#### Q4: Failure Handling: What happens if a PDF generation fails halfway?
**Answer:** 
1. **DB Updates:** We immediately update the `PdfGenerationJob` status to `failed` and store the error message so the user sees it on their dashboard.
2. **Notification:** We trigger a notification back to the `RBAC` service to alert the user.
3. **Retries:** Since we don't commit the Kafka offset until the job is *successful*, if the worker crashes, another worker will eventually pick up the same message and retry.

### 👶 Layman Explanation
The **Printing Press**. It takes raw data, puts it into a beautiful design, and prints it out as a PDF file for you to download. It's smart enough to keep the "Post Office" (Kafka) updated so they don't think the mailman got lost while delivering a heavy package.
