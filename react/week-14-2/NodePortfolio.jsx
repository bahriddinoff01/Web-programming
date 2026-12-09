import { useEffect, useState } from "react";
import { HashRouter, Routes, Route, NavLink, Link, Outlet, useParams } from "react-router-dom";

// Week 14-2 homework: a React portfolio connected to a Node.js/JSON API.
// The real Node server is shown below (api-server.js). In this static demo we
// try the real endpoint first and fall back to the same data bundled locally.
const API = "http://localhost:3000";

const FALLBACK_PROJECTS = [
  { id: "weather-dashboard", title: "Weather dashboard", tech: ["React", "API"], year: 2026, description: "Current weather from Open-Meteo with loading/error states, abort support and geolocation." },
  { id: "shopping-cart", title: "Shopping cart", tech: ["React"], year: 2026, description: "A React cart with quantity controls, a computed total and localStorage persistence." },
  { id: "profile-editor", title: "Student profile editor", tech: ["React", "Forms"], year: 2026, description: "A controlled form with validation, a photo preview and skill tags." },
  { id: "shelf-finder", title: "Shelf Finder", tech: ["JavaScript", "API"], year: 2026, description: "A book search app using the Open Library API with filters and a reading list." },
];

const FALLBACK_PROFILE = {
  name: "Abdulazizbek",
  role: "Computer Engineering student & web developer",
  bio: "I build accessible, responsive websites with HTML, CSS, JavaScript and React.",
  location: "Seongnam, South Korea",
};

function useApi(pathname, fallback) {
  const [data, setData] = useState(fallback);
  const [loading, setLoading] = useState(true);
  const [source, setSource] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    // don't wait forever if the Node API is not running / unreachable
    const timer = setTimeout(() => controller.abort(), 4000);
    async function load() {
      try {
        const res = await fetch(`${API}${pathname}`, { signal: controller.signal });
        if (!res.ok) throw new Error(`API ${res.status}`);
        const json = await res.json();
        setData(json);
        setSource("live Node API");
      } catch {
        // refused, timed out, or not JSON — use the bundled data
        setData(fallback);
        setSource("bundled fallback (start api-server.js to use the live Node API)");
      } finally {
        clearTimeout(timer);
        setLoading(false);
      }
    }
    load();
    return () => { clearTimeout(timer); controller.abort(); };
  }, [pathname, fallback]);

  return { data, loading, source };
}

function Layout() {
  const link = ({ isActive }) =>
    `px-3 py-2 rounded-lg text-sm font-semibold ${isActive ? "bg-indigo-600 text-white" : "text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"}`;
  return (
    <div className="mx-auto max-w-4xl overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-gray-800 dark:bg-[#1a1a22]">
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-200 px-5 py-4 dark:border-gray-800">
        <Link to="/" className="text-lg font-extrabold tracking-tight">Node Portfolio<span className="text-indigo-600 dark:text-indigo-300">.</span></Link>
        <nav aria-label="Portfolio" className="flex flex-wrap gap-2">
          <NavLink to="/" end className={link}>Home</NavLink>
          <NavLink to="/projects" className={link}>Projects</NavLink>
          <NavLink to="/about" className={link}>About</NavLink>
        </nav>
      </header>
      <main className="p-5 sm:p-7"><Outlet /></main>
      <footer className="border-t border-gray-200 px-5 py-4 text-sm text-gray-600 dark:border-gray-800 dark:text-gray-400">Data from a Node.js JSON API · week 14-2</footer>
    </div>
  );
}

function Home() {
  const { data: profile, loading, source } = useApi("/api/profile", FALLBACK_PROFILE);
  return (
    <div className="space-y-4">
      <p className="text-xs font-bold uppercase tracking-[0.08em] text-indigo-700 dark:text-indigo-300">Week 14-2 homework</p>
      <h2 className="text-3xl font-extrabold tracking-tight">Portfolio connected to a Node API</h2>
      <p className="max-w-2xl text-gray-600 dark:text-gray-400">This portfolio loads its content from <code className="rounded bg-gray-100 px-1.5 py-0.5 font-mono text-[0.9em] dark:bg-gray-800">/api/profile</code> and <code className="rounded bg-gray-100 px-1.5 py-0.5 font-mono text-[0.9em] dark:bg-gray-800">/api/projects</code> served by the Node server below.</p>
      {loading ? <p className="text-gray-600 dark:text-gray-400">Loading profile...</p> : (
        <div className="rounded-xl border border-gray-200 bg-gray-50 p-4 dark:border-gray-800 dark:bg-gray-900/40">
          <p className="font-bold">{profile.name}</p>
          <p className="text-sm text-gray-600 dark:text-gray-400">{profile.role}</p>
          <p className="mt-2 text-gray-700 dark:text-gray-300">{profile.bio}</p>
          <p className="mt-2 text-sm text-gray-500">📍 {profile.location}</p>
          <p className="mt-3 text-xs text-gray-500">Data source: {source}</p>
        </div>
      )}
      <div className="flex flex-wrap gap-3">
        <Link to="/projects" className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700">See projects</Link>
        <Link to="/about" className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold hover:border-indigo-500 dark:border-gray-700">About</Link>
      </div>
    </div>
  );
}

function Projects() {
  const { data: projects, loading, source } = useApi("/api/projects", FALLBACK_PROJECTS);
  const [tech, setTech] = useState("All");
  const list = Array.isArray(projects) ? projects : [];
  const techs = ["All", ...new Set(list.flatMap((p) => p.tech))];
  const shown = list.filter((p) => tech === "All" || p.tech.includes(tech));

  return (
    <div>
      <p className="mb-2 text-xs font-bold uppercase tracking-[0.08em] text-indigo-700 dark:text-indigo-300">Projects</p>
      <h2 className="text-2xl font-bold">My projects</h2>
      {loading && <p className="mt-3 text-gray-600 dark:text-gray-400">Loading projects...</p>}
      {!loading && (
        <>
          <div className="mt-4 flex flex-wrap gap-2" aria-label="Filter by tech">
            {techs.map((t) => (
              <button key={t} type="button" onClick={() => setTech(t)} aria-pressed={tech === t}
                className={`rounded-full border px-3 py-1.5 text-sm font-semibold ${tech === t ? "border-indigo-600 bg-indigo-600 text-white" : "border-gray-300 text-gray-700 hover:border-indigo-500 dark:border-gray-700 dark:text-gray-300"}`}>
                {t}
              </button>
            ))}
          </div>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {shown.map((p) => (
              <li key={p.id}>
                <Link to={`/projects/${p.id}`} className="block h-full rounded-2xl border border-gray-200 bg-gray-50 p-5 hover:border-indigo-500 dark:border-gray-800 dark:bg-gray-900/40">
                  <div className="flex flex-wrap gap-2">
                    {p.tech.map((t) => <span key={t} className="rounded-md bg-indigo-50 px-2 py-0.5 text-xs font-semibold text-indigo-700 dark:bg-indigo-950/40 dark:text-indigo-300">{t}</span>)}
                  </div>
                  <h3 className="mt-3 text-lg font-bold">{p.title}</h3>
                  <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">{p.description}</p>
                  <span className="mt-4 inline-block text-sm font-semibold text-indigo-700 dark:text-indigo-300">View details →</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xs text-gray-500">Data source: {source}</p>
        </>
      )}
    </div>
  );
}

function ProjectDetail() {
  const { id } = useParams();
  const { data: projects, loading } = useApi("/api/projects", FALLBACK_PROJECTS);
  const list = Array.isArray(projects) ? projects : [];
  const project = list.find((p) => p.id === id);

  if (loading) return <p className="text-gray-600 dark:text-gray-400">Loading project...</p>;
  if (!project) {
    return (
      <div>
        <h2 className="text-2xl font-bold">Project not found</h2>
        <Link to="/projects" className="mt-3 inline-block text-indigo-700 hover:underline dark:text-indigo-300">← Back to projects</Link>
      </div>
    );
  }

  return (
    <div>
      <Link to="/projects" className="text-sm font-semibold text-indigo-700 hover:underline dark:text-indigo-300">← Back to projects</Link>
      <p className="mb-2 mt-4 text-xs font-bold uppercase tracking-[0.08em] text-indigo-700 dark:text-indigo-300">Project · {project.year}</p>
      <h2 className="text-2xl font-bold">{project.title}</h2>
      <div className="mt-3 flex flex-wrap gap-2">
        {project.tech.map((t) => <span key={t} className="rounded-md bg-indigo-50 px-2 py-0.5 text-xs font-semibold text-indigo-700 dark:bg-indigo-950/40 dark:text-indigo-300">{t}</span>)}
      </div>
      <p className="mt-4 text-gray-600 dark:text-gray-400">{project.description}</p>
    </div>
  );
}

function About() {
  const { data: profile, loading, source } = useApi("/api/profile", FALLBACK_PROFILE);
  return (
    <div>
      <p className="mb-2 text-xs font-bold uppercase tracking-[0.08em] text-indigo-700 dark:text-indigo-300">About</p>
      <h2 className="text-2xl font-bold">About me</h2>
      {loading ? <p className="mt-3 text-gray-600 dark:text-gray-400">Loading...</p> : (
        <div className="mt-4 space-y-3 text-gray-700 dark:text-gray-300">
          <p><strong>{profile.name}</strong> — {profile.role}</p>
          <p>{profile.bio}</p>
          <p className="text-sm text-gray-500">📍 {profile.location}</p>
          <p className="text-xs text-gray-500">Data source: {source}</p>
        </div>
      )}
    </div>
  );
}

export default function NodePortfolio() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="projects" element={<Projects />} />
          <Route path="projects/:id" element={<ProjectDetail />} />
          <Route path="about" element={<About />} />
          <Route path="*" element={<div><h2 className="text-2xl font-bold">Page not found</h2><Link to="/" className="mt-3 inline-block text-indigo-700 hover:underline dark:text-indigo-300">Go home</Link></div>} />
        </Route>
      </Routes>
    </HashRouter>
  );
}
