import { Box, Typography, InputBase, Stack, CircularProgress, Alert } from "@mui/material";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import SongRow from "./SongRow";
import { usePlayer } from "../context/PlayerContext";

const SearchView = ({ hook, liked, toggleLike }) => {
  const { results, loading, error, query, debouncedSearch } = hook;
  const { song: currentSong, playing, doPlay } = usePlayer();

  return (
    <Box sx={{ px: { xs: 2, md: 4 }, pb: 3 }}>
      {/* Big search bar */}
      <Box sx={{
        display: "flex", alignItems: "center", gap: 2,
        background: "rgba(255,255,255,0.05)",
        border: "1px solid rgba(249,115,22,0.2)",
        borderRadius: "50px", px: 3, py: 1.5, mb: 4,
        "&:focus-within": { borderColor: "rgba(249,115,22,0.55)", background: "rgba(249,115,22,0.06)" },
      }}>
        <SearchRoundedIcon sx={{ color: "primary.main", fontSize: 26 }} />
        <InputBase
          autoFocus
          placeholder="Search any Hindi song, artist, movie…"
          onChange={(e) => debouncedSearch(e.target.value)}
          sx={{ flex: 1, fontSize: "1.05rem", color: "text.primary",
            "& input::placeholder": { color: "text.secondary" } }}
        />
        {loading && <CircularProgress size={20} sx={{ color: "primary.main" }} />}
      </Box>

      {error && <Alert severity="error" sx={{ mb: 3, background: "#1c1c2e" }}>{error}</Alert>}

      {!query && !results.length && (
        <Box sx={{ textAlign: "center", py: 8, opacity: 0.5 }}>
          <Typography sx={{ fontSize: "3rem", mb: 1 }}>🔍</Typography>
          <Typography color="text.secondary">Type to search millions of Hindi songs</Typography>
        </Box>
      )}

      {results.length > 0 && (
        <>
          <Typography variant="h6" sx={{ fontWeight: 700, mb: 2, px: 2 }}>
            Results for "{query}"
          </Typography>
          <Stack spacing={0.4}>
            {results.map((s, i) => (
              <SongRow
                key={s.youtubeId}
                song={s} index={i}
                isActive={currentSong?.youtubeId === s.youtubeId}
                playing={playing}
                isLiked={liked.has(s.youtubeId)}
                onPlay={() => doPlay(s, results, i)}
                onLike={toggleLike}
              />
            ))}
          </Stack>
        </>
      )}
    </Box>
  );
};

export default SearchView;
