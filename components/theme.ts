export interface Theme {
  accent: string;
  onAccent: string;
}

// Cores-tema por matéria (rotacionam): petróleo, teal claro, roxo suave, âmbar.
export const THEMES: Theme[] = [
  { accent: "#1E5A63", onAccent: "#FFFFFF" }, // petróleo
  { accent: "#2B7A78", onAccent: "#FFFFFF" }, // teal claro
  { accent: "#6D5A8C", onAccent: "#FFFFFF" }, // roxo suave
  { accent: "#9E6B1F", onAccent: "#FFFFFF" }, // âmbar
];

export function themeFor(materiaIndex: number): Theme {
  return THEMES[materiaIndex % THEMES.length];
}
