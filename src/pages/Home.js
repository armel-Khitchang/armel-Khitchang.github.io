import React from "react";
import { Link } from "react-router-dom";
import TechOrbit from "../components/TechOrbit";

const highlights = [
  {
    icon: "fas fa-microchip",
    accent: "text-amber-400 bg-amber-500/10 border-amber-500/30",
    title: "Formation Génie Électrique",
    subtitle: "Cégep André-Laurendeau · 2026 – En cours",
    desc: "Techniques de génie électrique, option automatisation et contrôle (circuits, moteurs, API Omron, Ladder, GRAFCET, capteurs).",
  },
  {
    icon: "fas fa-code-branch",
    accent: "text-sky-400 bg-sky-500/10 border-sky-500/30",
    title: "Atout Logiciel & Systèmes (IT/OT)",
    subtitle: "Licence en génie logiciel · 10+ ans d'expérience",
    desc: "Analyse, diagnostic de pannes complexes, Java, Python, C#, SQL et coordination opérationnelle : un pont direct entre automatisation et logiciel.",
  },
  {
    icon: "fas fa-hard-hat",
    accent: "text-emerald-400 bg-emerald-500/10 border-emerald-500/30",
    title: "Objectif Stage · Été 2027",
    subtitle: "Montréal & Grand Montréal · Permis valide",
    desc: "Disponible pour un stage de 1re année en électricité industrielle, automatisation, instrumentation, contrôle ou maintenance électrique.",
  },
];

const coreTags = [
  "API Omron & CX-Programmer",
  "Ladder & GRAFCET",
  "Schémas électriques",
  "Commandes moteurs & relais",
  "Capteurs & Instrumentation",
  "Multimètre & Dépannage",
  "Java · Python · C#",
  "SQL · Git",
];

const Home = () => {
  return (
    <div className="animate-fade-up space-y-5">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-2xl border border-slate-800/90 bg-slate-900/90 p-6 shadow-2xl sm:p-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-amber-500/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-1/3 h-72 w-72 rounded-full bg-sky-500/10 blur-3xl"
        />

        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3.5 py-1.5 font-mono text-xs text-amber-300">
            <span className="h-2 w-2 animate-pulse rounded-full bg-amber-400" />
            <span>Reconversion Génie Électrique · Stage Été 2027</span>
          </div>

          <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-50 sm:text-5xl">
            Armel Khitchang Tchoufa
          </h1>
          <p className="mt-2 text-lg font-semibold text-sky-400 sm:text-2xl">
            Étudiant en génie électrique | Automatisation et contrôle
          </p>

          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
            Actuellement en première année en{" "}
            <span className="font-semibold text-slate-100">
              Techniques de génie électrique (automatisation et contrôle)
            </span>{" "}
            au Cégep André-Laurendeau, je m&apos;appuie sur une solide expérience en
            génie logiciel et en gestion de systèmes informatiques pour aborder
            les équipements industriels avec méthode, rigueur et esprit de
            dépannage.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href="./media/Cv_Armel_Khitchang_Tchoufa.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-amber-500 px-5 py-3 text-sm font-bold text-slate-950 shadow-lg shadow-amber-500/20 transition hover:bg-amber-400"
            >
              <i className="fas fa-file-pdf" />
              <span>Télécharger mon CV (PDF)</span>
            </a>
            <Link
              to="/competences"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800/80 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:border-sky-400/60 hover:bg-slate-800"
            >
              <i className="fas fa-cogs text-sky-400" />
              <span>Compétences &amp; Parcours</span>
            </Link>
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-950/60 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-amber-400/50 hover:text-amber-300"
            >
              <i className="fas fa-microchip text-amber-400" />
              <span>Labos &amp; Projets</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 3 Piliers Recruteur */}
      <section className="grid gap-4 md:grid-cols-3">
        {highlights.map((item) => (
          <article
            key={item.title}
            className="flex flex-col justify-between rounded-2xl border border-slate-800/90 bg-slate-900/85 p-5 transition hover:border-slate-700"
          >
            <div>
              <div
                className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border ${item.accent}`}
              >
                <i className={item.icon} />
              </div>
              <h3 className="mt-4 text-base font-bold text-slate-100">
                {item.title}
              </h3>
              <p className="mt-1 font-mono text-xs text-sky-400">
                {item.subtitle}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">
                {item.desc}
              </p>
            </div>
          </article>
        ))}
      </section>

      {/* Orbite interactive des langages & technologies */}
      <TechOrbit />

      {/* Aperçu des mots-clés techniques */}
      <section className="rounded-2xl border border-slate-800/90 bg-slate-900/85 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-400">
            Environnement technique &amp; mots-clés
          </h3>
          <Link
            to="/contact"
            className="font-mono text-xs text-amber-400 hover:underline"
          >
            Me contacter pour un stage →
          </Link>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {coreTags.map((tag) => (
            <span
              key={tag}
              className="rounded-lg border border-slate-700/80 bg-slate-950/70 px-3 py-1.5 font-mono text-xs text-slate-200"
            >
              {tag}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
