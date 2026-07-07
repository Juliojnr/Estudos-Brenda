# Revisão — Fundamentos de Enfermagem

Site de quiz de estudo autocorretivo para revisar antes da prova de Fundamentos
de Enfermagem. O aluno responde todas as questões, clica em **Corrigir prova** e
recebe a nota geral, o desempenho por matéria e o gabarito comentado de cada
questão.

## Conteúdo

**6 matérias · 60 questões** (10 por matéria), nível superior:

1. Biossegurança e Controle de Infecção
2. Prevenção de IRAS — Termos e Conceitos
3. Gestão de Resíduos dos Serviços de Saúde
4. Oxigenoterapia Básica e Inaloterapia
5. Vias de Administração de Medicamentos
6. Segurança Medicamentosa

## Stack

- Next.js 14 (App Router) + TypeScript
- Tailwind CSS
- Sem backend, sem banco, sem `localStorage` — todo o estado vive no cliente.

## Rodar localmente

```bash
npm install
npm run dev      # http://localhost:3000
```

## Build de produção

```bash
npm run build
npm run start
```

## Estrutura

```
app/          layout, página e estilos globais
components/   Quiz, QuestionCard, SubjectDivider, ResultPanel, theme
lib/          questions.ts (banco) e types.ts
```
