// Every icon on the site, drawn as inline SVG. Use: <Icon name="wa" className="ic" />
type IconDef = { viewBox: string; fill?: boolean; width?: number; d: string };

const ICONS = {
  wa: { viewBox: "0 0 32 32", fill: true, d: "M16 3C9 3 3.3 8.6 3.3 15.6c0 2.4.7 4.7 1.9 6.7L3 29l6.9-2.2c1.9 1 4 1.6 6.1 1.6 7 0 12.7-5.7 12.7-12.7S23 3 16 3zm0 23.1c-2 0-3.9-.6-5.5-1.6l-.4-.2-4.1 1.3 1.3-4-.3-.4a10.4 10.4 0 0 1-1.6-5.6C5.4 9.8 10.2 5 16 5.1c5.8 0 10.5 4.7 10.5 10.5S21.8 26.1 16 26.1zm5.8-7.8c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-.3-.2-1.3-.5-2.6-1.6-1-.9-1.6-1.9-1.8-2.2-.2-.3 0-.5.1-.7l.5-.6c.2-.2.2-.3.3-.6.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.1-1.2 2.8s1.2 3.2 1.4 3.5c.2.2 2.4 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.3 1.5.2 2.1.1.6-.1 1.9-.8 2.2-1.5.3-.7.3-1.4.2-1.5-.1-.2-.3-.3-.6-.4z" },
  in: { viewBox: "0 0 24 24", fill: true, d: "M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45z" },
  check: { viewBox: "0 0 20 20", width: 2.2, d: "M4.5 10.5l3.5 3.5 7.5-8" },
  x: { viewBox: "0 0 20 20", width: 2, d: "M6 6l8 8M14 6l-8 8" },
  chev: { viewBox: "0 0 24 24", width: 2, d: "M6 9l6 6 6-6" },
  arrow: { viewBox: "0 0 24 24", width: 2, d: "M5 12h14M13 6l6 6-6 6" },
  plus: { viewBox: "0 0 24 24", width: 2, d: "M12 5v14M5 12h14" },
  flag: { viewBox: "0 0 24 24", d: "M5 21V4M5 4h11l-2 4 2 4H5" },
  building: { viewBox: "0 0 24 24", d: "M4 21h16M6 21V5a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v16M9 8h2M13 8h2M9 12h2M13 12h2M10 21v-4h4v4" },
  file: { viewBox: "0 0 24 24", d: "M14 3H7a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1V7l-4-4zM14 3v4h4M9 13h6M9 17h6" },
  image: { viewBox: "0 0 24 24", d: "M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4M15 9h.01" },
  box: { viewBox: "0 0 24 24", d: "M21 8l-9-5-9 5v8l9 5 9-5V8zM3 8l9 5 9-5M12 13v8" },
  shield: { viewBox: "0 0 24 24", d: "M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6l8-3zM9 12l2 2 4-4" },
  tag: { viewBox: "0 0 24 24", d: "M3 12V4a1 1 0 0 1 1-1h8l9 9-9 9-9-9zM7.5 7.5h.01" },
  cart: { viewBox: "0 0 24 24", d: "M3 4h2l2.4 11h10.2L20 8H6.2M9 20h.01M17 20h.01" },
  store: { viewBox: "0 0 24 24", d: "M4 10h16M5 10l1.5-6h11L19 10M5 10v10h14V10M10 20v-5h4v5" },
  heart: { viewBox: "0 0 24 24", d: "M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" },
  video: { viewBox: "0 0 24 24", d: "M3 7h12v10H3zM15 11l6-4v10l-6-4" },
  bag: { viewBox: "0 0 24 24", d: "M5 8h14l-1 12H6L5 8zM9 8V6a3 3 0 0 1 6 0v2" },
  globe: { viewBox: "0 0 24 24", d: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c2.5 2.5 3.8 5.5 3.8 9s-1.3 6.5-3.8 9c-2.5-2.5-3.8-5.5-3.8-9S9.5 5.5 12 3z" },
} satisfies Record<string, IconDef>;

export type IconName = keyof typeof ICONS;

export default function Icon({ name, className }: { name: IconName; className?: string }) {
  const icon: IconDef = ICONS[name];
  return (
    <svg className={className} viewBox={icon.viewBox} aria-hidden="true" focusable="false">
      {icon.fill ? (
        <path fill="currentColor" d={icon.d} />
      ) : (
        <path
          fill="none"
          stroke="currentColor"
          strokeWidth={icon.width ?? 1.8}
          strokeLinecap="round"
          strokeLinejoin="round"
          d={icon.d}
        />
      )}
    </svg>
  );
}
