"use client";

import { useEffect, useRef, useState } from "react";

const assetPath = "/assets/projects/";

function ProjectDialog({ project, onClose }) {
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
              <img src={assetPath + item.file} alt={item.alt} />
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

export default function ProjectGrid({ projects, showFilters = false }) {
  const [category, setCategory] = useState(null);
  const [selected, setSelected] = useState(null);
  const trigger = useRef(null);
  const categories = [
    ...new Set(projects.map((project) => project.category).filter(Boolean)),
  ];
  const visible = category
    ? projects.filter((project) => project.category === category)
    : projects;

  function openProject(project, button) {
    trigger.current = button;
    setSelected(project);
  }

  function closeProject() {
    setSelected(null);
    trigger.current?.focus({ preventScroll: true });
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
      <div className="project-grid grid">
        {visible.map((project, index) => (
          <article
            key={project.id}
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
                  src={`${assetPath}${project.id}.webp`}
                  alt={project.alt}
                  width={496}
                  height={620}
                  loading={index < 3 ? "eager" : "lazy"}
                />
              </span>
              <span className="project-meta">
                <span>
                  <span className="project-title">{project.title}</span>
                  <span className="project-category">{project.category}</span>
                </span>
                <span className="project-arrow" aria-hidden="true">
                  <span className="arrow" />
                </span>
              </span>
            </button>
          </article>
        ))}
      </div>
      {selected && <ProjectDialog project={selected} onClose={closeProject} />}
    </>
  );
}
