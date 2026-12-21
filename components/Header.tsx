"use client";

import { useEffect, useState } from "react";
import { nav, person } from "@/lib/data";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [dock, setDock] = useState(false);
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    // The mobile action bar appears after the hero and leaves once contact is on screen.
    const onScroll = () => {
      const contact = document.getElementById("contact");
      const atContact = contact ? contact.getBoundingClientRect().top < window.innerHeight * 0.6 : false;
      setDock(window.scrollY > 420 && !atContact);
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("keydown", onKey);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Highlight the link for the section currently in view.
  useEffect(() => {
    const sections = nav.map((n) => document.getElementById(n.href.slice(1))).filter((el): el is HTMLElement => !!el);
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-35% 0px -60% 0px" },
    );
    sections.forEach((el) => io.observe(el));
    const top = () => window.scrollY < 200 && setActive("");
    window.addEventListener("scroll", top, { passive: true });
    return () => { io.disconnect(); window.removeEventListener("scroll", top); };
  }, []);

  return (
    <>
      <header className={scrolled ? "header scrolled" : "header"}>
        <div className="wrap header-row">
          <a href="#top" className="brand" onClick={() => setOpen(false)}>
            <span aria-hidden="true">AM<span>.</span></span><span className="sr">{person.name}</span>
          </a>
          <nav id="menu" className={open ? "menu open" : "menu"} aria-label="Primary">
            {nav.filter((item) => ["#projects", "#experience", "#skills", "#education", "#contact"].includes(item.href)).map((item, i) => (
              <a
                key={item.href}
                href={item.href}
                style={{ "--i": i } as React.CSSProperties}
                aria-current={active === item.href.slice(1) ? "true" : undefined}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a href={person.linkedin} target="_blank" rel="noopener" onClick={() => setOpen(false)}>LinkedIn</a>
          </nav>
          <a className="button small" href={person.resume} target="_blank" rel="noopener">Résumé</a>
          <button type="button" className="menu-button" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </header>

      <div className={dock ? "dock show" : "dock"} inert={!dock}>
        <a href={`mailto:${person.email}`}>Email</a>
        <a href={person.whatsapp} target="_blank" rel="noopener">WhatsApp</a>
        <a href={person.resume} target="_blank" rel="noopener">Résumé</a>
      </div>
    </>
  );
}
