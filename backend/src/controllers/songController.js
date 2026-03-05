const { searchSongs, getTrending, getVideoById, getSongsByGenre, GENRE_QUERIES } = require("../services/youtubeService");

/**
 * GET /api/songs/search?q=arijit&limit=20
 */
const search = async (req, res, next) => {
  try {
    const q     = (req.query.q || "").trim();
    const limit = Math.min(Number(req.query.limit) || 20, 50);
    if (!q) return res.status(400).json({ success: false, message: "Query param 'q' is required" });

    const songs = await searchSongs(q, limit);
    res.json({ success: true, count: songs.length, songs });
  } catch (err) {
    next(err);
  }
};

/**
 * GET /api/songs/trending?limit=30
 */
const trending = async (req, res, next) => {
  try {
    const limit = Math.min(Number(req.query.limit) || 30, 50);
    const songs = await getTrending(limit);
    res.json({ success: true, count: songs.length, songs });
  } catch (err) {
    next(err);
  }
};

/**
 * GET /api/songs/genre/:genre?limit=20
 * Available genres: romantic, party, sad, devotional, classic, trending, arijit, bollywood
 */
const byGenre = async (req, res, next) => {
  try {
    const { genre } = req.params;
    const limit = Math.min(Number(req.query.limit) || 20, 50);
    const songs = await getSongsByGenre(genre, limit);
    res.json({ success: true, genre, count: songs.length, songs });
  } catch (err) {
    next(err);
  }
};

/**
 * GET /api/songs/genres  — list available genre keys
 */
const listGenres = (req, res) => {
  res.json({ success: true, genres: Object.keys(GENRE_QUERIES) });
};

/**
 * GET /api/songs/:id  — single video details
 */
const getById = async (req, res, next) => {
  try {
    const song = await getVideoById(req.params.id);
    if (!song) return res.status(404).json({ success: false, message: "Video not found" });
    res.json({ success: true, song });
  } catch (err) {
    next(err);
  }
};

module.exports = { search, trending, byGenre, listGenres, getById };
