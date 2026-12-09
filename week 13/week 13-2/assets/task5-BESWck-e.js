import{j as e,M as s,R as o,a as t,N as r,O as d,m as l}from"./index-CBOucBAG.js";function i(){const a=({isActive:n})=>`px-3 py-2 rounded-lg text-sm font-semibold ${n?"bg-indigo-600 text-white":"text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"}`;return e.jsxs("div",{className:"overflow-hidden rounded-xl border border-gray-200 dark:border-gray-800",children:[e.jsxs("nav",{"aria-label":"Demo",className:"flex flex-wrap gap-2 border-b border-gray-200 bg-white p-3 dark:border-gray-800 dark:bg-[#1a1a22]",children:[e.jsx(r,{to:"/",end:!0,className:a,children:"Home"}),e.jsx(r,{to:"/courses",className:a,children:"Courses"}),e.jsx(r,{to:"/help",className:a,children:"Help"})]}),e.jsxs("div",{className:"bg-gray-50 p-5 dark:bg-gray-900/40",children:[e.jsx("p",{className:"mb-2 text-xs font-bold uppercase tracking-[0.08em] text-gray-500",children:"Rendered by <Outlet />"}),e.jsx(d,{})]}),e.jsx("footer",{className:"border-t border-gray-200 bg-white px-4 py-3 text-sm text-gray-600 dark:border-gray-800 dark:bg-[#1a1a22] dark:text-gray-400",children:"Shared footer (always here)"})]})}function c(){return e.jsx(s,{children:e.jsxs("div",{className:"space-y-4",children:[e.jsx(o,{children:e.jsxs(t,{element:e.jsx(i,{}),children:[e.jsx(t,{index:!0,element:e.jsx("p",{children:"Home content, drawn in the Outlet."})}),e.jsx(t,{path:"courses",element:e.jsx("p",{children:"Courses content, drawn in the same place."})}),e.jsx(t,{path:"help",element:e.jsx("p",{children:"Help content, drawn in the same place."})})]})}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:"The navbar and footer stay; only the middle area (the Outlet) changes when the route changes."})]})})}const u=`\uFEFFimport { MemoryRouter, Routes, Route, NavLink, Outlet } from "react-router-dom";

// Exercise 4: <Outlet /> renders the matched child route inside a shared layout.
function Layout() {
  const link = ({ isActive }) =>
    \`px-3 py-2 rounded-lg text-sm font-semibold \${isActive ? "bg-indigo-600 text-white" : "text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"}\`;
  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 dark:border-gray-800">
      <nav aria-label="Demo" className="flex flex-wrap gap-2 border-b border-gray-200 bg-white p-3 dark:border-gray-800 dark:bg-[#1a1a22]">
        <NavLink to="/" end className={link}>Home</NavLink>
        <NavLink to="/courses" className={link}>Courses</NavLink>
        <NavLink to="/help" className={link}>Help</NavLink>
      </nav>
      <div className="bg-gray-50 p-5 dark:bg-gray-900/40">
        <p className="mb-2 text-xs font-bold uppercase tracking-[0.08em] text-gray-500">Rendered by &lt;Outlet /&gt;</p>
        <Outlet />
      </div>
      <footer className="border-t border-gray-200 bg-white px-4 py-3 text-sm text-gray-600 dark:border-gray-800 dark:bg-[#1a1a22] dark:text-gray-400">Shared footer (always here)</footer>
    </div>
  );
}

export default function OutletLayout() {
  return (
    <MemoryRouter>
      <div className="space-y-4">
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<p>Home content, drawn in the Outlet.</p>} />
            <Route path="courses" element={<p>Courses content, drawn in the same place.</p>} />
            <Route path="help" element={<p>Help content, drawn in the same place.</p>} />
          </Route>
        </Routes>
        <p className="text-sm text-gray-600 dark:text-gray-400">The navbar and footer stay; only the middle area (the Outlet) changes when the route changes.</p>
      </div>
    </MemoryRouter>
  );
}\r
`;l(c,[{name:"OutletLayout.jsx",code:u}]);
