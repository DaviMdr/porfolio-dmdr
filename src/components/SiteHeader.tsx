import { useEffect, useRef, useState } from "react";
import { navItems, profile } from "../data/profile";
import { useLang } from "../i18n";

export function SiteHeader() {
  const { lang, t, setLang } = useLang();
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState("#inicio");
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const sections = navItems
      .map((item) => document.querySelector(item.href))
      .filter((section): section is HTMLElement => section instanceof HTMLElement);

    const onScroll = () => {
      const marker = window.scrollY + 120;
      let next: string = navItems[0].href;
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
    const onPointer = (event: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  return (
    <header ref={headerRef} className="site-header">
      <div className="wrap header-bar">
        <a className="brand" href="#inicio">
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path d="M8 7 4 12l4 5M16 7l4 5-4 5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <span>{profile.givenName}</span>
        </a>
        <nav id="menu" className={open ? "nav is-open" : "nav"} aria-label={t.navLabel}>
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              aria-current={current === item.href ? "true" : undefined}
              onClick={() => setOpen(false)}
            >
              {t.nav[item.id]}
            </a>
          ))}
        </nav>
        <div className="header-tools">
          <button
            className="lang-toggle"
            type="button"
            lang={lang === "pt" ? "en" : "pt-BR"}
            aria-label={t.langButtonLabel}
            title={t.langButtonLabel}
            onClick={() => setLang(lang === "pt" ? "en" : "pt")}
          >
            {t.langButton}
          </button>
          <button
            className="nav-toggle"
            type="button"
            aria-expanded={open}
            aria-controls="menu"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? t.close : t.menu}
          </button>
        </div>
      </div>
    </header>
  );
}
