import { Box, Typography, IconButton, Tooltip } from "@mui/material";
import { alpha } from "@mui/material/styles";
import PlayArrowRoundedIcon from "@mui/icons-material/PlayArrowRounded";
import PauseRoundedIcon     from "@mui/icons-material/PauseRounded";
import FavoriteRoundedIcon  from "@mui/icons-material/FavoriteRounded";
import FavoriteBorderIcon   from "@mui/icons-material/FavoriteBorder";
import AnimBars             from "./AnimBars";
import { fmtTime }          from "../utils/helpers";

// Accent colours cycling per card index
const ACCENTS = [
  "#f97316","#8b5cf6","#06b6d4","#10b981",
  "#f43f5e","#f59e0b","#3b82f6","#a855f7",
];

const SongCard = ({ song, index, isActive, playing, isLiked, onPlay, onLike }) => {
  const accent = ACCENTS[index % ACCENTS.length];

  return (
    <Box
      onClick={onPlay}
      sx={{
        position: "relative",
        borderRadius: 3,
        overflow: "hidden",
        cursor: "pointer",
        border: `1px solid ${isActive ? alpha(accent, 0.5) : "rgba(255,255,255,0.06)"}`,
        background: isActive
          ? `linear-gradient(160deg, ${alpha(accent, 0.15)}, rgba(14,14,28,0.95))`
          : "rgba(14,14,28,0.7)",
        transition: "all 0.22s ease",
        "&:hover": {
          borderColor: alpha(accent, 0.45),
          background: `linear-gradient(160deg, ${alpha(accent, 0.12)}, rgba(14,14,28,0.98))`,
          transform: "translateY(-2px)",
          boxShadow: `0 8px 28px ${alpha(accent, 0.2)}`,
        },
      }}
    >
      {/* Thumbnail */}
      <Box sx={{ position: "relative", overflow: "hidden", aspectRatio: "16/9" }}>
        {song.thumbnail ? (
          <Box
            component="img"
            src={song.thumbnail}
            alt={song.title}
            sx={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
          />
        ) : (
          <Box sx={{
            width: "100%", height: "100%",
            background: `linear-gradient(135deg, ${alpha(accent, 0.6)}, ${alpha(accent, 0.2)})`,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: "2.5rem",
          }}>🎵</Box>
        )}

        {/* Play overlay */}
        <Box sx={{
          position: "absolute", inset: 0,
          background: "rgba(0,0,0,0.4)",
          display: "flex", alignItems: "center", justifyContent: "center",
          opacity: isActive ? 1 : 0,
          transition: "opacity 0.2s",
          ".MuiBox-root:hover &": { opacity: 1 },
        }}>
          <Box sx={{
            width: 44, height: 44, borderRadius: "50%",
            background: accent,
            display: "flex", alignItems: "center", justifyContent: "center",
            boxShadow: `0 0 20px ${alpha(accent, 0.7)}`,
          }}>
            {isActive && playing
              ? <PauseRoundedIcon     sx={{ color: "#fff", fontSize: 24 }} />
              : <PlayArrowRoundedIcon sx={{ color: "#fff", fontSize: 24 }} />}
          </Box>
        </Box>

        {/* Active glow bar */}
        {isActive && (
          <Box sx={{
            position: "absolute", bottom: 0, left: 0, right: 0,
            height: 3, background: accent,
            boxShadow: `0 0 10px ${accent}`,
          }} />
        )}
      </Box>

      {/* Info */}
      <Box sx={{ p: 1.5 }}>
        <Box sx={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 1 }}>
          <Box sx={{ minWidth: 0, flex: 1 }}>
            <Typography noWrap variant="subtitle2" sx={{
              fontWeight: 700, fontSize: "0.85rem",
              color: isActive ? accent : "text.primary",
            }}>
              {song.title}
            </Typography>
            <Typography noWrap variant="body2" sx={{ color: "text.secondary", fontSize: "0.74rem", mt: 0.25 }}>
              {song.artist}
            </Typography>
          </Box>

          <Tooltip title={isLiked ? "Unlike" : "Like"}>
            <IconButton
              size="small"
              onClick={(e) => { e.stopPropagation(); onLike(song.youtubeId); }}
              sx={{ color: isLiked ? "#f43f5e" : "text.secondary", flexShrink: 0, p: 0.5 }}
            >
              {isLiked
                ? <FavoriteRoundedIcon sx={{ fontSize: 16 }} />
                : <FavoriteBorderIcon  sx={{ fontSize: 16 }} />}
            </IconButton>
          </Tooltip>
        </Box>

        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mt: 1 }}>
          {isActive && playing
            ? <AnimBars color={accent} playing />
            : <Box />}
          <Typography variant="caption" sx={{ color: "text.secondary", fontSize: "0.7rem" }}>
            {fmtTime(song.duration)}
          </Typography>
        </Box>
      </Box>
    </Box>
  );
};

export default SongCard;
