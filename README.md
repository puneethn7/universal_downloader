# Universal Video Downloader 🚀

A modern, fast, and secure web application to download videos and audio from YouTube and Instagram. Built with React (Vite), Tailwind CSS, Node.js, Express, and `yt-dlp`.

## Features
- **YouTube & Instagram Support:** Download videos, Shorts, and Reels instantly.
- **Audio Extraction:** Option to download MP3/Audio-only.
- **Modern UI:** Sleek, dark-mode design with smooth animations.
- **Instant Preview:** View metadata like thumbnail, duration, and title before downloading.
- **Rate Limiting:** Backend protected from abuse using `express-rate-limit`.

## Prerequisites

Node.js (v16+) installed. `youtube-dl-exec` is used, so no manual `yt-dlp` global installation is required (it handles binary management automatically).

## Local Development Setup

1. **Clone the project** and open the folder.

2. **Start the Backend:**
   ```bash
   cd server
   npm install
   node index.js
   ```
   *The server will start on http://localhost:5000*

3. **Start the Frontend:**
   Open a new terminal window.
   ```bash
   cd client
   npm install
   npm run dev
   ```
   *The React app will start on http://localhost:5173*

## Deployment Guide

### Deploying the Backend (Render / Railway)
1. Push your code to a GitHub repository.
2. Go to [Render.com](https://render.com) or [Railway.app](https://railway.app).
3. Create a **Web Service** and connect your GitHub repository.
4. Set the **Root Directory** to `server`.
5. Build Command: `npm install`
6. Start Command: `node index.js`
7. *Note:* Make sure to add `PORT=5000` to your environment variables if required, though Railway maps it automatically.

### Deploying the Frontend (Vercel)
1. Before deploying, update the backend API URLs in `client/src/components/HeroSection.jsx` and `VideoPreview.jsx` from `http://localhost:5000` to your new deployed backend URL.
2. Go to [Vercel.com](https://vercel.com) and import the repository.
3. Set the **Root Directory** to `client`.
4. The Build Command (`npm run build`) and Output Directory (`dist`) will be automatically detected by Vercel.
5. Click **Deploy**.

## Tech Stack
- Frontend: React, Vite, Tailwind CSS, Lucide React, Axios, React Hot Toast.
- Backend: Node.js, Express, `youtube-dl-exec` (yt-dlp), Helmet, CORS, express-rate-limit.

*Disclaimer: Ensure you comply with YouTube and Instagram's Terms of Service when using this software. This app does not permanently store copyrighted material.*
