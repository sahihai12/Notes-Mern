---
slug: real-world-scripts
title: "Real-World Bash Projects"
---

# 🏗️ Real-World Bash Projects

> **Teacher's Secret:** Theory is fine, but you become a DevOps Pro when you start writing scripts that solve **Real Problems**. Let's build a script that handles two of the biggest pains in DevOps: **Backups** and **Disk Space**.

## 🚀 Project: The "Auto-Backup & Cleanup" Script
**The Scenario:** You have a web app codebase. Every night, you want to create a ZIP of your code, move it to a safe "Backups" folder, and then delete any backups that are older than 7 days (to save disk space).

### The Script: `backup_hero.sh`
```bash
#!/bin/bash

# 1. Configuration
SOURCE="/home/ubuntu/my-web-app"
DEST="/home/ubuntu/backups"
TIMESTAMP=$(date +%Y-%m-%d_%H-%M-%S)
BACKUP_NAME="backup_$TIMESTAMP.tar.gz"

# 2. Create the backup folder if it doesn't exist
mkdir -p "$DEST"

# 3. Zip the files
echo "Starting backup of $SOURCE..."
tar -czf "$DEST/$BACKUP_NAME" "$SOURCE"

# 4. Check if the backup was successful
if [ $? -eq 0 ]; then
  echo "✅ Backup Successful: $BACKUP_NAME"
else
  echo "❌ Backup Failed!"
  exit 1
fi

# 5. Cleanup: Delete backups older than 7 days
echo "Cleaning up old backups..."
find "$DEST" -type f -name "*.tar.gz" -mtime +7 -delete

echo "Done! The server is clean and safe."
```

---

## 🛠️ How to make it a "Ghost" (Automation)
You don't want to run this manually every night. Let's use your **Crontab** knowledge!

1.  Make the script executable: `chmod +x backup_hero.sh`
2.  Open your crontab: `crontab -e`
3.  Add this line to run it every night at **2 AM**:
```bash
0 2 * * * /home/ubuntu/scripts/backup_hero.sh
```

---

## 💡 Interview Prep: The Layman Summary
| Step | Layman Way (The Analogy) | Technical Component |
| :--- | :--- | :--- |
| **tar -czf** | Like putting your clothes in a "Vacuum Bag" to save space in your suitcase. | Creates a Compressed Tarball archive. |
| **find ... -mtime +7** | Like a person going through a milk fridge and throwing away any bottle with an expiry date from last week. | Locates files modified more than 7 days ago. |
| **$? -eq 0** | Checking if the light turned Green after you pressed the button. | Checking the Exit Code of the previous command. |

---

**Final Step:** [Git Mastery](../git/01-vcs.md)
