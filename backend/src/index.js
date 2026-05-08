import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import rateLimit from "express-rate-limit";
import { fetchPublicPosts } from "./telegramService.js";
import { regeneratePost } from "./geminiService.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Rate limiting — prevent abuse
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 50,
  message: { error: "Too many requests. Please wait a moment." },
});
app.use("/api/", limiter);

// ─── Routes ───────────────────────────────────────────────

// Health check
app.get("/", (req, res) => {
  res.json({ status: "ok", message: "Telegram Regenerator API is running." });
});

// Fetch posts from a public Telegram channel
app.get("/api/fetch/:channel", async (req, res) => {
  try {
    const { channel } = req.params;

    if (!channel || channel.length < 3) {
      return res.status(400).json({ error: "Invalid channel name." });
    }

    const data = await fetchPublicPosts(channel);
    res.json(data);
  } catch (err) {
    console.error("Fetch error:", err.message);
    res.status(400).json({ error: err.message });
  }
});

// Regenerate a single post
app.post("/api/regenerate", async (req, res) => {
  try {
    const { text, style } = req.body;

    if (!text || text.trim().length < 5) {
      return res.status(400).json({ error: "Post text is required." });
    }

    if (!process.env.GROQ_API_KEY) {
      return res.status(500).json({ error: "Groq API key not configured." });
    }

    const regenerated = await regeneratePost(text, style || "engaging");
    res.json({ regenerated });
  } catch (err) {
    console.error("Regenerate error:", err.message);
    res.status(500).json({ error: "Failed to regenerate post. Try again." });
  }
});

// Regenerate ALL posts at once
app.post("/api/regenerate-all", async (req, res) => {
  try {
    const { posts, style } = req.body;

    if (!Array.isArray(posts) || posts.length === 0) {
      return res.status(400).json({ error: "Posts array is required." });
    }

    if (!process.env.GROQ_API_KEY) {
      return res.status(500).json({ error: "Groq API key not configured." });
    }

    // Process with small delay between calls to avoid rate limits
    const results = [];
    for (const post of posts) {
      const regenerated = await regeneratePost(post.text, style || "engaging");
      results.push({ id: post.id, regenerated });
      // Small delay to be kind to the API
      await new Promise((r) => setTimeout(r, 300));
    }

    res.json({ results });
  } catch (err) {
    console.error("Regenerate-all error:", err.message);
    res.status(500).json({ error: "Failed to regenerate posts." });
  }
});

// ─── Start ─────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
