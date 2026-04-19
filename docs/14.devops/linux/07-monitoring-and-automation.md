---
slug: monitoring-and-automation
title: "Monitoring & Automation (Crontabs)"
---

# 📊 Monitoring & Automation

> **Teacher's Secret:** A DevOps engineer is like a **Doctor** for servers. You don't wait for the server to "die" (crash); you check its pulse (CPU), blood pressure (Memory), and lungs (Disk Space) regularly.

## 1. Checking the "Pulse" (Health Commands)
- **htop:** The "Live Dashboard." Shows exactly which app is eating your CPU and RAM.
- **df -h:** Disk Free (Human-readable). Use this when you see "No space left on device" errors.
- **free -m:** Shows how much RAM is available in Megabytes.

---

## 2. Automation: The Crontab (The Alarm Clock)
**Crontab** allows you to schedule scripts to run automatically while you sleep.
- **Rule:** `* * * * * command_to_run`
  - (Minute) (Hour) (Day) (Month) (Weekday)

### Real-World Case: Daily Backup
If you want to run a backup script every night at **Midnight**:
```bash
0 0 * * * /home/ubuntu/scripts/backup.sh
```

---

## 3. Background Jobs (The Multitasker)
If you start a long-running process and don't want to wait for it:
- **`&`**: Runs a command in the background. (e.g., `node script.js &`)
- **`ctrl + z`**: Pauses a running app and puts it in background.
- **`fg`**: Brings it back to the foreground.

---

## 4. Logs: Listening to the Server
If something fails, the answer is always in the logs.
- **journalctl -u nginx:** Show logs for the Nginx service.
- **tail -f /var/log/syslog:** Follow the system logs in real-time.

---

## 💡 Interview Prep: The Layman Summary
| Topic | Layman Way (The Analogy) | Technical Way (The Dev) |
| :--- | :--- | :--- |
| **Crontab** | Like setting a recurring alarm on your phone for "Every Monday at 9 AM." | A daemon used to schedule jobs on Linux systems. |
| **Out of Memory (OOM)** | Like trying to put 10 liters of water into a 5-liter bucket. Eventually, the bucket overflows. | When the OS kills the hungriest process because the RAM is full. |

---

**Next Step:** [Redirections & Piping: The Ninja Skill](./08-redirections-and-piping.md)
