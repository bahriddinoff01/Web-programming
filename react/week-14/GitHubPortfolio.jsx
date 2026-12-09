import { useState } from "react";
import { HashRouter, Routes, Route, NavLink, Link, Outlet, useParams } from "react-router-dom";
import useFetch from "./useFetch.js";

const USERNAME = "bahriddinoff01"; // change this to show a different GitHub profile

function Layout() {
  const link = ({ isActive }) =>
    `px-3 py-2 rounded-lg text-sm font-semibold ${isActive ? "bg-indigo-600 text-white" : "text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"}`;
  return (
    <div className="mx-auto max-w-4xl overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-gray-800 dark:bg-[#1a1a22]">
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-200 px-5 py-4 dark:border-gray-800">
        <Link to="/" className="text-lg font-extrabold tracking-tight">GitHub Portfolio<span className="text-indigo-600 dark:text-indigo-300">.</span></Link>
        <nav aria-label="Portfolio" className="flex flex-wrap gap-2">
          <NavLink to="/" end className={link}>Home</NavLink>
          <NavLink to="/projects" className={link}>Projects</NavLink>
          <NavLink to="/about" className={link}>About</NavLink>
        </nav>
      </header>
      <main className="p-5 sm:p-7"><Outlet /></main>
      <footer className="border-t border-gray-200 px-5 py-4 text-sm text-gray-600 dark:border-gray-800 dark:text-gray-400">Data from the GitHub API · @{USERNAME}</footer>
    </div>
  );
}

function Home() {
  const { data: user, loading, error } = useFetch(`https://api.github.com/users/${USERNAME}`);
  const { data: repos } = useFetch(`https://api.github.com/users/${USERNAME}/repos?per_page=100&sort=updated`);
  const list = Array.isArray(repos) ? repos : [];
  const stars = list.reduce((sum, repo) => sum + repo.stargazers_count, 0);
  const languages = new Set(list.map((repo) => repo.language).filter(Boolean)).size;
  const totals = [
    { label: "Public repos", value: user ? user.public_repos : "—" },
    { label: "Followers", value: user ? user.followers : "—" },
    { label: "Stars", value: list.length ? stars : "—" },
    { label: "Languages", value: list.length ? languages : "—" },
  ];
  return (
    <div className="space-y-4">
      <p className="text-xs font-bold uppercase tracking-[0.08em] text-indigo-700 dark:text-indigo-300">Week 14 homework</p>
      <h2 className="text-3xl font-extrabold tracking-tight">GitHub-powered portfolio</h2>
      <p className="max-w-2xl text-gray-600 dark:text-gray-400">This portfolio loads real data from the GitHub API using a reusable <code className="rounded bg-gray-100 px-1.5 py-0.5 font-mono text-[0.9em] dark:bg-gray-800">useFetch</code> hook.</p>
      {loading && <p className="text-gray-600 dark:text-gray-400">Loading profile...</p>}
      {error && <p className="text-red-600 dark:text-red-400">Error: {error}</p>}
      {user && (
        <div className="flex items-center gap-4 rounded-xl border border-gray-200 bg-gray-50 p-4 dark:border-gray-800 dark:bg-gray-900/40">
          <img src={user.avatar_url} alt={`${user.login} avatar`} className="h-16 w-16 rounded-full border border-gray-200 dark:border-gray-700" />
          <div>
            <p className="font-bold">{user.name || user.login}</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">{user.bio || "No bio."}</p>
          </div>
        </div>
      )}
      <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {totals.map((item) => (
          <div key={item.label} className="rounded-xl border border-gray-200 bg-gray-50 p-4 text-center dark:border-gray-800 dark:bg-gray-900/40">
            <dd className="text-2xl font-extrabold">{item.value}</dd>
            <dt className="mt-1 text-xs font-semibold uppercase tracking-[0.06em] text-gray-500">{item.label}</dt>
          </div>
        ))}
      </dl>
      <div className="flex flex-wrap gap-3">
        <Link to="/projects" className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700">View projects</Link>
        <Link to="/about" className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold hover:border-indigo-500 dark:border-gray-700">About me</Link>
      </div>
    </div>
  );
}

function Projects() {
  const { data: repos, loading, error } = useFetch(`https://api.github.com/users/${USERNAME}/repos?per_page=20&sort=updated`);
  const [language, setLanguage] = useState("All");
  const list = Array.isArray(repos) ? repos : [];
  const languages = ["All", ...new Set(list.map((r) => r.language).filter(Boolean))];
  const shown = list.filter((r) => language === "All" || r.language === language);

  return (
    <div>
      <p className="mb-2 text-xs font-bold uppercase tracking-[0.08em] text-indigo-700 dark:text-indigo-300">Projects</p>
      <h2 className="text-2xl font-bold">Repositories</h2>
      <p className="mt-2 text-gray-600 dark:text-gray-400">Loaded from GitHub for <strong>@{USERNAME}</strong>. Filter by language.</p>

      {loading && <p className="mt-4 text-gray-600 dark:text-gray-400">Loading repositories...</p>}
      {error && <p className="mt-4 text-red-600 dark:text-red-400">Error: {error}</p>}

      {!loading && !error && list.length > 0 && (
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <label htmlFor="lang-filter" className="text-sm font-semibold">Language:</label>
          <select id="lang-filter" value={language} onChange={(e) => setLanguage(e.target.value)} className="rounded-lg border border-gray-300 px-3 py-2 text-sm dark:border-gray-700 dark:bg-gray-900">
            {languages.map((l) => <option key={l} value={l}>{l}</option>)}
          </select>
          <span className="text-sm text-gray-500">{shown.length} shown</span>
        </div>
      )}

      {!loading && !error && (
        <ul className="mt-6 grid gap-4 sm:grid-cols-2">
          {shown.map((repo) => (
            <li key={repo.id}>
              <Link to={`/projects/${encodeURIComponent(repo.name)}`} className="block h-full rounded-2xl border border-gray-200 bg-gray-50 p-5 hover:border-indigo-500 dark:border-gray-800 dark:bg-gray-900/40">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-bold text-indigo-700 dark:text-indigo-300">{repo.name}</h3>
                  <span className="shrink-0 text-sm text-gray-600 dark:text-gray-400">★ {repo.stargazers_count}</span>
                </div>
                <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">{repo.description || "No description."}</p>
                <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-500">
                  <span>{repo.language || "Unknown"}</span>
                  <span>Updated {new Date(repo.updated_at).toLocaleDateString()}</span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function ProjectDetail() {
  const { name } = useParams();
  const [showAll, setShowAll] = useState(false);
  const { data: repo, loading: repoLoading, error: repoError } = useFetch(`https://api.github.com/repos/${USERNAME}/${name}`);
  const { data: commits, loading: commitsLoading, error: commitsError } = useFetch(`https://api.github.com/repos/${USERNAME}/${name}/commits?per_page=5`);

  const commitList = Array.isArray(commits) ? commits : [];
  const visibleCommits = showAll ? commitList : commitList.slice(0, 3);

  return (
    <div>
      <Link to="/projects" className="text-sm font-semibold text-indigo-700 hover:underline dark:text-indigo-300">← Back to projects</Link>

      {repoLoading && <p className="mt-4 text-gray-600 dark:text-gray-400">Loading repository...</p>}
      {repoError && <p className="mt-4 text-red-600 dark:text-red-400">Error: {repoError}</p>}

      {repo && (
        <div className="mt-4">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.08em] text-indigo-700 dark:text-indigo-300">Repository</p>
          <h2 className="text-2xl font-bold">{repo.name}</h2>
          <p className="mt-2 text-gray-600 dark:text-gray-400">{repo.description || "No description."}</p>
          <dl className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
            <div><dt className="inline font-semibold">Language: </dt><dd className="inline">{repo.language || "Unknown"}</dd></div>
            <div><dt className="inline font-semibold">Stars: </dt><dd className="inline">{repo.stargazers_count}</dd></div>
            <div><dt className="inline font-semibold">Forks: </dt><dd className="inline">{repo.forks_count}</dd></div>
            <div><dt className="inline font-semibold">Open issues: </dt><dd className="inline">{repo.open_issues_count}</dd></div>
          </dl>
          <a href={repo.html_url} target="_blank" rel="noreferrer" className="mt-4 inline-block rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold hover:border-indigo-500 dark:border-gray-700">View on GitHub</a>
        </div>
      )}

      <div className="mt-8">
        <h3 className="text-lg font-bold">Latest commits</h3>
        {commitsLoading && <p className="mt-2 text-gray-600 dark:text-gray-400">Loading commits...</p>}
        {commitsError && <p className="mt-2 text-red-600 dark:text-red-400">Error loading commits: {commitsError}</p>}
        {!commitsLoading && !commitsError && commitList.length === 0 && <p className="mt-2 text-gray-600 dark:text-gray-400">No commits found.</p>}
        {!commitsLoading && !commitsError && commitList.length > 0 && (
          <>
            <ul className="mt-3 divide-y divide-gray-200 rounded-xl border border-gray-200 dark:divide-gray-800 dark:border-gray-800">
              {visibleCommits.map((c) => (
                <li key={c.sha} className="px-4 py-3">
                  <p className="font-medium">{c.commit.message.split("\n")[0]}</p>
                  <p className="mt-1 text-xs text-gray-500">{c.commit.author?.name} · {new Date(c.commit.author?.date).toLocaleDateString()}</p>
                </li>
              ))}
            </ul>
            {commitList.length > 3 && (
              <button type="button" onClick={() => setShowAll((v) => !v)} className="mt-3 text-sm font-semibold text-indigo-700 hover:underline dark:text-indigo-300">
                {showAll ? "Show 3 commits" : "Show 5 commits"}
              </button>
            )}
          </>
        )}
      </div>
    </div>
  );
}

function About() {
  const { data: user, loading, error } = useFetch(`https://api.github.com/users/${USERNAME}`);
  return (
    <div>
      <p className="mb-2 text-xs font-bold uppercase tracking-[0.08em] text-indigo-700 dark:text-indigo-300">About</p>
      <h2 className="text-2xl font-bold">About this developer</h2>
      {loading && <p className="mt-4 text-gray-600 dark:text-gray-400">Loading profile...</p>}
      {error && <p className="mt-4 text-red-600 dark:text-red-400">Error: {error}</p>}
      {user && (
        <div className="mt-5 flex flex-col gap-5 rounded-2xl border border-gray-200 bg-gray-50 p-5 sm:flex-row sm:items-start dark:border-gray-800 dark:bg-gray-900/40">
          <img src={user.avatar_url} alt={`${user.login} avatar`} className="h-24 w-24 rounded-full border border-gray-200 dark:border-gray-700" />
          <div>
            <h3 className="text-xl font-bold">{user.name || user.login}</h3>
            <p className="text-sm text-gray-500">@{user.login}</p>
            <p className="mt-3 text-gray-700 dark:text-gray-300">{user.bio || "No bio available."}</p>
            <dl className="mt-4 flex flex-wrap gap-4 text-sm">
              <div><dt className="inline font-semibold">Followers: </dt><dd className="inline">{user.followers}</dd></div>
              <div><dt className="inline font-semibold">Following: </dt><dd className="inline">{user.following}</dd></div>
              <div><dt className="inline font-semibold">Public repos: </dt><dd className="inline">{user.public_repos}</dd></div>
            </dl>
            <a href={user.html_url} target="_blank" rel="noreferrer" className="mt-4 inline-block text-sm font-semibold text-indigo-700 hover:underline dark:text-indigo-300">GitHub profile →</a>
          </div>
        </div>
      )}
    </div>
  );
}

export default function GitHubPortfolio() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="projects" element={<Projects />} />
          <Route path="projects/:name" element={<ProjectDetail />} />
          <Route path="about" element={<About />} />
          <Route path="*" element={<div><h2 className="text-2xl font-bold">Page not found</h2><Link to="/" className="mt-3 inline-block text-indigo-700 hover:underline dark:text-indigo-300">Go home</Link></div>} />
        </Route>
      </Routes>
    </HashRouter>
  );
}
