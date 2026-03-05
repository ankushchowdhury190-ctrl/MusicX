# 🎵 MusicX — Hindi Music Player

**React + Material UI + Node.js/Express + YouTube Data API v3**

Stream any Hindi song — search, browse by mood, trending charts.

---

## 📁 Project Structure

```
MusicX/
├── backend/
│   ├── server.js                      ← Express entry point
│   ├── package.json
│   ├── .env                           ← ⚠️ Add your YouTube API key here
│   └── src/
│       ├── config/index.js            ← Env config
│       ├── services/youtubeService.js ← All YouTube API calls + caching
│       ├── controllers/
│       │   ├── songController.js      ← search, trending, byGenre, getById
│       │   └── healthController.js
│       ├── routes/
│       │   ├── songRoutes.js
│       │   └── healthRoutes.js
│       └── middleware/
│           ├── errorHandler.js
│           └── rateLimiter.js
│
└── frontend/
    ├── index.html                     ← Loads YouTube IFrame API
    ├── vite.config.js
    ├── .env                           ← VITE_API_BASE
    └── src/
        ├── main.jsx
        ├── App.jsx                    ← Root + page routing
        ├── theme/index.js             ← MUI dark theme (orange accent)
        ├── utils/helpers.js           ← fmtTime, avatarLetters
        ├── context/
        │   └── PlayerContext.jsx      ← YouTube IFrame Player + all state
        ├── hooks/
        │   ├── useSearch.js           ← Live search with debounce
        │   ├── useFeed.js             ← Trending / genre feeds
        │   └── useLiked.js            ← Liked songs state
        └── components/
            ├── AnimBars.jsx           ← Waveform animation
            ├── Sidebar.jsx            ← Nav + mood/genre links
            ├── NowPlaying.jsx         ← Hero now-playing banner
            ├── SongCard.jsx           ← Grid card with thumbnail
            ├── SongRow.jsx            ← Compact list row
            ├── PlayerBar.jsx          ← Fixed bottom player
            ├── SearchView.jsx         ← Search page
            ├── FeedView.jsx           ← Grid view (trending/genre)
            └── LikedView.jsx          ← Liked songs page
```

---

## 🔑 YouTube API Key Setup

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project (or use existing)
3. Enable **YouTube Data API v3**
4. Create an API key under **Credentials**
5. Paste it in `backend/.env`:

```
YOUTUBE_API_KEY=AIzaSy...your_key_here
```

> **Quota:** Free tier gives 10,000 units/day. Each search = 100 units. Trending = 1 unit. Results are cached for 10 minutes to save quota.

---

## 🚀 Setup & Run

### Backend
```bash
cd backend
npm install
node server.js          # production
npx nodemon server.js   # development
# ✅ http://localhost:5000
```

### Frontend
```bash
cd frontend
npm install
npm run dev
# ✅ http://localhost:3000
```

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Server status + key check |
| GET | `/api/songs/search?q=arijit&limit=20` | Search Hindi songs |
| GET | `/api/songs/trending?limit=30` | Trending in India |
| GET | `/api/songs/genres` | List available genres |
| GET | `/api/songs/genre/romantic` | Songs by genre/mood |
| GET | `/api/songs/:videoId` | Single video details |

**Available genres:** `romantic` `party` `sad` `bollywood` `arijit` `classic` `trending` `devotional`

---

## 🎮 Features

| Feature | Detail |
|---|---|
| 🎵 Unlimited Hindi Songs | Via YouTube Data API v3 |
| 🎬 Thumbnail art | Real song/video thumbnails |
| 🔥 Trending | Live chart from India |
| 🎭 Moods | Romantic · Party · Sad · Bollywood · Arijit · Classic |
| 🔍 Live Search | Debounced, searches as you type |
| ▶️ YouTube Player | IFrame API — plays audio invisibly |
| ⏩ Queue | Each page builds a playback queue |
| 🔀 Shuffle | Random from current queue |
| 🔁 Repeat | Off → All → One |
| ❤️ Like | Heart songs, view Liked page |
| ⌨️ Keyboard | `Space` · `←→` skip · `M` mute |
| 💾 Cache | Results cached 10 min to save API quota |
| 📱 Responsive | Drawer nav on mobile |

---

## ⌨️ Keyboard Shortcuts

| Key | Action |
|---|---|
| `Space` | Play / Pause |
| `→` | Next |
| `←` | Previous (or restart if >3s) |
| `M` | Mute / Unmute |
