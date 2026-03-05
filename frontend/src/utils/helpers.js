export const fmtTime = (s) => {
  if (!s || isNaN(s) || !isFinite(s)) return "0:00";
  return `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
};

export const avatarLetters = (title = "") =>
  title.split(" ").slice(0, 2).map((w) => w[0] || "").join("").toUpperCase() || "🎵";

export const API = import.meta.env.VITE_API_BASE || "";
