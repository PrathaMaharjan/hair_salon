"use client";

import { useEffect, useRef, useState } from "react";
import { Book, instagram, Wordmark } from "./common";

const links = [
  ["home", "Home"],
  ["services", "Services"],
  ["lookbook", "Lookbook"],
  ["faq", "FAQ"],
  ["visit", "Visit us"],
];

export default function Navigation() {
  const [open, setOpen] = useState(false);
  const [appearance, setAppearance] = useState("over-hero");
  const [active, setActive] = useState("home");
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const sections = links.map(([id]) => document.getElementById(id)!);
    const header = document.querySelector("header")!;
    function update() {
      // Section anchors can land a fraction of a pixel below the sticky header.
      const overHero = sections[0].getBoundingClientRect().bottom > header.offsetHeight + 1;
      const overlay = window.scrollY > 48 ? "over-hero scrolling" : "over-hero";
      setAppearance(overHero ? overlay : "");
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const current = sections.filter(section => section.getBoundingClientRect().top <= window.innerHeight * 0.32);
      setActive(atEnd ? "visit" : current.at(-1)?.id ?? "home");
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <header
      className={open ? undefined : appearance}
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={event => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
      onClick={event => {
        if ((event.target as Element).closest("a")) setOpen(false);
      }}
    >
      <Wordmark />
      <div className="actions">
        <a className="social" aria-label="Hairplay-Zone on Instagram" href={instagram}>
          <svg aria-hidden="true" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="1.7" viewBox="0 0 24 24">
            <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
            <circle cx="12" cy="12" r="4.4" />
            <circle cx="17.7" cy="6.4" r="1.2" stroke="none" fill="currentColor" />
          </svg>
        </a>
        <Book short />
        <button className="menu" aria-expanded={open} aria-controls="navigation" aria-label="Menu"
          ref={toggle} onClick={() => setOpen(!open)}>
          <span /><span />
        </button>
      </div>
      <nav id="navigation" aria-label="Main" className={open ? "open" : ""}>
        {links.map(([id, label]) => (
          <a key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined}>{label}</a>
        ))}
      </nav>
    </header>
  );
}
