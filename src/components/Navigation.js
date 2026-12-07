import React from "react";
import { NavLink } from "react-router-dom";

const navItems = [
  { to: "/", label: "Accueil", icon: "fas fa-home", end: true },
  { to: "/competences", label: "Compétences & Parcours", icon: "fas fa-cogs" },
  { to: "/portfolio", label: "Labos & Projets", icon: "fas fa-microchip" },
  { to: "/contact", label: "Contact", icon: "fas fa-address-book" },
];

const socialLinks = [
  {
    href: "https://www.linkedin.com/in/armelkhitchang",
    label: "LinkedIn",
    icon: "fab fa-linkedin-in",
  },
  {
    href: "https://github.com/armelKhitchang",
    label: "GitHub",
    icon: "fab fa-github",
  },
  {
    href: "https://codepen.io/Khifamel",
    label: "CodePen",
    icon: "fab fa-codepen",
  },
  {
    href: "mailto:khitchangarmel@gmail.com",
    label: "Courriel",
    icon: "fas fa-envelope",
  },
];

const Navigation = () => {
  return (
    <aside className="w-full shrink-0 lg:sticky lg:top-6 lg:w-72 lg:self-start">
      <div className="flex flex-col justify-between rounded-2xl border border-slate-800/90 bg-slate-900/90 p-4 shadow-2xl backdrop-blur-md lg:min-h-[calc(100vh-3rem)] lg:p-6">
        {/* Identité */}
        <div>
          <div className="flex items-center gap-4 lg:flex-col lg:text-center">
            <div className="relative shrink-0">
              <img
                src="./media/ArmelK.jpg"
                alt="Armel Khitchang Tchoufa"
                className="h-14 w-14 rounded-full object-cover ring-2 ring-amber-400/80 ring-offset-2 ring-offset-slate-900 lg:h-28 lg:w-28"
              />
              <span
                title="Disponible pour stage été 2027"
                className="absolute bottom-0 right-0 h-3.5 w-3.5 rounded-full border-2 border-slate-900 bg-emerald-400 lg:bottom-1 lg:right-1 lg:h-4 lg:w-4"
              />
            </div>

            <div className="min-w-0">
              <h2 className="truncate text-base font-bold tracking-tight text-slate-50 lg:mt-3 lg:text-lg">
                Armel Khitchang Tchoufa
              </h2>
              <p className="font-mono text-xs text-sky-400 lg:mt-1">
                Génie électrique · Automatisation
              </p>
              <div className="mt-2 hidden items-center justify-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 font-mono text-[11px] text-amber-300 lg:inline-flex">
                <i className="fas fa-bolt text-[10px]" />
                <span>Stage Été 2027</span>
              </div>
            </div>
          </div>

          {/* Menu de navigation */}
          <nav aria-label="Navigation principale" className="mt-4 lg:mt-8">
            <ul className="grid grid-cols-4 gap-1.5 lg:flex lg:flex-col lg:gap-2">
              {navItems.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.end}
                    className={({ isActive }) =>
                      [
                        "group flex items-center justify-center gap-3 rounded-xl px-2.5 py-2.5 text-sm font-medium transition-all lg:justify-start lg:px-4",
                        isActive
                          ? "border border-amber-500/40 bg-amber-500/15 text-amber-300 shadow-sm"
                          : "border border-transparent text-slate-300 hover:border-slate-700/80 hover:bg-slate-800/70 hover:text-slate-50",
                      ].join(" ")
                    }
                  >
                    <i className={`${item.icon} w-4 text-center text-sm`} />
                    <span className="hidden truncate sm:inline lg:inline">
                      {item.label}
                    </span>
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Infos rapides & Réseaux */}
        <div className="mt-4 hidden border-t border-slate-800/80 pt-5 lg:block">
          <div className="mb-4 space-y-1.5 rounded-xl bg-slate-950/60 p-3 text-xs text-slate-400">
            <div className="flex items-center gap-2">
              <i className="fas fa-map-marker-alt w-4 text-center text-sky-400" />
              <span>Montréal, Québec</span>
            </div>
            <div className="flex items-center gap-2">
              <i className="fas fa-car w-4 text-center text-amber-400" />
              <span>Permis de conduire valide</span>
            </div>
          </div>

          <ul className="flex items-center justify-between gap-2">
            {socialLinks.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target={social.href.startsWith("http") ? "_blank" : undefined}
                  rel={
                    social.href.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  aria-label={social.label}
                  title={social.label}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-950/70 text-slate-300 transition hover:border-sky-400/50 hover:bg-sky-500/10 hover:text-sky-300"
                >
                  <i className={social.icon} />
                </a>
              </li>
            ))}
          </ul>

          <p className="mt-4 text-center font-mono text-[11px] text-slate-500">
            Armel Khitchang Tchoufa · 2026
          </p>
        </div>
      </div>
    </aside>
  );
};

export default Navigation;
