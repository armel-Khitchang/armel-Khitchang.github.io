import React from "react";
import ProjectList from "../components/portfolio/ProjectList";

const Portfolio = () => {
  return (
    <div className="animate-fade-up space-y-5">
      <header className="rounded-2xl border border-slate-800/90 bg-slate-900/90 p-6 shadow-xl">
        <span className="font-mono text-xs uppercase tracking-wider text-amber-400">
          Pratique terrain &amp; réalisations logicielles
        </span>
        <h1 className="mt-1 text-2xl font-bold text-slate-50 sm:text-3xl">
          Labos d&apos;Automatisation &amp; Projets Techniques
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-400">
          Sélection de travaux pratiques en génie électrique (automates Omron,
          circuits de commande, instrumentation) et de projets informatiques
          démontrant ma polyvalence technique.
        </p>
      </header>

      <ProjectList />
    </div>
  );
};

export default Portfolio;
