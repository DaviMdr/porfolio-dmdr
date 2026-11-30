import { useEffect, useState } from "react";
import { navItems, profile } from "../data/profile";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState("#inicio");

  useEffect(() => {
    const sections = navItems
      .map((item) => document.querySelector(item.href))
      .filter((section): section is HTMLElement => section instanceof HTMLElement);

    const onScroll = () => {
      const marker = window.scrollY + 120;
      let next = navItems[0].href;
      sections.forEach((section) => {
        if (section.offsetTop <= marker) next = `#${section.id}`;
      });
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 8) {
        next = navItems[navItems.length - 1].href;
      }
      setCurrent(next);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="site-header">
      <div className="wrap header-bar">
        <a className="brand" href="#inicio">
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path d="M8 7 4 12l4 5M16 7l4 5-4 5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <span>{profile.givenName}</span>
        </a>
        <nav id="menu" className={open ? "nav is-open" : "nav"} aria-label="Principal">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              aria-current={current === item.href ? "true" : undefined}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <button
          className="nav-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Fechar" : "Menu"}
        </button>
      </div>
    </header>
  );
}
