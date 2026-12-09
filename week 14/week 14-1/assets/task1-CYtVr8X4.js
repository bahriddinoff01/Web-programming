import{a as t,j as a,m as w}from"./page-RyVL9ybp.js";const N="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-60",v="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-200 dark:border-gray-700 dark:bg-gray-900 dark:focus:ring-indigo-900";function j(l){const n=Math.floor((Date.now()-new Date(l))/864e5);if(n===0)return"today";if(n===1)return"1 day ago";if(n<30)return`${n} days ago`;const s=Math.floor(n/30);return s===1?"1 month ago":`${s} months ago`}function S(){const[l,n]=t.useState("facebook"),[s,x]=t.useState("facebook"),[i,m]=t.useState([]),[o,p]=t.useState(!1),[d,h]=t.useState(""),[u,b]=t.useState("All");t.useEffect(()=>{const e=new AbortController;async function g(){p(!0),h(""),m([]);try{const r=await fetch(`https://api.github.com/users/${encodeURIComponent(s)}/repos?per_page=10&sort=updated`,{signal:e.signal,headers:{Accept:"application/vnd.github+json"}});if(r.status===404)throw new Error("User not found. Check the username and try again.");if(r.status===403||r.status===429)throw new Error("GitHub rate limit reached. Please wait a moment and try again.");if(!r.ok)throw new Error(`Request failed (${r.status}).`);const k=await r.json();m(k)}catch(r){r.name!=="AbortError"&&h(r.message||"Something went wrong.")}finally{e.signal.aborted||p(!1)}}return g(),()=>e.abort()},[s]);function f(e){e.preventDefault();const g=l.trim();g&&(b("All"),x(g))}const y=["All",...new Set(i.map(e=>e.language).filter(Boolean))],c=i.filter(e=>u==="All"||e.language===u);return a.jsxs("div",{className:"space-y-5",children:[a.jsxs("form",{onSubmit:f,className:"flex flex-col gap-3 sm:flex-row",children:[a.jsx("label",{className:"sr-only",htmlFor:"gh-user",children:"GitHub username"}),a.jsx("input",{id:"gh-user",className:v,value:l,onChange:e=>n(e.target.value),placeholder:"GitHub username (e.g. facebook)"}),a.jsx("button",{type:"submit",className:N,disabled:o,children:o?"Loading...":"Search"})]}),i.length>0&&a.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[a.jsx("label",{htmlFor:"lang",className:"text-sm font-semibold",children:"Language:"}),a.jsx("select",{id:"lang",value:u,onChange:e=>b(e.target.value),className:"rounded-lg border border-gray-300 px-3 py-2 text-sm dark:border-gray-700 dark:bg-gray-900",children:y.map(e=>a.jsx("option",{value:e,children:e},e))}),a.jsxs("span",{className:"text-sm text-gray-500",children:[c.length," repo(s)"]})]}),o&&a.jsxs("div",{className:"flex items-center gap-3 text-gray-600 dark:text-gray-400",role:"status","aria-live":"polite",children:[a.jsx("span",{className:"inline-block h-5 w-5 animate-spin rounded-full border-2 border-indigo-600 border-t-transparent","aria-hidden":"true"}),"Loading repositories..."]}),d&&a.jsx("p",{role:"alert",className:"rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900/50 dark:bg-red-950/30 dark:text-red-300",children:d}),!o&&!d&&i.length===0&&a.jsx("p",{className:"text-gray-600 dark:text-gray-400",children:"This user has no public repositories."}),!o&&!d&&c.length>0&&a.jsx("ul",{className:"grid gap-4 sm:grid-cols-2",children:c.map(e=>a.jsx("li",{children:a.jsxs("a",{href:e.html_url,target:"_blank",rel:"noreferrer",className:"block h-full rounded-2xl border border-gray-200 bg-gray-50 p-5 hover:border-indigo-500 dark:border-gray-800 dark:bg-gray-900/40",children:[a.jsxs("div",{className:"flex items-start justify-between gap-3",children:[a.jsx("h3",{className:"font-bold text-indigo-700 dark:text-indigo-300",children:e.name}),a.jsxs("span",{className:"shrink-0 text-sm text-gray-600 dark:text-gray-400",children:["★ ",e.stargazers_count]})]}),a.jsx("p",{className:"mt-2 text-sm text-gray-600 dark:text-gray-400",children:e.description||"No description."}),a.jsxs("div",{className:"mt-4 flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-500",children:[a.jsx("span",{children:e.language||"Unknown language"}),a.jsxs("span",{children:["Updated ",j(e.updated_at)]})]})]})},e.id))})]})}const E=`import { useEffect, useState } from "react";

const btn = "rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-60";
const inputCls = "w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-200 dark:border-gray-700 dark:bg-gray-900 dark:focus:ring-indigo-900";

function timeAgo(dateStr) {
  const days = Math.floor((Date.now() - new Date(dateStr)) / 86400000);
  if (days === 0) return "today";
  if (days === 1) return "1 day ago";
  if (days < 30) return \`\${days} days ago\`;
  const months = Math.floor(days / 30);
  return months === 1 ? "1 month ago" : \`\${months} months ago\`;
}

// Task 1 (challenge): GitHub repository explorer.
export default function RepoExplorer() {
  const [username, setUsername] = useState("facebook");
  const [query, setQuery] = useState("facebook");
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [language, setLanguage] = useState("All");

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      setLoading(true);
      setError("");
      setRepos([]);
      try {
        const res = await fetch(
          \`https://api.github.com/users/\${encodeURIComponent(query)}/repos?per_page=10&sort=updated\`,
          { signal: controller.signal, headers: { Accept: "application/vnd.github+json" } }
        );
        if (res.status === 404) throw new Error("User not found. Check the username and try again.");
        if (res.status === 403 || res.status === 429) throw new Error("GitHub rate limit reached. Please wait a moment and try again.");
        if (!res.ok) throw new Error(\`Request failed (\${res.status}).\`);
        const data = await res.json();
        setRepos(data);
      } catch (err) {
        if (err.name !== "AbortError") setError(err.message || "Something went wrong.");
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    load();
    return () => controller.abort(); // cancel old request when query changes
  }, [query]);

  function handleSubmit(e) {
    e.preventDefault();
    const name = username.trim();
    if (name) { setLanguage("All"); setQuery(name); }
  }

  const languages = ["All", ...new Set(repos.map((r) => r.language).filter(Boolean))];
  const shown = repos.filter((r) => language === "All" || r.language === language);

  return (
    <div className="space-y-5">
      <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row">
        <label className="sr-only" htmlFor="gh-user">GitHub username</label>
        <input id="gh-user" className={inputCls} value={username} onChange={(e) => setUsername(e.target.value)} placeholder="GitHub username (e.g. facebook)" />
        <button type="submit" className={btn} disabled={loading}>{loading ? "Loading..." : "Search"}</button>
      </form>

      {repos.length > 0 && (
        <div className="flex flex-wrap items-center gap-2">
          <label htmlFor="lang" className="text-sm font-semibold">Language:</label>
          <select id="lang" value={language} onChange={(e) => setLanguage(e.target.value)} className="rounded-lg border border-gray-300 px-3 py-2 text-sm dark:border-gray-700 dark:bg-gray-900">
            {languages.map((l) => <option key={l} value={l}>{l}</option>)}
          </select>
          <span className="text-sm text-gray-500">{shown.length} repo(s)</span>
        </div>
      )}

      {loading && (
        <div className="flex items-center gap-3 text-gray-600 dark:text-gray-400" role="status" aria-live="polite">
          <span className="inline-block h-5 w-5 animate-spin rounded-full border-2 border-indigo-600 border-t-transparent" aria-hidden="true"></span>
          Loading repositories...
        </div>
      )}

      {error && <p role="alert" className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900/50 dark:bg-red-950/30 dark:text-red-300">{error}</p>}

      {!loading && !error && repos.length === 0 && (
        <p className="text-gray-600 dark:text-gray-400">This user has no public repositories.</p>
      )}

      {!loading && !error && shown.length > 0 && (
        <ul className="grid gap-4 sm:grid-cols-2">
          {shown.map((repo) => (
            <li key={repo.id}>
              <a href={repo.html_url} target="_blank" rel="noreferrer" className="block h-full rounded-2xl border border-gray-200 bg-gray-50 p-5 hover:border-indigo-500 dark:border-gray-800 dark:bg-gray-900/40">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-bold text-indigo-700 dark:text-indigo-300">{repo.name}</h3>
                  <span className="shrink-0 text-sm text-gray-600 dark:text-gray-400">★ {repo.stargazers_count}</span>
                </div>
                <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">{repo.description || "No description."}</p>
                <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-500">
                  <span>{repo.language || "Unknown language"}</span>
                  <span>Updated {timeAgo(repo.updated_at)}</span>
                </div>
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
`;w(S,[{name:"RepoExplorer.jsx",code:E}]);
