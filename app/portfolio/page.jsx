import ProjectGrid from "../../components/ProjectGrid";
import projects from "../../data/projects.json";

export const metadata = {
  title: "Portfolio — Gaimservices",
  description:
    "Explore graphic design work by Gaimservices across brand identities, logos, packaging labels, print, event and promotional flyers, birthday designs, and motion graphics.",
};

export default function PortfolioPage() {
  return (
    <>
      <section className="page-intro">
        <h1>Portfolio</h1>
        <p>
          Browse brand identities, packaging, print, flyers, thumbnails, and
          motion graphics.
        </p>
      </section>
      <section className="work portfolio-work" aria-label="Projects">
        <ProjectGrid projects={projects} showFilters />
      </section>
    </>
  );
}
