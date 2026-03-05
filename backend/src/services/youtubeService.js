const axios = require("axios");
const NodeCache = require("node-cache");
const config = require("../config");

const cache = new NodeCache({ stdTTL: config.cacheTtl });

const yt = axios.create({
  baseURL: config.youtube.baseUrl,
  params:  { key: config.youtube.apiKey },
});

// ── Helpers ───────────────────────────────────────────────────────────────────

/**
 * Parse ISO 8601 duration (e.g. "PT3M45S") → seconds
 */
const parseDuration = (iso) => {
  if (!iso) return 0;
  const m = iso.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);
  if (!m) return 0;
  return (Number(m[1] || 0) * 3600) + (Number(m[2] || 0) * 60) + Number(m[3] || 0);
};

/**
 * Normalise a raw YouTube search/video item into our Song shape
 */
const normaliseVideo = (item, durationSec = 0) => {
  const id      = typeof item.id === "string" ? item.id : item.id?.videoId;
  const snippet = item.snippet || {};
  return {
    youtubeId:   id,
    title:       snippet.title        || "Unknown Title",
    artist:      snippet.channelTitle || "Unknown Artist",
    thumbnail:   snippet.thumbnails?.medium?.url || snippet.thumbnails?.default?.url || "",
    publishedAt: snippet.publishedAt  || "",
    duration:    durationSec,
  };
};

// ── Exported service functions ────────────────────────────────────────────────

/**
 * Search Hindi songs on YouTube
 * @param {string} query     - free-text search (e.g. "Arijit Singh")
 * @param {number} maxResults
 * @returns {Array} songs
 */
const searchSongs = async (query, maxResults = 20) => {
  const cacheKey = `search:${query}:${maxResults}`;
  const cached = cache.get(cacheKey);
  if (cached) return cached;

  // 1. Search
  const searchRes = await yt.get("/search", {
    params: {
      part:       "snippet",
      q:          `${query} hindi song`,
      type:       "video",
      videoCategoryId: "10",        // Music category
      regionCode: "IN",
      relevanceLanguage: "hi",
      maxResults,
      safeSearch: "none",
    },
  });

  const items = searchRes.data.items || [];
  if (!items.length) return [];

  // 2. Batch-fetch durations via videos.list
  const ids = items.map((i) => i.id?.videoId).filter(Boolean).join(",");
  const videoRes = await yt.get("/videos", {
    params: { part: "contentDetails,snippet", id: ids },
  });

  const durationMap = {};
  (videoRes.data.items || []).forEach((v) => {
    durationMap[v.id] = parseDuration(v.contentDetails?.duration);
  });

  const songs = items
    .map((item) => normaliseVideo(item, durationMap[item.id?.videoId] || 0))
    .filter((s) => s.duration > 60 && s.duration < 600); // filter out shorts/long mixes

  cache.set(cacheKey, songs);
  return songs;
};

/**
 * Get trending Hindi songs (uses YouTube chart)
 * @param {number} maxResults
 */
const getTrending = async (maxResults = 30) => {
  const cacheKey = `trending:${maxResults}`;
  const cached = cache.get(cacheKey);
  if (cached) return cached;

  const res = await yt.get("/videos", {
    params: {
      part:       "snippet,contentDetails",
      chart:      "mostPopular",
      videoCategoryId: "10",
      regionCode: "IN",
      maxResults,
    },
  });

  const songs = (res.data.items || [])
    .map((item) => normaliseVideo(item, parseDuration(item.contentDetails?.duration)))
    .filter((s) => s.duration > 60 && s.duration < 600);

  cache.set(cacheKey, songs);
  return songs;
};

/**
 * Get a single video's full details
 */
const getVideoById = async (videoId) => {
  const cacheKey = `video:${videoId}`;
  const cached = cache.get(cacheKey);
  if (cached) return cached;

  const res = await yt.get("/videos", {
    params: { part: "snippet,contentDetails", id: videoId },
  });

  const item = res.data.items?.[0];
  if (!item) return null;

  const song = normaliseVideo(item, parseDuration(item.contentDetails?.duration));
  cache.set(cacheKey, song);
  return song;
};

/**
 * Get songs by a specific genre/mood query
 */
const GENRE_QUERIES = {
  romantic:  "hindi romantic songs 2024",
  party:     "hindi party songs 2024",
  sad:       "hindi sad songs 2024",
  devotional:"hindi bhajan songs",
  classic:   "hindi classic songs 90s",
  trending:  "hindi trending songs 2024",
  arijit:    "arijit singh songs",
  bollywood: "bollywood hits 2024",
};

const getSongsByGenre = async (genre, maxResults = 20) => {
  const query = GENRE_QUERIES[genre] || `hindi ${genre} songs`;
  return searchSongs(query, maxResults);
};

module.exports = { searchSongs, getTrending, getVideoById, getSongsByGenre, GENRE_QUERIES };
