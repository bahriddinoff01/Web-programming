import { useEffect, useState } from "react";

// Exercise 3: fetch a post on mount and show title / loading / error.
export default function PostDemo() {
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [postId, setPostId] = useState(1);

  useEffect(() => {
    const controller = new AbortController();

    async function loadPost() {
      setLoading(true);
      setError("");
      try {
        const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${postId}`, { signal: controller.signal });
        if (!res.ok) throw new Error(`Request failed: ${res.status}`); // fetch doesn't throw on 404
        const data = await res.json();
        setPost(data);
      } catch (err) {
        if (err.name !== "AbortError") { setError(err.message); setPost(null); }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    loadPost();
    return () => controller.abort();
  }, [postId]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <label htmlFor="post-id" className="text-sm font-semibold">Post ID:</label>
        <input id="post-id" type="number" min="1" max="100" value={postId} onChange={(e) => setPostId(e.target.value)} className="w-24 rounded-lg border border-gray-300 px-3 py-2 text-sm dark:border-gray-700 dark:bg-gray-900" />
        <span className="text-sm text-gray-500">(1–100, try 999 for an error)</span>
      </div>

      <div className="rounded-xl border border-gray-200 bg-gray-50 p-5 dark:border-gray-800 dark:bg-gray-900/40" aria-live="polite">
        {loading && <p className="text-gray-600 dark:text-gray-400">Loading post...</p>}
        {!loading && error && <p className="text-red-600 dark:text-red-400">Error: {error}</p>}
        {!loading && !error && post && (
          <article>
            <p className="text-xs font-bold uppercase tracking-[0.08em] text-indigo-700 dark:text-indigo-300">Post #{post.id}</p>
            <h3 className="mt-2 text-xl font-bold">{post.title}</h3>
            <p className="mt-3 text-gray-700 dark:text-gray-300">{post.body}</p>
          </article>
        )}
      </div>
    </div>
  );
}
