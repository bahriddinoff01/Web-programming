import{a as m,j as e,m as b}from"./page-B7vJBCg0.js";function y(s){return s>=90?"A":s>=80?"B":s>=70?"C":s>=60?"D":"F"}const h=[{name:"Amina",scores:"95, 88, 92"},{name:"Bekzod",scores:"78, 74, 80"},{name:"Sardor",scores:"60, 65, 58"}];function N(){const[s,d]=m.useState(h),[l,u]=m.useState(null);function i(r,a,t){d(o=>o.map((n,c)=>c===r?{...n,[a]:t}:n))}function g(){d(r=>[...r,{name:"",scores:""}])}function p(){const r=s.filter(a=>a.name.trim()).map(a=>{const t=a.scores.split(",").map(n=>Number(n.trim())).filter(n=>!Number.isNaN(n)),o=t.length?Number((t.reduce((n,c)=>n+c,0)/t.length).toFixed(1)):0;return{name:a.name.trim(),scores:t,average:o,grade:y(o)}});u(r)}const x=r=>({A:"text-green-700 dark:text-green-400",B:"text-indigo-700 dark:text-indigo-300",C:"text-amber-700 dark:text-amber-300",D:"text-orange-700 dark:text-orange-300",F:"text-red-600 dark:text-red-400"})[r]||"";return e.jsxs("div",{className:"space-y-4",children:[e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:"Enter student names and comma-separated scores, then calculate. The real Node.js script is shown below."}),e.jsx("div",{className:"space-y-2",children:s.map((r,a)=>e.jsxs("div",{className:"grid gap-2 sm:grid-cols-[1fr_1fr_auto]",children:[e.jsx("input",{"aria-label":`Student ${a+1} name`,value:r.name,onChange:t=>i(a,"name",t.target.value),placeholder:"Student name",className:"rounded-lg border border-gray-300 px-3 py-2 text-sm dark:border-gray-700 dark:bg-gray-900"}),e.jsx("input",{"aria-label":`Student ${a+1} scores`,value:r.scores,onChange:t=>i(a,"scores",t.target.value),placeholder:"Scores, e.g. 95, 88, 92",className:"rounded-lg border border-gray-300 px-3 py-2 text-sm dark:border-gray-700 dark:bg-gray-900"}),e.jsx("button",{type:"button",onClick:()=>d(t=>t.filter((o,n)=>n!==a)),className:"rounded-lg border border-gray-300 px-3 py-2 text-sm hover:border-red-400 dark:border-gray-700","aria-label":`Remove ${r.name||"row"}`,children:"Remove"})]},a))}),e.jsxs("div",{className:"flex flex-wrap gap-2",children:[e.jsx("button",{type:"button",onClick:g,className:"rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold hover:border-indigo-500 dark:border-gray-700",children:"+ Add student"}),e.jsx("button",{type:"button",onClick:p,className:"rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700",children:"Calculate grades"})]}),l&&e.jsxs("div",{className:"overflow-x-auto",children:[e.jsxs("table",{className:"w-full border-collapse text-sm",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-gray-200 text-left dark:border-gray-800",children:[e.jsx("th",{className:"py-2 pr-4 font-semibold",children:"Name"}),e.jsx("th",{className:"py-2 pr-4 font-semibold",children:"Scores"}),e.jsx("th",{className:"py-2 pr-4 font-semibold",children:"Average"}),e.jsx("th",{className:"py-2 font-semibold",children:"Grade"})]})}),e.jsx("tbody",{children:l.map(r=>e.jsxs("tr",{className:"border-b border-gray-100 dark:border-gray-800/60",children:[e.jsx("td",{className:"py-2 pr-4",children:r.name}),e.jsx("td",{className:"py-2 pr-4 text-gray-600 dark:text-gray-400",children:r.scores.join(", ")}),e.jsx("td",{className:"py-2 pr-4",children:r.average}),e.jsx("td",{className:`py-2 font-bold ${x(r.grade)}`,children:r.grade})]},r.name))})]}),e.jsx("p",{className:"mt-3 text-xs text-gray-500",children:"JSON output (what the Node script logs):"}),e.jsx("pre",{className:"mt-1 overflow-x-auto rounded-lg bg-[#15141c] p-4 text-[13px] text-gray-100",children:e.jsx("code",{children:JSON.stringify(l,null,2)})})]})]})}const f=`import { useState } from "react";

// Browser demo of the grade calculator (real Node code is shown below).
function calculateGrade(average) {
  if (average >= 90) return "A";
  if (average >= 80) return "B";
  if (average >= 70) return "C";
  if (average >= 60) return "D";
  return "F";
}

const initial = [
  { name: "Amina", scores: "95, 88, 92" },
  { name: "Bekzod", scores: "78, 74, 80" },
  { name: "Sardor", scores: "60, 65, 58" },
];

export default function GradeCalculator() {
  const [rows, setRows] = useState(initial);
  const [results, setResults] = useState(null);

  function updateRow(index, field, value) {
    setRows((prev) => prev.map((r, i) => (i === index ? { ...r, [field]: value } : r)));
  }

  function addRow() {
    setRows((prev) => [...prev, { name: "", scores: "" }]);
  }

  function calculate() {
    const computed = rows
      .filter((r) => r.name.trim())
      .map((r) => {
        const scores = r.scores.split(",").map((s) => Number(s.trim())).filter((n) => !Number.isNaN(n));
        const average = scores.length ? Number((scores.reduce((a, b) => a + b, 0) / scores.length).toFixed(1)) : 0;
        return { name: r.name.trim(), scores, average, grade: calculateGrade(average) };
      });
    setResults(computed);
  }

  const gradeColor = (g) => ({ A: "text-green-700 dark:text-green-400", B: "text-indigo-700 dark:text-indigo-300", C: "text-amber-700 dark:text-amber-300", D: "text-orange-700 dark:text-orange-300", F: "text-red-600 dark:text-red-400" }[g] || "");

  return (
    <div className="space-y-4">
      <p className="text-sm text-gray-600 dark:text-gray-400">Enter student names and comma-separated scores, then calculate. The real Node.js script is shown below.</p>

      <div className="space-y-2">
        {rows.map((row, i) => (
          <div key={i} className="grid gap-2 sm:grid-cols-[1fr_1fr_auto]">
            <input aria-label={\`Student \${i + 1} name\`} value={row.name} onChange={(e) => updateRow(i, "name", e.target.value)} placeholder="Student name" className="rounded-lg border border-gray-300 px-3 py-2 text-sm dark:border-gray-700 dark:bg-gray-900" />
            <input aria-label={\`Student \${i + 1} scores\`} value={row.scores} onChange={(e) => updateRow(i, "scores", e.target.value)} placeholder="Scores, e.g. 95, 88, 92" className="rounded-lg border border-gray-300 px-3 py-2 text-sm dark:border-gray-700 dark:bg-gray-900" />
            <button type="button" onClick={() => setRows((prev) => prev.filter((_, idx) => idx !== i))} className="rounded-lg border border-gray-300 px-3 py-2 text-sm hover:border-red-400 dark:border-gray-700" aria-label={\`Remove \${row.name || "row"}\`}>Remove</button>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={addRow} className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold hover:border-indigo-500 dark:border-gray-700">+ Add student</button>
        <button type="button" onClick={calculate} className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700">Calculate grades</button>
      </div>

      {results && (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="border-b border-gray-200 text-left dark:border-gray-800">
                <th className="py-2 pr-4 font-semibold">Name</th>
                <th className="py-2 pr-4 font-semibold">Scores</th>
                <th className="py-2 pr-4 font-semibold">Average</th>
                <th className="py-2 font-semibold">Grade</th>
              </tr>
            </thead>
            <tbody>
              {results.map((r) => (
                <tr key={r.name} className="border-b border-gray-100 dark:border-gray-800/60">
                  <td className="py-2 pr-4">{r.name}</td>
                  <td className="py-2 pr-4 text-gray-600 dark:text-gray-400">{r.scores.join(", ")}</td>
                  <td className="py-2 pr-4">{r.average}</td>
                  <td className={\`py-2 font-bold \${gradeColor(r.grade)}\`}>{r.grade}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-3 text-xs text-gray-500">JSON output (what the Node script logs):</p>
          <pre className="mt-1 overflow-x-auto rounded-lg bg-[#15141c] p-4 text-[13px] text-gray-100"><code>{JSON.stringify(results, null, 2)}</code></pre>
        </div>
      )}
    </div>
  );
}
`,v=`// grade-calculator.js - Node.js student grade calculator (run with: node grade-calculator.js)

function calculateGrade(average) {
  if (average >= 90) return "A";
  if (average >= 80) return "B";
  if (average >= 70) return "C";
  if (average >= 60) return "D";
  return "F";
}

function gradeStudent(student) {
  const total = student.scores.reduce((sum, s) => sum + s, 0);
  const average = Number((total / student.scores.length).toFixed(1));
  const grade = calculateGrade(average);
  return { name: student.name, scores: student.scores, average, grade };
}

// example data (could also be read from a JSON file with fs.readFileSync)
const students = [
  { name: "Amina", scores: [95, 88, 92] },
  { name: "Bekzod", scores: [78, 74, 80] },
  { name: "Sardor", scores: [60, 65, 58] },
  { name: "Dilnoza", scores: [100, 96, 98] },
];

const results = students.map(gradeStudent);

// output as JSON
console.log(JSON.stringify(results, null, 2));
`;b(N,[{name:"grade-calculator.js",code:v},{name:"GradeCalculator.jsx",code:f}]);
