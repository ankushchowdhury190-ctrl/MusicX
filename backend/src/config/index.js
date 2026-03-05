require("dotenv").config();

const config = {
  port:         process.env.PORT || 5000,
  nodeEnv:      process.env.NODE_ENV || "development",
  frontendUrl:  process.env.FRONTEND_URL || "http://localhost:3000",
  isDev:        process.env.NODE_ENV !== "production",
  youtube: {
    apiKey:  process.env.YOUTUBE_API_KEY || "",
    baseUrl: "https://www.googleapis.com/youtube/v3",
  },
  cacheTtl: Number(process.env.CACHE_TTL) || 600,
};

if (!config.youtube.apiKey || config.youtube.apiKey === "YOUR_YOUTUBE_API_KEY_HERE") {
  console.warn("⚠️  WARNING: YOUTUBE_API_KEY is not set in .env");
}

module.exports = config;
