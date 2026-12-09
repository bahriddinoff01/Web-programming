import { useState } from "react";

// Browser demo that simulates the Node server routes (the real Node code is shown below).
const routes = {
  "/": { status: 200, body: { message: "Welcome to the Week 14 Node.js API", routes: ["/", "/api/students", "/api/time"] } },
  "/api/students": { status: 200, body: [
    { id: 1, name: "Amina", major: "Computer Engineering" },
    { id: 2, name: "Bekzod", major: "Software Engineering" },
    { id: 3, name: "Sardor", major: "Information Systems" },
  ] },
  "/api/time": { status: 200, body: { time: new Date().toISOString() } },
};

export default function NodeServerDemo() {
  const [path, setPath] = useState("/");
  const [response, setResponse] = useState(null);

  function sendRequest(p) {
    setPath(p);
    const match = routes[p];
    if (match) setResponse({ status: match.status, body: p === "/api/time" ? { time: new Date().toISOString() } : match.body });
    else setResponse({ status: 404, body: { error: "Route not found" } });
  }

  return (
    <div className="space-y-4">
      <p className="text-sm text-gray-600 dark:text-gray-400">This simulates the Node.js server in the browser. The real <code className="rounded bg-gray-100 px-1 py-0.5 dark:bg-gray-800">server.js</code> code is shown below &mdash; run it with <code className="rounded bg-gray-100 px-1 py-0.5 dark:bg-gray-800">node server.js</code>.</p>
      <div className="flex flex-wrap gap-2">
        {["/", "/api/students", "/api/time", "/missing"].map((p) => (
          <button key={p} type="button" onClick={() => sendRequest(p)} className={`rounded-lg px-3 py-2 text-sm font-semibold ${path === p ? "bg-indigo-600 text-white" : "border border-gray-300 hover:border-indigo-500 dark:border-gray-700"}`}>
            GET {p}
          </button>
        ))}
      </div>
      {response && (
        <div className="rounded-xl border border-gray-200 bg-gray-50 p-4 dark:border-gray-800 dark:bg-gray-900/40">
          <p className="mb-2 text-sm"><span className="font-semibold">Status:</span> <span className={response.status === 200 ? "text-green-700 dark:text-green-400" : "text-red-600 dark:text-red-400"}>{response.status}</span></p>
          <p className="mb-1 text-sm font-semibold">Response JSON:</p>
          <pre className="overflow-x-auto rounded-lg bg-[#15141c] p-4 text-[13px] text-gray-100"><code>{JSON.stringify(response.body, null, 2)}</code></pre>
        </div>
      )}
    </div>
  );
}
