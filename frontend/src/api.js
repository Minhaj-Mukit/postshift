const BASE_URL = import.meta.env.VITE_API_URL || "";

export const fetchChannelPosts = async (channel) => {
  const res = await fetch(`${BASE_URL}/api/fetch/${encodeURIComponent(channel)}`);
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Failed to fetch posts");
  return data;
};

export const regeneratePost = async (text, style) => {
  const res = await fetch(`${BASE_URL}/api/regenerate`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text, style }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Failed to regenerate");
  return data.regenerated;
};

export const regenerateAllPosts = async (posts, style) => {
  const res = await fetch(`${BASE_URL}/api/regenerate-all`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ posts, style }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Failed to regenerate all");
  return data.results;
};
