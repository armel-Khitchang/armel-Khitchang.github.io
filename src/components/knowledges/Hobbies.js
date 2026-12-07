import React from "react";

const qualities = [
  "Motivation et volonté d'apprendre",
  "Autonomie et sens des responsabilités",
  "Esprit d'équipe et collaboration",
  "Ponctualité et professionnalisme",
  "Capacité d'adaptation",
  "Sens de l'observation et souci du travail bien fait",
];

const hobbies = [
  { icon: "fas fa-book", label: "Lecture technique" },
  { icon: "fas fa-basketball-ball", label: "Basketball" },
  { icon: "fas fa-running", label: "Course à pied" },
  { icon: "fas fa-rocket", label: "Espace & sciences" },
  { icon: "fas fa-microchip", label: "Technologies & systèmes" },
];

const Hobbies = () => {
  return (
    <section className="flex h-full flex-col justify-between rounded-2xl border border-slate-800/90 bg-slate-900/90 p-6 shadow-xl">
      <div>
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-500/15 text-amber-400">
            <i className="fas fa-user-check" />
          </div>
          <h2 className="text-lg font-bold text-slate-50">
            Qualités &amp; Intérêts
          </h2>
        </div>

        <ul className="mt-4 space-y-2">
          {qualities.map((q) => (
            <li
              key={q}
              className="flex items-center gap-2.5 text-xs font-medium text-slate-300"
            >
              <i className="fas fa-angle-right text-amber-400" />
              <span>{q}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 border-t border-slate-800 pt-4">
        <h3 className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
          Centres d&apos;intérêt
        </h3>
        <div className="mt-3 flex flex-wrap gap-2">
          {hobbies.map((hobby) => (
            <span
              key={hobby.label}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-950/70 px-3 py-1.5 text-xs text-slate-300"
            >
              <i className={`${hobby.icon} text-sky-400`} />
              <span>{hobby.label}</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hobbies;
