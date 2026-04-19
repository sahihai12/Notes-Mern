---
sidebar_position: 5
title: 🥣 mpn-enrichment
---

# 🥣 mpn-enrichment (AI Worker)

## 1. 🎯 Purpose
* **Core Intelligence:** The "Specialized Searcher" of the system. It enriches Manufacturer Part Numbers (MPNs) with technical attributes like voltage, tolerance, and compliance.
* **Problem Solved:** Component data is often messy or missing in supplier databases. This service uses a multi-tier sourcing strategy (Scraping + LLM) to normalize and complete component records.

## 2. 🏗️ Architecture Overview
* **Pattern:** Asynchronous Transformer Worker.
* **Flow:** 
  1. Consumes `llm-enrichment` Kafka events.
  2. Aggregates data from external sources (Octopart/DigiKey scraping).
  3. Synthesizes data using an LLM (Claude/GPT).
  4. Publishes normalized JSON back to Kafka.

## 3. 🧠 Core Logic & Senior Patterns

### 🤖 Dynamic Contextual Prompting
Unlike generic LLM wrappers, this service builds its system prompt **dynamically** based on the current database state:
* **Ontology Injection:** It fetches the latest `categories`, `manufacturers`, and `qualifications` from the DB and injects them into the LLM context. This forces the LLM to categorize items into our specific system hierarchy rather than hallucinating new categories.
* **Constraint Enforcement:** Enforces strict ISO country codes and predefined temperature ranges (Commercial vs Industrial).

### 🛠️ Data-Grounding Strategy (RAG for Components)
* **Real Source Data:** The service first uses `puppeteer` to scrape distributor data.
* **Trust Priority:** The LLM is instructed to **TRUST** source data (Datasheets, Mfr names) and only **FILL** gaps. This "grounding" drastically reduces hallucinations.
* **Confidence Scoring:** Every enriched item includes a `confidence_score`. 
    * `0.9+`: Verified distributor data.
    * `0.5-0.8`: LLM filled technical gaps.
    * `<0.4`: Mostly LLM knowledge (requires human review).

### 🔍 Scraping & Anti-Bot Evasion
* **Headless Orchestration:** Uses Puppeteer with custom user-agent rotation.
* **Fallback Chain:** If scraping fails due to anti-bot measures, the service falls back to LLM knowledge-only (marking it with a lower confidence score).

## 4. 🗄️ Database Design
* **Prompt Cache:** Stores historical MPN results to avoid expensive LLM calls for components that haven't changed.
* **Audit Trail:** Logs which LLM model version and prompt version were used for each enrichment run.

## 5. ⚙️ Tech Stack & Why
* **Anthropic SDK (Claude 3.5):** Chosen for its superior reasoning over dense technical datasheets.
* **Puppeteer:** Industry standard for navigating complex SPA-based distributor sites.
* **Zod:** Used as a runtime "Firewall" to validate that the LLM's JSON output perfectly matches our internal schema.

## 6. 🚀 Optimizations Done
* **Token Pruning:** Truncates long HTML source data to stay within token limits while preserving high-intent technical specs.
* **Graceful Shutdown:** Browser instances and Kafka consumers are closed cleanly on `SIGTERM` to prevent zombie processes.

---

### 🔥 Interview Questions & Answers (Senior Staff Level)

#### Q1: AI: How do you handle LLM hallucinations when dealing with sensitive technical specs like voltage?
**Answer:** We use **Data Grounding (RAG)**. We never ask the LLM to "invent" data. We first scrape distributor sites (Octopart/DigiKey) using Puppeteer, extract the raw text, and feed it to the LLM. We explicitly instruct the LLM: "Trust this source data. If a field is missing in the source, only then use your technical knowledge. If you are unsure, return null." We then validate the JSON output against a strict **Zod Schema** to ensure types (e.g., voltage must be a string with a unit).

#### Q2: Tradeoff: Why run your own Puppeteer scrapers instead of using a 3rd party API?
**Answer:** Two reasons: **Cost and Latency**. High-volume technical APIs are extremely expensive per request. Building our own headless scraper allows us to fetch data for "long-tail" components that APIs might not index yet. However, the tradeoff is maintenance; distributor sites change their HTML structure often, requiring robust error handling and frequent CSS selector updates.

#### Q3: Scaling: How do you handle the high memory usage of Puppeteer in a containerized environment?
**Answer:** We implement **Resource Pooling and Limiting**. We use a headless browser pool where instances are reused but "swept" after 50 requests to prevent memory leaks from building up. In Kubernetes, we set strict memory limits and use a "Health Check" endpoint that marks the pod as Unready if the RSS (Resident Set Size) memory exceeds 80% of the limit, allowing the pod to restart gracefully.

#### Q4: Prompt Engineering: How do you ensure the LLM returns valid JSON every time?
**Answer:** We use three techniques:
1. **System Instruction:** "Return ONLY valid JSON. No markdown fences. No preamble."
2. **Few-Shot Examples:** We provide 2-3 examples of complex components mapped to our JSON schema.
3. **Zod Firewall:** If the LLM returns invalid JSON, our `EnrichmentService` catches the error and performs a "Fix-up" request or marks the item for human review.

### 👶 Layman Explanation
The **Private Investigator and Librarian**. It takes an incomplete clue, searches the web, and brings back a detailed report. It's smart enough to know when it doesn't know something, so it doesn't just guess and give you wrong information.
