import { createTheme } from "@mui/material";

const theme = createTheme({
  palette: {
    mode: "dark",
    primary:    { main: "#f97316", light: "#fb923c", dark: "#ea580c" },
    secondary:  { main: "#8b5cf6" },
    background: { default: "#06060f", paper: "#0e0e1c" },
    text:       { primary: "#f5f0ff", secondary: "rgba(245,240,255,0.5)" },
    divider:    "rgba(255,255,255,0.06)",
  },
  typography: {
    fontFamily: "'Outfit', sans-serif",
    h4: { fontWeight: 800 },
    h5: { fontWeight: 700 },
    h6: { fontWeight: 600 },
    subtitle1: { fontWeight: 500 },
    body2: { fontSize: "0.8rem" },
  },
  shape: { borderRadius: 14 },
  components: {
    MuiCssBaseline: {
      styleOverrides: { body: { background: "#06060f" } },
    },
    MuiSlider: {
      styleOverrides: {
        root: { padding: "10px 0", color: "#f97316" },
        thumb: {
          width: 14, height: 14, transition: "all 0.15s",
          "&:hover, &.Mui-focusVisible": { boxShadow: "0 0 0 10px rgba(249,115,22,0.18)" },
          "&.Mui-active": { width: 18, height: 18 },
        },
        track: { height: 4, borderRadius: 4 },
        rail:  { height: 4, borderRadius: 4, opacity: 0.15 },
      },
    },
    MuiListItemButton: {
      styleOverrides: {
        root: {
          borderRadius: 12, margin: "1px 0", transition: "all 0.2s",
          "&.Mui-selected": {
            background: "rgba(249,115,22,0.15)",
            "& .MuiListItemIcon-root": { color: "#fb923c" },
          },
          "&:hover": { background: "rgba(249,115,22,0.08)" },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: { fontFamily: "'Outfit', sans-serif", fontWeight: 600 },
      },
    },
    MuiDrawer: {
      styleOverrides: {
        paper: { background: "#0e0e1c", borderRight: "1px solid rgba(255,255,255,0.06)" },
      },
    },
  },
});

export default theme;
