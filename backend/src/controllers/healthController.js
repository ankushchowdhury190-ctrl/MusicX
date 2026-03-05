const config = require("../config");

const healthCheck = (req, res) => {
  res.json({
    success:    true,
    message:    "MusicX Hindi API is running 🎵",
    version:    "2.0.0",
    youtubeKey: config.youtube.apiKey ? "✅ Set" : "❌ Missing",
    uptime:     `${Math.floor(process.uptime())}s`,
    env:        config.nodeEnv,
  });
};

module.exports = { healthCheck };
