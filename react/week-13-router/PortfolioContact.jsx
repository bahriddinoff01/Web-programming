import { useState } from "react";

// Controlled contact form (logs to console on submit).
const EMPTY = { name: "", email: "", message: "" };
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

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
      <label htmlFor={`pc-${name}`} className="mb-1 block text-sm font-semibold">{label}</label>
      {type === "textarea" ? (
        <textarea id={`pc-${name}`} name={name} value={form[name]} onChange={handleChange} rows={4}
          aria-invalid={!!errors[name]} aria-describedby={`pc-${name}-err`}
          className={`w-full rounded-lg border px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-200 dark:bg-gray-900 dark:focus:ring-indigo-900 ${errors[name] ? "border-red-500" : "border-gray-300 dark:border-gray-700"}`} {...props} />
      ) : (
        <input id={`pc-${name}`} name={name} type={type} value={form[name]} onChange={handleChange}
          aria-invalid={!!errors[name]} aria-describedby={`pc-${name}-err`}
          className={`w-full rounded-lg border px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-200 dark:bg-gray-900 dark:focus:ring-indigo-900 ${errors[name] ? "border-red-500" : "border-gray-300 dark:border-gray-700"}`} {...props} />
      )}
      <p id={`pc-${name}-err`} className="min-h-[1.25rem] pt-1 text-sm text-red-600 dark:text-red-400">{errors[name]}</p>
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
}
