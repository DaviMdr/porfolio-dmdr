import { news } from "../data/news";
import { revealDelay } from "../lib/useScrollReveal";
import { profile } from "../data/profile";
import { isHighlighted, visibleNews } from "../lib/news";

function displayUrl(url: string) {
  return url.replace(/^https?:\/\//, "").replace(/\/$/, "");
}

export function ContactSection() {
  const archive = visibleNews(news);

  return (
    <section id="contato" className="section reveal" aria-labelledby="titulo-contato">
      <div className="wrap">
        <p className="kicker">05 — Contato</p>
        <h2 id="titulo-contato">Contato</h2>
        <ul className="contact-list reveal" style={revealDelay(80)}>
          <li>
            <span>GitHub</span>
            {profile.links.github ? (
              <a href={profile.links.github} target="_blank" rel="noreferrer">
                {displayUrl(profile.links.github)}
              </a>
            ) : (
              <span className="missing">A definir</span>
            )}
          </li>
          <li>
            <span>LinkedIn</span>
            {profile.links.linkedin ? (
              <a href={profile.links.linkedin} target="_blank" rel="noreferrer">
                {displayUrl(profile.links.linkedin)}
              </a>
            ) : (
              <span className="missing">A definir</span>
            )}
          </li>
          <li>
            <span>E-mail</span>
            {profile.links.email.includes("@") ? (
              <a href={`mailto:${profile.links.email}`}>{profile.links.email}</a>
            ) : (
              <span className="missing">A definir</span>
            )}
          </li>
          <li>
            <span>Currículo</span>
            {profile.links.resume ? (
              <a href={profile.links.resume}>Abrir currículo</a>
            ) : (
              <span className="missing">A definir</span>
            )}
          </li>
        </ul>
        {archive.length > 0 ? (
          <div className="archive reveal" style={revealDelay(160)}>
            <h3>Novidades</h3>
            <ul>
              {archive.map((item) => (
                <li key={item.id}>
                  <strong>{item.title}</strong>
                  <span>{item.description}</span>
                  {isHighlighted(item) ? <em>Em destaque</em> : <em>No acervo</em>}
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </section>
  );
}
