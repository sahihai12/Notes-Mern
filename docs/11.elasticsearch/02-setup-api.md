---
id: setup-api
title: Setup & API Interaction
---

# Setup & API Interaction

> Before we dive into the search logic, we need to get ElasticSearch running and learn the "language" it speaks: JSON over HTTP.

## 1. Installation (The 2 Big Players)
To learn ElasticSearch, you need two things running simultaneously on your machine.

- **ElasticSearch Server:** The database engine (Default Port: `9200`).
- **Kibana:** The browser UI to talk to the engine (Default Port: `5601`).

### Quick Setup Tip
1.  **Windows/Mac:** Download the `.zip` or `.tar.gz` files from the [official website](https://www.elastic.co/downloads/).
2.  **Run:** Open a terminal and run `bin/elasticsearch` (then in another terminal, run `bin/kibana`).
3.  **Verify:** Open `http://localhost:5601` in your browser. If you see the Kibana home screen, you are ready!

---

## 2. The Kibana Console (The Easy Way)
In your MERN app, you use code to talk to DBs. In learning, we use the **Kibana Dev Tools Console**. It’s like Postman, but built directly into Kibana.

```json
// Example of a request in the console
GET /_cluster/health
```

### Why use Kibana Console?
- **Auto-complete:** It "knows" ElasticSearch commands.
- **Auto-format:** It makes JSON look pretty.
- **Speed:** No need to write full cURL commands with headers.

---

## 3. The cURL Method (The "Pro" Way)
ElasticSearch is essentially a **Web Server**. Every action you perform is just a `GET`, `POST`, `PUT`, or `DELETE` request.

```bash
# How your Node.js app or a Terminal would check health:
curl -X GET "localhost:9200/_cluster/health?pretty"
```

```mermaid
graph LR
    A[You / App] -- JSON Request --> B[Port 9200]
    B -- JSON Response --> A
```

---

## 💡 Topic-Wise Interview Prep

### Q1: What is the default port for ElasticSearch and Kibana?
**Answer:** ElasticSearch runs on port **9200** by default. Kibana runs on port **5601**.

### Q2: Why is ElasticSearch called "RESTful"?
**Answer:** Because every operation (Search, Create, Delete) is mapped to standard HTTP verbs. You don't need a special binary driver to talk to it; any tool that can send an HTTP request (like a browser or a simple terminal) can talk to ElasticSearch.

---

**Next Step:** [Sharding & Replication (Distributed Magic)](./03-sharding-replication.md)
