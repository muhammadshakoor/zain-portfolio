"use client";

// Tabs used in the case-study cards: each tab shows its own panel inside a window frame.
// Arrow keys move between tabs.
import { useId, useRef, useState, type ReactNode } from "react";

export type Tab = { label: string; content: ReactNode };

export default function Tabs({
  label,
  windowTitle,
  tabs,
  stat,
}: {
  label: string;
  windowTitle: string;
  tabs: Tab[];
  stat: { n: string; t: string };
}) {
  const [active, setActive] = useState(0);
  const id = useId();
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  function onKeyDown(event: React.KeyboardEvent, i: number) {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const next = (i + (event.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length;
    setActive(next);
    buttons.current[next]?.focus();
  }

  return (
    <div className="case-visual">
      <div className="tabs" role="tablist" aria-label={label}>
        {tabs.map((tab, i) => (
          <button
            key={tab.label}
            ref={(el) => { buttons.current[i] = el; }}
            className="tab"
            type="button"
            role="tab"
            id={`${id}-t${i}`}
            aria-selected={i === active}
            aria-controls={`${id}-p${i}`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            onKeyDown={(e) => onKeyDown(e, i)}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div className="window">
        <div className="window-bar" aria-hidden="true">
          <span></span><span></span><span></span><p>{windowTitle}</p>
        </div>
        <div className="window-body">
          {tabs.map((tab, i) => (
            <div
              key={tab.label}
              className="panel"
              role="tabpanel"
              id={`${id}-p${i}`}
              aria-labelledby={`${id}-t${i}`}
              hidden={i !== active}
            >
              {tab.content}
            </div>
          ))}
        </div>
        <div className="stat-float"><p className="n">{stat.n}</p><p className="t">{stat.t}</p></div>
      </div>
    </div>
  );
}
