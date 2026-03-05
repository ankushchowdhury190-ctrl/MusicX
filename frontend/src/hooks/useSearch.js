import { useState, useCallback, useRef } from "react";
import { API } from "../utils/helpers";

const useSearch = () => {
  const [results,  setResults]  = useState([]);
  const [loading,  setLoading]  = useState(false);
  const [error,    setError]    = useState(null);
  const [query,    setQuery]    = useState("");
  const debounceRef = useRef(null);

  const search = useCallback(async (q) => {
    const trimmed = q.trim();
    setQuery(trimmed);
    if (!trimmed) { setResults([]); return; }

    setLoading(true);
    setError(null);

    try {
      const res  = await fetch(`${API}/api/songs/search?q=${encodeURIComponent(trimmed)}&limit=24`);
      const data = await res.json();
      if (data.success) setResults(data.songs);
      else setError(data.message || "Search failed");
    } catch {
      setError("Network error. Is the backend running?");
    } finally {
      setLoading(false);
    }
  }, []);

  // Debounced version for live search
  const debouncedSearch = useCallback((q) => {
    clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => search(q), 500);
  }, [search]);

  return { results, loading, error, query, search, debouncedSearch };
};

export default useSearch;
