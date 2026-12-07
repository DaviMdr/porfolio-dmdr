import { useEffect, useRef } from "react";
import type { NewsItem } from "../data/types";
import { useLang } from "../i18n";
import { highlightEnds } from "../lib/news";

type Props = {
  item: NewsItem;
  onClose: () => void;
  onOpen: (item: NewsItem) => void;
};

export function NewsDialog({ item, onClose, onOpen }: Props) {
  const cardRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;
  const { t } = useLang();
  const until = highlightEnds(item).toLocaleDateString(t.dateLocale);

  useEffect(() => {
    const previous = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onCloseRef.current();
        return;
      }
      if (event.key !== "Tab" || !cardRef.current) return;
      const focusable = [...cardRef.current.querySelectorAll<HTMLElement>("button:not([disabled]), a[href]")];
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;
      if (event.shiftKey && (active === first || !cardRef.current.contains(active))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (active === last || !cardRef.current.contains(active))) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      previous?.focus({ preventScroll: true });
    };
  }, [item.id]);

  return (
    <div className="news-backdrop" onClick={onClose}>
      <div
        ref={cardRef}
        className="news-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="news-title"
        onClick={(event) => event.stopPropagation()}
      >
        <p className="kicker">{t.newsKicker(until)}</p>
        <h3 id="news-title">{item.title}</h3>
        <p>{item.description}</p>
        <div className="actions">
          <button type="button" className="btn btn-primary" onClick={() => onOpen(item)}>
            {t.seeProjects}
          </button>
          <button ref={closeRef} type="button" className="btn btn-ghost" onClick={onClose}>
            {t.close}
          </button>
        </div>
      </div>
    </div>
  );
}
