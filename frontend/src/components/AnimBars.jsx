import { Box } from "@mui/material";

const AnimBars = ({ color = "#f97316", playing = false }) => (
  <Box sx={{ display: "flex", alignItems: "center", gap: "2px", height: 18 }}>
    {[0.5, 1, 0.65, 0.9, 0.45].map((h, i) => (
      <Box key={i} sx={{
        width: 3, height: `${h * 100}%`, background: color,
        borderRadius: "2px", transformOrigin: "bottom",
        animation: playing
          ? `barAnim ${0.5 + i * 0.12}s ease-in-out ${i * 0.08}s infinite alternate`
          : "none",
        "@keyframes barAnim": {
          from: { transform: "scaleY(0.25)" },
          to:   { transform: "scaleY(1)" },
        },
      }} />
    ))}
  </Box>
);

export default AnimBars;
