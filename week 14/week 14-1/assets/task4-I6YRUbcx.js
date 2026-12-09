import{a as i,j as e,m as l}from"./page-RyVL9ybp.js";function p(){const[s,r]=i.useState(null),a='{"id": 1, "title": "Hello", "published": true}';async function n(){const o=await(await fetch("https://jsonplaceholder.typicode.com/posts/1")).json();r({method:"response.json()",source:"a fetch() Response body (network stream)",type:typeof o,title:o.title,note:"Async: it reads the body, then parses. Use this when you have a fetch Response."})}function d(){const t=JSON.parse(a);r({method:"JSON.parse(text)",source:"a plain string already in memory",type:typeof t,title:t.title,note:"Sync: it only parses text. Use this when you already have a JSON string."})}return e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"grid gap-4 sm:grid-cols-2",children:[e.jsxs("div",{className:"rounded-xl border border-gray-200 p-4 dark:border-gray-800",children:[e.jsx("p",{className:"font-semibold",children:"response.json()"}),e.jsxs("p",{className:"mt-1 text-sm text-gray-600 dark:text-gray-400",children:["Reads the response body stream and parses it. ",e.jsx("strong",{children:"Async"})," (returns a Promise)."]}),e.jsx("button",{type:"button",onClick:n,className:"mt-3 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700",children:"Run response.json()"})]}),e.jsxs("div",{className:"rounded-xl border border-gray-200 p-4 dark:border-gray-800",children:[e.jsx("p",{className:"font-semibold",children:"JSON.parse(text)"}),e.jsxs("p",{className:"mt-1 text-sm text-gray-600 dark:text-gray-400",children:["Parses a JSON string you already have. ",e.jsx("strong",{children:"Sync"})," (returns the value)."]}),e.jsx("code",{className:"mt-2 block overflow-x-auto rounded bg-gray-100 px-2 py-1 text-xs dark:bg-gray-800",children:a}),e.jsx("button",{type:"button",onClick:d,className:"mt-3 rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold hover:border-indigo-500 dark:border-gray-700",children:"Run JSON.parse()"})]})]}),s&&e.jsxs("div",{className:"rounded-xl border border-green-200 bg-green-50 p-4 text-sm dark:border-green-900/50 dark:bg-green-950/20","aria-live":"polite",children:[e.jsxs("p",{children:[e.jsx("span",{className:"font-semibold",children:"Method:"})," ",e.jsx("code",{children:s.method})]}),e.jsxs("p",{children:[e.jsx("span",{className:"font-semibold",children:"Input came from:"})," ",s.source]}),e.jsxs("p",{children:[e.jsx("span",{className:"font-semibold",children:"Result type:"})," ",s.type]}),e.jsxs("p",{children:[e.jsx("span",{className:"font-semibold",children:"data.title:"})," ",s.title]}),e.jsx("p",{className:"mt-2 text-gray-700 dark:text-gray-300",children:s.note})]})]})}const c=`import { useState } from "react";

// Exercise 4: difference between res.json() and JSON.parse().
export default function ParseVsJson() {
  const [result, setResult] = useState(null);

  const jsonString = '{"id": 1, "title": "Hello", "published": true}';

  async function withResponseJson() {
    // res.json() reads the Response body stream and parses it as JSON (async, returns a Promise)
    const res = await fetch("https://jsonplaceholder.typicode.com/posts/1");
    const data = await res.json(); // reads from the network response
    setResult({ method: "response.json()", source: "a fetch() Response body (network stream)", type: typeof data, title: data.title, note: "Async: it reads the body, then parses. Use this when you have a fetch Response." });
  }

  function withJsonParse() {
    // JSON.parse() parses a string you already have in memory (sync)
    const data = JSON.parse(jsonString); // reads from a plain string
    setResult({ method: "JSON.parse(text)", source: "a plain string already in memory", type: typeof data, title: data.title, note: "Sync: it only parses text. Use this when you already have a JSON string." });
  }

  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-gray-200 p-4 dark:border-gray-800">
          <p className="font-semibold">response.json()</p>
          <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">Reads the response body stream and parses it. <strong>Async</strong> (returns a Promise).</p>
          <button type="button" onClick={withResponseJson} className="mt-3 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700">Run response.json()</button>
        </div>
        <div className="rounded-xl border border-gray-200 p-4 dark:border-gray-800">
          <p className="font-semibold">JSON.parse(text)</p>
          <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">Parses a JSON string you already have. <strong>Sync</strong> (returns the value).</p>
          <code className="mt-2 block overflow-x-auto rounded bg-gray-100 px-2 py-1 text-xs dark:bg-gray-800">{jsonString}</code>
          <button type="button" onClick={withJsonParse} className="mt-3 rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold hover:border-indigo-500 dark:border-gray-700">Run JSON.parse()</button>
        </div>
      </div>

      {result && (
        <div className="rounded-xl border border-green-200 bg-green-50 p-4 text-sm dark:border-green-900/50 dark:bg-green-950/20" aria-live="polite">
          <p><span className="font-semibold">Method:</span> <code>{result.method}</code></p>
          <p><span className="font-semibold">Input came from:</span> {result.source}</p>
          <p><span className="font-semibold">Result type:</span> {result.type}</p>
          <p><span className="font-semibold">data.title:</span> {result.title}</p>
          <p className="mt-2 text-gray-700 dark:text-gray-300">{result.note}</p>
        </div>
      )}
    </div>
  );
}
`;l(p,[{name:"ParseVsJson.jsx",code:c}]);
