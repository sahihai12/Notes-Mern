---
slug: protocols
title: "IP Classes, Protocols & DNS"
---

# 🛰️ IP Addresses, TCP/UDP & DNS

> **Teacher's Secret:** A Network isn't just one big mess. It's carefully divided into "Rooms" (IP Classes) and "Rules" (TCP/UDP).

## 1. Network Devices: Switch vs Router
- **Switch:** Used inside a single home/office (LAN). It connects your laptop to your printer.
- **Router:** Connects your home to the **Internet**. It's the "Gateway" to the outside world.

---

## 2. IP Addresses (The House Numbers)
IPs are divided into **Classes** based on the size of the network.

| Class | Range (First Octet) | Default Subnet Mask | Purpose |
| :--- | :--- | :--- | :--- |
| **A** | 1 – 126 | 255.0.0.0 | Large Networks (Fortune 500) |
| **B** | 128 – 191 | 255.255.0.0 | Medium Networks (Universities) |
| **C** | 192 – 223 | 255.255.255.0 | Small Networks (Homes/Offices) |
| **D** | 224 – 239 | N/A | Multicasting (Streaming) |
| **E** | 240 – 255 | N/A | Experimental/Future Use |

> **Note:** `127.0.0.1` is the "Loopback" address. It literally means "This Computer" (home).

### Private IP Ranges (RFC 1918)
These are the IPs used **inside** your company/home. They are not visible to the public internet.
- **Class A:** `10.0.0.0` – `10.255.255.255`
- **Class B:** `172.16.0.0` – `172.31.255.255`
- **Class C:** `192.168.0.0` – `192.168.255.255`

---

## 3. TCP vs UDP (The Delivery Style)
- **TCP (Transmission Control Protocol):** Like a **Registered Post**. It waits for a signature. If the packet is lost, it sends it again. (Used for: Loading a Website, Email).
- **UDP (User Datagram Protocol):** Like a **TV Broadcast**. It just shoots data. If you miss a frame, too bad! (Used for: Video Calls, Gaming).

---

## 4. DNS: The Phonebook Mapping
Computers use IPs, humans use names. **DNS** records tell the internet how to map them.

| Record Type | What it does | Example |
| :--- | :--- | :--- |
| **A Record** | Maps Name to IPv4 | `google.com` ➡️ `142.250.190.46` |
| **CNAME** | Maps Name to another Name | `www.google.com` ➡️ `google.com` |
| **MX Record** | Directs Email traffic | `mail.google.com` |
| **TXT Record** | Simple text (Used for security/verification) | Used to verify domain ownership for Google/AWS. |

---

## 💡 Interview Prep: The Layman Summary
| Topic | Layman Way (The Analogy) | Technical Way (The Dev) |
| :--- | :--- | :--- |
| **TCP vs UDP** | TCP is like a phone call (You know they heard you). UDP is like shouting in a crowd. | TCP is connection-oriented (3-way handshake). UDP is connectionless. |
| **Why Private IPs?** | Like room numbers inside a hotel. Every hotel can have a "Room 101", but they are different rooms in different cities. | Prevents IPv4 exhaustion by allowing internal IP reuse across different private networks. |

---

**Next Step:** [Network Troubleshooting Commands](./03-commands.md)
