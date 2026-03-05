const express = require("express");
const router  = express.Router();
const { search, trending, byGenre, listGenres, getById } = require("../controllers/songController");

// GET /api/songs/search?q=arijit
router.get("/search",        search);

// GET /api/songs/trending
router.get("/trending",      trending);

// GET /api/songs/genres
router.get("/genres",        listGenres);

// GET /api/songs/genre/romantic
router.get("/genre/:genre",  byGenre);

// GET /api/songs/:id  (YouTube videoId)
router.get("/:id",           getById);

module.exports = router;
