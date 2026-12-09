import{a as r,j as e,m as l}from"./page-BdHmtAbn.js";function d({onLog:n}){return r.useEffect(()=>{const t=new AbortController;async function s(){n("inner async function: started");try{const a=await(await fetch("https://jsonplaceholder.typicode.com/posts/1",{signal:t.signal})).json();n(`inner async function: got post "${a.title.slice(0,28)}..."`)}catch(o){o.name==="AbortError"?n("inner async function: aborted (cleanup ran)"):n("inner async function: error")}}return n("effect: started (sync). calling async function..."),s(),()=>{n("effect cleanup: aborting the request"),t.abort()}},[n]),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:"This child component fetched a post on mount. Unmount it to see cleanup."})}function m(){const[n,t]=r.useState(!0),[s,o]=r.useState([]),a=r.useCallback(c=>{o(i=>[...i,`${new Date().toLocaleTimeString()}  ${c}`])},[]);return e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900 dark:border-amber-900/50 dark:bg-amber-950/30 dark:text-amber-200",children:[e.jsxs("p",{className:"font-semibold",children:["Why not ",e.jsx("code",{children:"useEffect(async () => ...)"}),"?"]}),e.jsxs("p",{className:"mt-1",children:["An async function always returns a Promise. React expects an effect to return either nothing or a ",e.jsx("em",{children:"cleanup function"})," — not a Promise. So define an async function inside the effect and call it."]})]}),e.jsxs("div",{className:"flex flex-wrap gap-2",children:[e.jsx("button",{type:"button",className:"rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700",onClick:()=>{o([]),t(!0)},children:"Mount / restart"}),e.jsx("button",{type:"button",className:"rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold hover:border-indigo-500 dark:border-gray-700",onClick:()=>t(!1),children:"Unmount (run cleanup)"})]}),n&&e.jsx(d,{onLog:a}),e.jsxs("div",{children:[e.jsx("p",{className:"mb-2 text-sm font-semibold",children:"Log (order of events)"}),e.jsx("ol",{className:"min-h-[3rem] list-decimal space-y-1 rounded-xl bg-gray-50 p-4 pl-8 font-mono text-xs text-gray-700 dark:bg-gray-900/40 dark:text-gray-300",children:s.length===0?e.jsx("li",{className:"list-none font-sans text-gray-500",children:"No events yet."}):s.map((c,i)=>e.jsx("li",{children:c},i))})]})]})}const u=`import { useCallback, useEffect, useState } from "react";

// Exercise 2: why the effect callback can't be async, and the correct pattern.
function Demo({ onLog }) {
  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      // the real async work lives in this inner function
      onLog("inner async function: started");
      try {
        const res = await fetch("https://jsonplaceholder.typicode.com/posts/1", { signal: controller.signal });
        const data = await res.json();
        onLog(\`inner async function: got post "\${data.title.slice(0, 28)}..."\`);
      } catch (err) {
        if (err.name === "AbortError") onLog("inner async function: aborted (cleanup ran)");
        else onLog("inner async function: error");
      }
    }

    onLog("effect: started (sync). calling async function...");
    load(); // call it, don't await it here

    // the effect itself returns a cleanup function (not a Promise)
    return () => {
      onLog("effect cleanup: aborting the request");
      controller.abort();
    };
  }, [onLog]);

  return <p className="text-sm text-gray-600 dark:text-gray-400">This child component fetched a post on mount. Unmount it to see cleanup.</p>;
}

export default function EffectAsync() {
  const [mounted, setMounted] = useState(true);
  const [logs, setLogs] = useState([]);

  // stable identity so the child's effect does not re-run on every render
  const log = useCallback((msg) => {
    setLogs((prev) => [...prev, \`\${new Date().toLocaleTimeString()}  \${msg}\`]);
  }, []);

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900 dark:border-amber-900/50 dark:bg-amber-950/30 dark:text-amber-200">
        <p className="font-semibold">Why not <code>useEffect(async () =&gt; ...)</code>?</p>
        <p className="mt-1">An async function always returns a Promise. React expects an effect to return either nothing or a <em>cleanup function</em> — not a Promise. So define an async function inside the effect and call it.</p>
      </div>

      <div className="flex flex-wrap gap-2">
        <button type="button" className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700" onClick={() => { setLogs([]); setMounted(true); }}>
          Mount / restart
        </button>
        <button type="button" className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold hover:border-indigo-500 dark:border-gray-700" onClick={() => setMounted(false)}>
          Unmount (run cleanup)
        </button>
      </div>

      {mounted && <Demo onLog={log} />}

      <div>
        <p className="mb-2 text-sm font-semibold">Log (order of events)</p>
        <ol className="min-h-[3rem] list-decimal space-y-1 rounded-xl bg-gray-50 p-4 pl-8 font-mono text-xs text-gray-700 dark:bg-gray-900/40 dark:text-gray-300">
          {logs.length === 0 ? <li className="list-none font-sans text-gray-500">No events yet.</li> : logs.map((l, i) => <li key={i}>{l}</li>)}
        </ol>
      </div>
    </div>
  );
}
`;l(m,[{name:"EffectAsync.jsx",code:u}]);
