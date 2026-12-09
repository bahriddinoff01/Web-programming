import { useState } from "react";

// Exercise 5: check status code and content-type before trusting the data.
const cases = [
  { label: "Good JSON (post 1)", url: "https://jsonplaceholder.typicode.com/posts/1" },
  { label: "Missing post (404)", url: "https://jsonplaceholder.typicode.com/posts/999999" },
  { label: "HTML page (not JSON)", url: "https://example.com/" },
];

export default function StatusCheck() {
  const [out, setOut] = useState(null);
  const [loading, setLoading] = useState(false);

  async function run(test) {
    setLoading(true);
    setOut(null);
    try {
      const res = await fetch(test.url);
      const contentType = res.headers.get("content-type") || "";

      // 1) check the status
      const statusInfo = { status: res.status, ok: res.ok, statusText: res.statusText };

      // 2) check the content type before parsing as JSON
      const isJson = contentType.includes("application/json");

      let bodyPreview;
      if (!res.ok) {
        bodyPreview = `Not OK: status ${res.status}. Don't treat this as valid data.`;
      } else if (!isJson) {
        const text = await res.text();
        bodyPreview = `Content-Type is "${contentType}" (not JSON). First 80 chars: ${text.slice(0, 80)}...`;
      } else {
        const data = await res.json();
        bodyPreview = `JSON parsed OK. title: "${data.title}"`;
      }

      setOut({ ...statusInfo, contentType, isJson, bodyPreview });
    } catch (err) {
      setOut({ error: err.message + " (a CORS/network error can also happen for some URLs)" });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-4">
      <p className="text-sm text-gray-600 dark:text-gray-400">Click a case to see how <code className="rounded bg-gray-100 px-1 py-0.5 dark:bg-gray-800">res.status</code>, <code className="rounded bg-gray-100 px-1 py-0.5 dark:bg-gray-800">res.ok</code>, and <code className="rounded bg-gray-100 px-1 py-0.5 dark:bg-gray-800">content-type</code> help you decide what to do.</p>
      <div className="flex flex-wrap gap-2">
        {cases.map((c) => (
          <button key={c.label} type="button" onClick={() => run(c)} className="rounded-lg border border-gray-300 px-3 py-2 text-sm font-semibold hover:border-indigo-500 dark:border-gray-700">
            {c.label}
          </button>
        ))}
      </div>

      {loading && <p className="text-gray-600 dark:text-gray-400">Checking...</p>}

      {out && !loading && (
        <div className="rounded-xl border border-gray-200 bg-gray-50 p-4 text-sm dark:border-gray-800 dark:bg-gray-900/40" aria-live="polite">
          {out.error ? (
            <p className="text-red-600 dark:text-red-400">{out.error}</p>
          ) : (
            <dl className="space-y-2">
              <div><dt className="inline font-semibold">res.status: </dt><dd className="inline">{out.status} ({out.statusText})</dd></div>
              <div><dt className="inline font-semibold">res.ok: </dt><dd className="inline">{String(out.ok)} <span className="text-gray-500">(true for 200-299)</span></dd></div>
              <div><dt className="inline font-semibold">content-type: </dt><dd className="inline break-all">{out.contentType || "(none)"}</dd></div>
              <div><dt className="inline font-semibold">Is JSON? </dt><dd className="inline">{String(out.isJson)}</dd></div>
              <div className="border-t border-gray-200 pt-2 dark:border-gray-700"><dt className="font-semibold">Result: </dt><dd className="mt-1 text-gray-700 dark:text-gray-300">{out.bodyPreview}</dd></div>
            </dl>
          )}
        </div>
      )}
    </div>
  );
}
