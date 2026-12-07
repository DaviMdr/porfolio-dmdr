import { news } from "../data/news";
import { profile } from "../data/profile";
import { localize, useLang } from "../i18n";
import { isHighlighted, visibleNews } from "../lib/news";
import { revealDelay } from "../lib/useScrollReveal";

function displayUrl(url: string) {
  return url.replace(/^https?:\/\//, "").replace(/\/$/, "");
}

export function ContactSection() {
  const { lang, t } = useLang();
  const archive = visibleNews(news).map((item) => localize(item, lang));
  const resumeUrl = profile.links.resume && !/^https?:/.test(profile.links.resume) ? `${import.meta.env.BASE_URL}${profile.links.resume}` : profile.links.resume;

  return (
    <section id="contato" className="section reveal" aria-labelledby="titulo-contato">
      <div className="wrap">
        <p className="kicker">{t.kickers.contato}</p>
        <h2 id="titulo-contato">{t.contactTitle}</h2>
        <ul className="contact-list reveal" style={revealDelay(80)}>
          <li>
            <span>GitHub</span>
            {profile.links.github ? (
              <a href={profile.links.github} target="_blank" rel="noreferrer">
                {displayUrl(profile.links.github)}
              </a>
            ) : (
              <span className="missing">{t.missing}</span>
            )}
          </li>
          <li>
            <span>LinkedIn</span>
            {profile.links.linkedin ? (
              <a href={profile.links.linkedin} target="_blank" rel="noreferrer">
                {displayUrl(profile.links.linkedin)}
              </a>
            ) : (
              <span className="missing">{t.missing}</span>
            )}
          </li>
          <li>
            <span>{t.email}</span>
            {profile.links.email.includes("@") ? (
              <a href={`mailto:${profile.links.email}`}>{profile.links.email}</a>
            ) : (
              <span className="missing">{t.missing}</span>
            )}
          </li>
          <li>
            <span>{t.resume}</span>
            {resumeUrl ? (
              <a href={resumeUrl} target="_blank" rel="noreferrer">
                {t.openResume}
              </a>
            ) : (
              <span className="missing">{t.missing}</span>
            )}
          </li>
        </ul>
        {archive.length > 0 ? (
          <div className="archive reveal" style={revealDelay(160)}>
            <h3>{t.newsTitle}</h3>
            <ul>
              {archive.map((item) => (
                <li key={item.id}>
                  <strong>{item.title}</strong>
                  <span>{item.description}</span>
                  {isHighlighted(item) ? <em>{t.highlighted}</em> : <em>{t.archived}</em>}
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </section>
  );
}
