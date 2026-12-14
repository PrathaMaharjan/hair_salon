"use client";

import { useState } from "react";
import Image from "next/image";
import { Arrow, Book } from "./common";

const styles = [
  ["waves", "Long chestnut waves with soft layers"],
  ["taper", "Tousled fringe with tapered sides"],
  ["bob", "A copper bob cut to the jawline"],
];

export default function Hero() {
  const [index, setIndex] = useState(0);
  function change(step: number) {
    setIndex(current => (current + step + styles.length) % styles.length);
  }

  return (
    <section id="home" className="hero" aria-label="Featured hairstyles" aria-roledescription="carousel">
      <div className="portraits">
        {styles.map(([name, alt], i) => (
          <Image key={name} src={`/images/${name}.webp`} alt={alt} fill
            preload={i === 0} className={name} aria-hidden={i !== index} />
        ))}
      </div>
      <div className="intro">
        <p className="label">Unisex salon <span /> Lalitpur, Nepal</p>
        <h1>Good hair,<br /><em>your way.</em></h1>
        <div className="cta">
          <Book />
          <a className="text-link" href="#services">Our services <Arrow angle={90} /></a>
        </div>
      </div>
      <a className="scroll" href="#services"><Arrow angle={90} /> Scroll to explore</a>
      <div className="controls">
        <div className="counter" aria-live="polite" aria-atomic="true">
          <span className="sr-only">{styles[index][1]}, slide </span>
          0{index + 1}
          <span className="track" aria-hidden="true"><span style={{ transform: `translateX(${index * 100}%)` }} /></span>
          <span className="sr-only"> of </span>0{styles.length}
        </div>
        <button aria-label="Previous hairstyle" onClick={() => change(-1)}><Arrow angle={180} /></button>
        <button aria-label="Next hairstyle" onClick={() => change(1)}><Arrow angle={0} /></button>
      </div>
    </section>
  );
}
