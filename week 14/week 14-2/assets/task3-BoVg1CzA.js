import{a as n,j as e,m as y}from"./page-B7vJBCg0.js";const a=`{
  "course": "Web Programming",
  "week": 14,
  "topics": ["Node.js", "JSON"]
}`,d={students:[{id:1,name:"Amina",score:92},{id:2,name:"Bekzod",score:78},{id:3,name:"Sardor",score:61}]};function f(){const[s,i]=n.useState(null),[r,c]=n.useState(""),[o,l]=n.useState("");function g(){const t=JSON.parse(a);i(t)}function m(){c(JSON.stringify({name:"Abdulazizbek",id:202537225,skills:["React","Node.js"]},null,2))}function u(){const t=d.students.length,p=(d.students.reduce((b,N)=>b+N.score,0)/t).toFixed(1),x={generatedAt:new Date().toISOString(),total:t,averageScore:Number(p)};l(JSON.stringify(x,null,2))}return e.jsxs("div",{className:"space-y-5",children:[e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:"These exercises practice Node.js/JSON basics. The runnable Node.js code is shown below; this panel demonstrates the same ideas in the browser."}),e.jsxs("div",{className:"rounded-xl border border-gray-200 p-4 dark:border-gray-800",children:[e.jsx("h3",{className:"font-semibold",children:"1. JSON.parse() — string to object"}),e.jsx("pre",{className:"mt-2 overflow-x-auto rounded bg-gray-100 p-3 text-xs dark:bg-gray-800",children:e.jsx("code",{children:a})}),e.jsx("button",{type:"button",onClick:g,className:"mt-3 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700",children:"Parse JSON"}),s&&e.jsxs("p",{className:"mt-2 text-sm text-gray-700 dark:text-gray-300",children:["Result: course = ",e.jsx("strong",{children:s.course}),", week = ",e.jsx("strong",{children:s.week}),", topics = ",e.jsx("strong",{children:s.topics.join(", ")})]})]}),e.jsxs("div",{className:"rounded-xl border border-gray-200 p-4 dark:border-gray-800",children:[e.jsx("h3",{className:"font-semibold",children:"2. JSON.stringify() — object to string"}),e.jsx("p",{className:"mt-1 text-sm text-gray-600 dark:text-gray-400",children:"Turn a JS object into a JSON string (what you’d send over an API or write to a file)."}),e.jsx("button",{type:"button",onClick:m,className:"mt-3 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700",children:"Stringify object"}),r&&e.jsx("pre",{className:"mt-2 overflow-x-auto rounded bg-[#15141c] p-3 text-xs text-gray-100",children:e.jsx("code",{children:r})})]}),e.jsxs("div",{className:"rounded-xl border border-gray-200 p-4 dark:border-gray-800",children:[e.jsx("h3",{className:"font-semibold",children:"3. Read / write JSON (simulated fs)"}),e.jsxs("p",{className:"mt-1 text-sm text-gray-600 dark:text-gray-400",children:["Simulates ",e.jsx("code",{className:"rounded bg-gray-100 px-1 py-0.5 dark:bg-gray-800",children:"fs.readFileSync"})," + computing a report + ",e.jsx("code",{className:"rounded bg-gray-100 px-1 py-0.5 dark:bg-gray-800",children:"fs.writeFileSync"}),"."]}),e.jsx("button",{type:"button",onClick:u,className:"mt-3 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700",children:"Read data & write report"}),o&&e.jsxs("div",{className:"mt-2",children:[e.jsx("p",{className:"text-sm font-semibold",children:"report.json (output):"}),e.jsx("pre",{className:"mt-1 overflow-x-auto rounded bg-[#15141c] p-3 text-xs text-gray-100",children:e.jsx("code",{children:o})})]})]})]})}const h=`import { useState } from "react";

// Browser demo of the Node/JSON practice exercises (real Node code shown below).
const sampleJson = \`{
  "course": "Web Programming",
  "week": 14,
  "topics": ["Node.js", "JSON"]
}\`;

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
`,j=`// exercises.js - Node.js / JSON practice exercises
// Run with: node exercises.js

const fs = require("fs");
const path = require("path");

// 1) Working with JSON: parse a string and stringify an object
const jsonText = '{"course":"Web Programming","week":14,"topics":["Node.js","JSON"]}';
const parsed = JSON.parse(jsonText);            // JSON string -> JS object
console.log("Parsed course:", parsed.course);

const obj = { name: "Abdulazizbek", id: 202537225, skills: ["React", "Node.js"] };
const asString = JSON.stringify(obj, null, 2);  // JS object -> JSON string
console.log("Stringified:\\n" + asString);

// 2) Read JSON from a file (sync)
const dataPath = path.join(__dirname, "data.json");
const fileText = fs.readFileSync(dataPath, "utf-8");
const data = JSON.parse(fileText);
console.log("Loaded students:", data.students.length);

// 3) Write JSON to a file
const report = { generatedAt: new Date().toISOString(), total: data.students.length };
fs.writeFileSync(path.join(__dirname, "report.json"), JSON.stringify(report, null, 2));
console.log("report.json written");

// 4) A small module-style function
function average(numbers) {
  return numbers.reduce((a, b) => a + b, 0) / numbers.length;
}
module.exports = { average };
`;y(f,[{name:"exercises.js",code:j},{name:"NodeExercises.jsx",code:h}]);
