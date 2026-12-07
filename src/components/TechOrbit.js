import React, { useState, useEffect } from "react";

const techItems = [
  {
    id: "ladder",
    name: "Ladder & GRAFCET",
    short: "API",
    domain: "Automatisation · API Omron",
    colorClass: "text-amber-400 border-amber-500/40 bg-amber-500/15",
    glowClass: "shadow-amber-500/25",
    context: "Cégep André-Laurendeau (2026 – En cours)",
    description:
      "Programmation séquentielle sur automates programmables industriels (API) Omron via CX-Programmer, logique Ladder et modélisation GRAFCET.",
    highlights: ["API Omron", "CX-Programmer", "Schémas & Capteurs"],
    renderIcon: () => (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M4 4v16M20 4v16" strokeLinecap="round" />
        <path d="M4 9h5M15 9h5M9 7v4M15 7v4" strokeLinecap="round" />
        <path d="M4 15h4M16 15h4" strokeLinecap="round" />
        <circle cx="12" cy="15" r="2.2" />
      </svg>
    ),
  },
  {
    id: "java",
    name: "Java",
    short: "Java",
    domain: "Génie logiciel · Production",
    colorClass: "text-orange-400 border-orange-500/40 bg-orange-500/15",
    glowClass: "shadow-orange-500/25",
    context: "Analyste-programmeur · G.P.A.C (2009 – 2013)",
    description:
      "Conception orientée objet, développement et maintenance du progiciel de gestion MUKANDA, tests fonctionnels et diagnostic système.",
    highlights: ["POO & Architecture", "Tests fonctionnels", "Progiciels"],
    renderIcon: () => <i className="fab fa-java text-2xl" />,
  },
  {
    id: "python",
    name: "Python",
    short: "Py",
    domain: "Scripting & Analyse",
    colorClass: "text-yellow-300 border-yellow-400/40 bg-yellow-400/15",
    glowClass: "shadow-yellow-400/20",
    context: "Outils d'automatisation & traitement de données",
    description:
      "Écriture de scripts clairs, automatisation de tâches techniques, manipulation de données et prototypage rapide.",
    highlights: ["Scripting", "Traitement de données", "Polyvalence"],
    renderIcon: () => <i className="fab fa-python text-2xl" />,
  },
  {
    id: "csharp",
    name: "C#",
    short: "C#",
    domain: "Applications bureaux & .NET",
    colorClass: "text-violet-300 border-violet-500/40 bg-violet-500/15",
    glowClass: "shadow-violet-500/25",
    context: "AEC Développement d'applications · Maisonneuve",
    description:
      "Développement d'applications bureaux structurées, logique événementielle et interfaces connectées aux bases de données.",
    highlights: ["Applications bureaux", "POO", "Interfaces"],
    renderIcon: () => (
      <span className="font-mono text-base font-extrabold tracking-tight">C#</span>
    ),
  },
  {
    id: "js-react",
    name: "JavaScript & React",
    short: "JS/React",
    domain: "Web interactif & IHM",
    colorClass: "text-sky-400 border-sky-500/40 bg-sky-500/15",
    glowClass: "shadow-sky-500/25",
    context: "AEC Maisonneuve & Portfolio CV",
    description:
      "Création d'interfaces réactives par composants, gestion d'état avec hooks et conception de tableaux de bord modernes.",
    highlights: ["React 18", "Composants UI", "JavaScript ES6+"],
    renderIcon: () => <i className="fab fa-react text-2xl" />,
  },
  {
    id: "html-css",
    name: "HTML5 & CSS3",
    short: "CSS",
    domain: "Intégration & UI Responsive",
    colorClass: "text-cyan-300 border-cyan-400/40 bg-cyan-400/15",
    glowClass: "shadow-cyan-400/25",
    context: "Web moderne & Tailwind CSS",
    description:
      "Mise en page responsive avec Flexbox, Grid et Tailwind CSS, animations CSS fluides et souci d'ergonomie.",
    highlights: ["Tailwind CSS", "Grid / Flexbox", "Animations CSS"],
    renderIcon: () => <i className="fab fa-css3-alt text-2xl" />,
  },
  {
    id: "sql",
    name: "SQL (MySQL / Oracle / SQL Server)",
    short: "SQL",
    domain: "Bases de données & Rapports",
    colorClass: "text-emerald-400 border-emerald-500/40 bg-emerald-500/15",
    glowClass: "shadow-emerald-500/25",
    context: "Administration & Statistiques · G.P.A.C",
    description:
      "Modélisation Merise/UML, requêtes analytiques, production de statistiques opérationnelles et administration de bases de données.",
    highlights: ["MySQL", "Oracle", "SQL Server"],
    renderIcon: () => <i className="fas fa-database text-xl" />,
  },
  {
    id: "git",
    name: "Git & GitHub",
    short: "Git",
    domain: "Versioning & Déploiement",
    colorClass: "text-rose-400 border-rose-500/40 bg-rose-500/15",
    glowClass: "shadow-rose-500/25",
    context: "Flux de travail & GitHub Pages",
    description:
      "Gestion de versions, suivi rigoureux des modifications, collaboration technique et publication continue.",
    highlights: ["Git", "GitHub", "Déploiement"],
    renderIcon: () => <i className="fab fa-git-alt text-2xl" />,
  },
];

const TechOrbit = () => {
  const [isZoneHovered, setIsZoneHovered] = useState(false);
  const [activeTech, setActiveTech] = useState(null);
  const [isPinned, setIsPinned] = useState(false);

  const isPaused = isZoneHovered || isPinned || activeTech !== null;

  useEffect(() => {
    if (!activeTech) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setActiveTech(null);
        setIsPinned(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeTech]);

  const handleZoneEnter = () => {
    setIsZoneHovered(true);
  };

  const handleZoneLeave = () => {
    setIsZoneHovered(false);
    if (!isPinned) {
      setActiveTech(null);
    }
  };

  const handleTechEnter = (tech) => {
    setActiveTech(tech);
  };

  const handleTechClick = (tech) => {
    if (activeTech?.id === tech.id && isPinned) {
      setActiveTech(null);
      setIsPinned(false);
    } else {
      setActiveTech(tech);
      setIsPinned(true);
    }
  };

  const handleClosePopup = () => {
    setActiveTech(null);
    setIsPinned(false);
  };

  const playStateStyle = {
    animationPlayState: isPaused ? "paused" : "running",
  };

  return (
    <section
      onMouseEnter={handleZoneEnter}
      onMouseLeave={handleZoneLeave}
      aria-label="Orbite interactive des langages de programmation et technologies"
      className="relative overflow-hidden rounded-2xl border border-slate-800/90 bg-slate-900/90 p-5 shadow-2xl sm:p-6"
    >
      {/* En-tête */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-amber-400">
            · Langages &amp; Automates
          </h3>
          <p className="mt-0.5 text-xs text-slate-400">
            Approchez la souris pour mettre l&apos;orbite en pause et survolez ou
            cliquez sur une icône pour afficher les détails.
          </p>
        </div>

        <span
          className={[
            "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] transition",
            isPaused
              ? "border-amber-500/40 bg-amber-500/10 text-amber-300"
              : "border-sky-500/30 bg-sky-500/10 text-sky-300",
          ].join(" ")}
        >
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              isPaused ? "bg-amber-400" : "animate-pulse bg-sky-400"
            }`}
          />
          {isPaused ? "Orbite en pause" : "En rotation"}
        </span>
      </div>

      {/* Zone orbitale */}
      <div className="orbit-stage relative mx-auto mt-4 flex h-[320px] w-full items-center justify-center sm:h-[410px]">
        {/* Halo central */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute h-44 w-44 rounded-full bg-sky-500/10 blur-3xl sm:h-60 sm:w-60"
        />

        {/* Anneaux décoratifs */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute h-[224px] w-[224px] rounded-full border border-dashed border-slate-700/70 sm:h-[324px] sm:w-[324px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute h-[150px] w-[150px] rounded-full border border-slate-800/80 sm:h-[216px] sm:w-[216px]"
        />

        {/* Noyau central */}
        <div className="pointer-events-none relative z-10 flex flex-col items-center text-center">
          <span className="font-mono text-[10px] uppercase tracking-widest text-slate-400">
            Double compétence
          </span>
          <p className="mt-1 bg-gradient-to-r from-amber-300 via-slate-100 to-sky-400 bg-clip-text text-lg font-extrabold tracking-tight text-transparent sm:text-2xl">
            Stack IT · OT
          </p>
          <span className="mt-1 font-mono text-[11px] text-slate-400">
            {techItems.length} technologies
          </span>
        </div>

        {/* Anneau tournant portant les icônes */}
        <div
          className="orbit-ring pointer-events-none absolute inset-0"
          style={playStateStyle}
        >
          {techItems.map((tech, index) => {
            const angle = (360 / techItems.length) * index;
            const isSelected = activeTech?.id === tech.id;

            return (
              <div
                key={tech.id}
                className="absolute left-1/2 top-1/2"
                style={{
                  transform: `translate(-50%, -50%) rotate(${angle}deg) translate(var(--orbit-radius)) rotate(-${angle}deg)`,
                }}
              >
                <div className="orbit-item-upright" style={playStateStyle}>
                  <button
                    type="button"
                    onMouseEnter={() => handleTechEnter(tech)}
                    onFocus={() => handleTechEnter(tech)}
                    onClick={() => handleTechClick(tech)}
                    aria-label={`Voir les détails pour ${tech.name}`}
                    className={[
                      "pointer-events-auto group relative flex h-12 w-12 items-center justify-center rounded-2xl border backdrop-blur-md transition-all duration-200 focus:outline-none sm:h-14 sm:w-14",
                      tech.colorClass,
                      isSelected
                        ? `scale-125 ring-2 ring-amber-400/80 shadow-xl ${tech.glowClass}`
                        : "hover:scale-110 shadow-lg hover:brightness-125",
                    ].join(" ")}
                  >
                    {tech.renderIcon()}
                    <span className="pointer-events-none absolute -bottom-5 whitespace-nowrap rounded bg-slate-950/90 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-slate-200 opacity-0 transition group-hover:opacity-100">
                      {tech.short}
                    </span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Pop-up de détails */}
        {activeTech && (
          <div
            role="dialog"
            aria-label={`Détails sur ${activeTech.name}`}
            className="animate-fade-up relative z-30 w-full max-w-sm rounded-2xl border border-slate-700/90 bg-slate-950/95 p-5 shadow-2xl backdrop-blur-xl"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${activeTech.colorClass}`}
                >
                  {activeTech.renderIcon()}
                </div>
                <div>
                  <span className="font-mono text-[11px] text-amber-300">
                    {activeTech.domain}
                  </span>
                  <h4 className="text-base font-bold text-slate-50">
                    {activeTech.name}
                  </h4>
                </div>
              </div>

              <button
                type="button"
                onClick={handleClosePopup}
                aria-label="Fermer les détails"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-800 text-slate-400 transition hover:border-slate-600 hover:text-slate-100"
              >
                <i className="fas fa-times text-xs" />
              </button>
            </div>

            <p className="mt-2 font-mono text-[11px] text-sky-400">
              {activeTech.context}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
              {activeTech.description}
            </p>

            <div className="mt-3 flex flex-wrap gap-1.5">
              {activeTech.highlights.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-slate-800 bg-slate-900 px-2 py-0.5 font-mono text-[11px] text-slate-200"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default TechOrbit;
