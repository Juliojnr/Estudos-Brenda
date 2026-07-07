import { Theme } from "./theme";

interface Props {
  ordem: number; // 1-based
  total: number;
  titulo: string;
  fonte: string;
  theme: Theme;
}

export default function SubjectDivider({
  ordem,
  total,
  titulo,
  fonte,
  theme,
}: Props) {
  return (
    <div
      className="relative w-full overflow-hidden rounded-2xl px-6 py-8 sm:px-10 sm:py-10 shadow-sm"
      style={{ backgroundColor: theme.accent, color: theme.onAccent }}
    >
      {/* selo/numeração da matéria */}
      <p className="font-mono text-xs sm:text-sm tracking-[0.2em] uppercase opacity-80">
        Matéria {ordem} de {total}
      </p>
      <h2 className="mt-2 font-display text-3xl sm:text-5xl leading-[1.05] font-black">
        {titulo}
      </h2>
      <p className="mt-3 text-sm sm:text-base opacity-85">{fonte}</p>

      {/* enfeite geométrico à direita */}
      <div
        className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full opacity-10"
        style={{ backgroundColor: theme.onAccent }}
        aria-hidden="true"
      />
    </div>
  );
}
