"use client";

import { useEffect, useRef } from "react";

const letters = [..."intent."];

export default function HeroHandwriting() {
  const word = useRef(null);
  const pencil = useRef(null);
  const replay = useRef(null);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const characters = Array.from(
      word.current.querySelectorAll(".hero-ink-letter"),
    );
    const pen = pencil.current;
    let frame = 0;
    let running = false;

    function finish() {
      characters.forEach((character) => {
        character.style.clipPath = "none";
      });
      pen.style.opacity = "0";
      running = false;
    }

    function cancel() {
      cancelAnimationFrame(frame);
      finish();
    }

    function write() {
      if (preference.matches || running) return;
      running = true;
      characters.forEach((character) => {
        character.style.clipPath = "inset(0 100% 0 0)";
      });
      let started;
      function paint(now) {
        if (started === undefined) started = now;
        const progress = Math.min((now - started) / 2300, 1);
        const current = Math.min(
          Math.floor(progress * characters.length),
          characters.length - 1,
        );
        const letterProgress = Math.min(
          progress * characters.length - current,
          1,
        );
        characters.forEach((character, index) => {
          const amount =
            index < current ? 1 : index === current ? letterProgress : 0;
          character.style.clipPath = `inset(0 ${(1 - amount) * 100}% 0 0)`;
        });
        const bounds = word.current.getBoundingClientRect();
        const letter = characters[current].getBoundingClientRect();
        const x = letter.left - bounds.left + letter.width * letterProgress;
        const y =
          letter.top -
          bounds.top +
          letter.height * (0.44 + 0.32 * Math.sin(letterProgress * Math.PI));
        pen.style.transform = `translate(${x - 2}px, ${y - pen.clientHeight + 2}px)`;
        pen.style.opacity = progress < 1 ? "1" : "0";
        if (progress < 1) frame = requestAnimationFrame(paint);
        else finish();
      }
      frame = requestAnimationFrame(paint);
    }

    replay.current = write;
    if (!preference.matches) write();
    preference.addEventListener("change", cancel);
    return () => {
      cancel();
      preference.removeEventListener("change", cancel);
      replay.current = null;
    };
  }, []);

  return (
    <strong
      ref={word}
      className="hero-emphasis"
      aria-label="intent."
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") replay.current?.();
      }}
    >
      {letters.map((letter, index) => (
        <span className="hero-ink-letter" key={index} aria-hidden="true">
          {letter}
        </span>
      ))}
      <svg
        ref={pencil}
        className="hero-writing-pencil"
        viewBox="0 0 32 34"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M2 32 5 22 24 3 29 8 10 27 2 32Z" fill="white" />
        <path d="m5 22 5 5M20 7l5 5M3 30l2-4" />
      </svg>
    </strong>
  );
}
