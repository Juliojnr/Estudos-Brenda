"use client";

import { Questao } from "@/lib/types";
import { Theme } from "./theme";

type Resposta = number | boolean | undefined;

interface Props {
  questao: Questao;
  numeroGlobal: number; // 1-based
  resposta: Resposta;
  revelado: boolean; // se a questão já deve mostrar acerto/erro e o gabarito
  theme: Theme;
  onResponder: (valor: number | boolean) => void;
}

function estaCorreta(q: Questao, r: Resposta): boolean {
  if (r === undefined) return false;
  return r === q.correta;
}

export default function QuestionCard({
  questao,
  numeroGlobal,
  resposta,
  revelado,
  theme,
  onResponder,
}: Props) {
  const acertou = estaCorreta(questao, resposta);

  // Cor da barra lateral: tema da matéria; verde/vermelho após revelar.
  const barraColor = revelado
    ? acertou
      ? "#2E7D4F"
      : "#C13B33"
    : theme.accent;

  const numeroFmt = String(numeroGlobal).padStart(2, "0");

  // Monta as opções de forma unificada (mc e vf).
  const opcoes: { label: string; valor: number | boolean }[] =
    questao.tipo === "mc"
      ? (questao.alternativas ?? []).map((alt, i) => ({ label: alt, valor: i }))
      : [
          { label: "Verdadeiro", valor: true },
          { label: "Falso", valor: false },
        ];

  return (
    <article className="relative overflow-hidden rounded-2xl border border-line bg-card shadow-sm">
      {/* barra de acento lateral */}
      <div
        className="absolute left-0 top-0 h-full w-1.5"
        style={{ backgroundColor: barraColor }}
        aria-hidden="true"
      />

      <div className="p-5 pl-7 sm:p-7 sm:pl-9">
        {/* cabeçalho: selo do número + status */}
        <div className="mb-4 flex items-center gap-3">
          <span
            className="inline-flex h-9 min-w-9 items-center justify-center rounded-lg px-2 font-mono text-sm font-semibold"
            style={{
              backgroundColor: revelado
                ? acertou
                  ? "#E4F0E7"
                  : "#F7E1DF"
                : "#EFEAE0",
              color: revelado ? (acertou ? "#2E7D4F" : "#C13B33") : "#4B5F63",
            }}
          >
            {numeroFmt}
          </span>
          <span className="font-mono text-[11px] uppercase tracking-widest text-soft">
            {questao.tipo === "vf" ? "Verdadeiro / Falso" : "Múltipla escolha"}
          </span>
          {revelado && (
            <span
              className="ml-auto font-mono text-xs font-semibold"
              style={{ color: acertou ? "#2E7D4F" : "#C13B33" }}
            >
              {acertou ? "✓ Acertou" : "✕ Errou"}
            </span>
          )}
        </div>

        {/* enunciado */}
        <p className="text-[15px] sm:text-base font-medium leading-relaxed text-ink">
          {questao.enunciado}
        </p>

        {/* alternativas */}
        <ul className="mt-4 space-y-2.5" role="list">
          {opcoes.map((op, i) => {
            const selecionada = resposta === op.valor;
            const estaCorretaOpcao = questao.correta === op.valor;

            // Estilos por estado
            let cls =
              "border-line bg-paper/40 hover:border-soft/50 hover:bg-paper";
            let marcadorCls = "border-line text-soft";

            if (!revelado && selecionada) {
              cls = "border-petrol bg-petrol/5";
              marcadorCls = "border-petrol bg-petrol text-white";
            }

            if (revelado) {
              if (estaCorretaOpcao) {
                cls = "border-correct bg-correct-bg";
                marcadorCls = "border-correct bg-correct text-white";
              } else if (selecionada) {
                cls = "border-wrong bg-wrong-bg";
                marcadorCls = "border-wrong bg-wrong text-white";
              } else {
                cls = "border-line bg-paper/30 opacity-70";
              }
            }

            const letra =
              questao.tipo === "mc" ? String.fromCharCode(65 + i) : "";

            return (
              <li key={i}>
                <button
                  type="button"
                  disabled={revelado}
                  aria-pressed={selecionada}
                  onClick={() => onResponder(op.valor)}
                  className={`flex w-full items-start gap-3 rounded-xl border px-4 py-3 text-left transition-colors ${cls} ${
                    revelado ? "cursor-default" : "cursor-pointer"
                  }`}
                >
                  <span
                    className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-xs font-semibold ${marcadorCls}`}
                  >
                    {questao.tipo === "mc"
                      ? letra
                      : selecionada || (revelado && estaCorretaOpcao)
                      ? "•"
                      : ""}
                  </span>
                  <span className="text-sm sm:text-[15px] leading-relaxed text-ink">
                    {op.label}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>

        {/* explicação (após revelar) */}
        {revelado && (
          <div
            className="mt-4 rounded-xl border px-4 py-3 text-sm leading-relaxed"
            style={{
              backgroundColor: acertou ? "#E4F0E7" : "#F7E1DF",
              borderColor: acertou ? "#2E7D4F33" : "#C13B3333",
              color: "#2b2b2b",
            }}
          >
            <span
              className="font-mono text-[11px] font-semibold uppercase tracking-widest"
              style={{ color: acertou ? "#2E7D4F" : "#C13B33" }}
            >
              Gabarito
            </span>
            <p className="mt-1 text-ink/90">{questao.explicacao}</p>
          </div>
        )}
      </div>
    </article>
  );
}
