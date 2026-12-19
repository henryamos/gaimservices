import Link from "next/link";

export const metadata = {
  title: "Message sent — Gaimservices",
  description: "Confirmation that your message to Gaimservices was submitted.",
  robots: {
    index: false,
  },
};

export default function Page() {
  return (
    <>
      <section className="page-intro thank-you">
        <h1>Message sent.</h1>
        <p>Thanks for getting in touch. I’ll get back to you by email.</p>
        <Link className="button" href="/">
          Back to home <span className="arrow" aria-hidden="true" />
        </Link>
      </section>
    </>
  );
}
