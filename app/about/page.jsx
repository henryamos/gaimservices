import Link from "next/link";

export const metadata = {
  title: "About — Gaimservices",
  description:
    "Learn about Gaimservices and its graphic design, visual identity and motion graphics services.",
};

export default function Page() {
  return (
    <>
      <section className="page-intro about-intro">
        <h1>
          About <span>Gaimservices.</span>
        </h1>
        <p>
          Gaimservices is my independent design practice. I help businesses and
          organizations present themselves clearly through graphic design,
          visual identities and motion graphics.
        </p>
      </section>
      <section className="service-services" aria-labelledby="services-heading">
        <h2 id="services-heading">Services</h2>
        <ul className="service-list" role="list">
          <li className="service-card">
            <span
              className="service-icon"
              data-icon="photo"
              aria-hidden="true"
            />
            <div>
              <h3>Graphic design</h3>
              <p>
                Flyers, packaging labels, print materials, and social graphics
                for products, events, and campaigns.
              </p>
            </div>
          </li>
          <li className="service-card">
            <span
              className="service-icon"
              data-icon="vector-bezier"
              aria-hidden="true"
            />
            <div>
              <h3>Brand identity</h3>
              <p>
                Logos, typography and visual systems designed to work
                consistently across print and digital.
              </p>
            </div>
          </li>
          <li className="service-card">
            <span
              className="service-icon"
              data-icon="movie"
              aria-hidden="true"
            />
            <div>
              <h3>Motion graphics</h3>
              <p>
                Animated graphics for social posts, announcements and digital
                campaigns.
              </p>
            </div>
          </li>
        </ul>
      </section>
      <section className="inquiry">
        <h2>Have a project in mind?</h2>
        <Link className="button" href="/contact/">
          Work with me <span className="arrow" aria-hidden="true" />
        </Link>
      </section>
    </>
  );
}
