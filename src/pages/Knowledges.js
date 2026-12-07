import React from "react";
import Languages from "../components/knowledges/Languages";
import Experiences from "../components/knowledges/Experiences";
import OtherSkills from "../components/knowledges/OtherSkills";
import Hobbies from "../components/knowledges/Hobbies";

const Knowledges = () => {
  return (
    <div className="animate-fade-up space-y-5">
      {/* En-tête de page */}
      <header className="rounded-2xl border border-slate-800/90 bg-slate-900/90 p-6 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="font-mono text-xs uppercase tracking-wider text-amber-400">
              Profil hybride Génie Électrique &amp; Informatique
            </span>
            <h1 className="mt-1 text-2xl font-bold text-slate-50 sm:text-3xl">
              Compétences, Formation &amp; Parcours
            </h1>
          </div>
          <a
            href="./media/Cv_Armel_Khitchang_Tchoufa.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-amber-500/40 bg-amber-500/10 px-4 py-2 text-xs font-semibold text-amber-300 transition hover:bg-amber-500/20"
          >
            <i className="fas fa-download" />
            <span>Version PDF</span>
          </a>
        </div>
      </header>

      {/* Compétences techniques (Électrique + IT) */}
      <Languages />

      {/* Timeline Expériences & Formations */}
      <Experiences />

      {/* Compétences transférables, Langues & Intérêts */}
      <div className="grid gap-5 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <OtherSkills />
        </div>
        <Hobbies />
      </div>
    </div>
  );
};

export default Knowledges;
