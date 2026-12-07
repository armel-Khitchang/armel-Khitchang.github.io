import { render, screen, fireEvent } from "@testing-library/react";
import App from "./App";

test("renders candidate profile and navigation", () => {
  render(<App />);
  expect(
    screen.getByRole("heading", { level: 1, name: /Armel Khitchang Tchoufa/i })
  ).toBeInTheDocument();
  expect(
    screen.getByText(/Étudiant en génie électrique \| Automatisation et contrôle/i)
  ).toBeInTheDocument();
});

test("pauses orbit and opens popup with details on language interaction", () => {
  render(<App />);
  const javaButton = screen.getByRole("button", {
    name: /^Voir les détails pour Java$/i,
  });

  fireEvent.mouseEnter(javaButton);

  expect(screen.getByText(/^Orbite en pause$/i)).toBeInTheDocument();
  expect(
    screen.getByRole("dialog", { name: /Détails sur Java/i })
  ).toBeInTheDocument();
  expect(screen.getByText(/Analyste-programmeur · G\.P\.A\.C/i)).toBeInTheDocument();
});
