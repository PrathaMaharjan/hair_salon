"use client";

import Image from "next/image";
import { useRef } from "react";
import { instagram } from "./common";

const looks = [
  { src: "fringe", title: "Soft layers", alt: "Shoulder-length layers with a wispy fringe" },
  { src: "fade", title: "Low taper", alt: "Short textured crop with a low taper fade" },
  { src: "balayage", title: "Caramel balayage", alt: "Caramel highlights through long brunette waves" },
  { src: "bob", title: "Copper bob", alt: "A copper bob cut to the jawline", position: "98% center" },
  { src: "taper", title: "Textured fringe", alt: "Tousled fringe with tapered sides", position: "95% center" },
  { src: "waves", title: "Chestnut waves", alt: "Long chestnut waves with soft layers", position: "84% center" },
];

export default function Lookbook() {
  const track = useRef<HTMLDivElement>(null);

  function move(direction: number) {
    const gallery = track.current;
    if (!gallery) return;
    const [first, second] = gallery.querySelectorAll("figure");
    if (!second) return;

    // Measure the actual card spacing so arrows and touch scrolling share snap points.
    const step = second.offsetLeft - first.offsetLeft;
    const last = Math.round((gallery.scrollWidth - gallery.clientWidth) / step);
    const current = Math.round(gallery.scrollLeft / step);
    const next = (current + direction + last + 1) % (last + 1);
    gallery.scrollTo({ left: next * step });
  }

  return (
    <section id="lookbook" className="section lookbook" aria-labelledby="lookbook-title"
      aria-roledescription="carousel"
      onKeyDown={event => {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          move(event.key === "ArrowLeft" ? -1 : 1);
        }
      }}
    >
      <div className="section-heading" data-reveal>
        <div>
          <p className="label">Style inspiration</p>
          <h2 id="lookbook-title">The lookbook</h2>
        </div>
        <div className="gallery-actions">
          <a className="text-link" href={instagram}>See our work on Instagram</a>
          <div className="gallery-controls">
            {[-1, 1].map(direction => (
              <button key={direction} type="button" aria-controls="styles"
                aria-label={direction === -1 ? "Previous hairstyle" : "Next hairstyle"}
                onClick={() => move(direction)}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                  strokeWidth="1.5" aria-hidden="true">
                  <path d="M3 12h17m-7-7 7 7-7 7" />
                </svg>
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="looks" id="styles" ref={track} tabIndex={0} role="group" aria-label="Hairstyles">
        {looks.map(({ src, title, alt, position }) => (
          <figure key={src} data-reveal>
            <div className="crop">
              <Image src={`/images/${src}.webp`} alt={alt} fill style={{ objectPosition: position }} />
            </div>
            <figcaption>{title}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
