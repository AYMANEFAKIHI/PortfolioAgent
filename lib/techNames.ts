// Display-only French names for the few tech chips that are not product names.
// Filters keep using the English strings in lib/data.ts.
const FR: Record<string, string> = {
  "Bilingual FR/AR": "Bilingue FR/AR",
  "Role-based access": "Accès par rôle",
  "Technical Writing": "Rédaction technique",
  "Export Tooling": "Outils d'export",
  "HTML/CSS Generation": "Génération HTML/CSS",
  "PDF Generation": "Génération de PDF",
  "3D Library": "Bibliothèque 3D",
  "JWT Auth": "Auth JWT",
  "MERN Stack": "Stack MERN",
};

export function techName(lang: string, t: string): string {
  return lang === "fr" ? FR[t] ?? t : t;
}
