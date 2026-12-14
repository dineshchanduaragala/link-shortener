import { useState, useRef, useEffect, useCallback } from "react";

export function useCopy(timeoutMs = 2000) {
  const [copiedKey, setCopiedKey] = useState(null);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => clearTimeout(timerRef.current);
  }, []);

  const copy = useCallback(
    async (text, key = "default") => {
      try {
        await navigator.clipboard.writeText(text);
        setCopiedKey(key);
        clearTimeout(timerRef.current);
        timerRef.current = setTimeout(() => setCopiedKey(null), timeoutMs);
      } catch {
        setCopiedKey(null);
      }
    },
    [timeoutMs]
  );

  return { copiedKey, copy };
}
