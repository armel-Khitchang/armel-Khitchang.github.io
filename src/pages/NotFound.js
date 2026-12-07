import React from "react";
import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="animate-fade-up flex min-h-[70vh] flex-col items-center justify-center rounded-2xl border border-slate-800 bg-slate-900/90 p-8 text-center">
      <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-4 py-1 font-mono text-xs text-amber-300">
        Erreur 404
      </span>
      <h1 className="mt-4 text-3xl font-bold text-slate-100">
        Cette page n&apos;existe pas
      </h1>
      <p className="mt-2 max-w-md text-sm text-slate-400">
        Le lien demandé est introuvable. Vous pouvez revenir à l&apos;accueil ou
        consulter mon parcours en génie électrique et automatisation.
      </p>
      <Link
        to="/"
        className="mt-6 inline-flex items-center gap-2 rounded-xl bg-amber-500 px-5 py-2.5 text-sm font-bold text-slate-950 transition hover:bg-amber-400"
      >
        <i className="fas fa-home" />
        <span>Retour à l&apos;accueil</span>
      </Link>
    </div>
  );
};

export default NotFound;
