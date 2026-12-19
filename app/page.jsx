import Link from "next/link";
import ProjectGrid from "../components/ProjectGrid";
import projects from "../data/projects.json";

export const metadata = {
  title: "Gaimservices — Graphic Design & Branding",
  description:
    "Gaimservices creates graphic design, visual identities and motion graphics for businesses and organizations.",
};

export default function Page() {
  return (
    <>
      <section className="hero">
        <h1>
          Graphic design
          <br />
          <span>that stands out.</span>
        </h1>
        <div className="hero-aside">
          <p>
            I create graphic design, visual identities and motion graphics for
            businesses and organizations.
          </p>
          <Link className="button" href="/contact/">
            Work with me <span className="arrow" aria-hidden="true" />
          </Link>
        </div>
      </section>
      <section className="work" aria-labelledby="selected-work">
        <div className="section-heading">
          <h2 id="selected-work">Selected work</h2>
          <Link className="text-link" href="/portfolio/">
            View portfolio <span className="arrow" aria-hidden="true" />
          </Link>
        </div>
        <ProjectGrid
          projects={projects.filter((project) => project.featured)}
        />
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
