import { Box, Typography, Avatar, Chip, IconButton, Fade, CircularProgress } from "@mui/material";
import { alpha } from "@mui/material/styles";
import FavoriteRoundedIcon from "@mui/icons-material/FavoriteRounded";
import FavoriteBorderIcon  from "@mui/icons-material/FavoriteBorder";
import AnimBars from "./AnimBars";

const ACCENT = "#f97316";

const NowPlaying = ({ song, playing, loading, isLiked, onLike }) => {
  if (!song) {
    return (
      <Box sx={{
        p: { xs: 3, md: 5 }, borderRadius: 4, textAlign: "center",
        background: "linear-gradient(135deg, rgba(249,115,22,0.07), rgba(139,92,246,0.05))",
        border: "1px solid rgba(249,115,22,0.12)",
      }}>
        <Typography sx={{ fontSize: "3rem", mb: 1 }}>🎵</Typography>
        <Typography variant="h4" sx={{
          fontWeight: 900, mb: 1,
          background: "linear-gradient(90deg, #fb923c, #a78bfa)",
          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
        }}>
          Hindi Songs, Unlimited 🎧
        </Typography>
        <Typography variant="body1" sx={{ color: "text.secondary" }}>
          Search any Hindi song · Browse by mood · Powered by YouTube
        </Typography>
      </Box>
    );
  }

  return (
    <Fade in key={song.youtubeId}>
      <Box sx={{
        p: { xs: 2.5, md: 3.5 }, borderRadius: 4,
        background: `linear-gradient(135deg, ${alpha(ACCENT, 0.16)} 0%, rgba(14,14,28,0.96) 60%)`,
        border: `1px solid ${alpha(ACCENT, 0.25)}`,
        display: "flex", alignItems: "center", gap: 3,
        position: "relative", overflow: "hidden",
      }}>
        {/* Glow */}
        <Box sx={{
          position: "absolute", width: 260, height: 260, borderRadius: "50%",
          background: ACCENT, opacity: 0.05, filter: "blur(80px)",
          top: "-70px", left: "-50px", pointerEvents: "none",
        }} />

        {/* Thumbnail or spinning disc */}
        <Box sx={{
          width: { xs: 72, md: 96 }, height: { xs: 72, md: 96 },
          borderRadius: 3, flexShrink: 0, overflow: "hidden",
          border: `3px solid ${alpha(ACCENT, 0.5)}`,
          boxShadow: `0 8px 28px ${alpha(ACCENT, 0.35)}`,
          position: "relative",
        }}>
          {song.thumbnail
            ? <Box component="img" src={song.thumbnail} alt={song.title}
                sx={{
                  width: "100%", height: "100%", objectFit: "cover", display: "block",
                  animation: playing ? "slowPulse 3s ease-in-out infinite" : "none",
                  "@keyframes slowPulse": { "0%,100%": { transform: "scale(1)" }, "50%": { transform: "scale(1.04)" } },
                }} />
            : <Box sx={{
                width: "100%", height: "100%",
                background: `conic-gradient(from 0deg, ${ACCENT}55, #1a1a2e, ${ACCENT}33, #0d0d1a)`,
                display: "flex", alignItems: "center", justifyContent: "center", fontSize: "2rem",
                animation: playing ? "vinylSpin 5s linear infinite" : "none",
                "@keyframes vinylSpin": { to: { transform: "rotate(360deg)" } },
              }}>🎵</Box>
          }
          {loading && (
            <Box sx={{
              position: "absolute", inset: 0,
              background: "rgba(0,0,0,0.55)",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              <CircularProgress size={24} sx={{ color: ACCENT }} />
            </Box>
          )}
        </Box>

        {/* Info */}
        <Box sx={{ flex: 1, minWidth: 0, zIndex: 1 }}>
          <Chip label="Now Playing" size="small" sx={{
            mb: 1, fontSize: "0.68rem", fontWeight: 700, height: 20,
            background: alpha(ACCENT, 0.2), color: ACCENT,
            border: `1px solid ${alpha(ACCENT, 0.35)}`,
          }} />
          <Typography variant="h5" noWrap sx={{ fontWeight: 800, lineHeight: 1.2 }}>
            {song.title}
          </Typography>
          <Typography variant="body2" sx={{ color: "text.secondary", mt: 0.5 }}>
            {song.artist}
          </Typography>
          <Box sx={{ mt: 1.5 }}>
            <AnimBars color={ACCENT} playing={playing && !loading} />
          </Box>
        </Box>

        <IconButton
          onClick={() => onLike(song.youtubeId)}
          sx={{ color: isLiked ? "#f43f5e" : "text.secondary", alignSelf: "flex-start", zIndex: 1 }}
        >
          {isLiked ? <FavoriteRoundedIcon /> : <FavoriteBorderIcon />}
        </IconButton>
      </Box>
    </Fade>
  );
};

export default NowPlaying;
