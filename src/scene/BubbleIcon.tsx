/**
 * Ícones de traço das bolhas da cena, no estilo neon da ilustração.
 * Usam currentColor, então pegam a cor (--tone) da bolha.
 */
export function BubbleIcon({ name }: { name: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round">
      {ICONS[name] ?? ICONS.news}
    </svg>
  );
}

const ICONS: Record<string, JSX.Element> = {
  // hexágono com C#
  csharp: (
    <>
      <path d="M12 2.4 20.6 7.2v9.6L12 21.6 3.4 16.8V7.2Z" />
      <path d="M12.2 9.3a3 3 0 1 0 0 5.4" />
      <path d="M15 9.6v4.8M17 9.6v4.8M14.2 11h3.6M14.2 13h3.6" strokeWidth="1.2" />
    </>
  ),
  // duas metades da cobra do Python
  python: (
    <>
      <path d="M12 2.8c-3.4 0-4.4 1.3-4.4 3.1v2h4.6v.9H5.9c-1.9 0-3.1 1.4-3.1 3.6s1.2 3.6 3.1 3.6h1.7v-2.3c0-1.5 1.2-2.7 2.7-2.7h4.1c1.4 0 2.5-1.1 2.5-2.5V5.9c0-1.8-1.5-3.1-4.9-3.1Z" />
      <path d="M12 21.2c3.4 0 4.4-1.3 4.4-3.1v-2h-4.6v-.9h6.3c1.9 0 3.1-1.4 3.1-3.6s-1.2-3.6-3.1-3.6h-1.7" />
      <circle cx="10" cy="5.4" r="0.6" fill="currentColor" />
      <circle cx="14" cy="18.6" r="0.6" fill="currentColor" />
    </>
  ),
  // globo
  web: (
    <>
      <circle cx="12" cy="12" r="8.6" />
      <ellipse cx="12" cy="12" rx="3.8" ry="8.6" />
      <path d="M3.6 9h16.8M3.6 15h16.8" />
    </>
  ),
  // cérebro
  ml: (
    <>
      <path d="M11 4.2a2.8 2.8 0 0 0-4.6 1.6A3 3 0 0 0 4 10.4a3.2 3.2 0 0 0 .7 5.2A3 3 0 0 0 8 19.6a2.6 2.6 0 0 0 3 .6Z" />
      <path d="M13 4.2a2.8 2.8 0 0 1 4.6 1.6 3 3 0 0 1 2.4 4.6 3.2 3.2 0 0 1-.7 5.2 3 3 0 0 1-3.3 4 2.6 2.6 0 0 1-3-.6Z" />
      <path d="M11 4.2v16M13 4.2v16" />
      <path d="M7.2 9.4c1.2 0 2 .7 2 1.8M6.6 14.2c1.4.2 2.4-.6 2.6-1.6M16.8 9.4c-1.2 0-2 .7-2 1.8M17.4 14.2c-1.4.2-2.4-.6-2.6-1.6" strokeWidth="1.3" />
    </>
  ),
  // controle de videogame
  jogos: (
    <>
      <path d="M7.2 8h9.6a4.6 4.6 0 0 1 4.5 3.7l.7 3.6a2.6 2.6 0 0 1-4.6 2.1L15.6 15H8.4l-1.8 2.4A2.6 2.6 0 0 1 2 15.3l.7-3.6A4.6 4.6 0 0 1 7.2 8Z" />
      <path d="M7.6 10.4v3.2M6 12h3.2" />
      <circle cx="15.6" cy="11.2" r="0.8" fill="currentColor" />
      <circle cx="17.6" cy="13" r="0.8" fill="currentColor" />
      <path d="M12 8V5.4h2" />
    </>
  ),
  // castelo (novidades do RPG)
  news: (
    <>
      <path d="M4 21V9h2.5V6.5H9V9h2V4h2v5h2V6.5h2.5V9H20v12Z" />
      <path d="M10 21v-3.5a2 2 0 0 1 4 0V21" />
      <path d="M12 4V2.2l2.4.9L12 4" />
    </>
  ),
};
