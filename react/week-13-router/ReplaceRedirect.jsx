import { useState } from "react";
import { MemoryRouter, Routes, Route, Link, useNavigate } from "react-router-dom";

// Exercise 3: navigate('/success', { replace: true }) so Back doesn't return to the form.
function Form() {
  const [name, setName] = useState("");
  const navigate = useNavigate();
  function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim()) return;
    navigate("/success", { replace: true }); // replaces the form entry in history
  }
  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <label htmlFor="rr-name" className="block font-semibold">Your name</label>
      <div className="flex flex-wrap gap-2">
        <input id="rr-name" value={name} onChange={(e) => setName(e.target.value)} required className="rounded-lg border border-gray-300 px-3 py-2 dark:border-gray-700 dark:bg-gray-900" placeholder="Type a name" />
        <button type="submit" className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700">Submit</button>
      </div>
      <p className="text-sm text-gray-600 dark:text-gray-400">Submitting uses <code className="rounded bg-gray-100 px-1.5 py-0.5 font-mono text-[0.9em] dark:bg-gray-800">navigate(&apos;/success&apos;, {'{ replace: true }'})</code>.</p>
    </form>
  );
}

function BackButton() {
  const navigate = useNavigate();
  return <button type="button" className="rounded-lg border border-gray-300 px-3 py-1.5 text-sm font-semibold hover:border-indigo-500 dark:border-gray-700" onClick={() => navigate(-1)}>← Back</button>;
}

export default function ReplaceRedirect() {
  // history starts as: Home, then the form (where we are)
  return (
    <MemoryRouter initialEntries={["/", "/form"]} initialIndex={1}>
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <p className="text-sm text-gray-600 dark:text-gray-400">History demo (starts on the form)</p>
          <BackButton />
        </div>
        <div className="rounded-xl border border-gray-200 bg-gray-50 p-4 dark:border-gray-800 dark:bg-gray-900/40">
          <Routes>
            <Route path="/" element={<div><p className="font-semibold">Home page.</p><p className="mt-2 text-gray-600 dark:text-gray-400">If you reached Home by pressing Back from Success, it means the form was replaced (skipped).</p><Link to="/form" className="mt-3 inline-block text-indigo-700 hover:underline dark:text-indigo-300">Open the form</Link></div>} />
            <Route path="/form" element={<Form />} />
            <Route path="/success" element={<div><p className="font-semibold text-green-700 dark:text-green-400">Success!</p><p className="mt-2 text-gray-600 dark:text-gray-400">Now press Back: you land on Home, not on the form, because the form entry was replaced.</p></div>} />
          </Routes>
        </div>
      </div>
    </MemoryRouter>
  );
}
