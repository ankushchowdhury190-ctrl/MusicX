import { useState, useCallback } from "react";

const useLiked = () => {
  const [liked, setLiked] = useState(new Set());

  const toggleLike = useCallback((id) => {
    setLiked((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }, []);

  const isLiked = useCallback((id) => liked.has(id), [liked]);

  return { liked, toggleLike, isLiked, likedCount: liked.size };
};

export default useLiked;
