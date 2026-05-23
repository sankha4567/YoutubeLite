# YouTube Lite

A full-stack YouTube clone built with React and Express. Displays trending videos from the YouTube Data API, supports search with debouncing, a simulated live chat, nested comments, and a persistent dark/light mode.

**Live:** [Frontend on Vercel](https://you-tube-lite-omega.vercel.app) · [Backend on Render](https://youtubelite.onrender.com)

---

## Features

- **Trending video feed** — fetches most popular videos in India via YouTube Data API v3
- **Search with debouncing** — queries Google's suggest API with 200ms debounce and Redux-based result caching
- **Dark / Light mode** — toggled via Sun/Moon button, persisted to `localStorage` (survives page reloads)
- **Video watch page** — embedded YouTube iframe with simulated live chat and nested comments
- **Live chat simulation** — auto-generates random messages every 1.5 seconds via Redux
- **Sidebar navigation** — toggleable via hamburger menu, state managed in Redux
- **Ad card badge** — first video in the feed is labeled as a sponsored AD card

---

## Tech Stack

### Frontend (`/client`)
| Tool | Purpose |
|------|---------|
| React 18 | UI library |
| Vite 6 | Build tool |
| Tailwind CSS v4 | Styling |
| Redux Toolkit | Global state (theme, sidebar, search cache, chat) |
| React Router DOM v6 | Client-side routing |
| lucide-react | Icons (Menu, Sun, Moon, Search) |

### Backend (`/server`)
| Tool | Purpose |
|------|---------|
| Express 5 | HTTP server |
| YouTube Data API v3 | Trending videos |
| Google Suggest API | Search autocomplete |
| helmet | Security headers |
| express-rate-limit | Rate limiting (100 req / 8 min) |
| perfect-express-sanitizer | XSS / SQL / NoSQL sanitization |
| hpp | HTTP parameter pollution protection |

---

## Project Structure

```
YoutubeLite/
├── client/                  # React + Vite frontend
│   ├── public/
│   │   └── youtube_logo.jpeg
│   ├── src/
│   │   ├── components/
│   │   │   ├── Head.jsx          # Header with search & theme toggle
│   │   │   ├── Sidebar.jsx       # Collapsible sidebar
│   │   │   ├── Body.jsx          # Layout wrapper (sidebar + outlet)
│   │   │   ├── Maincontainer.jsx # Category buttons + video grid
│   │   │   ├── Videocontainer.jsx# Fetches & renders video grid
│   │   │   ├── Videocards.jsx    # Video card + Ad card
│   │   │   ├── ButtonList.jsx    # Category filter pills
│   │   │   ├── Button.jsx        # Single category pill
│   │   │   ├── Watchpage.jsx     # Video player + live chat + comments
│   │   │   ├── LiveChat.jsx      # Simulated live chat with Redux
│   │   │   ├── ChatMessage.jsx   # Single chat message
│   │   │   └── Commentscontainer.jsx # Recursive nested comments
│   │   ├── utils/
│   │   │   ├── store.jsx         # Redux store
│   │   │   ├── appSlice.jsx      # Sidebar open/close state
│   │   │   ├── themeSlice.jsx    # Dark/light theme + localStorage
│   │   │   ├── searchSlice.jsx   # Search result cache
│   │   │   ├── chatSlice.jsx     # Live chat messages
│   │   │   └── Helper.js         # Random name/message generators
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css            # CSS variables for theming
│   ├── .env
│   └── package.json
└── server/                  # Express backend
    ├── index.js
    ├── .env
    └── package.json
```

---

## Getting Started

### Prerequisites
- Node.js 18+
- A [YouTube Data API v3 key](https://console.cloud.google.com/)

### 1. Clone the repo
```bash
git clone https://github.com/sankha4567/YoutubeLite.git
cd YoutubeLite
```

### 2. Backend setup
```bash
cd server
npm install
```

Create `server/.env`:
```env
GOOGLE_API_KEY=your_youtube_api_key_here
PORT=5000
```

Start the server:
```bash
npm start
```

### 3. Frontend setup
```bash
cd client
npm install
```

Create `client/.env`:
```env
VITE_BACKEND_URL=http://localhost:5000
```

Start the dev server:
```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

---

## Environment Variables

| File | Variable | Description |
|------|----------|-------------|
| `server/.env` | `GOOGLE_API_KEY` | YouTube Data API v3 key |
| `server/.env` | `PORT` | Server port (default: 5000) |
| `client/.env` | `VITE_BACKEND_URL` | Backend base URL |

---

## Deployment

- **Frontend** — deployed on [Vercel](https://vercel.com). Auto-deploys on push to `main`. Set `VITE_BACKEND_URL` in Vercel environment variables.
- **Backend** — deployed on [Render](https://render.com). Auto-deploys on push to `main`. Set `GOOGLE_API_KEY` and `PORT` in Render environment variables.

---

## Key Implementation Details

**Debounced search** — `Head.jsx` waits 200ms after the user stops typing before hitting the backend, and caches results in Redux so the same query never hits the network twice.

**Theme persistence** — `themeSlice` reads from `localStorage` on init and writes back on every toggle. The logo link uses React Router `<Link>` (not `<a href>`) to prevent full page reloads that would otherwise reset Redux state.

**Nested comments** — `Commentscontainer.jsx` uses a recursive `CommentList` component that renders replies inside replies to any depth.

**Live chat** — `LiveChat.jsx` uses `setInterval` (1.5s) to dispatch auto-generated messages to Redux. The chat list uses `flex-col-reverse` so new messages appear at the bottom without manual scrolling.
