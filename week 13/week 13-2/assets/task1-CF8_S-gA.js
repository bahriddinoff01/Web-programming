import{j as e,H as l,R as c,a as r,L as a,u,N as n,O as m,m as x}from"./index-CBOucBAG.js";const o=[{id:1,title:"Web Programming",instructor:"Prof. Kim",credits:3,about:"HTML, CSS, JavaScript and React, with weekly hands-on projects."},{id:2,title:"Data Structures",instructor:"Prof. Lee",credits:3,about:"Arrays, lists, trees, graphs and the algorithms that use them."},{id:3,title:"Database Systems",instructor:"Prof. Park",credits:3,about:"Relational design, SQL, and how data is stored and queried."},{id:4,title:"Operating Systems",instructor:"Prof. Choi",credits:3,about:"Processes, memory, file systems and how software talks to hardware."},{id:5,title:"Computer Networks",instructor:"Prof. Jung",credits:3,about:"How computers communicate, from local networks to the internet."}];function g(){const t=({isActive:s})=>`px-3 py-2 rounded-lg text-sm font-semibold ${s?"bg-indigo-600 text-white":"text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"}`;return e.jsxs("div",{className:"mx-auto max-w-3xl rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-gray-800 dark:bg-[#1a1a22]",children:[e.jsxs("nav",{"aria-label":"Catalog",className:"flex flex-wrap gap-2 border-b border-gray-200 p-4 dark:border-gray-800",children:[e.jsx(n,{to:"/",end:!0,className:t,children:"Home"}),e.jsx(n,{to:"/courses",className:t,children:"Courses"}),e.jsx(n,{to:"/about",className:t,children:"About"})]}),e.jsx("div",{className:"p-5 sm:p-6",children:e.jsx(m,{})})]})}function h(){return e.jsxs("div",{children:[e.jsx("h2",{className:"text-2xl font-bold",children:"Welcome to the course catalog"}),e.jsx("p",{className:"mt-2 text-gray-600 dark:text-gray-400",children:"Browse this semester's courses or read about the catalog."}),e.jsxs("div",{className:"mt-4 flex gap-3",children:[e.jsx(a,{className:"rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700",to:"/courses",children:"See the courses"}),e.jsx(a,{className:"rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold hover:border-indigo-500 dark:border-gray-700",to:"/about",children:"About"})]})]})}function b(){return e.jsxs("div",{children:[e.jsx("h2",{className:"text-2xl font-bold",children:"Courses"}),e.jsx("ul",{className:"mt-4 divide-y divide-gray-200 dark:divide-gray-800",children:o.map(t=>e.jsxs("li",{className:"py-3",children:[e.jsx(a,{to:`/courses/${t.id}`,className:"font-semibold text-indigo-700 hover:underline dark:text-indigo-300",children:t.title}),e.jsxs("span",{className:"text-gray-600 dark:text-gray-400",children:[" · ",t.instructor," · ",t.credits," credits"]})]},t.id))})]})}function p(){const{id:t}=u(),s=o.find(d=>d.id===Number(t));return s?e.jsxs("div",{children:[e.jsxs("p",{className:"text-sm text-gray-500",children:["Course ",s.id]}),e.jsx("h2",{className:"mt-1 text-2xl font-bold",children:s.title}),e.jsxs("dl",{className:"mt-4 grid gap-2 text-gray-700 dark:text-gray-300",children:[e.jsxs("div",{children:[e.jsx("dt",{className:"inline font-semibold",children:"Instructor: "}),e.jsx("dd",{className:"inline",children:s.instructor})]}),e.jsxs("div",{children:[e.jsx("dt",{className:"inline font-semibold",children:"Credits: "}),e.jsx("dd",{className:"inline",children:s.credits})]})]}),e.jsx("p",{className:"mt-4 text-gray-600 dark:text-gray-400",children:s.about}),e.jsx(a,{to:"/courses",className:"mt-6 inline-block text-indigo-700 hover:underline dark:text-indigo-300",children:"← All courses"})]}):e.jsx(i,{})}function y(){return e.jsxs("div",{children:[e.jsx("h2",{className:"text-2xl font-bold",children:"About"}),e.jsx("p",{className:"mt-2 text-gray-600 dark:text-gray-400",children:"A small React Router practice app: five routes sharing one navigation bar, built with React Router v6."})]})}function i(){return e.jsxs("div",{children:[e.jsx("h2",{className:"text-2xl font-bold",children:"404: page not found"}),e.jsx("p",{className:"mt-2 text-gray-600 dark:text-gray-400",children:"The page you asked for doesn't exist."}),e.jsx(a,{to:"/",className:"mt-4 inline-block text-indigo-700 hover:underline dark:text-indigo-300",children:"Back to home"})]})}function k(){return e.jsx(l,{children:e.jsx(c,{children:e.jsxs(r,{element:e.jsx(g,{}),children:[e.jsx(r,{index:!0,element:e.jsx(h,{})}),e.jsx(r,{path:"courses",element:e.jsx(b,{})}),e.jsx(r,{path:"courses/:id",element:e.jsx(p,{})}),e.jsx(r,{path:"about",element:e.jsx(y,{})}),e.jsx(r,{path:"*",element:e.jsx(i,{})})]})})})}const N=`\uFEFFimport { HashRouter, Routes, Route, NavLink, Link, Outlet, useParams } from "react-router-dom";
import { courses } from "./courses.js";

function Layout() {
  const link = ({ isActive }) =>
    \`px-3 py-2 rounded-lg text-sm font-semibold \${isActive ? "bg-indigo-600 text-white" : "text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"}\`;
  return (
    <div className="mx-auto max-w-3xl rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-gray-800 dark:bg-[#1a1a22]">
      <nav aria-label="Catalog" className="flex flex-wrap gap-2 border-b border-gray-200 p-4 dark:border-gray-800">
        <NavLink to="/" end className={link}>Home</NavLink>
        <NavLink to="/courses" className={link}>Courses</NavLink>
        <NavLink to="/about" className={link}>About</NavLink>
      </nav>
      <div className="p-5 sm:p-6">
        <Outlet />
      </div>
    </div>
  );
}

function Home() {
  return (
    <div>
      <h2 className="text-2xl font-bold">Welcome to the course catalog</h2>
      <p className="mt-2 text-gray-600 dark:text-gray-400">Browse this semester&apos;s courses or read about the catalog.</p>
      <div className="mt-4 flex gap-3">
        <Link className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700" to="/courses">See the courses</Link>
        <Link className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold hover:border-indigo-500 dark:border-gray-700" to="/about">About</Link>
      </div>
    </div>
  );
}

function Courses() {
  return (
    <div>
      <h2 className="text-2xl font-bold">Courses</h2>
      <ul className="mt-4 divide-y divide-gray-200 dark:divide-gray-800">
        {courses.map((c) => (
          <li key={c.id} className="py-3">
            <Link to={\`/courses/\${c.id}\`} className="font-semibold text-indigo-700 hover:underline dark:text-indigo-300">{c.title}</Link>
            <span className="text-gray-600 dark:text-gray-400"> · {c.instructor} · {c.credits} credits</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function CourseDetail() {
  const { id } = useParams();
  const course = courses.find((c) => c.id === Number(id));
  if (!course) return <NotFound />;
  return (
    <div>
      <p className="text-sm text-gray-500">Course {course.id}</p>
      <h2 className="mt-1 text-2xl font-bold">{course.title}</h2>
      <dl className="mt-4 grid gap-2 text-gray-700 dark:text-gray-300">
        <div><dt className="inline font-semibold">Instructor: </dt><dd className="inline">{course.instructor}</dd></div>
        <div><dt className="inline font-semibold">Credits: </dt><dd className="inline">{course.credits}</dd></div>
      </dl>
      <p className="mt-4 text-gray-600 dark:text-gray-400">{course.about}</p>
      <Link to="/courses" className="mt-6 inline-block text-indigo-700 hover:underline dark:text-indigo-300">← All courses</Link>
    </div>
  );
}

function About() {
  return (
    <div>
      <h2 className="text-2xl font-bold">About</h2>
      <p className="mt-2 text-gray-600 dark:text-gray-400">A small React Router practice app: five routes sharing one navigation bar, built with React Router v6.</p>
    </div>
  );
}

function NotFound() {
  return (
    <div>
      <h2 className="text-2xl font-bold">404: page not found</h2>
      <p className="mt-2 text-gray-600 dark:text-gray-400">The page you asked for doesn&apos;t exist.</p>
      <Link to="/" className="mt-4 inline-block text-indigo-700 hover:underline dark:text-indigo-300">Back to home</Link>
    </div>
  );
}

export default function CatalogApp() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="courses" element={<Courses />} />
          <Route path="courses/:id" element={<CourseDetail />} />
          <Route path="about" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}\r
`,f=`\uFEFFexport const courses = [
  { id: 1, title: "Web Programming", instructor: "Prof. Kim", credits: 3, about: "HTML, CSS, JavaScript and React, with weekly hands-on projects." },
  { id: 2, title: "Data Structures", instructor: "Prof. Lee", credits: 3, about: "Arrays, lists, trees, graphs and the algorithms that use them." },
  { id: 3, title: "Database Systems", instructor: "Prof. Park", credits: 3, about: "Relational design, SQL, and how data is stored and queried." },
  { id: 4, title: "Operating Systems", instructor: "Prof. Choi", credits: 3, about: "Processes, memory, file systems and how software talks to hardware." },
  { id: 5, title: "Computer Networks", instructor: "Prof. Jung", credits: 3, about: "How computers communicate, from local networks to the internet." },
];\r
`;x(k,[{name:"CatalogApp.jsx",code:N},{name:"courses.js",code:f}]);
