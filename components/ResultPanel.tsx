"use client";

import { forwardRef } from "react";
import { themeFor } from "./theme";

export interface BreakdownItem {
  id: string;
  titulo: string;
  acertos: number;
  total: number;
}

interface Props {
  acertos: number;
  total: number;
  breakdown: BreakdownItem[];
  onRefazer: () => void;
}

const ResultPanel = forwardRef<HTMLDivElement, Props>(function ResultPanel(
  { acertos, total, breakdown, onRefazer },
  ref
) {
  const pct = total > 0 ? Math.round((acertos / total) * 100) : 0;

  // Faixa de aproveitamento
  const faixa =
    pct >= 80
      ? { rotulo: "Ótimo aproveitamento", cor: "#2E7D4F" }
      : pct >= 60
      ? { rotulo: "Bom, mas revise os pontos fracos", cor: "#9E6B1F" }
      : { rotulo: "Precisa de mais revisão", cor: "#C13B33" };

  return (
    <div
      ref={ref}
      className="scroll-mt-28 overflow-hidden rounded-2xl border border-line bg-card shadow-sm"
    >
      {/* topo com nota geral */}
      <div className="border-b border-line bg-petrol px-6 py-8 text-white sm:px-10">
        <p className="font-mono text-xs uppercase tracking-[0.2em] opacity-80">
          Resultado da prova
        </p>
        <div className="mt-2 flex flex-wrap items-end gap-x-4 gap-y-1">
          <span className="font-display text-5xl font-black sm:text-6xl">
            {acertos}
            <span className="text-3xl opacity-70">/{total}</span>
          </span>
          <span className="pb-2 font-mono text-2xl font-semibold">{pct}%</span>
        </div>
        <p
          className="mt-2 inline-block rounded-md bg-white/15 px-2 py-0.5 text-sm font-medium"
          style={{ color: "#fff" }}
        >
          {faixa.rotulo}
        </p>
      </div>

      {/* breakdown por matéria */}
      <div className="px-6 py-6 sm:px-10">
        <h3 className="mb-4 font-mono text-xs uppercase tracking-widest text-soft">
          Desempenho por matéria
        </h3>
        <ul className="space-y-4">
          {breakdown.map((b, i) => {
            const p = b.total > 0 ? Math.round((b.acertos / b.total) * 100) : 0;
            const theme = themeFor(i);
            return (
              <li key={b.id}>
                <div className="mb-1 flex items-baseline justify-between gap-3">
                  <span className="text-sm font-medium text-ink">
                    {b.titulo}
                  </span>
                  <span className="shrink-0 font-mono text-sm font-semibold text-soft">
                    {b.acertos}/{b.total} · {p}%
                  </span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-paper">
                  <div
                    className="h-full rounded-full transition-[width] duration-500"
                    style={{ width: `${p}%`, backgroundColor: theme.accent }}
                  />
                </div>
              </li>
            );
          })}
        </ul>

        <button
          type="button"
          onClick={onRefazer}
          className="mt-8 w-full rounded-xl border border-petrol bg-transparent px-6 py-3 font-medium text-petrol transition-colors hover:bg-petrol hover:text-white sm:w-auto"
        >
          ↻ Refazer prova
        </button>
      </div>
    </div>
  );
});

export default ResultPanel;
