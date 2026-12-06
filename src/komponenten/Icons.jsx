// Alle Icons sind kleine, direkt im Projekt enthaltene SVG-Zeichnungen.
// Ein einziges Icon-Bauteil sorgt für eine einheitliche Darstellung.
const symbole = {
  schliessen: <path d="M6 6l12 12M18 6 6 18" /> ,
  haus: <><path d="m3 11 9-8 9 8" /><path d="M5 10v10h5v-6h4v6h5V10" /></>,
  diagramm: <><path d="M4 20V12h4v8M10 20V7h4v13M16 20V4h4v16" /></>,
  einstellungen: <><path d="M9.8 3.4 10.4 2h3.2l.6 1.4 1.8.8 1.4-.5 2.2 2.2-.5 1.4.8 1.8 1.5.6v3.2l-1.5.6-.8 1.8.5 1.4-2.2 2.2-1.4-.5-1.8.8-.6 1.5h-3.2l-.6-1.5-1.8-.8-1.4.5-2.2-2.2.5-1.4-.8-1.8L2 12.9V9.7l1.5-.6.8-1.8-.5-1.4L6 3.7l1.4.5z" /><circle cx="12" cy="11.3" r="3" /></>,
  muenzen: <><ellipse cx="12" cy="5" rx="6" ry="2.5"/><path d="M6 5v4c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5V5M6 9v4c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5V9M6 13v4c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5v-4"/></>,
  karte: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 9h18M15 15h3"/></>,
  ebenen: <><path d="m12 3 9 5-9 5-9-5 9-5ZM3 12l9 5 9-5M3 16l9 5 9-5"/></>,
  akademisch: <><path d="m2 9 10-5 10 5-10 5L2 9ZM6 12v5c3 2.6 9 2.6 12 0v-5M22 9v6" /></>,
  plus: <path d="M12 5v14M5 12h14"/>,
  liste: <><path d="M9 6h12M9 12h12M9 18h12"/><circle cx="4" cy="6" r=".8" fill="currentColor" stroke="none"/><circle cx="4" cy="12" r=".8" fill="currentColor" stroke="none"/><circle cx="4" cy="18" r=".8" fill="currentColor" stroke="none"/></>,
  haken: <path d="m4 12 5 5L20 6"/>,
  ausrufezeichen: <><path d="M12 7v7"/><circle cx="12" cy="18" r=".7" fill="currentColor" stroke="none"/></>,
  warndreieck: <><path d="M12 3 2 21h20L12 3Z"/><path d="M12 9v5"/><circle cx="12" cy="17" r=".7" fill="currentColor" stroke="none"/></>,
  info: <><circle cx="12" cy="12" r="9"/><path d="M12 11v6"/><circle cx="12" cy="7" r=".8" fill="currentColor" stroke="none"/></>,
  wechsel: <><path d="M4 7h16l-4-4M20 17H4l4 4"/></>,
  kalender: <><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4M17 3v4M3 10h18"/></>,
  punkte: <><circle cx="5" cy="12" r="1" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1" fill="currentColor" stroke="none"/><circle cx="19" cy="12" r="1" fill="currentColor" stroke="none"/></>,
  bearbeiten: <><path d="M4 20l4-.8L20 7a2.1 2.1 0 0 0-3-3L5 16l-1 4Z"/><path d="m15 6 3 3"/></>,
  loeschen: <><path d="M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14M10 11v6M14 11v6"/></>,
}

export default function Icon({ name, size = 21, className = '' }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {symbole[name] ?? symbole.info}
    </svg>
  )
}
