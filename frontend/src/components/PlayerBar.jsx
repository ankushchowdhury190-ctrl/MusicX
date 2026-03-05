import { Box, Stack, IconButton, Slider, Avatar, Typography, Tooltip, CircularProgress } from "@mui/material";
import { alpha } from "@mui/material/styles";
import PlayArrowRoundedIcon    from "@mui/icons-material/PlayArrowRounded";
import PauseRoundedIcon        from "@mui/icons-material/PauseRounded";
import SkipNextRoundedIcon     from "@mui/icons-material/SkipNextRounded";
import SkipPreviousRoundedIcon from "@mui/icons-material/SkipPreviousRounded";
import ShuffleRoundedIcon      from "@mui/icons-material/ShuffleRounded";
import RepeatRoundedIcon       from "@mui/icons-material/RepeatRounded";
import RepeatOneRoundedIcon    from "@mui/icons-material/RepeatOneRounded";
import VolumeUpRoundedIcon     from "@mui/icons-material/VolumeUpRounded";
import VolumeOffRoundedIcon    from "@mui/icons-material/VolumeOffRounded";
import VolumeDownRoundedIcon   from "@mui/icons-material/VolumeDownRounded";
import GraphicEqIcon           from "@mui/icons-material/GraphicEq";
import FavoriteRoundedIcon     from "@mui/icons-material/FavoriteRounded";
import FavoriteBorderIcon      from "@mui/icons-material/FavoriteBorder";
import { usePlayer }           from "../context/PlayerContext";
import { fmtTime }             from "../utils/helpers";

const ACCENT = "#f97316";

const PlayerBar = ({ isLiked, onLike }) => {
  const {
    song, playing, loading, elapsed, duration, volume, muted, shuffle, repeat,
    togglePlay, playNext, playPrev, seek, changeVolume, toggleMute,
    cycleRepeat, setShuffle,
  } = usePlayer();

  return (
    <Box sx={{
      position: "fixed", bottom: 0, left: 0, right: 0, height: 90,
      background: "rgba(6,6,15,0.97)",
      backdropFilter: "blur(32px)",
      borderTop: "1px solid rgba(255,255,255,0.07)",
      zIndex: 200,
      display: "grid",
      gridTemplateColumns: { xs: "1fr auto", md: "260px 1fr 260px" },
      alignItems: "center",
      px: { xs: 2, md: 3 }, gap: 2,
    }}>

      {/* Left — song info */}
      <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, minWidth: 0 }}>
        {song ? (
          <>
            <Box sx={{
              width: 44, height: 44, borderRadius: 2, flexShrink: 0, overflow: "hidden",
              border: `2px solid ${alpha(ACCENT, playing ? 0.7 : 0.3)}`,
              boxShadow: playing ? `0 0 14px ${alpha(ACCENT, 0.5)}` : "none",
              transition: "all 0.3s", position: "relative",
            }}>
              {song.thumbnail
                ? <Box component="img" src={song.thumbnail} alt="" sx={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                : <Box sx={{ width: "100%", height: "100%", background: alpha(ACCENT, 0.4), display: "flex", alignItems: "center", justifyContent: "center" }}>🎵</Box>
              }
              {loading && (
                <Box sx={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.5)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <CircularProgress size={18} sx={{ color: ACCENT }} />
                </Box>
              )}
            </Box>
            <Box sx={{ minWidth: 0 }}>
              <Typography noWrap variant="subtitle2" sx={{ fontWeight: 700, fontSize: "0.85rem" }}>
                {song.title}
              </Typography>
              <Typography noWrap variant="body2" sx={{ color: "text.secondary", fontSize: "0.74rem" }}>
                {song.artist}
              </Typography>
            </Box>
            <Tooltip title={isLiked ? "Unlike" : "Like"}>
              <IconButton size="small" onClick={() => onLike(song.youtubeId)}
                sx={{ color: isLiked ? "#f43f5e" : "text.secondary", flexShrink: 0 }}>
                {isLiked ? <FavoriteRoundedIcon sx={{ fontSize: 18 }} /> : <FavoriteBorderIcon sx={{ fontSize: 18 }} />}
              </IconButton>
            </Tooltip>
          </>
        ) : (
          <Typography variant="body2" sx={{ color: "text.secondary" }}>
            Search & play any Hindi song 🎵
          </Typography>
        )}
      </Box>

      {/* Center — controls + seek */}
      <Box sx={{ display: { xs: "none", md: "flex" }, flexDirection: "column", alignItems: "center", gap: 0.5 }}>
        <Stack direction="row" alignItems="center" spacing={0.5}>
          <Tooltip title={`Shuffle ${shuffle ? "ON" : "OFF"}`}>
            <IconButton size="small" onClick={() => setShuffle(s => !s)}
              sx={{ color: shuffle ? "primary.light" : "text.secondary" }}>
              <ShuffleRoundedIcon sx={{ fontSize: 19 }} />
            </IconButton>
          </Tooltip>
          <Tooltip title="Previous (←)">
            <IconButton onClick={playPrev} sx={{ color: "text.primary" }}>
              <SkipPreviousRoundedIcon sx={{ fontSize: 28 }} />
            </IconButton>
          </Tooltip>

          {/* Main play button */}
          <IconButton onClick={togglePlay} disabled={loading} sx={{
            width: 46, height: 46, borderRadius: "50%",
            background: `linear-gradient(135deg, ${ACCENT}, #fb923c)`,
            color: "#fff",
            boxShadow: playing ? `0 0 24px ${alpha(ACCENT, 0.7)}` : `0 4px 16px ${alpha(ACCENT, 0.35)}`,
            transition: "all 0.2s",
            "&:hover": { transform: "scale(1.1)" },
            "&.Mui-disabled": { opacity: 0.5 },
          }}>
            {loading
              ? <CircularProgress size={20} sx={{ color: "#fff" }} />
              : playing
              ? <PauseRoundedIcon     sx={{ fontSize: 24 }} />
              : <PlayArrowRoundedIcon sx={{ fontSize: 24 }} />}
          </IconButton>

          <Tooltip title="Next (→)">
            <IconButton onClick={playNext} sx={{ color: "text.primary" }}>
              <SkipNextRoundedIcon sx={{ fontSize: 28 }} />
            </IconButton>
          </Tooltip>
          <Tooltip title={`Repeat: ${repeat}`}>
            <IconButton size="small" onClick={cycleRepeat}
              sx={{ color: repeat !== "off" ? "primary.light" : "text.secondary" }}>
              {repeat === "one" ? <RepeatOneRoundedIcon sx={{ fontSize: 19 }} /> : <RepeatRoundedIcon sx={{ fontSize: 19 }} />}
            </IconButton>
          </Tooltip>
        </Stack>

        {/* Seek bar */}
        <Stack direction="row" alignItems="center" spacing={1.5} sx={{ width: "100%", maxWidth: 500 }}>
          <Typography variant="caption" sx={{ color: "text.secondary", minWidth: 34, textAlign: "right", fontVariantNumeric: "tabular-nums" }}>
            {fmtTime(elapsed)}
          </Typography>
          <Slider
            min={0} max={duration || 1}
            value={Math.min(elapsed, duration || 1)}
            onChange={(_, val) => seek(val)}
            sx={{ flex: 1, color: ACCENT }}
          />
          <Typography variant="caption" sx={{ color: "text.secondary", minWidth: 34, fontVariantNumeric: "tabular-nums" }}>
            {fmtTime(duration)}
          </Typography>
        </Stack>
      </Box>

      {/* Right — volume */}
      <Stack direction="row" alignItems="center" spacing={1}
        sx={{ display: { xs: "none", md: "flex" }, justifyContent: "flex-end" }}>
        {playing && !loading && <GraphicEqIcon sx={{ color: "primary.light", fontSize: 20, flexShrink: 0 }} />}
        <Tooltip title={muted ? "Unmute (M)" : "Mute (M)"}>
          <IconButton size="small" onClick={toggleMute} sx={{ color: "text.secondary" }}>
            {muted || volume === 0 ? <VolumeOffRoundedIcon sx={{ fontSize: 20 }} />
              : volume < 50        ? <VolumeDownRoundedIcon sx={{ fontSize: 20 }} />
              :                      <VolumeUpRoundedIcon   sx={{ fontSize: 20 }} />}
          </IconButton>
        </Tooltip>
        <Slider
          min={0} max={100} step={1}
          value={muted ? 0 : volume}
          onChange={(_, val) => changeVolume(val)}
          sx={{ width: 90 }}
        />
      </Stack>

      {/* Mobile play button */}
      <IconButton onClick={togglePlay} disabled={loading} sx={{
        display: { xs: "flex", md: "none" },
        width: 44, height: 44, borderRadius: "50%",
        background: `linear-gradient(135deg, ${ACCENT}, #fb923c)`,
        color: "#fff",
      }}>
        {loading ? <CircularProgress size={20} sx={{ color: "#fff" }} />
          : playing ? <PauseRoundedIcon /> : <PlayArrowRoundedIcon />}
      </IconButton>
    </Box>
  );
};

export default PlayerBar;
