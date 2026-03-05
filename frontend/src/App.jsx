import { useState, useMemo } from "react";
import {
  ThemeProvider, CssBaseline, Box, Drawer, useMediaQuery,
} from "@mui/material";

import theme                    from "./theme";
import { PlayerProvider }       from "./context/PlayerContext";
import useSearch                from "./hooks/useSearch";
import useFeed                  from "./hooks/useFeed";
import useLiked                 from "./hooks/useLiked";

import Sidebar                  from "./components/Sidebar";
import NowPlaying               from "./components/NowPlaying";
import PlayerBar                from "./components/PlayerBar";
import SearchView               from "./components/SearchView";
import FeedView                 from "./components/FeedView";
import LikedView                from "./components/LikedView";
import { usePlayer }            from "./context/PlayerContext";

const DRAWER_W = 248;
const PLAYER_H = 90;

// ── Inner shell (needs PlayerContext) ────────────────────────────────────────
const Shell = () => {
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [active,     setActive]     = useState("trending");

  const { liked, toggleLike, isLiked, likedCount } = useLiked();
  const searchHook  = useSearch();
  const feedHook    = useFeed(active === "home" ? "trending" : active);

  const { song, playing, loading } = usePlayer();

  // Keep track of all songs the user has seen (for LikedView)
  const [seenSongs, setSeenSongs] = useState({});
  const trackSong = (s) => {
    if (s && !seenSongs[s.youtubeId]) {
      setSeenSongs((prev) => ({ ...prev, [s.youtubeId]: s }));
    }
  };
  if (song) trackSong(song);

  const likedSongs = useMemo(
    () => [...liked].map((id) => seenSongs[id]).filter(Boolean),
    [liked, seenSongs]
  );

  const handleSetActive = (key) => {
    setActive(key);
    if (key === "search") searchHook.debouncedSearch("");
  };

  const sidebarContent = (
    <Sidebar
      active={active === "home" ? "trending" : active}
      setActive={handleSetActive}
      likedCount={likedCount}
      onClose={() => setDrawerOpen(false)}
    />
  );

  return (
    <Box sx={{ display: "flex", height: "100vh" }}>
      {/* Sidebar */}
      {isMobile ? (
        <Drawer open={drawerOpen} onClose={() => setDrawerOpen(false)}
          PaperProps={{ sx: { width: DRAWER_W } }}>
          {sidebarContent}
        </Drawer>
      ) : (
        <Box sx={{
          width: DRAWER_W, flexShrink: 0,
          background: "#0e0e1c",
          borderRight: "1px solid rgba(255,255,255,0.06)",
          height: "100vh", position: "fixed", left: 0, top: 0,
          overflow: "hidden", pb: `${PLAYER_H}px`,
        }}>
          {sidebarContent}
        </Box>
      )}

      {/* Main scroll area */}
      <Box sx={{
        flex: 1,
        ml: { xs: 0, md: `${DRAWER_W}px` },
        pb: `${PLAYER_H}px`,
        overflowY: "auto",
        height: "100vh",
      }}>
        {/* Sticky header — Now Playing banner */}
        <Box sx={{
          position: "sticky", top: 0, zIndex: 10,
          background: "linear-gradient(to bottom, rgba(6,6,15,0.97) 75%, transparent)",
          backdropFilter: "blur(12px)",
          px: { xs: 2, md: 4 }, pt: 2, pb: 2,
        }}>
          <NowPlaying
            song={song}
            playing={playing}
            loading={loading}
            isLiked={song ? isLiked(song.youtubeId) : false}
            onLike={toggleLike}
          />
        </Box>

        {/* Page content */}
        <Box sx={{ mt: 1 }}>
          {active === "search" ? (
            <SearchView hook={searchHook} liked={liked} toggleLike={toggleLike} />
          ) : active === "liked" ? (
            <LikedView liked={liked} likedSongs={likedSongs} toggleLike={toggleLike} />
          ) : (
            <FeedView
              genre={active === "home" ? "trending" : active}
              feedHook={feedHook}
              liked={liked}
              toggleLike={toggleLike}
            />
          )}
        </Box>
      </Box>

      {/* Fixed bottom player */}
      <PlayerBar
        isLiked={song ? isLiked(song.youtubeId) : false}
        onLike={toggleLike}
      />
    </Box>
  );
};

// ── Root ─────────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <PlayerProvider>
        <Shell />
      </PlayerProvider>
    </ThemeProvider>
  );
}
