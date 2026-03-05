import { useState, useEffect, useCallback } from "react";
import { API } from "../utils/helpers";

const useFeed = (genre = "trending") => {
  const [songs,   setSongs]   = useState([]);
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState(null);

  const fetchFeed = useCallback(async (g = genre) => {
    setLoading(true);
    setError(null);
    try {
      const url = g === "trending"
        ? `${API}/api/songs/trending?limit=30`
        : `${API}/api/songs/genre/${g}?limit=24`;
      const res  = await fetch(url);
      const data = await res.json();
      if (data.success) setSongs(data.songs);
      else setError(data.message || "Failed to load");
    } catch {
      setError("Network error. Is the backend running?");
    } finally {
      setLoading(false);
    }
  }, [genre]);

  useEffect(() => { fetchFeed(genre); }, [genre, fetchFeed]);

  return { songs, loading, error, refetch: fetchFeed };
};

export default useFeed;
