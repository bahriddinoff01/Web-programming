import{j as e,M as s,L as o,R as d,a as t,u as n,m as i}from"./index-CBOucBAG.js";function c(){const{productId:r,reviewId:a}=n();return e.jsxs("div",{className:"space-y-2",children:[e.jsxs("h3",{className:"text-lg font-bold",children:["Review ",a," for product ",r]}),e.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:[e.jsx("code",{className:"rounded bg-gray-100 px-1.5 py-0.5 font-mono text-[0.9em] dark:bg-gray-800",children:"typeof productId"})," is ",e.jsx("strong",{children:typeof r})," (a string), so convert before math:",e.jsxs("code",{className:"ml-2 rounded bg-gray-100 px-1.5 py-0.5 font-mono text-[0.9em] dark:bg-gray-800",children:["Number(productId) + 1 = ",Number(r)+1]})]})]})}function m(){return e.jsx(s,{initialEntries:["/products/42/reviews/7"],children:e.jsxs("div",{className:"space-y-4",children:[e.jsxs("nav",{className:"flex flex-wrap gap-2","aria-label":"Demo links",children:[e.jsx(o,{to:"/products/42/reviews/7",className:"rounded-lg border border-gray-300 px-3 py-2 text-sm font-semibold hover:border-indigo-500 dark:border-gray-700",children:"Product 42, review 7"}),e.jsx(o,{to:"/products/5/reviews/118",className:"rounded-lg border border-gray-300 px-3 py-2 text-sm font-semibold hover:border-indigo-500 dark:border-gray-700",children:"Product 5, review 118"})]}),e.jsx("div",{className:"rounded-xl border border-gray-200 bg-gray-50 p-4 dark:border-gray-800 dark:bg-gray-900/40",children:e.jsx(d,{children:e.jsx(t,{path:"/products/:productId/reviews/:reviewId",element:e.jsx(c,{})})})}),e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:["Both values come from ",e.jsx("code",{className:"rounded bg-gray-100 px-1.5 py-0.5 font-mono text-[0.9em] dark:bg-gray-800",children:"useParams()"})," as strings."]})]})})}const l=`\uFEFFimport { MemoryRouter, Routes, Route, Link, useParams } from "react-router-dom";

// Exercise 2: read both params from /products/:productId/reviews/:reviewId
function ReviewDetail() {
  const { productId, reviewId } = useParams(); // both are strings
  return (
    <div className="space-y-2">
      <h3 className="text-lg font-bold">Review {reviewId} for product {productId}</h3>
      <p className="text-gray-700 dark:text-gray-300">
        <code className="rounded bg-gray-100 px-1.5 py-0.5 font-mono text-[0.9em] dark:bg-gray-800">typeof productId</code> is <strong>{typeof productId}</strong> (a string), so convert before math:
        <code className="ml-2 rounded bg-gray-100 px-1.5 py-0.5 font-mono text-[0.9em] dark:bg-gray-800">Number(productId) + 1 = {Number(productId) + 1}</code>
      </p>
    </div>
  );
}

export default function ReviewParams() {
  return (
    <MemoryRouter initialEntries={["/products/42/reviews/7"]}>
      <div className="space-y-4">
        <nav className="flex flex-wrap gap-2" aria-label="Demo links">
          <Link to="/products/42/reviews/7" className="rounded-lg border border-gray-300 px-3 py-2 text-sm font-semibold hover:border-indigo-500 dark:border-gray-700">Product 42, review 7</Link>
          <Link to="/products/5/reviews/118" className="rounded-lg border border-gray-300 px-3 py-2 text-sm font-semibold hover:border-indigo-500 dark:border-gray-700">Product 5, review 118</Link>
        </nav>
        <div className="rounded-xl border border-gray-200 bg-gray-50 p-4 dark:border-gray-800 dark:bg-gray-900/40">
          <Routes>
            <Route path="/products/:productId/reviews/:reviewId" element={<ReviewDetail />} />
          </Routes>
        </div>
        <p className="text-sm text-gray-600 dark:text-gray-400">Both values come from <code className="rounded bg-gray-100 px-1.5 py-0.5 font-mono text-[0.9em] dark:bg-gray-800">useParams()</code> as strings.</p>
      </div>
    </MemoryRouter>
  );
}\r
`;i(m,[{name:"ReviewParams.jsx",code:l}]);
