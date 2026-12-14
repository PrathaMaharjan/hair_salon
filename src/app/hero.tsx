import Image from "next/image";
import { Arrow, Book } from "./common";

export default function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="welcome">
      <Image className="interior" src="/images/salon.webp" alt="" fill preload />
      <div className="intro">
        <p className="label">Unisex salon <span /> Lalitpur, Nepal</p>
        <h1 id="welcome">Good hair,<br />your way.</h1>
        <div className="cta">
          <Book />
          <a className="text-link" href="#services">Our services <Arrow angle={90} /></a>
        </div>
      </div>
      <a className="scroll" href="#services"><Arrow angle={90} /> Scroll to explore</a>
    </section>
  );
}
