"use client";

import { useId, useState } from "react";

function ServiceIcon({ type }) {
  return (
    <svg
      className="studio-service-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {type === "design" && (
        <>
          <path d="m12 3 8 8-6 6-8 1 1-8 5-7Z" />
          <path d="m7 17-3 3M10 14l5-5" />
          <circle cx="12" cy="12" r="1.5" />
        </>
      )}
      {type === "brand" && (
        <>
          <path d="m12 3 9 5-9 5-9-5 9-5Z" />
          <path d="m3 12 9 5 9-5M3 16l9 5 9-5" />
        </>
      )}
      {type === "motion" && (
        <>
          <rect x="3" y="5" width="18" height="14" rx="3" />
          <path d="m10 9 5 3-5 3V9Z" />
        </>
      )}
    </svg>
  );
}

function StudioServiceCard({ service }) {
  const descriptionId = useId();
  const [hovered, setHovered] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const showDescription = hovered || expanded;

  return (
    <article
      className="studio-service"
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") setHovered(true);
      }}
      onPointerLeave={() => setHovered(false)}
    >
      <div className="studio-service-image">
        <img
          src={`/assets/projects/${service.image}`}
          alt={service.alt}
          loading="lazy"
        />
        <div
          className={`studio-service-copy ${showDescription ? "is-expanded" : ""}`}
        >
          <h3>
            <button
              type="button"
              className="studio-service-toggle"
              aria-expanded={showDescription}
              aria-controls={descriptionId}
              onClick={() => setExpanded((value) => !value)}
            >
              <span className="studio-service-title">
                <ServiceIcon type={service.icon} />
                {service.title}
              </span>
              <span className="studio-service-plus" aria-hidden="true" />
            </button>
          </h3>
          <div
            id={descriptionId}
            className="studio-service-description"
            aria-hidden={!showDescription}
          >
            <div>
              <p>{service.description}</p>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function StudioServices({ services }) {
  return (
    <section className="studio-services" aria-labelledby="services-heading">
      <div className="studio-services-heading">
        <h2 id="services-heading">What I do.</h2>
        <p>Design across print, brand and motion.</p>
      </div>
      <div className="studio-service-grid">
        {services.map((service) => (
          <StudioServiceCard key={service.title} service={service} />
        ))}
      </div>
    </section>
  );
}
