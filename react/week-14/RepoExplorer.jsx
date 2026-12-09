import { useEffect, useState } from "react";

const btn = "rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-60";
const inputCls = "w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-200 dark:border-gray-700 dark:bg-gray-900 dark:focus:ring-indigo-900";

function timeAgo(dateStr) {
  const days = Math.floor((Date.now() - new Date(dateStr)) / 86400000);
  if (days === 0) return "today";
  if (days === 1) return "1 day ago";
  if (days < 30) return `${days} days ago`;
  const months = Math.floor(days / 30);
  return months === 1 ? "1 month ago" : `${months} months ago`;
}

// Task 1 (challenge): GitHub repository explorer.
export default function RepoExplorer() {
  const [username, setUsername] = useState("facebook");
  const [query, setQuery] = useState("facebook");
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [language, setLanguage] = useState("All");

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      setLoading(true);
      setError("");
      setRepos([]);
      try {
        const res = await fetch(
          `https://api.github.com/users/${encodeURIComponent(query)}/repos?per_page=10&sort=updated`,
          { signal: controller.signal, headers: { Accept: "application/vnd.github+json" } }
        );
        if (res.status === 404) throw new Error("User not found. Check the username and try again.");
        if (res.status === 403 || res.status === 429) throw new Error("GitHub rate limit reached. Please wait a moment and try again.");
        if (!res.ok) throw new Error(`Request failed (${res.status}).`);
        const data = await res.json();
        setRepos(data);
      } catch (err) {
        if (err.name !== "AbortError") setError(err.message || "Something went wrong.");
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    load();
    return () => controller.abort(); // cancel old request when query changes
  }, [query]);

  function handleSubmit(e) {
    e.preventDefault();
    const name = username.trim();
    if (name) { setLanguage("All"); setQuery(name); }
  }

  const languages = ["All", ...new Set(repos.map((r) => r.language).filter(Boolean))];
  const shown = repos.filter((r) => language === "All" || r.language === language);

  return (
    <div className="space-y-5">
      <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row">
        <label className="sr-only" htmlFor="gh-user">GitHub username</label>
        <input id="gh-user" className={inputCls} value={username} onChange={(e) => setUsername(e.target.value)} placeholder="GitHub username (e.g. facebook)" />
        <button type="submit" className={btn} disabled={loading}>{loading ? "Loading..." : "Search"}</button>
      </form>

      {repos.length > 0 && (
        <div className="flex flex-wrap items-center gap-2">
          <label htmlFor="lang" className="text-sm font-semibold">Language:</label>
          <select id="lang" value={language} onChange={(e) => setLanguage(e.target.value)} className="rounded-lg border border-gray-300 px-3 py-2 text-sm dark:border-gray-700 dark:bg-gray-900">
            {languages.map((l) => <option key={l} value={l}>{l}</option>)}
          </select>
          <span className="text-sm text-gray-500">{shown.length} repo(s)</span>
        </div>
      )}

      {loading && (
        <div className="flex items-center gap-3 text-gray-600 dark:text-gray-400" role="status" aria-live="polite">
          <span className="inline-block h-5 w-5 animate-spin rounded-full border-2 border-indigo-600 border-t-transparent" aria-hidden="true"></span>
          Loading repositories...
        </div>
      )}

      {error && <p role="alert" className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900/50 dark:bg-red-950/30 dark:text-red-300">{error}</p>}

      {!loading && !error && repos.length === 0 && (
        <p className="text-gray-600 dark:text-gray-400">This user has no public repositories.</p>
      )}

      {!loading && !error && shown.length > 0 && (
        <ul className="grid gap-4 sm:grid-cols-2">
          {shown.map((repo) => (
            <li key={repo.id}>
              <a href={repo.html_url} target="_blank" rel="noreferrer" className="block h-full rounded-2xl border border-gray-200 bg-gray-50 p-5 hover:border-indigo-500 dark:border-gray-800 dark:bg-gray-900/40">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-bold text-indigo-700 dark:text-indigo-300">{repo.name}</h3>
                  <span className="shrink-0 text-sm text-gray-600 dark:text-gray-400">★ {repo.stargazers_count}</span>
                </div>
                <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">{repo.description || "No description."}</p>
                <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-500">
                  <span>{repo.language || "Unknown language"}</span>
                  <span>Updated {timeAgo(repo.updated_at)}</span>
                </div>
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
