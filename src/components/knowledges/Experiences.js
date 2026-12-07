import React from "react";

const formations = [
  {
    period: "2026 – En cours",
    title: "Techniques de génie électrique – Automatisation et contrôle",
    place: "Cégep André-Laurendeau, Montréal",
    badge: "En cours · 1re année",
    details: [
      "Électricité, circuits électriques et électronique des composants.",
      "Lecture de schémas électriques, circuits de commande et protection des moteurs.",
      "Automates programmables industriels (API Omron / CX-Programmer), Ladder et GRAFCET.",
      "Capteurs industriels, instrumentation et santé et sécurité au travail.",
    ],
  },
  {
    period: "2022 – 2023",
    title: "AEC Développement d'applications de bureaux, web et mobiles",
    place: "Collège de Maisonneuve, Montréal",
    details: [],
  },
  {
    period: "2008 – 2009",
    title: "Licence professionnelle en génie logiciel",
    place: "Institut Supérieur de Management, Cameroun",
    details: [],
  },
  {
    period: "2003 – 2005",
    title: "Brevet de technicien supérieur (BTS) en informatique de gestion",
    place: "École Supérieure des Sciences et Technologies, Cameroun",
    details: [],
  },
];

const experiences = [
  {
    period: "2020 – 2025",
    title: "Assistant service à la clientèle",
    company: "Maison Corbeil Meubles Inc., Laval",
    bullets: [
      "Suivi des livraisons via l'application interne Cigo Tracker pour assurer une expérience client optimale.",
      "Collaboration avec les départements internes (expérience client, ventes, TI et livraison) pour résoudre les plaintes et traiter les remboursements.",
      "Contribution à l'amélioration des processus en proposant des solutions innovantes.",
    ],
  },
  {
    period: "2014 – 2019",
    title: "Responsable du centre de répartition",
    company: "G.P.A.C – Groupement Professionnel des Acconiers du Cameroun, Douala",
    bullets: [
      "Administration et suivi du progiciel de gestion MUKANDA et du module biométrie Delta RH.",
      "Production de statistiques et de rapports sur les affectations et les embauches.",
      "Analyse et suivi des activités opérationnelles du centre de répartition.",
      "Assistance aux utilisateurs, diagnostic et résolution de problèmes techniques.",
      "Organisation et coordination des activités quotidiennes d'équipe.",
    ],
  },
  {
    period: "2009 – 2013",
    title: "Analyste-programmeur Java",
    company: "G.P.A.C – Groupement Professionnel des Acconiers du Cameroun, Douala",
    bullets: [
      "Analyse des besoins des utilisateurs, conception et modélisation de systèmes informatiques.",
      "Développement, tests fonctionnels et maintenance du progiciel de gestion MUKANDA.",
      "Participation aux projets de migration, mise à jour des systèmes et diagnostic technique.",
      "Rédaction de documentation applicative et accompagnement des utilisateurs.",
    ],
  },
];

const Experiences = () => {
  return (
    <section className="grid gap-5 lg:grid-cols-2">
      {/* Formation */}
      <div className="rounded-2xl border border-slate-800/90 bg-slate-900/90 p-6 shadow-xl">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-500/15 text-amber-400">
            <i className="fas fa-graduation-cap" />
          </div>
          <h2 className="text-lg font-bold text-slate-50">Formation</h2>
        </div>

        <div className="mt-6 space-y-6 border-l-2 border-slate-800 pl-5">
          {formations.map((item) => (
            <div key={item.title} className="relative">
              <span
                className={`absolute -left-[27px] top-1.5 h-3 w-3 rounded-full ring-4 ring-slate-900 ${
                  item.badge ? "bg-amber-400" : "bg-slate-600"
                }`}
              />
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-md bg-slate-800 px-2.5 py-0.5 font-mono text-xs text-amber-300">
                  {item.period}
                </span>
                {item.badge && (
                  <span className="rounded-md border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 font-mono text-[11px] text-amber-300">
                    {item.badge}
                  </span>
                )}
              </div>
              <h3 className="mt-2 text-sm font-bold text-slate-100 sm:text-base">
                {item.title}
              </h3>
              <p className="text-xs font-medium text-sky-400">{item.place}</p>
              {item.details.length > 0 && (
                <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-slate-300">
                  {item.details.map((d) => (
                    <li key={d} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400/80" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Expériences professionnelles */}
      <div className="rounded-2xl border border-slate-800/90 bg-slate-900/90 p-6 shadow-xl">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-sky-500/15 text-sky-400">
            <i className="fas fa-briefcase" />
          </div>
          <h2 className="text-lg font-bold text-slate-50">
            Expériences professionnelles
          </h2>
        </div>

        <div className="mt-6 space-y-7 border-l-2 border-slate-800 pl-5">
          {experiences.map((exp) => (
            <div key={exp.title} className="relative">
              <span className="absolute -left-[27px] top-1.5 h-3 w-3 rounded-full bg-sky-400 ring-4 ring-slate-900" />
              <span className="rounded-md bg-slate-800 px-2.5 py-0.5 font-mono text-xs text-sky-300">
                {exp.period}
              </span>
              <h3 className="mt-2 text-sm font-bold text-slate-100 sm:text-base">
                {exp.title}
              </h3>
              <p className="text-xs font-medium text-slate-400">{exp.company}</p>
              <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-slate-300">
                {exp.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400/80" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experiences;
