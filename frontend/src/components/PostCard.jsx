import { useState } from "react";
import { regeneratePost } from "../api.js";

const STYLES = [
  { id: "engaging", label: "⚡ Engaging", desc: "High energy hook" },
  { id: "casual", label: "😊 Casual", desc: "Friendly & relaxed" },
  { id: "formal", label: "🎩 Formal", desc: "Professional tone" },
  { id: "storytelling", label: "📖 Story", desc: "Narrative flow" },
  { id: "bullets", label: "📋 Bullets", desc: "Clean & scannable" },
];

export default function PostCard({ post, globalStyle, index }) {
  const [regenerated, setRegenerated] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [copied, setCopied] = useState(false);
  const [localStyle, setLocalStyle] = useState(null);

  const activeStyle = localStyle || globalStyle || "engaging";

  const handleRegenerate = async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await regeneratePost(post.text, activeStyle);
      setRegenerated(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(regenerated || post.text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return "";
    try {
      return new Date(dateStr).toLocaleDateString("en-US", {
        month: "short", day: "numeric", year: "numeric",
      });
    } catch {
      return "";
    }
  };

  return (
    <div
      className="fade-up"
      style={{
        animationDelay: `${index * 0.07}s`,
        opacity: 0,
        background: "var(--bg2)",
        border: "1px solid var(--border)",
        borderRadius: "var(--radius)",
        overflow: "hidden",
        transition: "border-color 0.2s",
      }}
      onMouseEnter={(e) => e.currentTarget.style.borderColor = "var(--border-bright)"}
      onMouseLeave={(e) => e.currentTarget.style.borderColor = "var(--border)"}
    >
      {/* Card Header */}
      <div style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "14px 18px",
        borderBottom: "1px solid var(--border)",
        background: "var(--bg3)",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{
            background: "var(--accent-glow)",
            color: "var(--accent)",
            fontFamily: "var(--font-mono)",
            fontSize: 11,
            fontWeight: 500,
            padding: "3px 8px",
            borderRadius: 4,
            border: "1px solid rgba(0,229,160,0.2)",
          }}>
            #{post.id}
          </span>
          {post.date && (
            <span style={{ color: "var(--text-dim)", fontSize: 12, fontFamily: "var(--font-mono)" }}>
              {formatDate(post.date)}
            </span>
          )}
        </div>
        {post.link && (
          <a
            href={post.link}
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "var(--telegram)", fontSize: 12, textDecoration: "none", opacity: 0.7 }}
            onMouseEnter={(e) => e.target.style.opacity = 1}
            onMouseLeave={(e) => e.target.style.opacity = 0.7}
          >
            View original ↗
          </a>
        )}
      </div>

      {/* Content Area */}
      <div style={{
        display: "grid",
        gridTemplateColumns: regenerated ? "1fr 1fr" : "1fr",
        gap: 0,
      }}>
        {/* Original */}
        <div style={{ padding: "18px", borderRight: regenerated ? "1px solid var(--border)" : "none" }}>
          <div style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--text-dim)", marginBottom: 10, letterSpacing: 1, textTransform: "uppercase" }}>
            Original
          </div>
          <p style={{
            fontSize: 14,
            lineHeight: 1.65,
            color: "var(--text-muted)",
            whiteSpace: "pre-wrap",
            wordBreak: "break-word",
          }}>
            {post.text}
          </p>
        </div>

        {/* Regenerated */}
        {regenerated && (
          <div style={{ padding: "18px", background: "rgba(0,229,160,0.03)" }}>
            <div style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--accent)", marginBottom: 10, letterSpacing: 1, textTransform: "uppercase" }}>
              ✦ Regenerated
            </div>
            <p style={{
              fontSize: 14,
              lineHeight: 1.65,
              color: "var(--text)",
              whiteSpace: "pre-wrap",
              wordBreak: "break-word",
              animation: "slideIn 0.3s ease forwards",
            }}>
              {regenerated}
            </p>
          </div>
        )}
      </div>

      {/* Error */}
      {error && (
        <div style={{ padding: "10px 18px", background: "rgba(255,107,107,0.08)", borderTop: "1px solid rgba(255,107,107,0.2)" }}>
          <span style={{ color: "var(--error)", fontSize: 13 }}>⚠ {error}</span>
        </div>
      )}

      {/* Footer Actions */}
      <div style={{
        padding: "12px 18px",
        borderTop: "1px solid var(--border)",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        flexWrap: "wrap",
        gap: 10,
        background: "var(--bg3)",
      }}>
        {/* Style override for this card */}
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          {STYLES.map((s) => (
            <button
              key={s.id}
              onClick={() => setLocalStyle(s.id)}
              title={s.desc}
              style={{
                padding: "4px 10px",
                fontSize: 11,
                borderRadius: 6,
                border: `1px solid ${(localStyle || globalStyle) === s.id ? "var(--accent)" : "var(--border)"}`,
                background: (localStyle || globalStyle) === s.id ? "var(--accent-glow)" : "transparent",
                color: (localStyle || globalStyle) === s.id ? "var(--accent)" : "var(--text-dim)",
                cursor: "pointer",
                fontFamily: "var(--font-display)",
                transition: "all 0.15s",
              }}
            >
              {s.label}
            </button>
          ))}
        </div>

        {/* Action buttons */}
        <div style={{ display: "flex", gap: 8 }}>
          {regenerated && (
            <button
              onClick={handleCopy}
              style={{
                padding: "7px 14px",
                fontSize: 13,
                borderRadius: "var(--radius-sm)",
                border: "1px solid var(--border-bright)",
                background: copied ? "rgba(0,229,160,0.1)" : "transparent",
                color: copied ? "var(--accent)" : "var(--text-muted)",
                cursor: "pointer",
                fontFamily: "var(--font-display)",
                transition: "all 0.15s",
              }}
            >
              {copied ? "✓ Copied!" : "Copy"}
            </button>
          )}
          <button
            onClick={handleRegenerate}
            disabled={loading}
            style={{
              padding: "7px 18px",
              fontSize: 13,
              fontWeight: 600,
              borderRadius: "var(--radius-sm)",
              border: "1px solid var(--accent)",
              background: loading ? "transparent" : "var(--accent)",
              color: loading ? "var(--accent)" : "var(--bg)",
              cursor: loading ? "not-allowed" : "pointer",
              fontFamily: "var(--font-display)",
              transition: "all 0.15s",
              display: "flex",
              alignItems: "center",
              gap: 6,
            }}
          >
            {loading ? (
              <>
                <span style={{
                  width: 12, height: 12,
                  border: "2px solid var(--accent)",
                  borderTopColor: "transparent",
                  borderRadius: "50%",
                  display: "inline-block",
                  animation: "spin 0.7s linear infinite",
                }} />
                Generating…
              </>
            ) : (
              regenerated ? "↻ Redo" : "✦ Regenerate"
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
