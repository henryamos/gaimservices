"use client";

import { useRef, useState } from "react";
import { ProjectDialog } from "./ProjectGrid";

const artworks = [
  {
    id: "abotsi-brand-identity",
    className: "wall-identity",
    file: "abotsi-brand-identity-11.webp",
    alt: "Abotsi visual identity and branded apparel",
  },
  {
    id: "cupie-confectioneries-branding",
    className: "wall-packaging",
    file: "cupie-confectioneries-branding-5.webp",
    alt: "Cupie Confectioneries branded packaging",
  },
  {
    id: "motion-graphics",
    className: "wall-motion",
    file: "motion-graphics.webp",
    alt: "Youth Week Celebration motion graphics",
    motion: true,
  },
  {
    id: "gta-sunday-service",
    className: "wall-poster",
    file: "gta-sunday-service.webp",
    alt: "Illustrated Sunday Service event poster",
  },
];

export default function GalleryWall({ projects }) {
  const [selected, setSelected] = useState(null);
  const trigger = useRef(null);

  function openArtwork(project, button) {
    trigger.current = button;
    setSelected(project);
  }

  function closeArtwork() {
    setSelected(null);
    trigger.current?.focus({ preventScroll: true });
  }

  return (
    <>
      <div className="gallery-wall" aria-label="Featured artwork">
        {artworks.map((artwork, index) => {
          const project = projects.find((item) => item.id === artwork.id);
          return (
            <button
              key={artwork.id}
              type="button"
              className={`wall-piece ${artwork.className}`}
              style={{ "--enter-delay": `${index * 100}ms` }}
              aria-haspopup="dialog"
              aria-label={`${artwork.motion ? "Play" : "View"} ${project.title}`}
              onClick={(event) => openArtwork(project, event.currentTarget)}
            >
              <img src={`/assets/projects/${artwork.file}`} alt={artwork.alt} />
              {artwork.motion && (
                <span className="wall-play" aria-hidden="true">
                  ▶
                </span>
              )}
              <span className="wall-label">
                {project.category}
                <span className="arrow" aria-hidden="true" />
              </span>
            </button>
          );
        })}
      </div>
      {selected && <ProjectDialog project={selected} onClose={closeArtwork} />}
    </>
  );
}
