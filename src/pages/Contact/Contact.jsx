import { useState } from "react";
import "./Contact.css";
function Contact() {
  const [sent, setSent] = useState(false);
  function submit(e) {
    e.preventDefault();
    setSent(true);
  }
  return (
    <div className="contact page-wrap">
      <section className="contact-intro">
        <p className="eyebrow">Get in touch</p>
        <h1>Let's make the next conversation count.</h1>
        <p>
          Have a project, opportunity, or a thoughtful idea to share? I'd be
          glad to hear where you're headed.
        </p>
        <a
          className="linkedin-link"
          href="https://www.linkedin.com/in/nikhitha-bandla-040a69287"
          target="_blank"
          rel="noreferrer"
        >
          Find me on LinkedIn <span>↗</span>
        </a>
        
        <a className="linkedin-link" href="mailto:nikhithabandla28@gmail.com">
          Send me an email <span>↗</span>
        </a>
      </section>
      <form className="contact-form" onSubmit={submit}>
        {sent ? (
          <div className="form-success">
            <p className="eyebrow">Message received</p>
            <h2>Thank you for reaching out.</h2>
            <p>I'll be in touch soon.</p>
          </div>
        ) : (
          <>
            <label>
              Full name
              <input required name="name" placeholder="Your name" />
            </label>
            <label>
              Email address
              <input
                required
                type="email"
                name="email"
                placeholder="you@example.com"
              />
            </label>
            <label>
              What would you like to talk about?
              <textarea
                required
                name="message"
                rows="5"
                placeholder="Tell me a little about it..."
              />
            </label>
            <button className="button-primary" type="submit">
              Send inquiry
            </button>
          </>
        )}
      </form>
    </div>
  );
}
export default Contact;
