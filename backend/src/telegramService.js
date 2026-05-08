import * as cheerio from "cheerio";

export const fetchPublicPosts = async (channelUsername) => {
  const channel = channelUsername.replace("@", "").trim();

  const res = await fetch(`https://t.me/s/${channel}`, {
    headers: {
      "User-Agent":
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
      Accept:
        "text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8",
      "Accept-Language": "en-US,en;q=0.5",
    },
  });

  if (!res.ok) {
    throw new Error(`Failed to fetch channel. Status: ${res.status}`);
  }

  const html = await res.text();
  const $ = cheerio.load(html);

  // Check if channel exists
  const channelTitle = $(".tgme_channel_info_header_title").text().trim();
  if (!channelTitle) {
    throw new Error("Channel not found or is private.");
  }

  const posts = [];

  $(".tgme_widget_message").each((_, el) => {
    const textEl = $(el).find(".tgme_widget_message_text");
    const text = textEl.text().trim();
    const dateEl = $(el).find(".tgme_widget_message_date time");
    const date = dateEl.attr("datetime") || "";
    const msgLink = $(el).find(".tgme_widget_message_date").attr("href") || "";

    if (text && text.length > 10) {
      posts.push({
        id: msgLink.split("/").pop() || String(posts.length),
        text,
        date,
        link: msgLink,
      });
    }
  });

  if (posts.length === 0) {
    throw new Error("No posts found. Channel may be empty or private.");
  }

  // Return latest 10 posts, most recent first
  return {
    channelName: channelTitle,
    posts: posts.slice(-10).reverse(),
  };
};
