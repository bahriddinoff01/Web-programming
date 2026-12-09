import { useState } from "react";

// Browser demo of the Node/JSON practice exercises (real Node code shown below).
const sampleJson = `{
  "course": "Web Programming",
  "week": 14,
  "topics": ["Node.js", "JSON"]
}`;

const studentsData = {
  students: [
    { id: 1, name: "Amina", score: 92 },
    { id: 2, name: "Bekzod", score: 78 },
    { id: 3, name: "Sardor", score: 61 },
  ],
};

export default function NodeExercises() {
  const [parsed, setParsed] = useState(null);
  const [stringified, setStringified] = useState("");
  const [fileResult, setFileResult] = useState("");

  function doParse() {
    const obj = JSON.parse(sampleJson);
    setParsed(obj);
  }

  function doStringify() {
    const obj = { name: "Abdulazizbek", id: 202537225, skills: ["React", "Node.js"] };
    setStringified(JSON.stringify(obj, null, 2));
  }

  function doReadWrite() {
    // simulates: read data.json -> compute report -> "write" report.json
    const total = studentsData.students.length;
    const avg = (studentsData.students.reduce((s, st) => s + st.score, 0) / total).toFixed(1);
    const report = { generatedAt: new Date().toISOString(), total, averageScore: Number(avg) };
    setFileResult(JSON.stringify(report, null, 2));
  }

  return (
    <div className="space-y-5">
      <p className="text-sm text-gray-600 dark:text-gray-400">These exercises practice Node.js/JSON basics. The runnable Node.js code is shown below; this panel demonstrates the same ideas in the browser.</p>

      <div className="rounded-xl border border-gray-200 p-4 dark:border-gray-800">
        <h3 className="font-semibold">1. JSON.parse() — string to object</h3>
        <pre className="mt-2 overflow-x-auto rounded bg-gray-100 p-3 text-xs dark:bg-gray-800"><code>{sampleJson}</code></pre>
        <button type="button" onClick={doParse} className="mt-3 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700">Parse JSON</button>
        {parsed && <p className="mt-2 text-sm text-gray-700 dark:text-gray-300">Result: course = <strong>{parsed.course}</strong>, week = <strong>{parsed.week}</strong>, topics = <strong>{parsed.topics.join(", ")}</strong></p>}
      </div>

      <div className="rounded-xl border border-gray-200 p-4 dark:border-gray-800">
        <h3 className="font-semibold">2. JSON.stringify() — object to string</h3>
        <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">Turn a JS object into a JSON string (what you’d send over an API or write to a file).</p>
        <button type="button" onClick={doStringify} className="mt-3 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700">Stringify object</button>
        {stringified && <pre className="mt-2 overflow-x-auto rounded bg-[#15141c] p-3 text-xs text-gray-100"><code>{stringified}</code></pre>}
      </div>

      <div className="rounded-xl border border-gray-200 p-4 dark:border-gray-800">
        <h3 className="font-semibold">3. Read / write JSON (simulated fs)</h3>
        <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">Simulates <code className="rounded bg-gray-100 px-1 py-0.5 dark:bg-gray-800">fs.readFileSync</code> + computing a report + <code className="rounded bg-gray-100 px-1 py-0.5 dark:bg-gray-800">fs.writeFileSync</code>.</p>
        <button type="button" onClick={doReadWrite} className="mt-3 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700">Read data &amp; write report</button>
        {fileResult && (
          <div className="mt-2">
            <p className="text-sm font-semibold">report.json (output):</p>
            <pre className="mt-1 overflow-x-auto rounded bg-[#15141c] p-3 text-xs text-gray-100"><code>{fileResult}</code></pre>
          </div>
        )}
      </div>
    </div>
  );
}
