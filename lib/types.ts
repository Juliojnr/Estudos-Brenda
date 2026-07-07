export type Tipo = "mc" | "vf";

export interface Questao {
  id: string;
  tipo: Tipo;
  enunciado: string;
  // mc: array de alternativas; vf: deixar vazio (usa Verdadeiro/Falso)
  alternativas?: string[];
  // mc: índice da correta (0-based); vf: true = Verdadeiro, false = Falso
  correta: number | boolean;
  explicacao: string;
}

export interface Materia {
  id: string; // slug
  titulo: string; // nome exibido no divisor/topo
  fonte: string; // aula de origem
  questoes: Questao[];
}
