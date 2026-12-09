import{a,j as e,m}from"./page-B7vJBCg0.js";const p={"/":{status:200,body:{message:"Welcome to the Week 14 Node.js API",routes:["/","/api/students","/api/time"]}},"/api/students":{status:200,body:[{id:1,name:"Amina",major:"Computer Engineering"},{id:2,name:"Bekzod",major:"Software Engineering"},{id:3,name:"Sardor",major:"Information Systems"}]},"/api/time":{status:200,body:{time:new Date().toISOString()}}};function u(){const[o,d]=a.useState("/"),[t,r]=a.useState(null);function i(s){d(s);const n=p[s];r(n?{status:n.status,body:s==="/api/time"?{time:new Date().toISOString()}:n.body}:{status:404,body:{error:"Route not found"}})}return e.jsxs("div",{className:"space-y-4",children:[e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:["This simulates the Node.js server in the browser. The real ",e.jsx("code",{className:"rounded bg-gray-100 px-1 py-0.5 dark:bg-gray-800",children:"server.js"})," code is shown below — run it with ",e.jsx("code",{className:"rounded bg-gray-100 px-1 py-0.5 dark:bg-gray-800",children:"node server.js"}),"."]}),e.jsx("div",{className:"flex flex-wrap gap-2",children:["/","/api/students","/api/time","/missing"].map(s=>e.jsxs("button",{type:"button",onClick:()=>i(s),className:`rounded-lg px-3 py-2 text-sm font-semibold ${o===s?"bg-indigo-600 text-white":"border border-gray-300 hover:border-indigo-500 dark:border-gray-700"}`,children:["GET ",s]},s))}),t&&e.jsxs("div",{className:"rounded-xl border border-gray-200 bg-gray-50 p-4 dark:border-gray-800 dark:bg-gray-900/40",children:[e.jsxs("p",{className:"mb-2 text-sm",children:[e.jsx("span",{className:"font-semibold",children:"Status:"})," ",e.jsx("span",{className:t.status===200?"text-green-700 dark:text-green-400":"text-red-600 dark:text-red-400",children:t.status})]}),e.jsx("p",{className:"mb-1 text-sm font-semibold",children:"Response JSON:"}),e.jsx("pre",{className:"overflow-x-auto rounded-lg bg-[#15141c] p-4 text-[13px] text-gray-100",children:e.jsx("code",{children:JSON.stringify(t.body,null,2)})})]})]})}const l=`import { useState } from "react";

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
          <button key={p} type="button" onClick={() => sendRequest(p)} className={\`rounded-lg px-3 py-2 text-sm font-semibold \${path === p ? "bg-indigo-600 text-white" : "border border-gray-300 hover:border-indigo-500 dark:border-gray-700"}\`}>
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
`,c=`// server.js - a simple Node.js HTTP server (run with: node server.js)
const http = require("http");

const students = [
  { id: 1, name: "Amina", major: "Computer Engineering" },
  { id: 2, name: "Bekzod", major: "Software Engineering" },
  { id: 3, name: "Sardor", major: "Information Systems" },
];

const server = http.createServer((req, res) => {
  // set JSON response header
  res.setHeader("Content-Type", "application/json");

  if (req.url === "/" && req.method === "GET") {
    res.statusCode = 200;
    res.end(JSON.stringify({ message: "Welcome to the Week 14 Node.js API", routes: ["/", "/api/students", "/api/time"] }));
  } else if (req.url === "/api/students" && req.method === "GET") {
    res.statusCode = 200;
    res.end(JSON.stringify(students));
  } else if (req.url === "/api/time" && req.method === "GET") {
    res.statusCode = 200;
    res.end(JSON.stringify({ time: new Date().toISOString() }));
  } else {
    res.statusCode = 404;
    res.end(JSON.stringify({ error: "Route not found" }));
  }
});

const PORT = 3000;
server.listen(PORT, () => {
  console.log(\`Server running at http://localhost:\${PORT}\`);
});
`;m(u,[{name:"server.js",code:c},{name:"NodeServerDemo.jsx",code:l}]);
