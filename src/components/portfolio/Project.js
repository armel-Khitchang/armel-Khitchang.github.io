import React, { useState, useEffect } from "react";

const SchematicPreview = ({ type }) => {
  if (type === "ladder") {
    return (
      <svg
        viewBox="0 0 360 170"
        className="h-full w-full bg-slate-950 p-3"
        aria-hidden="true"
      >
        <line x1="24" y1="20" x2="24" y2="150" stroke="#f59e0b" strokeWidth="3" />
        <line x1="336" y1="20" x2="336" y2="150" stroke="#f59e0b" strokeWidth="3" />
        {/* Rung 1 */}
        <line x1="24" y1="55" x2="80" y2="55" stroke="#38bdf8" strokeWidth="2" />
        <line x1="80" y1="42" x2="80" y2="68" stroke="#38bdf8" strokeWidth="2" />
        <line x1="96" y1="42" x2="96" y2="68" stroke="#38bdf8" strokeWidth="2" />
        <text x="72" y="34" fill="#94a3b8" fontSize="10" fontFamily="monospace">I0.00</text>
        <line x1="96" y1="55" x2="170" y2="55" stroke="#38bdf8" strokeWidth="2" />
        <line x1="170" y1="42" x2="170" y2="68" stroke="#38bdf8" strokeWidth="2" />
        <line x1="186" y1="42" x2="186" y2="68" stroke="#38bdf8" strokeWidth="2" />
        <line x1="168" y1="66" x2="188" y2="44" stroke="#f43f5e" strokeWidth="2" />
        <text x="163" y="34" fill="#94a3b8" fontSize="10" fontFamily="monospace">I0.01</text>
        <line x1="186" y1="55" x2="280" y2="55" stroke="#38bdf8" strokeWidth="2" />
        <circle cx="294" cy="55" r="14" fill="none" stroke="#10b981" strokeWidth="2.5" />
        <text x="278" y="34" fill="#10b981" fontSize="10" fontFamily="monospace">Q100.00</text>
        <line x1="308" y1="55" x2="336" y2="55" stroke="#38bdf8" strokeWidth="2" />
        {/* Latch */}
        <path d="M 55 55 L 55 105 L 80 105" fill="none" stroke="#38bdf8" strokeWidth="2" />
        <line x1="80" y1="92" x2="80" y2="118" stroke="#38bdf8" strokeWidth="2" />
        <line x1="96" y1="92" x2="96" y2="118" stroke="#38bdf8" strokeWidth="2" />
        <path d="M 96 105 L 135 105 L 135 55" fill="none" stroke="#38bdf8" strokeWidth="2" />
        <text x="68" y="135" fill="#64748b" fontSize="10" fontFamily="monospace">
          CX-PROGRAMMER · LADDER / GRAFCET
        </text>
      </svg>
    );
  }

  if (type === "motor") {
    return (
      <svg
        viewBox="0 0 360 170"
        className="h-full w-full bg-slate-950 p-3"
        aria-hidden="true"
      >
        <line x1="60" y1="25" x2="300" y2="25" stroke="#f59e0b" strokeWidth="2.5" />
        <line x1="120" y1="25" x2="120" y2="60" stroke="#94a3b8" strokeWidth="2" />
        <line x1="180" y1="25" x2="180" y2="60" stroke="#94a3b8" strokeWidth="2" />
        <line x1="240" y1="25" x2="240" y2="60" stroke="#94a3b8" strokeWidth="2" />
        <rect x="102" y="60" width="156" height="32" rx="6" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />
        <text x="135" y="80" fill="#38bdf8" fontSize="11" fontFamily="monospace">KM1 · RELAIS</text>
        <line x1="180" y1="92" x2="180" y2="114" stroke="#94a3b8" strokeWidth="2" />
        <circle cx="180" cy="134" r="22" fill="#0f172a" stroke="#f59e0b" strokeWidth="2.5" />
        <text x="169" y="139" fill="#f59e0b" fontSize="14" fontWeight="bold" fontFamily="monospace">M~</text>
        <text x="220" y="140" fill="#64748b" fontSize="10" fontFamily="monospace">COMMANDE MOTEUR</text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 360 170"
      className="h-full w-full bg-slate-950 p-3"
      aria-hidden="true"
    >
      <rect x="28" y="45" width="90" height="70" rx="10" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />
      <text x="44" y="84" fill="#38bdf8" fontSize="11" fontFamily="monospace">CAPTEUR</text>
      <line x1="118" y1="80" x2="195" y2="80" stroke="#f59e0b" strokeWidth="2.5" strokeDasharray="6 4" />
      <polygon points="195,74 207,80 195,86" fill="#f59e0b" />
      <rect x="210" y="40" width="120" height="80" rx="10" fill="#0f172a" stroke="#10b981" strokeWidth="2" />
      <text x="235" y="75" fill="#10b981" fontSize="12" fontFamily="monospace">API IN</text>
      <text x="227" y="96" fill="#94a3b8" fontSize="10" fontFamily="monospace">24 VDC / PNP</text>
      <text x="90" y="145" fill="#64748b" fontSize="10" fontFamily="monospace">INSTRUMENTATION &amp; MESURE</text>
    </svg>
  );
};

const Project = ({ item }) => {
  const [showInfo, setShowInfo] = useState(false);

  useEffect(() => {
    if (!showInfo) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setShowInfo(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [showInfo]);

  return (
    <>
      <article className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-800/90 bg-slate-900/90 shadow-xl transition hover:border-amber-500/40">
        <div>
          {/* Aperçu visuel 16:9 */}
          <button
            type="button"
            onClick={() => setShowInfo(true)}
            className="relative block aspect-video w-full overflow-hidden border-b border-slate-800 text-left focus:outline-none"
          >
            {item.picture ? (
              <img
                src={item.picture}
                alt={item.name}
                className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
              />
            ) : (
              <SchematicPreview type={item.diagramType} />
            )}
            <span className="absolute left-3 top-3 rounded-lg border border-slate-700/90 bg-slate-950/85 px-2.5 py-1 font-mono text-[11px] text-amber-300 backdrop-blur-sm">
              {item.category}
            </span>
          </button>

          <div className="p-5">
            <p className="font-mono text-[11px] text-sky-400">{item.context}</p>
            <h2 className="mt-1 text-lg font-bold text-slate-100">
              {item.name}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">
              {item.summary}
            </p>
          </div>
        </div>

        <div className="border-t border-slate-800/80 px-5 py-4">
          <div className="flex flex-wrap gap-1.5">
            {item.tools.map((tool) => (
              <span
                key={tool}
                className="rounded-md border border-slate-700/80 bg-slate-950/70 px-2.5 py-1 font-mono text-[11px] text-slate-300"
              >
                {tool}
              </span>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setShowInfo(true)}
            className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-amber-400 transition hover:text-amber-300"
          >
            <span>Voir les détails techniques</span>
            <i className="fas fa-arrow-right text-[10px]" />
          </button>
        </div>
      </article>

      {/* Modale accessible */}
      {showInfo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby={`modal-title-${item.id}`}
          onClick={() => setShowInfo(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-fade-up w-full max-w-xl rounded-2xl border border-slate-700 bg-slate-900 p-6 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="font-mono text-xs text-amber-400">
                  {item.category} · {item.context}
                </span>
                <h2
                  id={`modal-title-${item.id}`}
                  className="mt-1 text-xl font-bold text-slate-50"
                >
                  {item.name}
                </h2>
              </div>
              <button
                type="button"
                aria-label="Fermer la fenêtre"
                onClick={() => setShowInfo(false)}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-700 text-slate-400 transition hover:border-slate-500 hover:text-slate-100"
              >
                <i className="fas fa-times" />
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              {item.info}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {item.tools.map((tool) => (
                <span
                  key={tool}
                  className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-1 font-mono text-xs text-sky-300"
                >
                  {tool}
                </span>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap justify-end gap-3 border-t border-slate-800 pt-4">
              {item.source && (
                <a
                  href={item.source}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800 px-4 py-2 text-xs font-semibold text-slate-100 transition hover:border-sky-400"
                >
                  <i className="fab fa-github" />
                  <span>GitHub</span>
                </a>
              )}
              <button
                type="button"
                onClick={() => setShowInfo(false)}
                className="rounded-xl bg-amber-500 px-4 py-2 text-xs font-bold text-slate-950 transition hover:bg-amber-400"
              >
                Fermer
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Project;
