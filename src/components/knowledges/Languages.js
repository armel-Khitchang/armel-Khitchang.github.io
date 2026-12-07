import React from "react";

const electricalGroups = [
  {
    category: "Automates & Logique industrielle",
    items: [
      "Automates programmables Omron (API)",
      "Logiciel CX-Programmer",
      "Programmation Ladder",
      "Logique GRAFCET",
    ],
  },
  {
    category: "Électricité, Schémas & Commande",
    items: [
      "Lecture et interprétation de schémas électriques",
      "Circuits de commande et protection des moteurs",
      "Moteurs électriques, contacteurs et relais",
      "Électronique et composants électriques",
    ],
  },
  {
    category: "Laboratoire, Mesure & Sécurité",
    items: [
      "Montages électriques en laboratoire",
      "Capteurs industriels & instrumentation",
      "Multimètre & appareils de mesure",
      "Santé et sécurité au travail (SST)",
    ],
  },
];

const softwareGroups = [
  {
    category: "Programmation & Web",
    items: ["Java", "Python", "C#", "JavaScript", "HTML / CSS", "React"],
  },
  {
    category: "Bases de données & Modélisation",
    items: ["MySQL", "Oracle", "SQL Server", "UML", "Merise"],
  },
  {
    category: "Outils & Méthodologie",
    items: [
      "Git / GitHub",
      "Microsoft Office",
      "Cigo Tracker",
      "Diagnostic système",
      "Tests fonctionnels",
    ],
  },
];

const Languages = () => {
  return (
    <section className="grid gap-5 lg:grid-cols-2">
      {/* Bloc principal : Génie électrique */}
      <div className="rounded-2xl border border-amber-500/35 bg-gradient-to-br from-amber-500/[0.07] via-slate-900/95 to-slate-900/95 p-6 shadow-xl">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-amber-500/30 bg-amber-500/15 text-amber-400">
            <i className="fas fa-bolt" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-50">
              Génie électrique &amp; Automatisation
            </h2>
            <p className="font-mono text-xs text-amber-300">
              Cœur de reconversion · Cégep André-Laurendeau
            </p>
          </div>
        </div>

        <div className="mt-5 space-y-4">
          {electricalGroups.map((group) => (
            <div key={group.category}>
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-400">
                {group.category}
              </h3>
              <div className="mt-2 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-lg border border-amber-500/25 bg-slate-950/70 px-3 py-1.5 text-xs font-medium text-slate-200"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bloc atout transférable : Informatique */}
      <div className="rounded-2xl border border-sky-500/30 bg-gradient-to-br from-sky-500/[0.06] via-slate-900/95 to-slate-900/95 p-6 shadow-xl">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-sky-500/30 bg-sky-500/15 text-sky-400">
            <i className="fas fa-laptop-code" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-50">
              Atout Informatique &amp; Systèmes (IT/OT)
            </h2>
            <p className="font-mono text-xs text-sky-300">
              Compétences complémentaires · 10+ ans en logiciel
            </p>
          </div>
        </div>

        <div className="mt-5 space-y-4">
          {softwareGroups.map((group) => (
            <div key={group.category}>
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-400">
                {group.category}
              </h3>
              <div className="mt-2 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-lg border border-sky-500/20 bg-slate-950/70 px-3 py-1.5 font-mono text-xs text-slate-200"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Languages;
