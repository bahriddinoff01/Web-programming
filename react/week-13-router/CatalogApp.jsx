import { HashRouter, Routes, Route, NavLink, Link, Outlet, useParams } from "react-router-dom";
import { courses } from "./courses.js";

function Layout() {
  const link = ({ isActive }) =>
    `px-3 py-2 rounded-lg text-sm font-semibold ${isActive ? "bg-indigo-600 text-white" : "text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"}`;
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
            <Link to={`/courses/${c.id}`} className="font-semibold text-indigo-700 hover:underline dark:text-indigo-300">{c.title}</Link>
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
}
