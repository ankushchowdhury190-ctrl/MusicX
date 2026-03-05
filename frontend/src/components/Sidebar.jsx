import {
  Box, List, ListItemButton, ListItemIcon,
  ListItemText, Typography, Divider,
} from "@mui/material";
import HomeRoundedIcon         from "@mui/icons-material/HomeRounded";
import WhatshotRoundedIcon     from "@mui/icons-material/WhatshotRounded";
import FavoriteRoundedIcon     from "@mui/icons-material/FavoriteRounded";
import SearchRoundedIcon       from "@mui/icons-material/SearchRounded";
import MusicNoteRoundedIcon    from "@mui/icons-material/MusicNoteRounded";
import MoodRoundedIcon         from "@mui/icons-material/MoodRounded";
import NightlifeRoundedIcon    from "@mui/icons-material/NightlifeRounded";
import SentimentVeryDissatisfiedIcon from "@mui/icons-material/SentimentVeryDissatisfied";
import AutoAwesomeRoundedIcon  from "@mui/icons-material/AutoAwesomeRounded";
import HistoryRoundedIcon      from "@mui/icons-material/HistoryRounded";
import StarRoundedIcon         from "@mui/icons-material/StarRounded";

const NAV_ITEMS = [
  { key: "home",       label: "Home",      icon: <HomeRoundedIcon /> },
  { key: "search",     label: "Search",    icon: <SearchRoundedIcon /> },
  { key: "trending",   label: "Trending",  icon: <WhatshotRoundedIcon /> },
  { key: "liked",      label: "Liked",     icon: <FavoriteRoundedIcon /> },
];

const GENRE_ITEMS = [
  { key: "romantic",   label: "Romantic",    icon: <MoodRoundedIcon /> },
  { key: "party",      label: "Party",       icon: <NightlifeRoundedIcon /> },
  { key: "sad",        label: "Sad",         icon: <SentimentVeryDissatisfiedIcon /> },
  { key: "bollywood",  label: "Bollywood",   icon: <AutoAwesomeRoundedIcon /> },
  { key: "arijit",     label: "Arijit Singh",icon: <StarRoundedIcon /> },
  { key: "classic",    label: "Classics",    icon: <HistoryRoundedIcon /> },
];

const Sidebar = ({ active, setActive, likedCount, onClose }) => {
  const go = (key) => { setActive(key); onClose?.(); };

  return (
    <Box sx={{ display: "flex", flexDirection: "column", height: "100%", p: 2 }}>
      {/* Logo */}
      <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, px: 1, py: 2, mb: 2 }}>
        <Box sx={{
          width: 38, height: 38, borderRadius: "10px",
          background: "linear-gradient(135deg, #f97316, #8b5cf6)",
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <MusicNoteRoundedIcon sx={{ color: "#fff", fontSize: 22 }} />
        </Box>
        <Box>
          <Typography variant="h6" sx={{ fontWeight: 800, letterSpacing: "-0.5px", lineHeight: 1 }}>
            Music<Box component="span" sx={{ color: "primary.main" }}>X</Box>
          </Typography>
          <Typography variant="caption" sx={{ color: "text.secondary", fontSize: "0.65rem", letterSpacing: 1 }}>
            HINDI MUSIC
          </Typography>
        </Box>
      </Box>

      <List disablePadding>
        {NAV_ITEMS.map((item) => (
          <ListItemButton key={item.key} selected={active === item.key} onClick={() => go(item.key)}>
            <ListItemIcon sx={{ minWidth: 38, color: "text.secondary" }}>{item.icon}</ListItemIcon>
            <ListItemText primary={item.label} primaryTypographyProps={{ fontSize: "0.9rem", fontWeight: 500 }} />
            {item.key === "liked" && likedCount > 0 && (
              <Typography variant="caption" sx={{
                background: "rgba(249,115,22,0.2)", color: "primary.light",
                borderRadius: "10px", px: 1, py: 0.2, fontSize: "0.7rem", fontWeight: 700,
              }}>
                {likedCount}
              </Typography>
            )}
          </ListItemButton>
        ))}
      </List>

      <Divider sx={{ my: 2 }} />

      <Box sx={{ px: 1, mb: 1 }}>
        <Typography variant="caption" sx={{
          color: "text.secondary", textTransform: "uppercase", letterSpacing: 1.5, fontWeight: 600,
        }}>
          Moods & Genres
        </Typography>
      </Box>
      <List disablePadding sx={{ flex: 1, overflowY: "auto" }}>
        {GENRE_ITEMS.map((item) => (
          <ListItemButton key={item.key} selected={active === item.key} onClick={() => go(item.key)}>
            <ListItemIcon sx={{ minWidth: 38, color: "text.secondary" }}>{item.icon}</ListItemIcon>
            <ListItemText primary={item.label} primaryTypographyProps={{ fontSize: "0.87rem", fontWeight: 500 }} />
          </ListItemButton>
        ))}
      </List>

      {/* Version tag */}
      <Box sx={{ pt: 2, px: 1 }}>
        <Typography variant="caption" sx={{ color: "text.secondary", opacity: 0.4 }}>
          MusicX v2.0 · Powered by YouTube
        </Typography>
      </Box>
    </Box>
  );
};

export default Sidebar;
