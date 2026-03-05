import { Box, Typography, Avatar, IconButton, Tooltip } from "@mui/material";
import { alpha } from "@mui/material/styles";
import PlayArrowRoundedIcon from "@mui/icons-material/PlayArrowRounded";
import FavoriteRoundedIcon  from "@mui/icons-material/FavoriteRounded";
import FavoriteBorderIcon   from "@mui/icons-material/FavoriteBorder";
import AnimBars             from "./AnimBars";
import { fmtTime }          from "../utils/helpers";

const ACCENTS = [
  "#f97316","#8b5cf6","#06b6d4","#10b981",
  "#f43f5e","#f59e0b","#3b82f6","#a855f7",
];

const SongRow = ({ song, index, isActive, playing, isLiked, onPlay, onLike }) => {
  const accent = ACCENTS[index % ACCENTS.length];

  return (
    <Box
      onClick={onPlay}
      sx={{
        display: "grid",
        gridTemplateColumns: { xs: "36px 1fr auto", md: "36px 48px 1fr 60px 36px" },
        alignItems: "center",
        gap: { xs: 1.5, md: 2 },
        px: 2, py: 1,
        borderRadius: 3,
        cursor: "pointer",
        border: "1px solid transparent",
        transition: "all 0.18s ease",
        background: isActive ? alpha(accent, 0.1)  : "transparent",
        borderColor: isActive ? alpha(accent, 0.3) : "transparent",
        "&:hover": {
          background:  isActive ? alpha(accent, 0.13) : "rgba(255,255,255,0.04)",
          borderColor: isActive ? alpha(accent, 0.35) : "rgba(255,255,255,0.06)",
        },
      }}
    >
      {/* # / bars */}
      <Box sx={{ textAlign: "center" }}>
        {isActive && playing
          ? <AnimBars color={accent} playing />
          : <Typography variant="body2" sx={{ color: isActive ? accent : "text.secondary", fontWeight: 600 }}>
              {index + 1}
            </Typography>}
      </Box>

      {/* Thumbnail avatar */}
      <Box sx={{
        display: { xs: "none", md: "block" },
        width: 42, height: 42, borderRadius: 1.5, overflow: "hidden",
        border: isActive ? `2px solid ${accent}` : "2px solid transparent",
        flexShrink: 0, transition: "border 0.2s",
      }}>
        {song.thumbnail
          ? <Box component="img" src={song.thumbnail} alt="" sx={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
          : <Box sx={{ width: "100%", height: "100%", background: alpha(accent, 0.4), display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.2rem" }}>🎵</Box>
        }
      </Box>

      {/* Title + Artist */}
      <Box sx={{ minWidth: 0 }}>
        <Typography noWrap variant="subtitle2" sx={{
          color: isActive ? accent : "text.primary",
          fontWeight: isActive ? 700 : 500,
          fontSize: "0.87rem",
        }}>
          {song.title}
        </Typography>
        <Typography noWrap variant="body2" sx={{ color: "text.secondary", fontSize: "0.74rem" }}>
          {song.artist}
        </Typography>
      </Box>

      {/* Duration */}
      <Typography variant="body2" sx={{
        color: "text.secondary", fontSize: "0.74rem",
        display: { xs: "none", md: "block" }, textAlign: "right",
      }}>
        {fmtTime(song.duration)}
      </Typography>

      {/* Like */}
      <Tooltip title={isLiked ? "Unlike" : "Like"}>
        <IconButton
          size="small"
          onClick={(e) => { e.stopPropagation(); onLike(song.youtubeId); }}
          sx={{ color: isLiked ? "#f43f5e" : "text.secondary", transition: "color 0.2s" }}
        >
          {isLiked
            ? <FavoriteRoundedIcon sx={{ fontSize: 16 }} />
            : <FavoriteBorderIcon  sx={{ fontSize: 16 }} />}
        </IconButton>
      </Tooltip>
    </Box>
  );
};

export default SongRow;
