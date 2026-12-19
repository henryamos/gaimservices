"use client";

import { useEffect, useRef, useState } from "react";

const assetPath = "/assets/projects/";
const editorialCovers = {
  "abotsi-brand-identity": {
    file: "abotsi-brand-identity-11.webp",
    alt: "Abotsi branded apparel and business cards",
  },
  "cupie-confectioneries-branding": {
    file: "cupie-confectioneries-branding-5.webp",
    alt: "Cupie Confectioneries gift box and branded packaging",
  },
};

export function ProjectDialog({ project, onClose }) {
  const dialog = useRef(null);
  const closeButton = useRef(null);
  const [index, setIndex] = useState(0);
  const artwork = [
    {
      file: `${project.id}-large.webp`,
      alt: project.alt,
      video: project.video,
    },
    ...(project.additionalImages ?? []),
  ];
  const item = artwork[index];
  const source = project.behance || project.instagram;

  useEffect(() => {
    const element = dialog.current;
    element.showModal();
    closeButton.current.focus({ preventScroll: true });
    document.documentElement.classList.add("dialog-open");
    return () => {
      element.querySelector("video")?.pause();
      document.documentElement.classList.remove("dialog-open");
    };
  }, []);

  function changeArtwork(direction) {
    dialog.current.querySelector("video")?.pause();
    setIndex(
      (previous) => (previous + direction + artwork.length) % artwork.length,
    );
  }

  function closeOnBackdrop(event) {
    const bounds = event.currentTarget.getBoundingClientRect();
    if (
      event.target === event.currentTarget &&
      (event.clientX < bounds.left ||
        event.clientX > bounds.right ||
        event.clientY < bounds.top ||
        event.clientY > bounds.bottom)
    ) {
      dialog.current.close();
    }
  }

  return (
    <dialog
      ref={dialog}
      className={project.landscape ? "wide-project" : undefined}
      aria-labelledby="project-dialog-title"
      onClick={closeOnBackdrop}
      onClose={onClose}
    >
      <div className="dialog-controls">
        <button
          ref={closeButton}
          className="dialog-close"
          type="button"
          aria-label="Close project"
          onClick={() => dialog.current.close()}
        />
      </div>
      <div className="dialog-layout">
        <div className="dialog-media">
          <div
            className={
              item.darkBackground ? "dialog-art dark-art-panel" : "dialog-art"
            }
          >
            {item.video ? (
              <video
                key={item.video}
                src={assetPath + item.video}
                poster={assetPath + item.file}
                aria-label={item.alt}
                controls
                playsInline
                preload="metadata"
              />
            ) : (
              <img key={item.file} src={assetPath + item.file} alt={item.alt} />
            )}
          </div>
          {artwork.length > 1 && (
            <div
              className="dialog-gallery"
              role="group"
              aria-label="Project artwork"
            >
              <button
                type="button"
                aria-label="Previous artwork"
                onClick={() => changeArtwork(-1)}
              >
                Previous
              </button>
              <span role="status">
                {index + 1} of {artwork.length}
              </span>
              <button
                type="button"
                aria-label="Next artwork"
                onClick={() => changeArtwork(1)}
              >
                Next
              </button>
            </div>
          )}
        </div>
        <div className="dialog-text">
          <p className="project-category">{project.category}</p>
          <h2 id="project-dialog-title">{project.title}</h2>
          <p className="project-description">{project.description}</p>
          {source && (
            <a className="text-link project-source" href={source}>
              {project.behance ? "View on Behance" : "View on Instagram"}{" "}
              <span className="arrow" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </dialog>
  );
}

export default function ProjectGrid({
  projects,
  showFilters = false,
  rail = false,
  editorial = false,
  covers = editorialCovers,
}) {
  const [category, setCategory] = useState(null);
  const [selected, setSelected] = useState(null);
  const trigger = useRef(null);
  const railRef = useRef(null);
  const categories = [
    ...new Set(projects.map((project) => project.category).filter(Boolean)),
  ];
  const visible = category
    ? projects.filter((project) => project.category === category)
    : projects;

  useEffect(() => {
    if (!editorial || !railRef.current || !("IntersectionObserver" in window))
      return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const cards = Array.from(railRef.current.querySelectorAll(".project-card"));
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("project-revealed");
          } else {
            entry.target.classList.add("project-reveal-pending");
            entry.target.classList.remove("project-revealed");
          }
        }
      },
      { threshold: 0 },
    );
    for (const card of cards) {
      if (card.getBoundingClientRect().top >= window.innerHeight) {
        card.classList.add("project-reveal-pending");
      }
      observer.observe(card);
    }
    return () => {
      observer.disconnect();
      cards.forEach((card) =>
        card.classList.remove("project-reveal-pending", "project-revealed"),
      );
    };
  }, [editorial, category]);

  function openProject(project, button) {
    trigger.current = button;
    setSelected(project);
  }

  function closeProject() {
    setSelected(null);
    trigger.current?.focus({ preventScroll: true });
  }

  function scrollProjects(direction) {
    const element = railRef.current;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const card = element.querySelector(".project-card");
    element.scrollBy({
      left: direction * (card.offsetWidth + 16),
      behavior: reducedMotion ? "instant" : "smooth",
    });
  }

  return (
    <>
      {showFilters && categories.length > 1 && (
        <div className="filters" role="group" aria-label="Filter projects">
          <button
            type="button"
            aria-pressed={category === null}
            onClick={() => setCategory(null)}
          >
            All projects
          </button>
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={category === item}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>
      )}
      {showFilters && (
        <p className="portfolio-result-count" role="status">
          {visible.length} {visible.length === 1 ? "project" : "projects"}
        </p>
      )}
      <div
        ref={railRef}
        className={rail ? "project-grid project-rail" : "project-grid grid"}
        key={category || "all"}
      >
        {visible.map((project, index) => (
          <article
            key={project.id}
            style={{ "--card-delay": `${Math.min(index, 5) * 65}ms` }}
            className={
              project.landscape ? "project-card wide-artwork" : "project-card"
            }
          >
            <button
              type="button"
              className="project-button"
              aria-haspopup="dialog"
              aria-label={`View ${project.title}`}
              onClick={(event) => openProject(project, event.currentTarget)}
            >
              <span className="project-image">
                <img
                  src={
                    assetPath +
                    ((editorial && covers[project.id]?.file) ||
                      `${project.id}.webp`)
                  }
                  alt={
                    (editorial && covers[project.id]?.alt) ||
                    project.alt
                  }
                  width={496}
                  height={620}
                  loading={index < 3 ? "eager" : "lazy"}
                />
                {editorial && (
                  <span className="project-hover-overlay" aria-hidden="true">
                    <span className="project-hover-action">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M2 12s3.6-6 10-6 10 6 10 6-3.6 6-10 6S2 12 2 12Z" />
                        <circle cx="12" cy="12" r="2.8" />
                      </svg>
                      <span>View project</span>
                    </span>
                  </span>
                )}
              </span>
              <span className="project-meta">
                <span>
                  <span className="project-category">{project.category}</span>
                  <span className="project-title">{project.title}</span>
                </span>
                <span className="project-arrow" aria-hidden="true">
                  <span className="arrow" />
                </span>
              </span>
            </button>
          </article>
        ))}
      </div>
      {rail && (
        <div
          className="rail-controls"
          role="group"
          aria-label="Browse selected projects"
        >
          <button
            type="button"
            onClick={() => scrollProjects(-1)}
            aria-label="Previous projects"
          >
            <span className="arrow" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => scrollProjects(1)}
            aria-label="Next projects"
          >
            <span className="arrow" aria-hidden="true" />
          </button>
        </div>
      )}
      {selected && <ProjectDialog project={selected} onClose={closeProject} />}
    </>
  );
}
