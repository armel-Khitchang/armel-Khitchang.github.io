import React from "react";

const transferable = [
  {
    title: "Analyse et résolution de problèmes",
    desc: "Capacité à identifier les anomalies et à rechercher des solutions adaptées.",
  },
  {
    title: "Rigueur et précision",
    desc: "Respect des procédures, des consignes et des exigences techniques.",
  },
  {
    title: "Esprit analytique",
    desc: "Compréhension du fonctionnement de systèmes complexes.",
  },
  {
    title: "Vérification et dépannage",
    desc: "Expérience dans les tests et la recherche de dysfonctionnements.",
  },
  {
    title: "Travail d'équipe",
    desc: "Collaboration efficace avec différents intervenants (TI, opérations, terrain).",
  },
  {
    title: "Communication & Adaptabilité",
    desc: "Transmission claire des informations techniques et facilité à apprendre de nouvelles technologies.",
  },
];

const languages = [
  { name: "Français", level: "Avancé" },
  { name: "Anglais", level: "Intermédiaire" },
];

const OtherSkills = () => {
  return (
    <section className="h-full rounded-2xl border border-slate-800/90 bg-slate-900/90 p-6 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-400">
            <i className="fas fa-check-double" />
          </div>
          <h2 className="text-lg font-bold text-slate-50">
            Compétences transférables &amp; Langues
          </h2>
        </div>

        <div className="flex gap-2">
          {languages.map((lang) => (
            <span
              key={lang.name}
              className="rounded-lg border border-slate-700 bg-slate-950/70 px-2.5 py-1 font-mono text-xs text-slate-200"
            >
              {lang.name} : <span className="text-sky-400">{lang.level}</span>
            </span>
          ))}
        </div>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {transferable.map((skill) => (
          <div
            key={skill.title}
            className="rounded-xl border border-slate-800 bg-slate-950/60 p-3.5"
          >
            <div className="flex items-center gap-2 text-xs font-bold text-slate-100">
              <i className="fas fa-check-circle text-emerald-400" />
              <span>{skill.title}</span>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
              {skill.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default OtherSkills;
