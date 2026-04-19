---
sidebar_position: 1
title: YouTube Playlist Scraper
---

# 📺 YouTube Playlist Scraper

A lightweight Node.js script to scrape video titles from a YouTube playlist using `axios` and regex. This project demonstrates how to extract data from `ytInitialData` embedded in YouTube's HTML.

## 🚀 The Script

```javascript
const axios = require("axios");

const PLAYLIST_URL =
  "https://www.youtube.com/playlist?list=PLQEaRBV9gAFvzp6XhcNFpk1WdOcyVo9qT";

async function scrapePlaylist() {
  try {
    const res = await axios.get(PLAYLIST_URL);
    const html = res.data;

    // Regular expression to find the ytInitialData JSON object in the HTML
    const jsonMatch = html.match(/ytInitialData\s*=\s*(\{.*?\});/);
    if (!jsonMatch) throw new Error("Failed to extract data");

    const data = JSON.parse(jsonMatch[1]);

    // Navigate through YouTube's complex JSON structure
    const contents =
      data.contents.twoColumnBrowseResultsRenderer.tabs[0].tabRenderer.content
        .sectionListRenderer.contents[0].itemSectionRenderer.contents[0]
        .playlistVideoListRenderer.contents;

    const videos = contents
      .filter((v) => v.playlistVideoRenderer)
      .map((v, i) => ({
        title: v.playlistVideoRenderer.title.runs[0].text,
      }));

    console.log("Extracted Videos:", videos);
  } catch (error) {
    console.error("Error scraping playlist:", error.message);
  }
}

scrapePlaylist();
```

## 🛠️ How it Works

1.  **Axios Fetch**: The script makes a standard GET request to the public YouTube playlist URL.
2.  **Regex Extraction**: Instead of using a bulky headless browser like Puppeteer, it searches for the `ytInitialData` variable in the raw HTML response. This is significantly faster and more resource-efficient.
3.  **JSON Parsing**: Once extracted, it parses the JSON and traverses the deeply nested structure that YouTube uses to store playlist metadata.
4.  **Data Selection**: It filters out non-video elements (like advertisements or load-more buttons) and maps the video objects to a clean list of titles.

## 📦 Dependencies

To run this locally, you just need `axios`:

```bash
npm install axios
```

## 💡 Use Case
This is a perfect example of "Lightweight Scraping." It avoids the overhead of a full browser when the data is already present in the initial page source as JSON.
