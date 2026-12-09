import{a as s,j as t,m as x}from"./page-RyVL9ybp.js";function u(){const[a,d]=s.useState(null),[o,i]=s.useState(!0),[n,c]=s.useState(""),[l,p]=s.useState(1);return s.useEffect(()=>{const r=new AbortController;async function g(){i(!0),c("");try{const e=await fetch(`https://jsonplaceholder.typicode.com/posts/${l}`,{signal:r.signal});if(!e.ok)throw new Error(`Request failed: ${e.status}`);const m=await e.json();d(m)}catch(e){e.name!=="AbortError"&&(c(e.message),d(null))}finally{r.signal.aborted||i(!1)}}return g(),()=>r.abort()},[l]),t.jsxs("div",{className:"space-y-4",children:[t.jsxs("div",{className:"flex flex-wrap items-center gap-3",children:[t.jsx("label",{htmlFor:"post-id",className:"text-sm font-semibold",children:"Post ID:"}),t.jsx("input",{id:"post-id",type:"number",min:"1",max:"100",value:l,onChange:r=>p(r.target.value),className:"w-24 rounded-lg border border-gray-300 px-3 py-2 text-sm dark:border-gray-700 dark:bg-gray-900"}),t.jsx("span",{className:"text-sm text-gray-500",children:"(1–100, try 999 for an error)"})]}),t.jsxs("div",{className:"rounded-xl border border-gray-200 bg-gray-50 p-5 dark:border-gray-800 dark:bg-gray-900/40","aria-live":"polite",children:[o&&t.jsx("p",{className:"text-gray-600 dark:text-gray-400",children:"Loading post..."}),!o&&n&&t.jsxs("p",{className:"text-red-600 dark:text-red-400",children:["Error: ",n]}),!o&&!n&&a&&t.jsxs("article",{children:[t.jsxs("p",{className:"text-xs font-bold uppercase tracking-[0.08em] text-indigo-700 dark:text-indigo-300",children:["Post #",a.id]}),t.jsx("h3",{className:"mt-2 text-xl font-bold",children:a.title}),t.jsx("p",{className:"mt-3 text-gray-700 dark:text-gray-300",children:a.body})]})]})]})}const y=`import { useEffect, useState } from "react";

// Exercise 3: fetch a post on mount and show title / loading / error.
export default function PostDemo() {
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [postId, setPostId] = useState(1);

  useEffect(() => {
    const controller = new AbortController();

    async function loadPost() {
      setLoading(true);
      setError("");
      try {
        const res = await fetch(\`https://jsonplaceholder.typicode.com/posts/\${postId}\`, { signal: controller.signal });
        if (!res.ok) throw new Error(\`Request failed: \${res.status}\`); // fetch doesn't throw on 404
        const data = await res.json();
        setPost(data);
      } catch (err) {
        if (err.name !== "AbortError") { setError(err.message); setPost(null); }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    loadPost();
    return () => controller.abort();
  }, [postId]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <label htmlFor="post-id" className="text-sm font-semibold">Post ID:</label>
        <input id="post-id" type="number" min="1" max="100" value={postId} onChange={(e) => setPostId(e.target.value)} className="w-24 rounded-lg border border-gray-300 px-3 py-2 text-sm dark:border-gray-700 dark:bg-gray-900" />
        <span className="text-sm text-gray-500">(1–100, try 999 for an error)</span>
      </div>

      <div className="rounded-xl border border-gray-200 bg-gray-50 p-5 dark:border-gray-800 dark:bg-gray-900/40" aria-live="polite">
        {loading && <p className="text-gray-600 dark:text-gray-400">Loading post...</p>}
        {!loading && error && <p className="text-red-600 dark:text-red-400">Error: {error}</p>}
        {!loading && !error && post && (
          <article>
            <p className="text-xs font-bold uppercase tracking-[0.08em] text-indigo-700 dark:text-indigo-300">Post #{post.id}</p>
            <h3 className="mt-2 text-xl font-bold">{post.title}</h3>
            <p className="mt-3 text-gray-700 dark:text-gray-300">{post.body}</p>
          </article>
        )}
      </div>
    </div>
  );
}
`;x(u,[{name:"PostDemo.jsx",code:y}]);
