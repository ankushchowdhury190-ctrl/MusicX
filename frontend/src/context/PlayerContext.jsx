import {
  createContext,
  useContext,
  useState,
  useRef,
  useCallback,
  useEffect,
} from "react";

const PlayerContext = createContext(null);

export const PlayerProvider = ({ children }) => {

  const playerRef = useRef(null);
  const timerRef = useRef(null);

  const [song, setSong] = useState(null);
  const [queue, setQueue] = useState([]);
  const [queueIdx, setQueueIdx] = useState(null);
  const [playing, setPlaying] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(75);
  const [muted, setMuted] = useState(false);
  const [shuffle, setShuffle] = useState(false);
  const [repeat, setRepeat] = useState("off");
  const [ytReady, setYtReady] = useState(false);
  const [loading, setLoading] = useState(false);

  // ─────────────────────────────────
  // Initialize YouTube Player
  // ─────────────────────────────────

  useEffect(() => {

    const init = () => {

      if (playerRef.current) return;

      playerRef.current = new window.YT.Player("yt-player-container", {

        host: "https://www.youtube.com",

        height: "1",
        width: "1",

        playerVars: {
          autoplay: 1,
          controls: 0,
          disablekb: 1,
          fs: 0,
          iv_load_policy: 3,
          modestbranding: 1,
          rel: 0,
          playsinline: 1,
          origin: window.location.origin
        },

        events: {

          onReady: () => {
            setYtReady(true);
          },

          onStateChange: (e) => {

            const p = playerRef.current;
            if (!p) return;

            if (e.data === window.YT.PlayerState.PLAYING) {
              setPlaying(true);
              setLoading(false);
              setDuration(p.getDuration());
              startTimer();
            }

            if (e.data === window.YT.PlayerState.PAUSED) {
              setPlaying(false);
              stopTimer();
            }

            if (e.data === window.YT.PlayerState.ENDED) {
              stopTimer();
              handleEnded();
            }

            if (e.data === window.YT.PlayerState.BUFFERING) {
              setLoading(true);
            }

          }
        }
      });
    };

    if (window.YT && window.YT.Player) {
      init();
    } else {
      window.onYouTubeIframeAPIReady = init;
    }

    return () => stopTimer();

  }, []);

  // ─────────────────────────────────
  // Progress Timer
  // ─────────────────────────────────

  const startTimer = () => {

    stopTimer();

    timerRef.current = setInterval(() => {

      const p = playerRef.current;

      if (p && typeof p.getCurrentTime === "function") {
        setElapsed(p.getCurrentTime());
      }

    }, 500);

  };

  const stopTimer = () => {

    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }

  };

  // ─────────────────────────────────
  // Play Song
  // ─────────────────────────────────

  const doPlay = useCallback((songObj, songQueue = null, songQueueIdx = null) => {

    if (!songObj?.youtubeId || !ytReady) return;

    setSong(songObj);
    setElapsed(0);
    setLoading(true);

    if (songQueue !== null) {
      setQueue(songQueue);
      setQueueIdx(songQueueIdx ?? 0);
    }

    const p = playerRef.current;

    if (p && typeof p.loadVideoById === "function") {

      p.loadVideoById(songObj.youtubeId);

      p.setVolume(volume);

      if (muted) p.mute();
      else p.unMute();

    }

  }, [volume, muted, ytReady]);

  // ─────────────────────────────────
  // Toggle Play / Pause
  // ─────────────────────────────────

  const togglePlay = useCallback(() => {

    const p = playerRef.current;

    if (!p || typeof p.playVideo !== "function") return;

    if (playing) {
      p.pauseVideo();
      setPlaying(false);
    } else {
      p.playVideo();
      setPlaying(true);
    }

  }, [playing]);

  // ─────────────────────────────────
  // Next Song
  // ─────────────────────────────────

  const playNext = useCallback(() => {

    if (!queue.length) return;

    let next;

    if (shuffle) {

      do {
        next = Math.floor(Math.random() * queue.length);
      }
      while (next === queueIdx && queue.length > 1);

    } else {
      next = (queueIdx + 1) % queue.length;
    }

    doPlay(queue[next], queue, next);

  }, [queue, queueIdx, shuffle, doPlay]);

  // ─────────────────────────────────
  // Previous Song
  // ─────────────────────────────────

  const playPrev = useCallback(() => {

    if (!queue.length) return;

    const p = playerRef.current;

    if (p && typeof p.getCurrentTime === "function") {

      if (p.getCurrentTime() > 3) {
        p.seekTo(0);
        setElapsed(0);
        return;
      }

    }

    const prev = (queueIdx - 1 + queue.length) % queue.length;

    doPlay(queue[prev], queue, prev);

  }, [queue, queueIdx, doPlay]);

  // ─────────────────────────────────
  // Handle End
  // ─────────────────────────────────

  const handleEnded = useCallback(() => {

    const p = playerRef.current;

    if (repeat === "one") {

      if (p && typeof p.playVideo === "function") {
        p.seekTo(0);
        p.playVideo();
      }

    } else {
      playNext();
    }

  }, [repeat, playNext]);

  // ─────────────────────────────────
  // Seek
  // ─────────────────────────────────

  const seek = useCallback((val) => {

    const p = playerRef.current;

    if (p && typeof p.seekTo === "function") {
      p.seekTo(val, true);
      setElapsed(val);
    }

  }, []);

  // ─────────────────────────────────
  // Volume
  // ─────────────────────────────────

  const changeVolume = useCallback((val) => {

    setVolume(val);

    const p = playerRef.current;

    if (!p) return;

    if (val === 0) {
      setMuted(true);
      p.mute();
    } else {
      setMuted(false);
      p.unMute();
      p.setVolume(val);
    }

  }, []);

  const toggleMute = useCallback(() => {

    const p = playerRef.current;

    if (!p) return;

    if (muted) {
      p.unMute();
      p.setVolume(volume);
      setMuted(false);
    } else {
      p.mute();
      setMuted(true);
    }

  }, [muted, volume]);

  const cycleRepeat = useCallback(() => {

    setRepeat(r => r === "off" ? "all" : r === "all" ? "one" : "off");

  }, []);

  // ─────────────────────────────────
  // Keyboard Controls
  // ─────────────────────────────────

  useEffect(() => {

    const onKey = (e) => {

      if (e.target.tagName === "INPUT") return;

      if (e.code === "Space") {
        e.preventDefault();
        togglePlay();
      }

      if (e.code === "ArrowRight") playNext();
      if (e.code === "ArrowLeft") playPrev();
      if (e.code === "KeyM") toggleMute();

    };

    window.addEventListener("keydown", onKey);

    return () => window.removeEventListener("keydown", onKey);

  }, [togglePlay, playNext, playPrev, toggleMute]);

  const value = {
    song,
    queue,
    queueIdx,
    playing,
    elapsed,
    duration,
    volume,
    muted,
    shuffle,
    repeat,
    ytReady,
    loading,
    doPlay,
    togglePlay,
    playNext,
    playPrev,
    seek,
    changeVolume,
    toggleMute,
    cycleRepeat,
    setShuffle
  };

  return (
    <PlayerContext.Provider value={value}>
      {children}
    </PlayerContext.Provider>
  );

};

export const usePlayer = () => {

  const ctx = useContext(PlayerContext);

  if (!ctx) {
    throw new Error("usePlayer must be used inside PlayerProvider");
  }

  return ctx;

};