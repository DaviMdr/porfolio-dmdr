import type { CSSProperties } from "react";
import type { NewsItem, Thought } from "../data/types";

type Props = {
  thoughts: Thought[];
  news: { item: NewsItem; fresh: boolean }[];
  activeId: string | null;
  onThought: (thought: Thought) => void;
  onNews: (item: NewsItem) => void;
};

export function ThoughtLayer({ thoughts, news, activeId, onThought, onNews }: Props) {
  return (
    <div className="thought-layer">
      {thoughts.map((thought) => (
        <button
          key={thought.id}
          type="button"
          className={activeId === thought.id ? "thought is-active" : "thought"}
          style={{ left: thought.position.x, top: thought.position.y, "--tone": thought.color } as CSSProperties}
          aria-pressed={activeId === thought.id}
          onClick={() => onThought(thought)}
        >
          <Bubble label={thought.label} phrase={thought.phrase} color={thought.color} icon={thought.id} />
        </button>
      ))}
      {news.map(({ item, fresh }) => (
        <button
          key={item.id}
          type="button"
          className={["thought", "thought-news", fresh ? "is-fresh" : "", activeId === item.id ? "is-active" : ""].filter(Boolean).join(" ")}
          style={{ left: item.position.x, top: item.position.y, "--tone": fresh ? item.color : "#c4b5fd" } as CSSProperties}
          aria-pressed={activeId === item.id}
          onClick={() => onNews(item)}
        >
          <Bubble label={item.label} phrase={item.phrase} color={fresh ? item.color : "#c4b5fd"} icon="news" fresh={fresh} />
        </button>
      ))}
    </div>
  );
}

function Bubble({ label, phrase, color, icon, fresh = false }: { label: string; phrase: string; color: string; icon: string; fresh?: boolean }) {
  return (
    <span className="thought-bubble">
      <span className="thought-icon" style={{ color, borderColor: color }} aria-hidden="true">
        <Icon name={icon} />
      </span>
      <span className="thought-copy">
        <strong>
          {label}
          {fresh ? <em> novo</em> : null}
        </strong>
        <span>{phrase}</span>
      </span>
    </span>
  );
}

function Icon({ name }: { name: string }) {
  if (name === "csharp") return <span className="glyph">C#</span>;
  if (name === "python") return <PythonMark />;
  if (name === "ml") return <NodesMark />;
  if (name === "web") return <GlobeMark />;
  if (name === "jogos") return <PadMark />;
  return <SparkMark />;
}

function PythonMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path fill="currentColor" d="M12 3c-3.2 0-3.6 1.4-3.6 3.1v1.6h7.2V8.4h1.2c1.7 0 2.7 1 2.7 2.8v3.2c0 1.9-1.2 3.1-3.2 3.1h-1.8v-2.2c0-1.6-1.3-2.8-3-2.8H8.2c-1.6 0-2.7-1-2.7-2.6V6.2C5.5 4.3 7.1 3 12 3Zm-1.2 2.2a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6Z" />
      <path fill="currentColor" d="M12 21c3.2 0 3.6-1.4 3.6-3.1v-1.6H8.4v-.7H7.2c-1.7 0-2.7-1-2.7-2.8v-3.2c0-1.9 1.2-3.1 3.2-3.1h1.8v2.2c0 1.6 1.3 2.8 3 2.8h3.3c1.6 0 2.7 1 2.7 2.6v3.7c0 1.9-1.6 3.2-6.5 3.2Zm1.2-2.2a.8.8 0 1 1 0-1.6.8.8 0 0 1 0 1.6Z" />
    </svg>
  );
}

function NodesMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="6" cy="8" r="2.2" fill="currentColor" />
      <circle cx="16" cy="6" r="2.2" fill="currentColor" />
      <circle cx="18" cy="16" r="2.2" fill="currentColor" />
      <circle cx="8" cy="17" r="2.2" fill="currentColor" />
      <path d="M8 8.5 14 6.8M7.5 16.2 16.2 15.2M8 9.8 9 15" stroke="currentColor" strokeWidth="1.4" fill="none" />
    </svg>
  );
}

function GlobeMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="7" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="M5 12h14M12 5c2 2.2 2 11.8 0 14M12 5c-2 2.2-2 11.8 0 14" fill="none" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

function PadMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="8" width="18" height="9" rx="3" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="M8 12.5h3M9.5 11v3M16 11.5h.01M18 14h.01" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function SparkMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 3.5 13.6 9 19 10.5 13.6 12 12 17.5 10.4 12 5 10.5 10.4 9Z" fill="currentColor" />
    </svg>
  );
}
