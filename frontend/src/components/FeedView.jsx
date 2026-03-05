import { Box, Typography, Grid, CircularProgress, Alert, IconButton, Tooltip } from "@mui/material";
import RefreshRoundedIcon from "@mui/icons-material/RefreshRounded";
import SongCard from "./SongCard";
import { usePlayer } from "../context/PlayerContext";

const PAGE_TITLES = {
  trending:   "🔥 Trending Now",
  romantic:   "💕 Romantic Hits",
  party:      "🎉 Party Bangers",
  sad:        "😔 Sad Songs",
  bollywood:  "🎬 Bollywood Hits",
  arijit:     "🎤 Arijit Singh",
  classic:    "📻 Classic Hindi",
  devotional: "🙏 Devotional",
};

const FeedView = ({ genre, feedHook, liked, toggleLike }) => {
  const { songs, loading, error, refetch } = feedHook;
  const { song: currentSong, playing, doPlay } = usePlayer();
  const title = PAGE_TITLES[genre] || `🎵 ${genre}`;

  return (
    <Box sx={{ px: { xs: 2, md: 4 }, pb: 3 }}>
      <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 3 }}>
        <Typography variant="h5" sx={{ fontWeight: 800 }}>{title}</Typography>
        <Tooltip title="Refresh">
          <IconButton onClick={() => refetch(genre)} sx={{ color: "text.secondary" }}>
            <RefreshRoundedIcon />
          </IconButton>
        </Tooltip>
      </Box>

      {error && <Alert severity="error" sx={{ mb: 3, background: "#1c1c2e" }}>{error}</Alert>}

      {loading ? (
        <Box sx={{ display: "flex", justifyContent: "center", py: 8 }}>
          <CircularProgress sx={{ color: "primary.main" }} />
        </Box>
      ) : (
        <Grid container spacing={2}>
          {songs.map((s, i) => (
            <Grid item key={s.youtubeId} xs={12} sm={6} md={4} lg={3}>
              <SongCard
                song={s} index={i}
                isActive={currentSong?.youtubeId === s.youtubeId}
                playing={playing}
                isLiked={liked.has(s.youtubeId)}
                onPlay={() => doPlay(s, songs, i)}
                onLike={toggleLike}
              />
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  );
};

export default FeedView;
