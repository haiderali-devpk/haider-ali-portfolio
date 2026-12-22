import { useRef, useState } from "react";
import { site } from "../data/site.js";
import "./Contact.css";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Contact() {
  const [values, setValues] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [invalidFields, setInvalidFields] = useState({});
  const [warning, setWarning] = useState("");

  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const messageRef = useRef(null);

  const updateValue = (field) => (event) => {
    setValues((current) => ({
      ...current,
      [field]: event.target.value,
    }));
    setInvalidFields((current) => ({
      ...current,
      [field]: false,
    }));
    setWarning("");
  };

  /*
    Send opens Gmail compose in a new tab with a message
    addressed to Haider, subject and body filled in from
    the form. (A mailto link does nothing on computers
    with no email app set up, so Gmail compose is used.)
  */
  const handleSubmit = (event) => {
    event.preventDefault();

    const name = values.name.trim();
    const email = values.email.trim();
    const subject = values.subject.trim();
    const message = values.message.trim();
    const emailLooksValid = EMAIL_PATTERN.test(email);

    const nextInvalidFields = {
      name: !name,
      email: !emailLooksValid,
      message: !message,
    };

    setInvalidFields(nextInvalidFields);

    let firstInvalid = null;

    if (nextInvalidFields.name) {
      firstInvalid = firstInvalid || nameRef.current;
    }

    if (nextInvalidFields.email) {
      firstInvalid = firstInvalid || emailRef.current;
    }

    if (nextInvalidFields.message) {
      firstInvalid = firstInvalid || messageRef.current;
    }

    if (firstInvalid) {
      setWarning(
        "Please add your name, a valid email address and a message before sending."
      );
      firstInvalid.focus();

      return;
    }

    const mailSubject = subject || "Message from your portfolio";
    const mailBody = message + "\n\n— " + name + " (" + email + ")";
    const gmailComposeUrl =
      "https://mail.google.com/mail/?view=cm&fs=1" +
      "&to=" +
      site.email +
      "&su=" +
      encodeURIComponent(mailSubject) +
      "&body=" +
      encodeURIComponent(mailBody);

    window.open(gmailComposeUrl, "_blank", "noopener");
  };

  return (
    <section className="contact section-flush-top" id="contact">
      <div className="wrap">
        <div className="contact-grid">
          <div className="reveal">
            <h2>
              Let’s make something
              <span className="gold-line">meaningful.</span>
            </h2>
            <p className="contact-intro">
              I’m open to discussing frontend projects, collaboration and
              opportunities to grow.
            </p>

            <div className="contact-rows">
              <a
                className="contact-row"
                href={site.gmailComposeUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Email Haider Ali (opens Gmail)"
              >
                <span className="contact-icon" aria-hidden="true">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="3" y="5" width="18" height="14" rx="2.5" />
                    <path d="m3.5 7 8.5 6 8.5-6" />
                  </svg>
                </span>
                <span>
                  <span className="contact-label">Email</span>
                  <span className="contact-value">{site.email}</span>
                </span>
                <span className="contact-arrow" aria-hidden="true">
                  ↗
                </span>
              </a>

              <a
                className="contact-row"
                href={site.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with Haider Ali on WhatsApp"
              >
                <span className="contact-icon" aria-hidden="true">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M21 11.5a8.5 8.5 0 0 1-12.4 7.5L3 21l2-5.4A8.5 8.5 0 1 1 21 11.5Z" />
                    <path
                      d="M9.2 8.6c.2-.5.5-.5.8-.5h.6c.2 0 .4 0 .6.5l.7 1.7c.1.2 0 .4-.1.6l-.5.6c.6 1.2 1.6 2.1 2.8 2.7l.6-.5c.2-.1.4-.2.6-.1l1.7.7c.5.2.5.4.5.6v.6c0 .3 0 .6-.5.8-2.9.8-7.4-2.6-8.3-6.4-.2-.8 0-1.4.5-2.3Z"
                      fill="currentColor"
                      stroke="none"
                    />
                  </svg>
                </span>
                <span>
                  <span className="contact-label">WhatsApp</span>
                  <span className="contact-value">
                    {site.whatsappDisplay}
                  </span>
                </span>
                <span className="contact-arrow" aria-hidden="true">
                  ↗
                </span>
              </a>

              <div className="contact-row">
                <span className="contact-icon" aria-hidden="true">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M12 21s-7-5.5-7-11a7 7 0 0 1 14 0c0 5.5-7 11-7 11Z" />
                    <circle cx="12" cy="10" r="2.8" />
                  </svg>
                </span>
                <span>
                  <span className="contact-label">Location</span>
                  <span className="contact-value">{site.location}</span>
                </span>
              </div>
            </div>
          </div>

          <form
            className="contact-form reveal"
            style={{ "--delay": "0.12s" }}
            noValidate
            onSubmit={handleSubmit}
          >
            <div className="form-row">
              <div className="field">
                <label htmlFor="fieldName">Your name</label>
                <input
                  id="fieldName"
                  name="name"
                  type="text"
                  placeholder="Enter your name"
                  autoComplete="name"
                  ref={nameRef}
                  value={values.name}
                  className={invalidFields.name ? "invalid" : undefined}
                  onChange={updateValue("name")}
                />
              </div>
              <div className="field">
                <label htmlFor="fieldEmail">Email address</label>
                <input
                  id="fieldEmail"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  autoComplete="email"
                  ref={emailRef}
                  value={values.email}
                  className={
                    invalidFields.email ? "invalid" : undefined
                  }
                  onChange={updateValue("email")}
                />
              </div>
            </div>
            <div className="field">
              <label htmlFor="fieldSubject">Subject</label>
              <input
                id="fieldSubject"
                name="subject"
                type="text"
                placeholder="What is this about?"
                value={values.subject}
                onChange={updateValue("subject")}
              />
            </div>
            <div className="field">
              <label htmlFor="fieldMessage">Your message</label>
              <textarea
                id="fieldMessage"
                name="message"
                placeholder="Tell me a little about your project..."
                ref={messageRef}
                value={values.message}
                className={
                  invalidFields.message ? "invalid" : undefined
                }
                onChange={updateValue("message")}
              ></textarea>
            </div>
            <p
              className={warning ? "form-warning show" : "form-warning"}
              role="alert"
            >
              {warning}
            </p>
            <button className="send-btn" type="submit">
              Send message{" "}
              <span className="arrow" aria-hidden="true">
                ↗
              </span>
            </button>
            <p className="form-note">
              Sending opens Gmail with the message addressed to me, ready
              to send.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
