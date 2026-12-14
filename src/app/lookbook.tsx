"use client";

import Image from "next/image";
import { useLayoutEffect, useRef } from "react";
import { instagram } from "./common";

const looks = [
  { src: "fringe", title: "Soft layers", alt: "Shoulder-length layers with a wispy fringe" },
  { src: "fade", title: "Low taper", alt: "Short textured crop with a low taper fade" },
  { src: "balayage", title: "Caramel balayage", alt: "Caramel highlights through long brunette waves" },
  { src: "bob", title: "Copper bob", alt: "A copper bob cut to the jawline", position: "98% center" },
  { src: "taper", title: "Textured fringe", alt: "Tousled fringe with tapered sides", position: "95% center" },
  { src: "waves", title: "Chestnut waves", alt: "Long chestnut waves with soft layers", position: "84% center" },
];

// Keep one photo to the left of the viewport. After scrolling settles, move
// offscreen photos around the row without changing the visible composition.
function recenter(gallery: HTMLDivElement) {
  const cards = Array.from(gallery.querySelectorAll("figure"));
  const current = cards.findIndex(card => Math.abs(card.offsetLeft - gallery.scrollLeft) < 2);
  if (current < 0 || gallery.scrollWidth <= gallery.clientWidth) return;

  const previous = (current + cards.length - 1) % cards.length;
  if (cards[previous].offsetLeft === 0) return;
  cards.forEach((card, index) => {
    card.style.order = String((index - previous + cards.length) % cards.length);
  });
  gallery.scrollTo({ left: cards[current].offsetLeft, behavior: "instant" });
}

export default function Lookbook() {
  const track = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (track.current) recenter(track.current);
  }, []);

  function move(direction: number) {
    const gallery = track.current;
    if (!gallery) return;
    recenter(gallery);
    const first = gallery.querySelector("figure");
    if (!first) return;
    const step = first.offsetWidth + parseFloat(getComputedStyle(gallery).columnGap);
    gallery.scrollBy({ left: direction * step });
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
        <a className="text-link" href={instagram}>See our work on Instagram</a>
      </div>
      <div className="gallery">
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
        <div className="looks" id="styles" ref={track} onScrollEnd={event => recenter(event.currentTarget)}
          tabIndex={0} role="group" aria-label="Hairstyles">
          {looks.map(({ src, title, alt, position }) => (
            <figure key={src} data-reveal>
              <div className="crop">
                <Image src={`/images/${src}.webp`} alt={alt} fill style={{ objectPosition: position }} />
              </div>
              <figcaption>{title}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
