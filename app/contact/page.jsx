export const metadata = {
  title: "Contact — Gaimservices",
  description:
    "Contact Gaimservices about a graphic design, branding or motion graphics project, or connect on Instagram and Behance.",
};

export default function Page() {
  return (
    <>
      <section className="contact-layout">
        <div className="page-intro contact-intro">
          <h1>
            Let’s work
            <br />
            <span>together.</span>
          </h1>
          <p>Tell me what you’re working on and what you need designed.</p>
          <div
            className="social-links"
            role="group"
            aria-label="Connect with Gaimservices"
          >
            <a href="https://www.instagram.com/gaimservices/">
              Instagram <span className="arrow" aria-hidden="true" />
            </a>
            <a href="https://www.behance.net/gaimboi">
              Behance <span className="arrow" aria-hidden="true" />
            </a>
          </div>
        </div>
        <form
          name="contact"
          className="contact-form"
          data-netlify="true"
          netlify-honeypot="bot-field"
          action="/thanks/"
          method="POST"
        >
          <input type="hidden" name="form-name" value="contact" />
          <p hidden>
            <label>
              Leave this field blank{" "}
              <input tabIndex={-1} autoComplete="off" name="bot-field" />
            </label>
          </p>
          <div className="form-row">
            <label htmlFor="contact-name">
              Name{" "}
              <input
                id="contact-name"
                autoComplete="name"
                maxLength={120}
                required
                name="name"
              />
            </label>
            <label htmlFor="contact-company">
              Company <span className="optional">(optional)</span>
              <input
                id="contact-company"
                autoComplete="organization"
                maxLength={150}
                name="company"
              />
            </label>
          </div>
          <label htmlFor="contact-email">
            Email{" "}
            <input
              id="contact-email"
              type="email"
              autoComplete="email"
              maxLength={254}
              required
              name="email"
            />
          </label>
          <label htmlFor="contact-message">
            Message
            <textarea
              id="contact-message"
              name="message"
              rows={6}
              maxLength={5000}
              placeholder="A short description of your project"
              required
            />
          </label>
          <button className="button" type="submit">
            Send message <span className="arrow" aria-hidden="true" />
          </button>
        </form>
      </section>
    </>
  );
}
