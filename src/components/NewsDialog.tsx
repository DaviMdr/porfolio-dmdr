import { useEffect, useRef } from "react";
import type { NewsItem } from "../data/types";
import { highlightEnds } from "../lib/news";

type Props = {
  item: NewsItem;
  onClose: () => void;
  onOpen: (item: NewsItem) => void;
};

export function NewsDialog({ item, onClose, onOpen }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;
  const until = highlightEnds(item).toLocaleDateString("pt-BR");

  useEffect(() => {
    const previous = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onCloseRef.current();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      previous?.focus();
    };
  }, [item.id]);

  return (
    <div className="news-backdrop" onClick={onClose}>
      <div
        className="news-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="news-title"
        onClick={(event) => event.stopPropagation()}
      >
        <p className="kicker">Novidade · destaque até {until}</p>
        <h3 id="news-title">{item.title}</h3>
        <p>{item.description}</p>
        <div className="actions">
          <button type="button" className="btn btn-primary" onClick={() => onOpen(item)}>
            Ver projetos
          </button>
          <button ref={closeRef} type="button" className="btn btn-ghost" onClick={onClose}>
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
}
