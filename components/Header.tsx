"use client";

import { useEffect, useState } from "react";
import { nav, person } from "@/lib/data";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [dock, setDock] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    // The mobile action bar appears after the hero and leaves once contact is on screen.
    const onScroll = () => {
      const contact = document.getElementById("contact");
      const atContact = contact ? contact.getBoundingClientRect().top < window.innerHeight * 0.6 : false;
      setDock(window.scrollY > 420 && !atContact);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      document.documentElement.style.setProperty("--progress", String(max > 0 ? window.scrollY / max : 0));
    };
    onScroll();
    window.addEventListener("keydown", onKey);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <>
      <header className="header">
        <div className="wrap header-row">
          <a href="#top" className="brand" onClick={() => setOpen(false)}>
            {person.name}
          </a>
          <nav id="menu" className={open ? "menu open" : "menu"} aria-label="Primary">
            {nav.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setOpen(false)}>
                {item.label}
              </a>
            ))}
          </nav>
          <a className="button small" href={person.resume} target="_blank" rel="noopener">
            Resume
          </a>
          <button type="button" className="menu-button" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
            {open ? "Close" : "Menu"}
          </button>
        </div>
        <div className="progress" aria-hidden="true" />
      </header>

      <div className={dock ? "dock show" : "dock"} inert={!dock}>
        <a href={`mailto:${person.email}`}>Email</a>
        <a href={person.whatsapp} target="_blank" rel="noopener">WhatsApp</a>
        <a href={person.resume} target="_blank" rel="noopener">Resume</a>
      </div>
    </>
  );
}
