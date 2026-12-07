import React from "react";
import { HashRouter, Routes, Route } from "react-router-dom";

import Navigation from "./components/Navigation";
import Home from "./pages/Home";
import Knowledges from "./pages/Knowledges";
import Portfolio from "./pages/Portfolio";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

const App = () => {
  return (
    <HashRouter>
      <div className="min-h-screen bg-surface-950 bg-blueprint text-slate-100">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-3 py-4 sm:px-6 lg:flex-row lg:py-6">
          <Navigation />
          <main className="min-w-0 flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/competences" element={<Knowledges />} />
              <Route path="/portfolio" element={<Portfolio />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
        </div>
      </div>
    </HashRouter>
  );
};

export default App;
