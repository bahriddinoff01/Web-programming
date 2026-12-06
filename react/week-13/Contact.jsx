import { useState } from 'react';
import './profile/Contact.css';

// Week 13 homework: a controlled React form on my personal page.
//   - name, email, message (all required), validated on blur and on submit
//   - live character counter on the message (max 500)
//   - each error message is linked to its input with aria-describedby
//   - the site has no server, so a valid message opens the visitor's email app
//     through a mailto: link, ready to send

const MY_EMAIL = 'your-email@example.com'; // <-- change this to your own address
const MAX = 500;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const EMPTY = { name: '', email: '', message: '' };

// errors are worked out from the form while rendering, so there is no extra state to keep in sync
function validate(f) {
  const errors = {};
  if (f.name.trim().length < 2) errors.name = 'Name needs at least 2 characters.';
  if (!f.email.trim()) errors.email = 'Email is required.';
  else if (!EMAIL.test(f.email)) errors.email = 'Enter a valid email address.';
  if (f.message.trim().length < 10) errors.message = 'Message needs at least 10 characters.';
  return errors;
}

function Contact() {
  const [form, setForm] = useState(EMPTY);
  const [touched, setTouched] = useState({});
  const [sent, setSent] = useState(false);

  const errors = validate(form);
  const valid = Object.keys(errors).length === 0;

  // one handler for every field, using e.target.name
  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: name === 'message' ? value.slice(0, MAX) : value }));
    setSent(false);
  }

  function handleBlur(e) {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!valid) {
      // show every error at once if the visitor tries to send too early
      setTouched({ name: true, email: true, message: true });
      return;
    }
    const subject = encodeURIComponent(`Message from ${form.name.trim()}`);
    const body = encodeURIComponent(`${form.message.trim()}\n\n${form.name.trim()}\n${form.email.trim()}`);
    window.location.href = `mailto:${MY_EMAIL}?subject=${subject}&body=${body}`;
    setSent(true);
    setForm(EMPTY);
    setTouched({});
  }

  const showError = (name) => touched[name] && errors[name];
  const left = MAX - form.message.length;

  return (
    <form className="contact" onSubmit={handleSubmit} noValidate>
      <div className="contact-field">
        <label htmlFor="contact-name">Name</label>
        <input
          id="contact-name"
          name="name"
          type="text"
          autoComplete="name"
          value={form.name}
          onChange={handleChange}
          onBlur={handleBlur}
          aria-invalid={showError('name') ? 'true' : 'false'}
          aria-describedby={showError('name') ? 'contact-name-error' : undefined}
        />
        {showError('name') && (
          <p id="contact-name-error" className="contact-error" role="alert">{errors.name}</p>
        )}
      </div>

      <div className="contact-field">
        <label htmlFor="contact-email">Email</label>
        <input
          id="contact-email"
          name="email"
          type="email"
          autoComplete="email"
          value={form.email}
          onChange={handleChange}
          onBlur={handleBlur}
          aria-invalid={showError('email') ? 'true' : 'false'}
          aria-describedby={showError('email') ? 'contact-email-error' : undefined}
        />
        {showError('email') && (
          <p id="contact-email-error" className="contact-error" role="alert">{errors.email}</p>
        )}
      </div>

      <div className="contact-field">
        <label htmlFor="contact-message">Message</label>
        <textarea
          id="contact-message"
          name="message"
          rows="5"
          value={form.message}
          onChange={handleChange}
          onBlur={handleBlur}
          aria-invalid={showError('message') ? 'true' : 'false'}
          aria-describedby={`contact-message-count${showError('message') ? ' contact-message-error' : ''}`}
        />
        <p id="contact-message-count" className={left < 50 ? 'contact-count low' : 'contact-count'}>
          {form.message.length} / {MAX}
        </p>
        {showError('message') && (
          <p id="contact-message-error" className="contact-error" role="alert">{errors.message}</p>
        )}
      </div>

      <button type="submit" className="contact-button">Send message</button>

      <p className="contact-success" role="status">
        {sent ? 'Thank you! Your email app should open with the message ready to send.' : ''}
      </p>
    </form>
  );
}

export default Contact;
