import { useEffect, useState } from "react";

// Reusable hook: handles loading, error, data, and cancels on cleanup/URL change.
export default function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(Boolean(url));
  const [error, setError] = useState("");

  useEffect(() => {
    if (!url) {
      setData(null);
      setLoading(false);
      setError("");
      return;
    }

    const controller = new AbortController();

    async function load() {
      setLoading(true);
      setError("");
      try {
        const res = await fetch(url, {
          signal: controller.signal,
          headers: { Accept: "application/vnd.github+json" },
        });
        if (!res.ok) {
          if (res.status === 404) throw new Error("Not found (404).");
          if (res.status === 403 || res.status === 429) throw new Error("GitHub rate limit reached. Try again later.");
          throw new Error(`Request failed (${res.status}).`);
        }
        const json = await res.json();
        setData(json);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "Something went wrong.");
          setData(null);
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    load();
    return () => controller.abort(); // cancel when url changes or component unmounts
  }, [url]);

  return { data, loading, error };
}
