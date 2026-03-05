const express    = require("express");
const cors       = require("cors");
const helmet     = require("helmet");
const morgan     = require("morgan");
const config     = require("./src/config");
const songRoutes = require("./src/routes/songRoutes");
const healthRoutes = require("./src/routes/healthRoutes");
const { errorHandler, notFound } = require("./src/middleware/errorHandler");
const { apiLimiter }             = require("./src/middleware/rateLimiter");

const app = express();

// ── Middleware ─────────────────────────────────────────────────────────────────
app.use(helmet());
app.use(cors({ origin: config.frontendUrl, methods: ["GET"] }));
app.use(express.json());
app.use(morgan(config.isDev ? "dev" : "combined"));
app.use("/api", apiLimiter);

// ── Routes ─────────────────────────────────────────────────────────────────────
app.use("/api/songs",  songRoutes);
app.use("/api/health", healthRoutes);

// ── Error handlers ─────────────────────────────────────────────────────────────
app.use(notFound);
app.use(errorHandler);

// ── Start ──────────────────────────────────────────────────────────────────────
app.listen(config.port, () => {
  console.log(`🎵  MusicX Hindi Backend Running 
  http://localhost:${config.port}/api                  
  YouTube Key: ${config.youtube.apiKey ? "✅ Set" : "❌ MISSING — set in .env"}      

  `);
});

module.exports = app;
