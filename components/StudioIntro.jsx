"use client";

import { useEffect, useRef } from "react";

export default function StudioIntro({ children }) {
  const intro = useRef(null);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const panels = Array.from(intro.current.children);
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        entry.target.classList.toggle("studio-offscreen", !entry.isIntersecting);
      }
    });
    panels.forEach((panel) => observer.observe(panel));
    return () => {
      observer.disconnect();
      panels.forEach((panel) => panel.classList.remove("studio-offscreen"));
    };
  }, []);

  return (
    <section className="studio-intro" ref={intro}>
      {children}
    </section>
  );
}
