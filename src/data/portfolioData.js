export const portfolioData = [
  {
    id: 1,
    category: "Automatisation & API",
    context: "Laboratoire Cégep André-Laurendeau · 2026",
    name: "Commande séquentielle sur automate Omron",
    tools: ["API Omron", "CX-Programmer", "Ladder", "GRAFCET"],
    diagramType: "ladder",
    source: "https://github.com/armelKhitchang",
    summary:
      "Modélisation GRAFCET et traduction en logique Ladder sous CX-Programmer pour le pilotage séquentiel d'entrées/sorties industrielles.",
    info: "Conception d'une séquence automatisée complète : analyse du cahier des charges, élaboration du GRAFCET de point de vue partie commande, affectation des entrées/sorties (capteurs de position, boutons-poussoirs, voyants) et validation en simulation/laboratoire sous CX-Programmer (API Omron).",
  },
  {
    id: 2,
    category: "Électricité & Circuits",
    context: "Laboratoire Électricité & Commande · 2026",
    name: "Circuit de commande et protection moteur",
    tools: ["Schéma électrique", "Contacteurs & Relais", "Multimètre", "SST"],
    diagramType: "motor",
    source: "https://github.com/armelKhitchang",
    summary:
      "Lecture de schémas de puissance et de commande, câblage sur banc d'essai avec contacteurs/relais, et tests de continuité et tension au multimètre.",
    info: "Réalisation et vérification d'un montage de commande moteur avec circuit d'auto-maintien, protection thermique et arrêt d'urgence. Identification des bornes, raccordement conforme aux schémas normalisés, contrôle au multimètre et respect strict des règles de santé et sécurité en laboratoire.",
  },
  {
    id: 3,
    category: "Électricité & Circuits",
    context: "Laboratoire Instrumentation · 2026",
    name: "Chaîne de détection par capteurs industriels",
    tools: ["Capteurs industriels", "Instrumentation", "Multimètre", "Câblage"],
    diagramType: "sensor",
    source: "https://github.com/armelKhitchang",
    summary:
      "Raccordement et calibration de capteurs industriels tout-ou-rien et mesure des signaux électriques pour l'acquisition vers automate.",
    info: "Mise en œuvre de capteurs industriels (détection de présence / fin de course) intégrés à un circuit de commande. Vérification de l'alimentation, mesure des niveaux logiques et diagnostic rapide d'anomalies de câblage.",
  },
  {
    id: 4,
    category: "Logiciel & Systèmes",
    context: "G.P.A.C Cameroun · Production",
    name: "Progiciel de gestion & biométrie (MUKANDA / Delta RH)",
    tools: ["Java", "SQL / Oracle / MySQL", "UML", "Diagnostic"],
    picture: "./media/Java1.png",
    source: "https://github.com/armelKhitchang",
    summary:
      "Développement, maintenance, tests fonctionnels et administration du système de gestion opérationnelle et biométrique en production.",
    info: "Contribution complète au cycle de vie applicatif : analyse des besoins utilisateurs, modélisation UML, développement Java, intégration avec bases de données relationnelles (Oracle, MySQL, SQL Server), migration et résolution d'incidents critiques en environnement réel.",
  },
  {
    id: 5,
    category: "Logiciel & Systèmes",
    context: "Outils & Web · React / Python / C#",
    name: "Portfolio CV Interactif — Profil Reconversion IT/OT",
    tools: ["React 18", "Tailwind CSS", "React Router", "Git / GitHub"],
    picture: "./media/React1.jpg",
    source: "https://github.com/armelKhitchang",
    summary:
      "Refonte complète de mon CV interactif avec architecture orientée génie électrique, automatisation et double compétence logicielle.",
    info: "Application React conçue pour offrir aux recruteurs une lecture rapide : routage fluide, filtres dynamiques par domaine, design system sombre inspiré des interfaces industrielles (IHM) et déploiement continu via GitHub Pages.",
  },
];
