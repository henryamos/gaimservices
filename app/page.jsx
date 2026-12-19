import Link from "next/link";
import ProjectGrid from "../components/ProjectGrid";
import GalleryWall from "../components/CreativeHero";
import HeroHandwriting from "../components/HeroHandwriting";
import projects from "../data/projects.json";

export const metadata = {
  title: "Gaimservices — Graphic Design & Branding",
  description:
    "Gaimservices creates graphic design, visual identities and motion graphics for businesses and organizations.",
};

const featuredOrder = [
  "abotsi-brand-identity",
  "gobe-hemaa-brand-identity",
  "cupie-confectioneries-branding",
  "youth-week-celebration-motion",
  "gta-sunday-service",
  "kekeli-booking",
];
const featured = featuredOrder.map((id) =>
  projects.find((project) => project.id === id),
);
const featuredCovers = {
  "abotsi-brand-identity": "abotsi-brand-identity-11.webp",
  "gobe-hemaa-brand-identity": "gobe-hemaa-brand-identity-3.webp",
  "cupie-confectioneries-branding": "cupie-confectioneries-branding-10.webp",
};
const selectedCovers = Object.fromEntries(
  featured.filter((project) => featuredCovers[project.id]).map((project) => [
    project.id,
    project.additionalImages.find((image) => image.file === featuredCovers[project.id]),
  ]),
);

export default function HomePage() {
  return (
    <>
      <section className="gallery-hero" aria-labelledby="gallery-heading">
        <div className="gallery-intro">
          <h1 id="gallery-heading" aria-label="Creative design with intent.">
            <span>Creative design</span>
            <span className="hero-second-line">
              with <HeroHandwriting />
            </span>
          </h1>
          <p>
            Visual identities, print and motion for brands that want to stand
            out.
          </p>
          <Link className="button gallery-cta" href="/portfolio/">
            View portfolio <span className="arrow" aria-hidden="true" />
          </Link>
        </div>
        <GalleryWall projects={projects} />
      </section>
      <section
        className="work gallery-selected"
        aria-labelledby="selected-work"
      >
        <div className="section-heading">
          <h2 id="selected-work">Selected work</h2>
          <Link className="text-link" href="/portfolio/">
            View all work <span className="arrow" aria-hidden="true" />
          </Link>
        </div>
        <ProjectGrid projects={featured} editorial covers={selectedCovers} />
      </section>
      <section className="inquiry">
        <h2>Have a project in mind?</h2>
        <Link className="button" href="/contact/">
          Get in touch <span className="arrow" aria-hidden="true" />
        </Link>
      </section>
    </>
  );
}
