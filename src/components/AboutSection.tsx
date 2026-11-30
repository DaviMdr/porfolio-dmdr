import { profile } from "../data/profile";
import { revealDelay } from "../lib/useScrollReveal";

export function AboutSection() {
  const notes = [
    ["Formação", [profile.course, profile.semester].filter(Boolean).join(", ")],
    ["Instituição", profile.institutionLong],
    ["Período", profile.period],
    ["Método", profile.method],
  ].filter(([, value]) => value);

  return (
    <section id="sobre" className="section reveal" aria-labelledby="titulo-sobre">
      <div className="wrap about-grid">
        <div>
          <p className="kicker">02 — Sobre mim</p>
          <h2 id="titulo-sobre">Sobre mim</h2>
          {profile.about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <dl className="notes reveal" style={revealDelay(120)}>
          {notes.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
