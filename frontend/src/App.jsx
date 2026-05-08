import { useState } from "react";
import { fetchChannelPosts, regenerateAllPosts } from "./api.js";
import PostCard from "./components/PostCard.jsx";

const STYLES = [
  { id: "engaging", label: "⚡ Engaging" },
  { id: "casual", label: "😊 Casual" },
  { id: "formal", label: "🎩 Formal" },
  { id: "storytelling", label: "📖 Story" },
  { id: "bullets", label: "📋 Bullets" },
];

export default function App() {
  const [channel, setChannel] = useState("");
  const [posts, setPosts] = useState([]);
  const [channelName, setChannelName] = useState("");
  const [globalStyle, setGlobalStyle] = useState("engaging");
  const [loading, setLoading] = useState(false);
  const [regenAllLoading, setRegenAllLoading] = useState(false);
  const [error, setError] = useState(null);
  const [regenResults, setRegenResults] = useState({});

  const handleFetch = async (e) => {
    e.preventDefault();
    if (!channel.trim()) return;
    setLoading(true);
    setError(null);
    setPosts([]);
    setChannelName("");
    setRegenResults({});

    try {
      const data = await fetchChannelPosts(channel.trim());
      setPosts(data.posts);
      setChannelName(data.channelName);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleRegenAll = async () => {
    setRegenAllLoading(true);
    try {
      const results = await regenerateAllPosts(posts, globalStyle);
      const map = {};
      results.forEach((r) => { map[r.id] = r.regenerated; });
      setRegenResults(map);
    } catch (err) {
      setError(err.message);
    } finally {
      setRegenAllLoading(false);
    }
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>

      {/* Background grid */}
      <div style={{
        position: "fixed", inset: 0, zIndex: 0,
        backgroundImage: `
          linear-gradient(rgba(0,229,160,0.03) 1px, transparent 1px),
          linear-gradient(90deg, rgba(0,229,160,0.03) 1px, transparent 1px)
        `,
        backgroundSize: "40px 40px",
        pointerEvents: "none",
      }} />

      {/* Glow orb */}
      <div style={{
        position: "fixed", top: -200, left: "50%", transform: "translateX(-50%)",
        width: 600, height: 600, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(0,229,160,0.06) 0%, transparent 70%)",
        pointerEvents: "none", zIndex: 0,
      }} />

      <div style={{ position: "relative", zIndex: 1, maxWidth: 900, margin: "0 auto", padding: "0 20px", width: "100%" }}>

        {/* Header */}
        <header style={{ padding: "48px 0 40px", textAlign: "center" }} className="fade-up">
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            background: "var(--bg3)", border: "1px solid var(--border)",
            borderRadius: 20, padding: "5px 14px", marginBottom: 24,
            fontSize: 12, color: "var(--text-dim)", fontFamily: "var(--font-mono)",
          }}>
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--accent)", display: "inline-block" }} />
            Telegram → AI Rewriter
          </div>

          <h1 style={{
            fontSize: "clamp(36px, 6vw, 64px)",
            fontWeight: 800,
            letterSpacing: "-2px",
            lineHeight: 1.05,
            marginBottom: 16,
          }}>
            Post<span style={{ color: "var(--accent)" }}>Shift</span>
          </h1>

          <p style={{
            color: "var(--text-muted)",
            fontSize: 16,
            maxWidth: 460,
            margin: "0 auto",
            lineHeight: 1.6,
          }}>
            Paste any public Telegram channel. Get every post rewritten — same topic, completely new words.
          </p>
        </header>

        {/* Search Form */}
        <div className="fade-up fade-up-delay-1" style={{ marginBottom: 32 }}>
          <form onSubmit={handleFetch} style={{ display: "flex", gap: 10 }}>
            <div style={{ flex: 1, position: "relative" }}>
              <span style={{
                position: "absolute", left: 16, top: "50%", transform: "translateY(-50%)",
                color: "var(--text-dim)", fontFamily: "var(--font-mono)", fontSize: 15,
                pointerEvents: "none",
              }}>@</span>
              <input
                type="text"
                value={channel}
                onChange={(e) => setChannel(e.target.value)}
                placeholder="channel_username"
                style={{
                  width: "100%",
                  padding: "14px 16px 14px 32px",
                  fontSize: 15,
                  fontFamily: "var(--font-mono)",
                  background: "var(--bg2)",
                  border: "1px solid var(--border)",
                  borderRadius: "var(--radius)",
                  color: "var(--text)",
                  outline: "none",
                  transition: "border-color 0.2s, box-shadow 0.2s",
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = "var(--accent)";
                  e.target.style.boxShadow = "0 0 0 3px var(--accent-glow)";
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = "var(--border)";
                  e.target.style.boxShadow = "none";
                }}
              />
            </div>
            <button
              type="submit"
              disabled={loading || !channel.trim()}
              style={{
                padding: "14px 28px",
                fontSize: 15,
                fontWeight: 700,
                borderRadius: "var(--radius)",
                border: "none",
                background: loading || !channel.trim() ? "var(--bg3)" : "var(--accent)",
                color: loading || !channel.trim() ? "var(--text-dim)" : "var(--bg)",
                cursor: loading || !channel.trim() ? "not-allowed" : "pointer",
                fontFamily: "var(--font-display)",
                transition: "all 0.2s",
                whiteSpace: "nowrap",
                display: "flex", alignItems: "center", gap: 8,
              }}
            >
              {loading ? (
                <>
                  <span style={{
                    width: 14, height: 14,
                    border: "2px solid var(--text-dim)",
                    borderTopColor: "transparent",
                    borderRadius: "50%",
                    display: "inline-block",
                    animation: "spin 0.7s linear infinite",
                  }} />
                  Fetching…
                </>
              ) : "Fetch Posts →"}
            </button>
          </form>

          {/* Error */}
          {error && (
            <div style={{
              marginTop: 12,
              padding: "12px 16px",
              background: "rgba(255,107,107,0.08)",
              border: "1px solid rgba(255,107,107,0.25)",
              borderRadius: "var(--radius-sm)",
              color: "var(--error)",
              fontSize: 14,
              fontFamily: "var(--font-mono)",
            }}>
              ⚠ {error}
            </div>
          )}
        </div>

        {/* Posts Section */}
        {posts.length > 0 && (
          <>
            {/* Toolbar */}
            <div className="fade-up" style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: 12,
              marginBottom: 24,
              padding: "16px 20px",
              background: "var(--bg2)",
              border: "1px solid var(--border)",
              borderRadius: "var(--radius)",
            }}>
              <div>
                <div style={{ fontSize: 16, fontWeight: 700 }}>{channelName}</div>
                <div style={{ fontSize: 12, color: "var(--text-dim)", fontFamily: "var(--font-mono)", marginTop: 2 }}>
                  {posts.length} posts fetched
                </div>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
                {/* Global style selector */}
                <div style={{ display: "flex", gap: 6 }}>
                  {STYLES.map((s) => (
                    <button
                      key={s.id}
                      onClick={() => setGlobalStyle(s.id)}
                      style={{
                        padding: "6px 12px",
                        fontSize: 12,
                        borderRadius: 6,
                        border: `1px solid ${globalStyle === s.id ? "var(--accent)" : "var(--border)"}`,
                        background: globalStyle === s.id ? "var(--accent-glow)" : "transparent",
                        color: globalStyle === s.id ? "var(--accent)" : "var(--text-dim)",
                        cursor: "pointer",
                        fontFamily: "var(--font-display)",
                        transition: "all 0.15s",
                      }}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>

                <button
                  onClick={handleRegenAll}
                  disabled={regenAllLoading}
                  style={{
                    padding: "8px 18px",
                    fontSize: 13,
                    fontWeight: 700,
                    borderRadius: "var(--radius-sm)",
                    border: "1px solid var(--accent)",
                    background: regenAllLoading ? "transparent" : "rgba(0,229,160,0.1)",
                    color: "var(--accent)",
                    cursor: regenAllLoading ? "not-allowed" : "pointer",
                    fontFamily: "var(--font-display)",
                    display: "flex", alignItems: "center", gap: 6,
                    transition: "all 0.15s",
                  }}
                >
                  {regenAllLoading ? (
                    <>
                      <span style={{
                        width: 12, height: 12,
                        border: "2px solid var(--accent)",
                        borderTopColor: "transparent",
                        borderRadius: "50%",
                        display: "inline-block",
                        animation: "spin 0.7s linear infinite",
                      }} />
                      Generating all…
                    </>
                  ) : `✦ Regenerate All (${posts.length})`}
                </button>
              </div>
            </div>

            {/* Post Cards */}
            <div style={{ display: "flex", flexDirection: "column", gap: 16, marginBottom: 60 }}>
              {posts.map((post, i) => (
                <PostCard
                  key={post.id}
                  post={post}
                  globalStyle={globalStyle}
                  index={i}
                  externalRegenerated={regenResults[post.id]}
                />
              ))}
            </div>
          </>
        )}

        {/* Empty state */}
        {!loading && posts.length === 0 && !error && (
          <div className="fade-up fade-up-delay-2" style={{
            textAlign: "center",
            padding: "60px 20px",
            color: "var(--text-dim)",
          }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>✦</div>
            <div style={{ fontSize: 15, fontFamily: "var(--font-mono)" }}>
              Enter a public Telegram channel to get started
            </div>
            <div style={{ fontSize: 12, marginTop: 8, color: "var(--text-dim)" }}>
              e.g. @durov, @telegram, @techcrunch
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer style={{
        marginTop: "auto",
        padding: "20px",
        textAlign: "center",
        color: "var(--text-dim)",
        fontSize: 12,
        fontFamily: "var(--font-mono)",
        borderTop: "1px solid var(--border)",
        position: "relative", zIndex: 1,
      }}>
        PostShift — Free & Open Source · Works with any public Telegram channel
      </footer>
    </div>
  );
}
