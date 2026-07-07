"use client";

import { useMemo, useRef, useState, useEffect, useCallback } from "react";
import { materias } from "@/lib/questions";
import { Questao } from "@/lib/types";
import { themeFor } from "./theme";
import SubjectDivider from "./SubjectDivider";
import QuestionCard from "./QuestionCard";
import ResultPanel, { BreakdownItem } from "./ResultPanel";

type Resposta = number | boolean;
type Modo = "instant" | "batch";

interface FlatItem {
  questao: Questao;
  materiaIndex: number;
  numeroGlobal: number;
  primeiraDaMateria: boolean;
}

export default function Quiz() {
  // Estrutura achatada + fronteiras de matéria
  const { itens, total, totalMaterias } = useMemo(() => {
    const flat: FlatItem[] = [];
    let n = 0;
    materias.forEach((mat, mi) => {
      mat.questoes.forEach((q, qi) => {
        n += 1;
        flat.push({
          questao: q,
          materiaIndex: mi,
          numeroGlobal: n,
          primeiraDaMateria: qi === 0,
        });
      });
    });
    return { itens: flat, total: n, totalMaterias: materias.length };
  }, []);

  const [modo, setModo] = useState<Modo>("instant");
  const [respostas, setRespostas] = useState<Record<string, Resposta>>({});
  const [corrigido, setCorrigido] = useState(false);
  const [materiaAtual, setMateriaAtual] = useState(0);

  const respondidas = Object.keys(respostas).length;
  const todasRespondidas = respondidas === total;

  const resultRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Map<string, HTMLDivElement>>(new Map());

  const registrarResposta = useCallback(
    (id: string, valor: Resposta) => {
      setRespostas((prev) => {
        if (corrigido) return prev;
        // No modo "na hora", cada questão trava após a primeira resposta.
        if (modo === "instant" && prev[id] !== undefined) return prev;
        return { ...prev, [id]: valor };
      });
    },
    [corrigido, modo]
  );

  const trocarModo = (novo: Modo) => {
    if (novo === modo) return;
    setModo(novo);
    setRespostas({});
    setCorrigido(false);
  };

  // Scroll-spy: atualiza a matéria atual conforme a questão visível no topo.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visiveis = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visiveis.length > 0) {
          const mi = Number(
            (visiveis[0].target as HTMLElement).dataset.materia
          );
          if (!Number.isNaN(mi)) setMateriaAtual(mi);
        }
      },
      { rootMargin: "-140px 0px -55% 0px", threshold: 0 }
    );

    const nodes = cardRefs.current;
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [itens]);

  const prefersReducedMotion = () =>
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const corrigir = () => {
    if (!todasRespondidas) return;
    setCorrigido(true);
    requestAnimationFrame(() => {
      resultRef.current?.scrollIntoView({
        behavior: prefersReducedMotion() ? "auto" : "smooth",
        block: "start",
      });
    });
  };

  const refazer = () => {
    setRespostas({});
    setCorrigido(false);
    setMateriaAtual(0);
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
  };

  // Cálculo do resultado (também serve de placar parcial no modo "na hora")
  const { acertos, breakdown } = useMemo(() => {
    let ac = 0;
    const bd: BreakdownItem[] = materias.map((m) => ({
      id: m.id,
      titulo: m.titulo,
      acertos: 0,
      total: m.questoes.length,
    }));
    materias.forEach((m, mi) => {
      m.questoes.forEach((q) => {
        if (respostas[q.id] === q.correta) {
          ac += 1;
          bd[mi].acertos += 1;
        }
      });
    });
    return { acertos: ac, breakdown: bd };
  }, [respostas]);

  const materiaAtualObj = materias[materiaAtual];
  const pctProgresso = total > 0 ? (respondidas / total) * 100 : 0;
  const pctParcial =
    respondidas > 0 ? Math.round((acertos / respondidas) * 100) : 0;

  // O painel de resultado final aparece ao concluir tudo (ou ao corrigir no fim).
  const mostrarResultado =
    corrigido || (modo === "instant" && todasRespondidas);

  return (
    <div className="min-h-screen pb-32">
      {/* ============ CABEÇALHO ============ */}
      <header className="mx-auto max-w-3xl px-4 pt-10 sm:pt-14">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-petrol">
          Prova clínica · revisão
        </p>
        <h1 className="mt-2 font-display text-4xl font-black leading-[1.05] text-ink sm:text-5xl">
          Revisão — Fundamentos de Enfermagem
        </h1>
        <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-soft">
          Escolha o modo de correção abaixo, responda as questões e confira o
          gabarito comentado. Nível superior.
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-2">
          <span className="rounded-full border border-line bg-card px-3 py-1 font-mono text-xs text-soft">
            {totalMaterias} matérias
          </span>
          <span className="rounded-full border border-line bg-card px-3 py-1 font-mono text-xs text-soft">
            {total} questões
          </span>
        </div>

        {/* seletor de modo de correção */}
        <div className="mt-5">
          <p className="mb-2 font-mono text-[11px] uppercase tracking-widest text-soft">
            Modo de correção
          </p>
          <div
            role="group"
            aria-label="Modo de correção"
            className="inline-flex rounded-xl border border-line bg-card p-1"
          >
            <button
              type="button"
              onClick={() => trocarModo("instant")}
              aria-pressed={modo === "instant"}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                modo === "instant"
                  ? "bg-petrol text-white"
                  : "text-soft hover:text-ink"
              }`}
            >
              Corrigir na hora
            </button>
            <button
              type="button"
              onClick={() => trocarModo("batch")}
              aria-pressed={modo === "batch"}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                modo === "batch"
                  ? "bg-petrol text-white"
                  : "text-soft hover:text-ink"
              }`}
            >
              Corrigir no final
            </button>
          </div>
          <p className="mt-2 text-xs text-soft">
            {modo === "instant"
              ? "Cada questão mostra o gabarito assim que você responde — pode parar quando quiser."
              : "As questões só são corrigidas depois que você responder todas e clicar em Corrigir prova."}
          </p>
        </div>
      </header>

      {/* ============ BARRA FIXA DE PROGRESSO ============ */}
      <div className="sticky top-0 z-20 mt-8 border-y border-line bg-paper/90 backdrop-blur">
        <div className="mx-auto flex max-w-3xl items-center gap-3 px-4 py-2.5">
          <div className="flex min-w-0 items-center gap-2">
            <span
              className="h-2.5 w-2.5 shrink-0 rounded-full"
              style={{ backgroundColor: themeFor(materiaAtual).accent }}
              aria-hidden="true"
            />
            <span className="truncate text-sm font-medium text-ink">
              {materiaAtualObj?.titulo}
            </span>
          </div>
          <span className="ml-auto shrink-0 font-mono text-xs text-soft">
            {modo === "instant" && respondidas > 0 && (
              <span className="mr-2 text-correct">
                {acertos}/{respondidas} ✓
              </span>
            )}
            {respondidas}/{total}
          </span>
        </div>
        <div className="h-1 w-full bg-line/60">
          <div
            className="h-full bg-petrol transition-[width] duration-300"
            style={{ width: `${pctProgresso}%` }}
          />
        </div>
      </div>

      {/* ============ FLUXO DE QUESTÕES ============ */}
      <main className="mx-auto mt-8 max-w-3xl space-y-5 px-4">
        {itens.map((item) => {
          const theme = themeFor(item.materiaIndex);
          const revelado =
            modo === "instant"
              ? respostas[item.questao.id] !== undefined
              : corrigido;
          return (
            <div key={item.questao.id} className="space-y-5">
              {item.primeiraDaMateria && (
                <div className="pt-3">
                  <SubjectDivider
                    ordem={item.materiaIndex + 1}
                    total={totalMaterias}
                    titulo={materias[item.materiaIndex].titulo}
                    fonte={materias[item.materiaIndex].fonte}
                    theme={theme}
                  />
                </div>
              )}
              <div
                data-materia={item.materiaIndex}
                ref={(el) => {
                  if (el) cardRefs.current.set(item.questao.id, el);
                  else cardRefs.current.delete(item.questao.id);
                }}
              >
                <QuestionCard
                  questao={item.questao}
                  numeroGlobal={item.numeroGlobal}
                  resposta={respostas[item.questao.id]}
                  revelado={revelado}
                  theme={theme}
                  onResponder={(valor) =>
                    registrarResposta(item.questao.id, valor)
                  }
                />
              </div>
            </div>
          );
        })}

        {/* ============ RESULTADO ============ */}
        {mostrarResultado && (
          <div className="pt-6">
            <ResultPanel
              ref={resultRef}
              acertos={acertos}
              total={total}
              breakdown={breakdown}
              onRefazer={refazer}
            />
          </div>
        )}
      </main>

      {/* ============ BARRA FIXA INFERIOR ============ */}
      <div className="fixed bottom-0 left-0 z-30 w-full border-t border-line bg-card/95 backdrop-blur">
        <div className="mx-auto flex max-w-3xl items-center gap-4 px-4 py-3">
          {modo === "instant" ? (
            <>
              <span className="text-sm text-soft">
                {respondidas > 0 ? (
                  <>
                    Placar:{" "}
                    <span className="font-mono font-semibold text-ink">
                      {acertos}/{respondidas}
                    </span>{" "}
                    <span className="text-soft">({pctParcial}%)</span>
                    {todasRespondidas && (
                      <span className="ml-2 font-medium text-correct">
                        · concluído!
                      </span>
                    )}
                  </>
                ) : (
                  <span>Responda uma questão para ver a correção na hora.</span>
                )}
              </span>
              {respondidas > 0 && (
                <button
                  type="button"
                  onClick={refazer}
                  className="ml-auto rounded-xl border border-petrol px-6 py-2.5 font-semibold text-petrol transition-colors hover:bg-petrol hover:text-white"
                >
                  Recomeçar
                </button>
              )}
            </>
          ) : !corrigido ? (
            <>
              <span className="text-sm text-soft">
                {todasRespondidas ? (
                  <span className="font-medium text-ink">
                    Tudo pronto para corrigir.
                  </span>
                ) : (
                  <>
                    Faltam{" "}
                    <span className="font-mono font-semibold text-ink">
                      {total - respondidas}
                    </span>{" "}
                    {total - respondidas === 1 ? "questão" : "questões"}
                  </>
                )}
              </span>
              <button
                type="button"
                onClick={corrigir}
                disabled={!todasRespondidas}
                className="ml-auto rounded-xl px-6 py-2.5 font-semibold text-white transition-opacity disabled:cursor-not-allowed disabled:opacity-40"
                style={{ backgroundColor: "#D14A42" }}
              >
                Corrigir prova
              </button>
            </>
          ) : (
            <>
              <span className="text-sm text-soft">
                Nota:{" "}
                <span className="font-mono font-semibold text-ink">
                  {acertos}/{total}
                </span>{" "}
                ({total > 0 ? Math.round((acertos / total) * 100) : 0}%)
              </span>
              <button
                type="button"
                onClick={refazer}
                className="ml-auto rounded-xl border border-petrol px-6 py-2.5 font-semibold text-petrol transition-colors hover:bg-petrol hover:text-white"
              >
                Refazer
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
