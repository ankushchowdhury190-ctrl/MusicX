import { Box, Typography, Stack } from "@mui/material";
import SongRow from "./SongRow";
import { usePlayer } from "../context/PlayerContext";

const LikedView = ({ liked, likedSongs, toggleLike }) => {
  const { song: currentSong, playing, doPlay } = usePlayer();

  if (likedSongs.length === 0) {
    return (
      <Box sx={{ px: { xs: 2, md: 4 }, pb: 3, textAlign: "center", py: 8 }}>
        <Typography sx={{ fontSize: "3rem", mb: 2 }}>❤️</Typography>
        <Typography variant="h6" sx={{ mb: 1 }}>No liked songs yet</Typography>
        <Typography color="text.secondary">Heart any song to save it here</Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ px: { xs: 2, md: 4 }, pb: 3 }}>
      <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 3 }}>
        <Typography variant="h5" sx={{ fontWeight: 800 }}>❤️ Liked Songs</Typography>
        <Typography variant="body2" sx={{ color: "text.secondary" }}>
          {likedSongs.length} songs
        </Typography>
      </Box>
      <Stack spacing={0.4}>
        {likedSongs.map((s, i) => (
          <SongRow
            key={s.youtubeId}
            song={s} index={i}
            isActive={currentSong?.youtubeId === s.youtubeId}
            playing={playing}
            isLiked={liked.has(s.youtubeId)}
            onPlay={() => doPlay(s, likedSongs, i)}
            onLike={toggleLike}
          />
        ))}
      </Stack>
    </Box>
  );
};

export default LikedView;
