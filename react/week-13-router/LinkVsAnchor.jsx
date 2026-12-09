import { useState } from "react";
import { MemoryRouter, Routes, Route, Link } from "react-router-dom";

// Exercise 1: <Link to="/profile"> vs <a href="/profile">.
// Link changes the route inside React (state survives). A normal anchor reloads the page.
export default function LinkVsAnchor() {
  const [count, setCount] = useState(0);
  // In the demo the anchor reloads this same document to make the reset visible.
  const here = window.location.pathname + window.location.search;

  return (
    <MemoryRouter>
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-3">
          <button type="button" onClick={() => setCount((c) => c + 1)} className="rounded-lg bg-indigo-600 px-3 py-2 text-sm font-semibold text-white hover:bg-indigo-700">+1</button>
          <p>State in memory: <strong>{count}</strong></p>
        </div>
        <nav className="flex flex-wrap gap-2" aria-label="Demo navigation">
          <Link to="/" className="rounded-lg border border-gray-300 px-3 py-2 text-sm font-semibold hover:border-indigo-500 dark:border-gray-700">Link: Home</Link>
          <Link to="/profile" className="rounded-lg border border-gray-300 px-3 py-2 text-sm font-semibold hover:border-indigo-500 dark:border-gray-700">Link: Profile</Link>
          <a href={here} className="rounded-lg border border-red-300 px-3 py-2 text-sm font-semibold text-red-700 hover:bg-red-50 dark:border-red-800 dark:text-red-300 dark:hover:bg-red-950/30">Plain &lt;a href&gt; (reloads)</a>
        </nav>
        <div className="rounded-xl border border-gray-200 bg-gray-50 p-4 dark:border-gray-800 dark:bg-gray-900/40">
          <Routes>
            <Route path="/" element={<p>Home page. Press +1, then use a Link: the number stays.</p>} />
            <Route path="/profile" element={<p>Profile page. The counter above kept its value because React Router changed the view without reloading.</p>} />
          </Routes>
        </div>
        <p className="text-sm text-gray-600 dark:text-gray-400">Try it: press +1 a few times, go to Profile with a <strong>Link</strong> (count stays), then click the plain anchor (the page reloads and the count resets).</p>
      </div>
    </MemoryRouter>
  );
}
