import { profiles } from "../data/profile";
import { useLang } from "../i18n";
import { revealDelay } from "../lib/useScrollReveal";

export function AboutSection() {
  const { lang, t } = useLang();
  const profile = profiles[lang];
  const notes = [
    [t.notes.course, [profile.course, profile.semester].filter(Boolean).join(", ")],
    [t.notes.institution, profile.institutionLong],
    [t.notes.period, profile.period],
    [t.notes.method, profile.method],
  ].filter(([, value]) => value);

  return (
    <section id="sobre" className="section reveal" aria-labelledby="titulo-sobre">
      <div className="wrap about-grid">
        <div>
          <p className="kicker">{t.kickers.sobre}</p>
          <h2 id="titulo-sobre">{t.aboutTitle}</h2>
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
