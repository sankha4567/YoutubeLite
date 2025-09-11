import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import hpp from "hpp";
import sanitizer from "perfect-express-sanitizer";
import { rateLimit } from "express-rate-limit";
import helmet from "helmet";

dotenv.config();
const PORT = process.env.PORT || 5000;

const app = express();
app.use(helmet());
app.use(hpp());

// ✅ Rate limiting
const limiter = rateLimit({
  windowMs: 8 * 60 * 1000, // 8 minutes
  limit: 100,
  standardHeaders: "draft-8",
  legacyHeaders: false,
});
app.use(limiter);

// ✅ Input sanitization
app.use(
  sanitizer.clean({
    xss: true,
    noSql: true,
    sql: true,
  })
);

const API_KEY = process.env.GOOGLE_API_KEY;

// ✅ Whitelist CORS Origins
const allowedOrigins = [
  "http://localhost:5173",
  "https://youtube-lite-nine.vercel.app",
];

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
    credentials: true,
  })
);

// 🔎 Search API
app.get("/api/search", async (req, res) => {
  const q = req.query.q;
  if (!q) {
    return res.status(400).json({ error: "Missing query parameter" });
  }
  const url = `https://suggestqueries.google.com/complete/search?client=firefox&ds=yt&q=${encodeURIComponent(
    q
  )}`;
  try {
    const response = await fetch(url);
    const data = await response.json();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch suggestions" });
  }
});

// 🎥 Popular videos API
app.get("/api/videos", async (req, res) => {
  const url = `https://youtube.googleapis.com/youtube/v3/videos?part=snippet,contentDetails,statistics&chart=mostPopular&maxResults=50&regionCode=IN&key=${API_KEY}`;

  try {
    const response = await fetch(url);
    const data = await response.json();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch videos" });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on PORT ${PORT}`);
});
