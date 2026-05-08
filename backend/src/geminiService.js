const STYLE_PROMPTS = {
  engaging:
    "Make it attention-grabbing with a strong hook. Use conversational, energetic language.",
  formal:
    "Rewrite in a professional, structured tone suitable for a business audience.",
  casual:
    "Use relaxed, friendly, everyday language. Like talking to a friend.",
  storytelling:
    "Frame it as a mini-story with a narrative arc. Make it flow naturally.",
  bullets:
    "Restructure as clean bullet points with a short intro line. Keep it scannable.",
};

export const regeneratePost = async (originalPost, style = "engaging") => {
  const styleInstruction = STYLE_PROMPTS[style] || STYLE_PROMPTS.engaging;

  const prompt = `You are an expert social media content rewriter for Telegram channels.

Your task: Rewrite the post below keeping the EXACT same topic, facts, numbers, and key information — but with completely different wording, structure, and style.

Style instruction: ${styleInstruction}

Rules:
- Keep ALL facts, numbers, links, and core information
- Use a completely different opening line
- Change sentence structure significantly
- Keep the same language as the original
- Keep emojis but rearrange or swap similar ones
- Match the approximate length of the original
- Do NOT add new information or opinions
- Do NOT add any explanation — only output the rewritten post

Original post:
"""
${originalPost}
"""

Rewritten post:`;

  const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${process.env.GROQ_API_KEY}`,
    },
    body: JSON.stringify({
      model: "llama3-8b-8192",
      messages: [{ role: "user", content: prompt }],
      max_tokens: 1024,
      temperature: 0.8,
    }),
  });

  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.error?.message || "Groq API error");
  }

  const data = await response.json();
  const text = data.choices[0].message.content.trim();
  return text.replace(/^"""[\s\S]*?"""\s*/g, "").trim();
};
