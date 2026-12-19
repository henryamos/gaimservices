import Link from "next/link";

export default function NotFound() {
  return (
    <section className="page-intro thank-you">
      <h1>Page not found.</h1>
      <p>The page you are looking for could not be found.</p>
      <Link className="button" href="/">
        Back to home <span className="arrow" aria-hidden="true" />
      </Link>
    </section>
  );
}
