import React, { useState } from "react";
import { CopyToClipboard } from "react-copy-to-clipboard";

const targetDomains = [
  "Électricité industrielle",
  "Automatisation & contrôle",
  "Instrumentation",
  "Maintenance électrique",
];

const Contact = () => {
  const [copiedField, setCopiedField] = useState("");

  const handleCopy = (field) => {
    setCopiedField(field);
    setTimeout(() => {
      setCopiedField((prev) => (prev === field ? "" : prev));
    }, 2200);
  };

  return (
    <div className="animate-fade-up space-y-5">
      {/* En-tête */}
      <header className="rounded-2xl border border-slate-800/90 bg-slate-900/90 p-6 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="font-mono text-xs uppercase tracking-wider text-amber-400">
              Disponible pour un stage · Été 2027
            </span>
            <h1 className="mt-1 text-2xl font-bold text-slate-50 sm:text-3xl">
              Me contacter
            </h1>
          </div>

          {copiedField && (
            <div
              role="status"
              className="inline-flex items-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-500/15 px-4 py-1.5 text-xs font-semibold text-emerald-300"
            >
              <i className="fas fa-check-circle" />
              <span>{copiedField} copié dans le presse-papiers</span>
            </div>
          )}
        </div>
      </header>

      <div className="grid gap-5 lg:grid-cols-2">
        {/* Coordonnées directes */}
        <section className="rounded-2xl border border-slate-800/90 bg-slate-900/90 p-6 shadow-xl">
          <h2 className="text-lg font-bold text-slate-100">
            Coordonnées directes
          </h2>
          <p className="mt-1 text-xs text-slate-400">
            Cliquez sur le téléphone ou le courriel pour le copier instantanément.
          </p>

          <ul className="mt-5 space-y-3">
            <li className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950/70 p-4">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-sky-500/15 text-sky-400">
                  <i className="fas fa-map-marker-alt" />
                </span>
                <div>
                  <p className="text-xs text-slate-400">Localisation</p>
                  <p className="text-sm font-semibold text-slate-100">
                    Montréal, Québec
                  </p>
                </div>
              </div>
              <span className="rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 font-mono text-[11px] text-emerald-300">
                Permis valide
              </span>
            </li>

            <li>
              <CopyToClipboard
                text="438 830 8230"
                onCopy={() => handleCopy("Téléphone")}
              >
                <button
                  type="button"
                  className="flex w-full items-center justify-between rounded-xl border border-slate-800 bg-slate-950/70 p-4 text-left transition hover:border-amber-500/40 hover:bg-slate-900"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-500/15 text-amber-400">
                      <i className="fas fa-mobile-alt" />
                    </span>
                    <div>
                      <p className="text-xs text-slate-400">Téléphone</p>
                      <p className="font-mono text-sm font-semibold text-slate-100">
                        438 830 8230
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-xs text-slate-400">
                    <i className="far fa-copy mr-1" />
                    Copier
                  </span>
                </button>
              </CopyToClipboard>
            </li>

            <li>
              <CopyToClipboard
                text="khitchangarmel@gmail.com"
                onCopy={() => handleCopy("Courriel")}
              >
                <button
                  type="button"
                  className="flex w-full items-center justify-between rounded-xl border border-slate-800 bg-slate-950/70 p-4 text-left transition hover:border-amber-500/40 hover:bg-slate-900"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-500/15 text-amber-400">
                      <i className="far fa-envelope" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs text-slate-400">Courriel</p>
                      <p className="truncate font-mono text-sm font-semibold text-slate-100">
                        khitchangarmel@gmail.com
                      </p>
                    </div>
                  </div>
                  <span className="shrink-0 font-mono text-xs text-slate-400">
                    <i className="far fa-copy mr-1" />
                    Copier
                  </span>
                </button>
              </CopyToClipboard>
            </li>
          </ul>
        </section>

        {/* Objectif de stage & Liens */}
        <section className="flex flex-col justify-between rounded-2xl border border-amber-500/30 bg-gradient-to-br from-amber-500/[0.06] via-slate-900/95 to-slate-900/95 p-6 shadow-xl">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 font-mono text-xs text-amber-300">
              <i className="fas fa-calendar-check" />
              <span>Objectif de stage · Été 2027</span>
            </div>

            <h2 className="mt-4 text-lg font-bold text-slate-100">
              Stage 1re année en génie électrique
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              Je recherche un stage au sein d&apos;une entreprise québécoise afin
              de mettre en pratique mes acquis en laboratoire et de contribuer
              avec sérieux, autonomie et capacité d&apos;analyse auprès d&apos;une
              équipe technique.
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              {targetDomains.map((domain) => (
                <span
                  key={domain}
                  className="rounded-lg border border-amber-500/25 bg-slate-950/70 px-3 py-1 text-xs font-medium text-amber-200"
                >
                  {domain}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3 border-t border-slate-800/80 pt-5 sm:grid-cols-3">
            <a
              href="https://www.linkedin.com/in/armelkhitchang"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-950/70 px-3 py-2.5 text-xs font-semibold text-slate-200 transition hover:border-sky-400/50 hover:text-sky-300"
            >
              <i className="fab fa-linkedin text-sky-400" />
              <span>LinkedIn</span>
            </a>
            <a
              href="https://github.com/armelKhitchang"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-950/70 px-3 py-2.5 text-xs font-semibold text-slate-200 transition hover:border-sky-400/50 hover:text-sky-300"
            >
              <i className="fab fa-github text-slate-100" />
              <span>GitHub</span>
            </a>
            <a
              href="./media/Cv_Armel_Khitchang_Tchoufa.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="col-span-2 flex items-center justify-center gap-2 rounded-xl bg-amber-500 px-3 py-2.5 text-xs font-bold text-slate-950 transition hover:bg-amber-400 sm:col-span-1"
            >
              <i className="fas fa-file-pdf" />
              <span>CV PDF</span>
            </a>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Contact;
