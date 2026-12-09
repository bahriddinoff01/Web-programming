import { useState } from "react";
import { HashRouter, Routes, Route, NavLink, Link, Outlet, useParams, useNavigate } from "react-router-dom";
import { profile, projects } from "./portfolioData.js";
import PortfolioContact from "./PortfolioContact.jsx";

function Layout() {
  const link = ({ isActive }) =>
    `px-3 py-2 rounded-lg text-sm font-semibold transition ${isActive ? "bg-indigo-600 text-white" : "text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"}`;
  return (
    <div className="mx-auto max-w-5xl overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-gray-800 dark:bg-[#1a1a22]">
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-200 px-5 py-4 dark:border-gray-800">
        <Link to="/" className="text-lg font-extrabold tracking-tight text-[#17161f] dark:text-[#ececf3]">{profile.name}<span className="text-indigo-600 dark:text-indigo-300">.</span></Link>
        <nav aria-label="Portfolio" className="flex flex-wrap gap-2">
          <NavLink to="/" end className={link}>Home</NavLink>
          <NavLink to="/about" className={link}>About</NavLink>
          <NavLink to="/projects" className={link}>Projects</NavLink>
          <NavLink to="/contact" className={link}>Contact</NavLink>
        </nav>
      </header>
      <main className="p-5 sm:p-7">
        <Outlet />
      </main>
      <footer className="border-t border-gray-200 px-5 py-4 text-sm text-gray-600 dark:border-gray-800 dark:text-gray-400">
        <span>{profile.name} · {profile.university}</span>
      </footer>
    </div>
  );
}

function Home() {
  return (
    <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_220px] md:items-center">
      <div>
        <p className="mb-2 text-xs font-bold uppercase tracking-[0.08em] text-indigo-700 dark:text-indigo-300">{profile.role}</p>
        <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Hi, I&apos;m <span className="text-indigo-600 dark:text-indigo-300">{profile.name}</span>.</h2>
        <p className="mt-4 max-w-2xl text-gray-600 dark:text-gray-400">{profile.bio}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link to="/projects" className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700">See my projects</Link>
          <Link to="/contact" className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold hover:border-indigo-500 dark:border-gray-700">Contact me</Link>
        </div>
        <dl className="mt-8 grid grid-cols-3 gap-4 max-w-sm">
          {profile.stats.map((s) => (
            <div key={s.label}><dt className="text-2xl font-extrabold">{s.value}</dt><dd className="text-sm text-gray-600 dark:text-gray-400">{s.label}</dd></div>
          ))}
        </dl>
      </div>
      <div className="mx-auto w-full max-w-[220px]">
        <img src={profile.photo} alt={`${profile.name} portrait`} className="aspect-[4/5] w-full rounded-2xl object-cover object-center" />
      </div>
    </div>
  );
}

function About() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div>
        <p className="mb-2 text-xs font-bold uppercase tracking-[0.08em] text-indigo-700 dark:text-indigo-300">About</p>
        <h2 className="text-2xl font-bold">About me</h2>
        <p className="mt-3 text-gray-600 dark:text-gray-400">{profile.bio}</p>
        <p className="mt-3 text-gray-600 dark:text-gray-400">This portfolio is built as a React Router single-page app: the navigation changes the route without reloading the page.</p>
      </div>
      <dl className="rounded-2xl border border-gray-200 bg-gray-50 p-5 dark:border-gray-800 dark:bg-gray-900/40">
        {[ ["Name", profile.name], ["Major", "Computer Engineering"], ["University", profile.university], ["Student ID", profile.studentId], ["Location", profile.location], ["Email", profile.email] ].map(([dt, dd]) => (
          <div key={dt} className="flex justify-between gap-4 border-b border-gray-200 py-2 last:border-0 dark:border-gray-800">
            <dt className="text-sm text-gray-500">{dt}</dt><dd className="text-sm font-semibold">{dd}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function Projects() {
  const [filter, setFilter] = useState("All");
  const techs = ["All", ...new Set(projects.flatMap((p) => p.tech))];
  const shown = projects.filter((p) => filter === "All" || p.tech.includes(filter));
  return (
    <div>
      <p className="mb-2 text-xs font-bold uppercase tracking-[0.08em] text-indigo-700 dark:text-indigo-300">Projects</p>
      <h2 className="text-2xl font-bold">My projects</h2>
      <p className="mt-2 text-gray-600 dark:text-gray-400">Filter by tech and open a project for details.</p>
      <div className="mt-4 flex flex-wrap gap-2" aria-label="Filter projects">
        {techs.map((t) => (
          <button key={t} type="button" onClick={() => setFilter(t)} aria-pressed={filter === t}
            className={`rounded-full border px-3 py-1.5 text-sm font-semibold ${filter === t ? "border-indigo-600 bg-indigo-600 text-white" : "border-gray-300 text-gray-700 hover:border-indigo-500 dark:border-gray-700 dark:text-gray-300"}`}>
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
              <span className="mt-4 inline-block text-sm font-semibold text-indigo-700 dark:text-indigo-300">View details &rarr;</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ProjectDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const project = projects.find((p) => p.id === id);
  if (!project) return <NotFound />;
  return (
    <div>
      <button type="button" onClick={() => navigate(-1)} className="mb-4 text-sm font-semibold text-indigo-700 hover:underline dark:text-indigo-300">← Back</button>
      <p className="mb-2 text-xs font-bold uppercase tracking-[0.08em] text-indigo-700 dark:text-indigo-300">Project</p>
      <h2 className="text-2xl font-bold">{project.title}</h2>
      <div className="mt-3 flex flex-wrap gap-2">
        {project.tech.map((t) => <span key={t} className="rounded-md bg-indigo-50 px-2 py-0.5 text-xs font-semibold text-indigo-700 dark:bg-indigo-950/40 dark:text-indigo-300">{t}</span>)}
      </div>
      <p className="mt-4 text-gray-600 dark:text-gray-400">{project.description}</p>
      <h3 className="mt-6 font-bold">Highlights</h3>
      <ul className="mt-2 list-disc space-y-1 pl-5 text-gray-700 dark:text-gray-300">
        {project.highlights.map((h) => <li key={h}>{h}</li>)}
      </ul>
      <Link to="/projects" className="mt-6 inline-block rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold hover:border-indigo-500 dark:border-gray-700">All projects</Link>
    </div>
  );
}

function Contact() {
  return (
    <div className="grid gap-6 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
      <div>
        <p className="mb-2 text-xs font-bold uppercase tracking-[0.08em] text-indigo-700 dark:text-indigo-300">Contact</p>
        <h2 className="text-2xl font-bold">Let&apos;s connect</h2>
        <p className="mt-3 text-gray-600 dark:text-gray-400">Send me a message with this controlled React form. On submit it validates the fields and logs the object to the console.</p>
        <p className="mt-4 text-sm text-gray-600 dark:text-gray-400">You can also email me at <a className="text-indigo-700 hover:underline dark:text-indigo-300" href={`mailto:${profile.email}`}>{profile.email}</a>.</p>
      </div>
      <PortfolioContact />
    </div>
  );
}

function NotFound() {
  return (
    <div>
      <h2 className="text-2xl font-bold">404: page not found</h2>
      <p className="mt-2 text-gray-600 dark:text-gray-400">That route doesn&apos;t exist in this portfolio.</p>
      <Link to="/" className="mt-4 inline-block text-indigo-700 hover:underline dark:text-indigo-300">Back to home</Link>
    </div>
  );
}

export default function PortfolioApp() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="projects" element={<Projects />} />
          <Route path="projects/:id" element={<ProjectDetail />} />
          <Route path="contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}
