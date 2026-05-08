# PostShift — Telegram Post Regenerator

Paste any public Telegram channel → get every post rewritten with the same topic but completely new wording. 100% free to build and deploy.

---

## ✨ Features

- Fetch latest posts from **any public Telegram channel** (no API key needed)
- **AI rewrite** each post using Google Gemini (free tier: 1500 req/day)
- 5 writing styles: Engaging, Casual, Formal, Storytelling, Bullets
- Regenerate one post or **all posts at once**
- One-click copy of regenerated posts
- Zero login, zero database needed

---

## 🚀 Quick Start (Local)

### 1. Clone & Setup

```bash
git clone https://github.com/YOUR_USERNAME/telegram-regenerator
cd telegram-regenerator
```

### 2. Backend Setup

```bash
cd backend
npm install
cp .env.example .env
```

Edit `.env` and add your Gemini API key:
```
GEMINI_API_KEY=your_key_here
PORT=3001
```

Get a FREE Gemini API key at: https://aistudio.google.com

Start the backend:
```bash
npm run dev
```

### 3. Frontend Setup

```bash
cd ../frontend
npm install
npm run dev
```

Open http://localhost:5173 — you're live!

---

## 🔑 Getting Your FREE Gemini API Key

1. Go to https://aistudio.google.com
2. Sign in with Google
3. Click **"Get API Key"** → **"Create API key"**
4. Copy the key into your backend `.env` file

Free tier: **1,500 requests/day** — plenty for personal use.

---

## 🌐 Deploy for Free

### Backend → Render.com (Free)

1. Push this repo to GitHub
2. Go to https://render.com → **New → Web Service**
3. Connect your GitHub repo
4. Settings:
   - **Root Directory**: `backend`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
5. Add environment variable: `GEMINI_API_KEY` = your key
6. Deploy! Copy your Render URL (e.g. `https://your-app.onrender.com`)

### Frontend → Vercel (Free)

1. Go to https://vercel.com → **New Project**
2. Import your GitHub repo
3. Settings:
   - **Root Directory**: `frontend`
   - **Framework**: Vite
4. Add environment variable:
   - `VITE_API_URL` = your Render backend URL (e.g. `https://your-app.onrender.com`)
5. Deploy!

---

## 📁 Project Structure

```
telegram-regenerator/
├── backend/
│   ├── src/
│   │   ├── index.js           # Express server + routes
│   │   ├── telegramService.js # Scrape public channels
│   │   └── geminiService.js   # AI rewriting with Gemini
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── App.jsx            # Main UI
│   │   ├── api.js             # API calls
│   │   ├── components/
│   │   │   └── PostCard.jsx   # Post card with regenerate
│   │   ├── index.css          # Global styles
│   │   └── main.jsx
│   ├── index.html
│   ├── vercel.json
│   └── package.json
├── render.yaml
└── .gitignore
```

---

## ⚙️ API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/fetch/:channel` | Fetch latest posts from a public channel |
| POST | `/api/regenerate` | Rewrite a single post |
| POST | `/api/regenerate-all` | Rewrite all posts at once |

---

## 💡 Notes

- Only works with **public** Telegram channels
- Private channels require Telegram MTProto API (advanced)
- Render free tier sleeps after 15 min of inactivity (first request takes ~30s to wake up)
- Gemini free tier: 1500 requests/day, 15 requests/minute

---

## 🛠 Tech Stack

- **Frontend**: React + Vite (no UI library — pure CSS)
- **Backend**: Node.js + Express
- **AI**: Google Gemini 1.5 Flash (free)
- **Telegram**: Public channel scraping via cheerio
- **Deploy**: Vercel (frontend) + Render (backend)

All free. No credit card needed.
