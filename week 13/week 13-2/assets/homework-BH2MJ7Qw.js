import{r as h,j as e,H as N,R as w,a as l,L as m,u as A,b as S,N as x,O as C,m as L}from"./index-CBOucBAG.js";const n={name:"Abdulazizbek",role:"Computer Engineering student & web developer",university:"Gachon University",studentId:"202537225",location:"Seongnam, South Korea",bio:"I build accessible, responsive websites with HTML, CSS, JavaScript and React. I like clean code, clear UI, and projects that work for everyone.",photo:"../../main container/self img.jpg",email:"202537225@gachon.ac.kr",stats:[{label:"Projects",value:"14+"},{label:"Exercises",value:"118+"},{label:"Weeks",value:"13"}]},u=[{id:"weather-dashboard",title:"Weather dashboard",tech:["React","API"],description:"Current weather from Open-Meteo for any city or coordinates, with loading/error states and geolocation.",highlights:["useEffect + AbortController","City geocoding + forecast API","Use my location button"]},{id:"shopping-cart",title:"Shopping cart",tech:["React"],description:"A React shopping cart with products, quantity controls and a total computed from state.",highlights:["Lifted state in ShoppingCart","Immutable updates with map/filter","Cart remembered with localStorage"]},{id:"profile-editor",title:"Student profile editor",tech:["React","Forms"],description:"A full controlled form with validation, photo preview, skill tags and a profile preview card.",highlights:["One handler for many fields","Live bio counter","File preview with cleanup"]},{id:"shelf-finder",title:"Shelf Finder",tech:["JavaScript","API"],description:"A book search app on the Open Library API with live search, filters and a reading list.",highlights:["Debounced search","Sort/filter","Saved reading list"]},{id:"travelai",title:"TravelAI",tech:["JavaScript","Team"],description:"A team AI travel planner that creates a trip plan for a chosen destination.",highlights:["Team project","API-driven UI","Deployed live site"]},{id:"accessibility-audit",title:"Accessibility audit",tech:["Accessibility"],description:"A Lighthouse audit of TravelAI with fixes for labels, contrast and heading structure.",highlights:["Lighthouse audit","WCAG fixes","Score improved to 100"]}],y={name:"",email:"",message:""},P=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;function I(){const[t,s]=h.useState(y),[o,i]=h.useState({}),[r,g]=h.useState(!1);function f(a){const{name:d,value:p}=a.target;s(c=>({...c,[d]:p})),i(c=>({...c,[d]:""})),g(!1)}function v(){const a={};return t.name.trim().length<2&&(a.name="Please enter your name."),P.test(t.email)||(a.email="Enter a valid email address."),t.message.trim().length<10&&(a.message="Message should be at least 10 characters."),a}function j(a){a.preventDefault();const d=v();if(Object.keys(d).length>0)return i(d);console.log("Contact form submitted:",t),g(!0),s(y)}const b=(a,d,p="text",c={})=>e.jsxs("div",{children:[e.jsx("label",{htmlFor:`pc-${a}`,className:"mb-1 block text-sm font-semibold",children:d}),p==="textarea"?e.jsx("textarea",{id:`pc-${a}`,name:a,value:t[a],onChange:f,rows:4,"aria-invalid":!!o[a],"aria-describedby":`pc-${a}-err`,className:`w-full rounded-lg border px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-200 dark:bg-gray-900 dark:focus:ring-indigo-900 ${o[a]?"border-red-500":"border-gray-300 dark:border-gray-700"}`,...c}):e.jsx("input",{id:`pc-${a}`,name:a,type:p,value:t[a],onChange:f,"aria-invalid":!!o[a],"aria-describedby":`pc-${a}-err`,className:`w-full rounded-lg border px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-200 dark:bg-gray-900 dark:focus:ring-indigo-900 ${o[a]?"border-red-500":"border-gray-300 dark:border-gray-700"}`,...c}),e.jsx("p",{id:`pc-${a}-err`,className:"min-h-[1.25rem] pt-1 text-sm text-red-600 dark:text-red-400",children:o[a]})]});return e.jsxs("form",{onSubmit:j,noValidate:!0,className:"space-y-2 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-[#1a1a22]",children:[b("name","Name","text",{autoComplete:"name"}),b("email","Email","email",{autoComplete:"email"}),b("message","Message","textarea"),e.jsx("button",{type:"submit",className:"rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700",children:"Send message"}),r&&e.jsx("p",{role:"status",className:"pt-2 text-sm font-semibold text-green-700 dark:text-green-400",children:"Thanks! Your message was logged to the console."})]})}function R(){const t=({isActive:s})=>`px-3 py-2 rounded-lg text-sm font-semibold transition ${s?"bg-indigo-600 text-white":"text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"}`;return e.jsxs("div",{className:"mx-auto max-w-5xl overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-gray-800 dark:bg-[#1a1a22]",children:[e.jsxs("header",{className:"flex flex-wrap items-center justify-between gap-4 border-b border-gray-200 px-5 py-4 dark:border-gray-800",children:[e.jsxs(m,{to:"/",className:"text-lg font-extrabold tracking-tight text-[#17161f] dark:text-[#ececf3]",children:[n.name,e.jsx("span",{className:"text-indigo-600 dark:text-indigo-300",children:"."})]}),e.jsxs("nav",{"aria-label":"Portfolio",className:"flex flex-wrap gap-2",children:[e.jsx(x,{to:"/",end:!0,className:t,children:"Home"}),e.jsx(x,{to:"/about",className:t,children:"About"}),e.jsx(x,{to:"/projects",className:t,children:"Projects"}),e.jsx(x,{to:"/contact",className:t,children:"Contact"})]})]}),e.jsx("main",{className:"p-5 sm:p-7",children:e.jsx(C,{})}),e.jsx("footer",{className:"border-t border-gray-200 px-5 py-4 text-sm text-gray-600 dark:border-gray-800 dark:text-gray-400",children:e.jsxs("span",{children:[n.name," · ",n.university]})})]})}function E(){return e.jsxs("div",{className:"grid gap-8 md:grid-cols-[minmax(0,1fr)_220px] md:items-center",children:[e.jsxs("div",{children:[e.jsx("p",{className:"mb-2 text-xs font-bold uppercase tracking-[0.08em] text-indigo-700 dark:text-indigo-300",children:n.role}),e.jsxs("h2",{className:"text-3xl font-extrabold tracking-tight sm:text-4xl",children:["Hi, I'm ",e.jsx("span",{className:"text-indigo-600 dark:text-indigo-300",children:n.name}),"."]}),e.jsx("p",{className:"mt-4 max-w-2xl text-gray-600 dark:text-gray-400",children:n.bio}),e.jsxs("div",{className:"mt-6 flex flex-wrap gap-3",children:[e.jsx(m,{to:"/projects",className:"rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700",children:"See my projects"}),e.jsx(m,{to:"/contact",className:"rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold hover:border-indigo-500 dark:border-gray-700",children:"Contact me"})]}),e.jsx("dl",{className:"mt-8 grid grid-cols-3 gap-4 max-w-sm",children:n.stats.map(t=>e.jsxs("div",{children:[e.jsx("dt",{className:"text-2xl font-extrabold",children:t.value}),e.jsx("dd",{className:"text-sm text-gray-600 dark:text-gray-400",children:t.label})]},t.label))})]}),e.jsx("div",{className:"mx-auto w-full max-w-[220px]",children:e.jsx("img",{src:n.photo,alt:`${n.name} portrait`,className:"aspect-[4/5] w-full rounded-2xl object-cover object-center"})})]})}function F(){return e.jsxs("div",{className:"grid gap-6 md:grid-cols-2",children:[e.jsxs("div",{children:[e.jsx("p",{className:"mb-2 text-xs font-bold uppercase tracking-[0.08em] text-indigo-700 dark:text-indigo-300",children:"About"}),e.jsx("h2",{className:"text-2xl font-bold",children:"About me"}),e.jsx("p",{className:"mt-3 text-gray-600 dark:text-gray-400",children:n.bio}),e.jsx("p",{className:"mt-3 text-gray-600 dark:text-gray-400",children:"This portfolio is built as a React Router single-page app: the navigation changes the route without reloading the page."})]}),e.jsx("dl",{className:"rounded-2xl border border-gray-200 bg-gray-50 p-5 dark:border-gray-800 dark:bg-gray-900/40",children:[["Name",n.name],["Major","Computer Engineering"],["University",n.university],["Student ID",n.studentId],["Location",n.location],["Email",n.email]].map(([t,s])=>e.jsxs("div",{className:"flex justify-between gap-4 border-b border-gray-200 py-2 last:border-0 dark:border-gray-800",children:[e.jsx("dt",{className:"text-sm text-gray-500",children:t}),e.jsx("dd",{className:"text-sm font-semibold",children:s})]},t))})]})}function $(){const[t,s]=h.useState("All"),o=["All",...new Set(u.flatMap(r=>r.tech))],i=u.filter(r=>t==="All"||r.tech.includes(t));return e.jsxs("div",{children:[e.jsx("p",{className:"mb-2 text-xs font-bold uppercase tracking-[0.08em] text-indigo-700 dark:text-indigo-300",children:"Projects"}),e.jsx("h2",{className:"text-2xl font-bold",children:"My projects"}),e.jsx("p",{className:"mt-2 text-gray-600 dark:text-gray-400",children:"Filter by tech and open a project for details."}),e.jsx("div",{className:"mt-4 flex flex-wrap gap-2","aria-label":"Filter projects",children:o.map(r=>e.jsx("button",{type:"button",onClick:()=>s(r),"aria-pressed":t===r,className:`rounded-full border px-3 py-1.5 text-sm font-semibold ${t===r?"border-indigo-600 bg-indigo-600 text-white":"border-gray-300 text-gray-700 hover:border-indigo-500 dark:border-gray-700 dark:text-gray-300"}`,children:r},r))}),e.jsx("ul",{className:"mt-6 grid gap-4 sm:grid-cols-2",children:i.map(r=>e.jsx("li",{children:e.jsxs(m,{to:`/projects/${r.id}`,className:"block h-full rounded-2xl border border-gray-200 bg-gray-50 p-5 hover:border-indigo-500 dark:border-gray-800 dark:bg-gray-900/40",children:[e.jsx("div",{className:"flex flex-wrap gap-2",children:r.tech.map(g=>e.jsx("span",{className:"rounded-md bg-indigo-50 px-2 py-0.5 text-xs font-semibold text-indigo-700 dark:bg-indigo-950/40 dark:text-indigo-300",children:g},g))}),e.jsx("h3",{className:"mt-3 text-lg font-bold",children:r.title}),e.jsx("p",{className:"mt-2 text-sm text-gray-600 dark:text-gray-400",children:r.description}),e.jsx("span",{className:"mt-4 inline-block text-sm font-semibold text-indigo-700 dark:text-indigo-300",children:"View details →"})]})},r.id))})]})}function M(){const{id:t}=A(),s=S(),o=u.find(i=>i.id===t);return o?e.jsxs("div",{children:[e.jsx("button",{type:"button",onClick:()=>s(-1),className:"mb-4 text-sm font-semibold text-indigo-700 hover:underline dark:text-indigo-300",children:"← Back"}),e.jsx("p",{className:"mb-2 text-xs font-bold uppercase tracking-[0.08em] text-indigo-700 dark:text-indigo-300",children:"Project"}),e.jsx("h2",{className:"text-2xl font-bold",children:o.title}),e.jsx("div",{className:"mt-3 flex flex-wrap gap-2",children:o.tech.map(i=>e.jsx("span",{className:"rounded-md bg-indigo-50 px-2 py-0.5 text-xs font-semibold text-indigo-700 dark:bg-indigo-950/40 dark:text-indigo-300",children:i},i))}),e.jsx("p",{className:"mt-4 text-gray-600 dark:text-gray-400",children:o.description}),e.jsx("h3",{className:"mt-6 font-bold",children:"Highlights"}),e.jsx("ul",{className:"mt-2 list-disc space-y-1 pl-5 text-gray-700 dark:text-gray-300",children:o.highlights.map(i=>e.jsx("li",{children:i},i))}),e.jsx(m,{to:"/projects",className:"mt-6 inline-block rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold hover:border-indigo-500 dark:border-gray-700",children:"All projects"})]}):e.jsx(k,{})}function T(){return e.jsxs("div",{className:"grid gap-6 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]",children:[e.jsxs("div",{children:[e.jsx("p",{className:"mb-2 text-xs font-bold uppercase tracking-[0.08em] text-indigo-700 dark:text-indigo-300",children:"Contact"}),e.jsx("h2",{className:"text-2xl font-bold",children:"Let's connect"}),e.jsx("p",{className:"mt-3 text-gray-600 dark:text-gray-400",children:"Send me a message with this controlled React form. On submit it validates the fields and logs the object to the console."}),e.jsxs("p",{className:"mt-4 text-sm text-gray-600 dark:text-gray-400",children:["You can also email me at ",e.jsx("a",{className:"text-indigo-700 hover:underline dark:text-indigo-300",href:`mailto:${n.email}`,children:n.email}),"."]})]}),e.jsx(I,{})]})}function k(){return e.jsxs("div",{children:[e.jsx("h2",{className:"text-2xl font-bold",children:"404: page not found"}),e.jsx("p",{className:"mt-2 text-gray-600 dark:text-gray-400",children:"That route doesn't exist in this portfolio."}),e.jsx(m,{to:"/",className:"mt-4 inline-block text-indigo-700 hover:underline dark:text-indigo-300",children:"Back to home"})]})}function H(){return e.jsx(N,{children:e.jsx(w,{children:e.jsxs(l,{element:e.jsx(R,{}),children:[e.jsx(l,{index:!0,element:e.jsx(E,{})}),e.jsx(l,{path:"about",element:e.jsx(F,{})}),e.jsx(l,{path:"projects",element:e.jsx($,{})}),e.jsx(l,{path:"projects/:id",element:e.jsx(M,{})}),e.jsx(l,{path:"contact",element:e.jsx(T,{})}),e.jsx(l,{path:"*",element:e.jsx(k,{})})]})})})}const O=`\uFEFFimport { useState } from "react";
import { HashRouter, Routes, Route, NavLink, Link, Outlet, useParams, useNavigate } from "react-router-dom";
import { profile, projects } from "./portfolioData.js";
import PortfolioContact from "./PortfolioContact.jsx";

function Layout() {
  const link = ({ isActive }) =>
    \`px-3 py-2 rounded-lg text-sm font-semibold transition \${isActive ? "bg-indigo-600 text-white" : "text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"}\`;
  return (
    <div className="mx-auto max-w-5xl overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-gray-800 dark:bg-[#1a1a22]">
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-200 px-5 py-4 dark:border-gray-800">
        <Link to="/" className="text-lg font-extrabold tracking-tight text-[#17161f] dark:text-[#ececf3]">{profile.name}<span className="text-indigo-600 dark:text-indigo-300">.</span></Link>
        <nav aria-label="Portfolio" className="flex flex-wrap gap-2">
          <NavLink to="/" end className={link}>Home</NavLink>
          <NavLink to="/about" className={link}>About</NavLink>
          <NavLink to="/projects" className={link}>Projects</NavLink>
          <NavLink to="/contact" className={link}>Contact</NavLink>
        </nav>
      </header>
      <main className="p-5 sm:p-7">
        <Outlet />
      </main>
      <footer className="border-t border-gray-200 px-5 py-4 text-sm text-gray-600 dark:border-gray-800 dark:text-gray-400">
        <span>{profile.name} · {profile.university}</span>
      </footer>
    </div>
  );
}

function Home() {
  return (
    <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_220px] md:items-center">
      <div>
        <p className="mb-2 text-xs font-bold uppercase tracking-[0.08em] text-indigo-700 dark:text-indigo-300">{profile.role}</p>
        <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Hi, I&apos;m <span className="text-indigo-600 dark:text-indigo-300">{profile.name}</span>.</h2>
        <p className="mt-4 max-w-2xl text-gray-600 dark:text-gray-400">{profile.bio}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link to="/projects" className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700">See my projects</Link>
          <Link to="/contact" className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold hover:border-indigo-500 dark:border-gray-700">Contact me</Link>
        </div>
        <dl className="mt-8 grid grid-cols-3 gap-4 max-w-sm">
          {profile.stats.map((s) => (
            <div key={s.label}><dt className="text-2xl font-extrabold">{s.value}</dt><dd className="text-sm text-gray-600 dark:text-gray-400">{s.label}</dd></div>
          ))}
        </dl>
      </div>
      <div className="mx-auto w-full max-w-[220px]">
        <img src={profile.photo} alt={\`\${profile.name} portrait\`} className="aspect-[4/5] w-full rounded-2xl object-cover object-center" />
      </div>
    </div>
  );
}

function About() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div>
        <p className="mb-2 text-xs font-bold uppercase tracking-[0.08em] text-indigo-700 dark:text-indigo-300">About</p>
        <h2 className="text-2xl font-bold">About me</h2>
        <p className="mt-3 text-gray-600 dark:text-gray-400">{profile.bio}</p>
        <p className="mt-3 text-gray-600 dark:text-gray-400">This portfolio is built as a React Router single-page app: the navigation changes the route without reloading the page.</p>
      </div>
      <dl className="rounded-2xl border border-gray-200 bg-gray-50 p-5 dark:border-gray-800 dark:bg-gray-900/40">
        {[ ["Name", profile.name], ["Major", "Computer Engineering"], ["University", profile.university], ["Student ID", profile.studentId], ["Location", profile.location], ["Email", profile.email] ].map(([dt, dd]) => (
          <div key={dt} className="flex justify-between gap-4 border-b border-gray-200 py-2 last:border-0 dark:border-gray-800">
            <dt className="text-sm text-gray-500">{dt}</dt><dd className="text-sm font-semibold">{dd}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function Projects() {
  const [filter, setFilter] = useState("All");
  const techs = ["All", ...new Set(projects.flatMap((p) => p.tech))];
  const shown = projects.filter((p) => filter === "All" || p.tech.includes(filter));
  return (
    <div>
      <p className="mb-2 text-xs font-bold uppercase tracking-[0.08em] text-indigo-700 dark:text-indigo-300">Projects</p>
      <h2 className="text-2xl font-bold">My projects</h2>
      <p className="mt-2 text-gray-600 dark:text-gray-400">Filter by tech and open a project for details.</p>
      <div className="mt-4 flex flex-wrap gap-2" aria-label="Filter projects">
        {techs.map((t) => (
          <button key={t} type="button" onClick={() => setFilter(t)} aria-pressed={filter === t}
            className={\`rounded-full border px-3 py-1.5 text-sm font-semibold \${filter === t ? "border-indigo-600 bg-indigo-600 text-white" : "border-gray-300 text-gray-700 hover:border-indigo-500 dark:border-gray-700 dark:text-gray-300"}\`}>
            {t}
          </button>
        ))}
      </div>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2">
        {shown.map((p) => (
          <li key={p.id}>
            <Link to={\`/projects/\${p.id}\`} className="block h-full rounded-2xl border border-gray-200 bg-gray-50 p-5 hover:border-indigo-500 dark:border-gray-800 dark:bg-gray-900/40">
              <div className="flex flex-wrap gap-2">
                {p.tech.map((t) => <span key={t} className="rounded-md bg-indigo-50 px-2 py-0.5 text-xs font-semibold text-indigo-700 dark:bg-indigo-950/40 dark:text-indigo-300">{t}</span>)}
              </div>
              <h3 className="mt-3 text-lg font-bold">{p.title}</h3>
              <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">{p.description}</p>
              <span className="mt-4 inline-block text-sm font-semibold text-indigo-700 dark:text-indigo-300">View details &rarr;</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ProjectDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const project = projects.find((p) => p.id === id);
  if (!project) return <NotFound />;
  return (
    <div>
      <button type="button" onClick={() => navigate(-1)} className="mb-4 text-sm font-semibold text-indigo-700 hover:underline dark:text-indigo-300">← Back</button>
      <p className="mb-2 text-xs font-bold uppercase tracking-[0.08em] text-indigo-700 dark:text-indigo-300">Project</p>
      <h2 className="text-2xl font-bold">{project.title}</h2>
      <div className="mt-3 flex flex-wrap gap-2">
        {project.tech.map((t) => <span key={t} className="rounded-md bg-indigo-50 px-2 py-0.5 text-xs font-semibold text-indigo-700 dark:bg-indigo-950/40 dark:text-indigo-300">{t}</span>)}
      </div>
      <p className="mt-4 text-gray-600 dark:text-gray-400">{project.description}</p>
      <h3 className="mt-6 font-bold">Highlights</h3>
      <ul className="mt-2 list-disc space-y-1 pl-5 text-gray-700 dark:text-gray-300">
        {project.highlights.map((h) => <li key={h}>{h}</li>)}
      </ul>
      <Link to="/projects" className="mt-6 inline-block rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold hover:border-indigo-500 dark:border-gray-700">All projects</Link>
    </div>
  );
}

function Contact() {
  return (
    <div className="grid gap-6 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
      <div>
        <p className="mb-2 text-xs font-bold uppercase tracking-[0.08em] text-indigo-700 dark:text-indigo-300">Contact</p>
        <h2 className="text-2xl font-bold">Let&apos;s connect</h2>
        <p className="mt-3 text-gray-600 dark:text-gray-400">Send me a message with this controlled React form. On submit it validates the fields and logs the object to the console.</p>
        <p className="mt-4 text-sm text-gray-600 dark:text-gray-400">You can also email me at <a className="text-indigo-700 hover:underline dark:text-indigo-300" href={\`mailto:\${profile.email}\`}>{profile.email}</a>.</p>
      </div>
      <PortfolioContact />
    </div>
  );
}

function NotFound() {
  return (
    <div>
      <h2 className="text-2xl font-bold">404: page not found</h2>
      <p className="mt-2 text-gray-600 dark:text-gray-400">That route doesn&apos;t exist in this portfolio.</p>
      <Link to="/" className="mt-4 inline-block text-indigo-700 hover:underline dark:text-indigo-300">Back to home</Link>
    </div>
  );
}

export default function PortfolioApp() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="projects" element={<Projects />} />
          <Route path="projects/:id" element={<ProjectDetail />} />
          <Route path="contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}\r
`,D=`\uFEFFexport const profile = {
  name: "Abdulazizbek",
  role: "Computer Engineering student & web developer",
  university: "Gachon University",
  studentId: "202537225",
  location: "Seongnam, South Korea",
  bio: "I build accessible, responsive websites with HTML, CSS, JavaScript and React. I like clean code, clear UI, and projects that work for everyone.",
  photo: "../../main container/self img.jpg",
  github: "https://github.com/bahriddinoff01",
  email: "202537225@gachon.ac.kr",
  stats: [
    { label: "Projects", value: "14+" },
    { label: "Exercises", value: "118+" },
    { label: "Weeks", value: "13" },
  ],
};

export const projects = [
  { id: "weather-dashboard", title: "Weather dashboard", tech: ["React", "API"], description: "Current weather from Open-Meteo for any city or coordinates, with loading/error states and geolocation.", highlights: ["useEffect + AbortController", "City geocoding + forecast API", "Use my location button"] },
  { id: "shopping-cart", title: "Shopping cart", tech: ["React"], description: "A React shopping cart with products, quantity controls and a total computed from state.", highlights: ["Lifted state in ShoppingCart", "Immutable updates with map/filter", "Cart remembered with localStorage"] },
  { id: "profile-editor", title: "Student profile editor", tech: ["React", "Forms"], description: "A full controlled form with validation, photo preview, skill tags and a profile preview card.", highlights: ["One handler for many fields", "Live bio counter", "File preview with cleanup"] },
  { id: "shelf-finder", title: "Shelf Finder", tech: ["JavaScript", "API"], description: "A book search app on the Open Library API with live search, filters and a reading list.", highlights: ["Debounced search", "Sort/filter", "Saved reading list"] },
  { id: "travelai", title: "TravelAI", tech: ["JavaScript", "Team"], description: "A team AI travel planner that creates a trip plan for a chosen destination.", highlights: ["Team project", "API-driven UI", "Deployed live site"] },
  { id: "accessibility-audit", title: "Accessibility audit", tech: ["Accessibility"], description: "A Lighthouse audit of TravelAI with fixes for labels, contrast and heading structure.", highlights: ["Lighthouse audit", "WCAG fixes", "Score improved to 100"] },
];\r
`,U=`\uFEFFimport { useState } from "react";

// Controlled contact form (logs to console on submit).
const EMPTY = { name: "", email: "", message: "" };
const EMAIL = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;

export default function PortfolioContact() {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
    setSent(false);
  }

  function validate() {
    const errs = {};
    if (form.name.trim().length < 2) errs.name = "Please enter your name.";
    if (!EMAIL.test(form.email)) errs.email = "Enter a valid email address.";
    if (form.message.trim().length < 10) errs.message = "Message should be at least 10 characters.";
    return errs;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) return setErrors(errs);
    console.log("Contact form submitted:", form); // required by the assignment
    setSent(true);
    setForm(EMPTY);
  }

  const field = (name, label, type = "text", props = {}) => (
    <div>
      <label htmlFor={\`pc-\${name}\`} className="mb-1 block text-sm font-semibold">{label}</label>
      {type === "textarea" ? (
        <textarea id={\`pc-\${name}\`} name={name} value={form[name]} onChange={handleChange} rows={4}
          aria-invalid={!!errors[name]} aria-describedby={\`pc-\${name}-err\`}
          className={\`w-full rounded-lg border px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-200 dark:bg-gray-900 dark:focus:ring-indigo-900 \${errors[name] ? "border-red-500" : "border-gray-300 dark:border-gray-700"}\`} {...props} />
      ) : (
        <input id={\`pc-\${name}\`} name={name} type={type} value={form[name]} onChange={handleChange}
          aria-invalid={!!errors[name]} aria-describedby={\`pc-\${name}-err\`}
          className={\`w-full rounded-lg border px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-200 dark:bg-gray-900 dark:focus:ring-indigo-900 \${errors[name] ? "border-red-500" : "border-gray-300 dark:border-gray-700"}\`} {...props} />
      )}
      <p id={\`pc-\${name}-err\`} className="min-h-[1.25rem] pt-1 text-sm text-red-600 dark:text-red-400">{errors[name]}</p>
    </div>
  );

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-2 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-[#1a1a22]">
      {field("name", "Name", "text", { autoComplete: "name" })}
      {field("email", "Email", "email", { autoComplete: "email" })}
      {field("message", "Message", "textarea")}
      <button type="submit" className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700">Send message</button>
      {sent && <p role="status" className="pt-2 text-sm font-semibold text-green-700 dark:text-green-400">Thanks! Your message was logged to the console.</p>}
    </form>
  );
}\r
`;L(H,[{name:"PortfolioApp.jsx",code:O},{name:"data.js",code:D},{name:"Contact.jsx",code:U}]);
