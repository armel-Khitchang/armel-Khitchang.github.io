import React, { useState } from "react";
import { portfolioData } from "../../data/portfolioData";
import Project from "./Project";

const categories = [
  "Tous",
  "Automatisation & API",
  "Électricité & Circuits",
  "Logiciel & Systèmes",
];

const ProjectList = () => {
  const [selectedCategory, setSelectedCategory] = useState("Tous");

  const filteredProjects =
    selectedCategory === "Tous"
      ? portfolioData
      : portfolioData.filter((item) => item.category === selectedCategory);

  return (
    <div className="space-y-5">
      {/* Filtres en pills accessibles aussi sur mobile */}
      <div
        role="tablist"
        aria-label="Filtrer les projets par domaine"
        className="flex gap-2 overflow-x-auto rounded-2xl border border-slate-800/90 bg-slate-900/90 p-2.5 shadow-lg"
      >
        {categories.map((cat) => {
          const isActive = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setSelectedCategory(cat)}
              className={[
                "shrink-0 rounded-xl px-4 py-2 text-xs font-semibold transition-all sm:text-sm",
                isActive
                  ? "bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20"
                  : "text-slate-300 hover:bg-slate-800 hover:text-slate-50",
              ].join(" ")}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Grille de projets */}
      <div className="grid gap-5 md:grid-cols-2">
        {filteredProjects.map((item) => (
          <Project key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
};

export default ProjectList;
