import{j as e,M as d,R as m,a,L as c,b as s,r as l,m as u}from"./index-CBOucBAG.js";function g(){const[t,o]=l.useState(""),n=s();function i(r){r.preventDefault(),t.trim()&&n("/success",{replace:!0})}return e.jsxs("form",{onSubmit:i,className:"space-y-3",children:[e.jsx("label",{htmlFor:"rr-name",className:"block font-semibold",children:"Your name"}),e.jsxs("div",{className:"flex flex-wrap gap-2",children:[e.jsx("input",{id:"rr-name",value:t,onChange:r=>o(r.target.value),required:!0,className:"rounded-lg border border-gray-300 px-3 py-2 dark:border-gray-700 dark:bg-gray-900",placeholder:"Type a name"}),e.jsx("button",{type:"submit",className:"rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700",children:"Submit"})]}),e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:["Submitting uses ",e.jsxs("code",{className:"rounded bg-gray-100 px-1.5 py-0.5 font-mono text-[0.9em] dark:bg-gray-800",children:["navigate('/success', ","{ replace: true }",")"]}),"."]})]})}function p(){const t=s();return e.jsx("button",{type:"button",className:"rounded-lg border border-gray-300 px-3 py-1.5 text-sm font-semibold hover:border-indigo-500 dark:border-gray-700",onClick:()=>t(-1),children:"← Back"})}function x(){return e.jsx(d,{initialEntries:["/","/form"],initialIndex:1,children:e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between gap-3",children:[e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:"History demo (starts on the form)"}),e.jsx(p,{})]}),e.jsx("div",{className:"rounded-xl border border-gray-200 bg-gray-50 p-4 dark:border-gray-800 dark:bg-gray-900/40",children:e.jsxs(m,{children:[e.jsx(a,{path:"/",element:e.jsxs("div",{children:[e.jsx("p",{className:"font-semibold",children:"Home page."}),e.jsx("p",{className:"mt-2 text-gray-600 dark:text-gray-400",children:"If you reached Home by pressing Back from Success, it means the form was replaced (skipped)."}),e.jsx(c,{to:"/form",className:"mt-3 inline-block text-indigo-700 hover:underline dark:text-indigo-300",children:"Open the form"})]})}),e.jsx(a,{path:"/form",element:e.jsx(g,{})}),e.jsx(a,{path:"/success",element:e.jsxs("div",{children:[e.jsx("p",{className:"font-semibold text-green-700 dark:text-green-400",children:"Success!"}),e.jsx("p",{className:"mt-2 text-gray-600 dark:text-gray-400",children:"Now press Back: you land on Home, not on the form, because the form entry was replaced."})]})})]})})]})})}const b=`\uFEFFimport { useState } from "react";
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
}\r
`;u(x,[{name:"ReplaceRedirect.jsx",code:b}]);
