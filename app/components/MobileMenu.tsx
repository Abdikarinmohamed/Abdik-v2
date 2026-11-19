"use client";

import { useEffect, useState } from "react";

const navigation = [
  ["Home", "#home"],
  ["About", "#about"],
  ["Experience", "#experience"],
  ["Software", "#projects"],
];

const links = [
  ["GitHub", "https://github.com/Abdikarinmohamed"],
  ["LinkedIn", "https://www.linkedin.com/in/abdikarin/"],
  ["Email", "mailto:hello@example.com"],
  ["Resume", "/AbdikarinMohamedResume.pdf"],
];

export default function MobileMenu() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  return (
    <div className="mobile-menu">
      <button className="mobile-menu-toggle" type="button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}>
        <span /><span /><span />
      </button>
      <div id="mobile-navigation" className={`mobile-menu-panel${open ? " is-open" : ""}`} inert={!open}>
        <div className="mobile-menu-inner">
          <div className="mobile-menu-nav">
            {navigation.map(([label, href]) => <a key={label} href={href} onClick={() => setOpen(false)}>{label}</a>)}
          </div>
          <div className="mobile-menu-social">
            {links.map(([label, href]) => <a key={label} href={href} download={label === "Resume" || undefined} target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noreferrer" : undefined} onClick={() => setOpen(false)}>{label}</a>)}
          </div>
        </div>
      </div>
    </div>
  );
}
