import { Materia } from "./types";

export const materias: Materia[] = [
  // ===================================================================
  // MATÉRIA 1 — Biossegurança e Controle de Infecção (Aula 2)
  // ===================================================================
  {
    id: "biosseguranca",
    titulo: "Biossegurança e Controle de Infecção",
    fonte: "Aula 2 — Unidade 2",
    questoes: [
      {
        id: "bio-01",
        tipo: "mc",
        enunciado:
          "Segundo a definição da ANVISA (citada pela Fiocruz), biossegurança é a condição de segurança alcançada por ações destinadas a prevenir, controlar, reduzir ou eliminar riscos que possam comprometer:",
        alternativas: [
          "apenas a saúde do paciente internado",
          "apenas a saúde do profissional de enfermagem",
          "a saúde humana, animal e o meio ambiente",
          "exclusivamente o meio ambiente hospitalar",
          "somente equipamentos e instalações",
        ],
        correta: 2,
        explicacao:
          "Definição ANVISA/Fiocruz: proteção da vida — saúde humana, animal e meio ambiente.",
      },
      {
        id: "bio-02",
        tipo: "mc",
        enunciado:
          "Sobre a higienização das mãos com álcool gel a 70%, é correto afirmar que:",
        alternativas: [
          "a técnica é totalmente diferente da lavagem com água e sabão",
          "a sequência de fricção é a mesma da água e sabão, e o gel não substitui a lavagem quando há sujidade visível",
          "substitui a lavagem com água e sabão em qualquer situação",
          "dispensa a fricção entre os dedos e o polegar",
          "só deve ser feita ao final do plantão",
        ],
        correta: 1,
        explicacao:
          "A técnica de fricção é idêntica; muda só o insumo. Com sujidade visível, a lavagem com água e sabão é obrigatória.",
      },
      {
        id: "bio-03",
        tipo: "mc",
        enunciado:
          "Assinale a sequência correta dos “5 Momentos para a Higiene das Mãos” (OMS/ANVISA):",
        alternativas: [
          "antes de entrar no leito; ao sair do leito; ao pegar o prontuário; ao se alimentar; ao ir embora",
          "antes do contato com o paciente; antes de procedimento asséptico; após risco de exposição a fluidos; após contato com o paciente; após contato com áreas próximas ao paciente",
          "apenas antes e depois de qualquer procedimento",
          "somente após a remoção das luvas",
          "antes das refeições e após uso do banheiro",
        ],
        correta: 1,
        explicacao:
          "São os 5 momentos oficiais da OMS. A 1ª alternativa é a “pegadinha” usada em aula.",
      },
      {
        id: "bio-04",
        tipo: "mc",
        enunciado: "A precaução-padrão deve ser aplicada a:",
        alternativas: [
          "somente pacientes com infecção confirmada",
          "apenas pacientes em isolamento",
          "todos os pacientes, independentemente da suspeita ou confirmação de infecção",
          "apenas pacientes de UTI",
          "apenas durante surtos",
        ],
        correta: 2,
        explicacao:
          "Precaução-padrão é para todos, independentemente de infecção suspeita ou confirmada.",
      },
      {
        id: "bio-05",
        tipo: "mc",
        enunciado:
          "Na precaução por aerossóis (ex.: tuberculose), o EPI respiratório do profissional e o tipo de acomodação são:",
        alternativas: [
          "máscara cirúrgica e enfermaria comum",
          "máscara PFF2/N95 e quarto privativo com porta fechada",
          "apenas óculos de proteção e quarto compartilhado",
          "máscara cirúrgica obrigatoriamente sob a PFF2",
          "protetor facial e quarto privativo com porta aberta",
        ],
        correta: 1,
        explicacao:
          "Aerossóis: PFF2/N95 (profissional) + quarto privativo com porta sempre fechada. A cirúrgica é usada pelo paciente no transporte.",
      },
      {
        id: "bio-06",
        tipo: "mc",
        enunciado:
          "Na precaução por contato (ex.: multirresistentes, varicela), os itens essenciais são:",
        alternativas: [
          "máscara PFF2 e protetor facial",
          "higienização das mãos, avental, luvas e quarto privativo (ou distância mínima de 1 metro)",
          "apenas caixa de perfurocortante",
          "somente máscara cirúrgica",
          "nenhum EPI, apenas isolamento respiratório",
        ],
        correta: 1,
        explicacao:
          "Contato: mãos + avental + luvas + quarto privativo (ou 1 m entre leitos).",
      },
      {
        id: "bio-07",
        tipo: "mc",
        enunciado: "A área classificada como CRÍTICA caracteriza-se por:",
        alternativas: [
          "risco baixo ou inexistente de infecção",
          "risco moderado a baixo, sem contato com mucosas",
          "risco aumentado para IRAS, com procedimentos invasivos, artigos críticos ou pacientes suscetíveis",
          "locais exclusivamente administrativos",
          "áreas de circulação sem assistência ao paciente",
        ],
        correta: 2,
        explicacao:
          "Área crítica = risco aumentado. Semicrítica = risco moderado a baixo.",
      },
      {
        id: "bio-08",
        tipo: "mc",
        enunciado:
          "Conforme a NR-6, considera-se Equipamento de Proteção Individual (EPI):",
        alternativas: [
          "qualquer equipamento coletivo instalado no ambiente",
          "todo dispositivo ou produto de uso individual destinado à proteção de riscos que ameacem a segurança e a saúde do trabalhador",
          "apenas equipamentos de combate a incêndio",
          "somente luvas e máscaras",
          "as instalações físicas do hospital",
        ],
        correta: 1,
        explicacao: "Definição literal da NR-6 (Portaria SIT nº 25/2001).",
      },
      {
        id: "bio-09",
        tipo: "vf",
        enunciado:
          "A infecção por rubéola exige precaução por aerossóis, sendo obrigatório o uso de máscara PFF2/N95.",
        correta: false,
        explicacao:
          "Falso. Rubéola é transmissão por gotículas → basta máscara cirúrgica. Aerossóis/PFF2 são para tuberculose, sarampo e varicela.",
      },
      {
        id: "bio-10",
        tipo: "vf",
        enunciado:
          "A Meta 5 das Metas Internacionais de Segurança do Paciente relaciona-se à higiene das mãos para reduzir infecções associadas aos cuidados de saúde.",
        correta: true,
        explicacao:
          "Verdadeiro. Meta 5 = reduzir o risco de infecções associadas aos cuidados de saúde.",
      },
    ],
  },

  // ===================================================================
  // MATÉRIA 2 — Prevenção de IRAS: Termos e Conceitos (Aula 3)
  // ===================================================================
  {
    id: "iras-conceitos",
    titulo: "Prevenção de IRAS — Termos e Conceitos",
    fonte: "Aula 3",
    questoes: [
      {
        id: "irc-01",
        tipo: "mc",
        enunciado: "O termo INFECÇÃO é corretamente definido como:",
        alternativas: [
          "presença de microorganismos sem invasão tecidual nem dano",
          "invasão de um hospedeiro suscetível por agentes patogênicos ou microorganismos, resultando em doença",
          "reação vascular de proteção a uma lesão",
          "remoção de material orgânico de superfícies",
          "destruição de todas as formas de vida microbiana",
        ],
        correta: 1,
        explicacao:
          "Infecção = invasão de hospedeiro suscetível por patógenos, resultando em doença.",
      },
      {
        id: "irc-02",
        tipo: "mc",
        enunciado: "A COLONIZAÇÃO diferencia-se da infecção porque:",
        alternativas: [
          "sempre evolui para doença grave",
          "há presença e crescimento de microorganismos no hospedeiro, mas SEM invasão tecidual ou dano — não há doença",
          "ocorre apenas em pacientes imunossuprimidos",
          "é sinônimo de inflamação",
          "só acontece em ambiente estéril",
        ],
        correta: 1,
        explicacao:
          "Colonização = microorganismos presentes/crescendo sem invadir tecido nem causar dano. Não tem doença.",
      },
      {
        id: "irc-03",
        tipo: "vf",
        enunciado:
          "Assepsia é o conjunto de medidas aplicadas sobre tecido vivo, enquanto antissepsia impede a penetração de microorganismos em um ambiente que não os tem.",
        correta: false,
        explicacao:
          "Falso — os conceitos estão invertidos. Antissepsia atua sobre tecido vivo; assepsia impede a penetração de microorganismos no ambiente.",
      },
      {
        id: "irc-04",
        tipo: "mc",
        enunciado: "DEGERMAÇÃO significa:",
        alternativas: [
          "destruição de esporos por calor úmido",
          "diminuição do número de microorganismos após escovação da pele com água e sabão",
          "inativação de toxinas químicas",
          "remoção de matéria orgânica de instrumentais",
          "aplicação de antisséptico em mucosas",
        ],
        correta: 1,
        explicacao:
          "Degermação (do inglês degermation) = redução de microorganismos após escovação da pele com água e sabão.",
      },
      {
        id: "irc-05",
        tipo: "mc",
        enunciado:
          "Sobre a LIMPEZA no reprocessamento de artigos, é correto afirmar que:",
        alternativas: [
          "substitui a esterilização",
          "é a remoção de material orgânico que deve preceder a desinfecção e a esterilização",
          "destrói todas as formas microbianas",
          "só é necessária em artigos não críticos",
          "é feita apenas com antisséptico alcoólico",
        ],
        correta: 1,
        explicacao:
          "Limpeza = remoção de matéria orgânica ANTES de desinfecção/esterilização. Toda esterilização deve ser precedida de lavagem.",
      },
      {
        id: "irc-06",
        tipo: "mc",
        enunciado:
          "A principal diferença entre DESINFECÇÃO e ESTERILIZAÇÃO é que:",
        alternativas: [
          "a desinfecção destrói mais formas de vida que a esterilização",
          "a esterilização destrói TODAS as formas de vida microbiana, inclusive esporos; na desinfecção os esporos não são necessariamente destruídos",
          "ambas garantem a destruição de esporos",
          "a desinfecção usa somente agentes físicos",
          "a esterilização atua apenas sobre vírus",
        ],
        correta: 1,
        explicacao:
          "Esterilização = todas as formas (vegetativas, esporuladas, fungos, vírus). Desinfecção não garante destruição de esporos.",
      },
      {
        id: "irc-07",
        tipo: "mc",
        enunciado:
          "A clorexidina em solução AQUOSA (tópica) é preferencialmente indicada para:",
        alternativas: [
          "degermação cirúrgica das mãos",
          "antissepsia de mucosas, cateter vesical de demora, orifícios de drenos e uso em neonatos, por não irritar a pele",
          "desinfecção de superfícies e pisos",
          "esterilização de instrumentais",
          "limpeza de matéria orgânica",
        ],
        correta: 1,
        explicacao:
          "A aquosa/tópica é indicada para mucosas, CVD, drenos e neonatos (sensibilidade da pele), pois não irrita.",
      },
      {
        id: "irc-08",
        tipo: "mc",
        enunciado:
          "A clorexidina DEGERMANTE distingue-se das demais apresentações por:",
        alternativas: [
          "ser diluída em álcool",
          "conter maior percentual de substância tensoativa (sabão)",
          "ser indicada exclusivamente para mucosas",
          "não conter clorexidina",
          "ser usada apenas em neonatos",
        ],
        correta: 1,
        explicacao:
          "A degermante tem maior % de tensoativo (sabão); a alcoólica é diluída em álcool (menos concentrada que a degermante).",
      },
      {
        id: "irc-09",
        tipo: "mc",
        enunciado:
          "Assinale a associação CORRETA entre a sigla da IRAS e sua definição:",
        alternativas: [
          "ITU — infecção de sítio cirúrgico",
          "PAVM — infecção primária de corrente sanguínea",
          "ISC — infecção de sítio cirúrgico",
          "IPCS — pneumonia associada à ventilação mecânica",
          "ISC — infecção do trato urinário",
        ],
        correta: 2,
        explicacao:
          "ISC = infecção de sítio cirúrgico; ITU = trato urinário; IPCS = corrente sanguínea; PAVM = pneumonia associada à ventilação mecânica.",
      },
      {
        id: "irc-10",
        tipo: "vf",
        enunciado:
          "A inflamação é uma reação de proteção vascular que leva líquido, produtos do sangue e nutrientes à lesão, e seus sinais cardinais incluem rubor, calor, edema, dor e perda de função.",
        correta: true,
        explicacao:
          "Verdadeiro. São os 5 sinais cardinais da inflamação.",
      },
    ],
  },

  // ===================================================================
  // MATÉRIA 3 — Gestão de Resíduos dos Serviços de Saúde (Aula 4)
  // ===================================================================
  {
    id: "residuos",
    titulo: "Gestão de Resíduos dos Serviços de Saúde",
    fonte: "Aula 4",
    questoes: [
      {
        id: "res-01",
        tipo: "mc",
        enunciado:
          "Os resíduos do GRUPO A (potencialmente infectantes) — como sondas, curativos e luvas de procedimento — devem ser acondicionados em:",
        alternativas: [
          "saco preto de resíduo comum",
          "saco branco leitoso identificado como resíduo infectante",
          "coletor rígido amarelo",
          "galão de resíduo químico",
          "caixa blindada",
        ],
        correta: 1,
        explicacao:
          "Grupo A = saco branco leitoso, símbolo de substância infectante.",
      },
      {
        id: "res-02",
        tipo: "mc",
        enunciado:
          "Agulhas, lâminas de bisturi e ampolas pertencem ao GRUPO E e devem ser descartados em:",
        alternativas: [
          "saco branco leitoso",
          "saco preto",
          "recipiente rígido específico, resistente à punctura (coletor de perfurocortantes)",
          "galão azul",
          "lixeira comum revestida",
        ],
        correta: 2,
        explicacao:
          "Grupo E (perfurocortantes) = coletor rígido resistente à punctura/ruptura/vazamento (NBR 13853/97).",
      },
      {
        id: "res-03",
        tipo: "mc",
        enunciado:
          "Uma fralda contendo urina e fezes (material biológico) gerada na assistência é classificada como:",
        alternativas: [
          "Grupo A — infectante",
          "Grupo B — químico",
          "Grupo D — resíduo comum",
          "Grupo E — perfurocortante",
          "Grupo C — radioativo",
        ],
        correta: 2,
        explicacao:
          "Pegadinha clássica: apesar do material biológico, fralda é sempre resíduo comum (Grupo D), assim como o lixo doméstico.",
      },
      {
        id: "res-04",
        tipo: "mc",
        enunciado: "São exemplos de resíduos do GRUPO B (químicos):",
        alternativas: [
          "sondas e curativos",
          "medicamentos vencidos, reveladores e fixadores de raio-x, pilhas e lâmpadas",
          "cobalto e lítio",
          "restos de alimentos e papel-toalha",
          "agulhas e lâminas",
        ],
        correta: 1,
        explicacao:
          "Grupo B = químicos (medicamentos vencidos, reveladores/fixadores, pilhas, baterias, lâmpadas).",
      },
      {
        id: "res-05",
        tipo: "mc",
        enunciado:
          "Resíduos do GRUPO C (radioativos), como cobalto e lítio, devem ser descartados em:",
        alternativas: [
          "saco branco leitoso",
          "caixas blindadas",
          "coletor de perfurocortante",
          "saco preto comum",
          "galão para químicos",
        ],
        correta: 1,
        explicacao:
          "Grupo C (rejeito radioativo) = caixas blindadas, com símbolo internacional de radiação (trifólio).",
      },
      {
        id: "res-06",
        tipo: "mc",
        enunciado: "A etapa de SEGREGAÇÃO no gerenciamento dos RSS consiste em:",
        alternativas: [
          "incinerar os resíduos perigosos",
          "separar os resíduos no momento e local de sua geração, conforme características físicas, químicas, biológicas e riscos",
          "transportar os resíduos ao abrigo externo",
          "tratar os resíduos em autoclave",
          "dar a disposição final em aterro",
        ],
        correta: 1,
        explicacao:
          "Segregação = separação no momento e local de geração, segundo as características e riscos.",
      },
      {
        id: "res-07",
        tipo: "mc",
        enunciado: "Quanto ao ACONDICIONAMENTO de perfurocortantes, a recomendação é:",
        alternativas: [
          "saco plástico duplo preto",
          "recipiente rígido, resistente à punctura, ruptura e vazamento, com tampa e identificado",
          "recipiente de vidro sem tampa",
          "galão de PEAD para líquidos",
          "qualquer caixa de papelão",
        ],
        correta: 1,
        explicacao:
          "Perfurocortantes exigem recipiente rígido resistente à punctura (NBR 13853/97), com tampa e identificação.",
      },
      {
        id: "res-08",
        tipo: "mc",
        enunciado: "Sobre o TRATAMENTO dos RSS, é correto afirmar que:",
        alternativas: [
          "todos os grupos vão diretamente ao aterro sem tratamento",
          "os subgrupos A1/A2 são tratados por autoclave, e os do Grupo B e A3 (peças anatômicas) são incinerados, restando cerca de 2% em cinzas que vão ao aterro",
          "o Grupo D é incinerado obrigatoriamente",
          "o Grupo C é tratado em autoclave",
          "nenhum resíduo pode ser descaracterizado",
        ],
        correta: 1,
        explicacao:
          "A1/A2 → autoclave (viram resíduo comum); B e A3/peças anatômicas → incineração (~1.400 °C, resta ~2% de cinzas → aterro sanitário).",
      },
      {
        id: "res-09",
        tipo: "vf",
        enunciado:
          "Os resíduos de serviços de saúde representam cerca de 30% do total dos resíduos sólidos urbanos.",
        correta: false,
        explicacao:
          "Falso. Os RSS são apenas cerca de 1% a 3% do total — a importância vem do potencial de risco, não da quantidade.",
      },
      {
        id: "res-10",
        tipo: "vf",
        enunciado:
          "A RDC ANVISA nº 222/2018 regulamenta as Boas Práticas de Gerenciamento dos Resíduos de Serviços de Saúde.",
        correta: true,
        explicacao:
          "Verdadeiro. A RDC 222/2018 regulamenta as boas práticas de gerenciamento dos RSS.",
      },
    ],
  },

  // ===================================================================
  // MATÉRIA 4 — Oxigenoterapia Básica e Inaloterapia (Aula 6)
  // ===================================================================
  {
    id: "oxigenoterapia",
    titulo: "Oxigenoterapia Básica e Inaloterapia",
    fonte: "Aula 6",
    questoes: [
      {
        id: "oxi-01",
        tipo: "mc",
        enunciado: "Oxigenoterapia é definida como:",
        alternativas: [
          "administração de oxigênio em concentração igual à do ar atmosférico",
          "administração de oxigênio em concentração superior à encontrada na atmosfera (21%), aumentando a concentração de O2 no ar inspirado",
          "administração de medicamentos inaláveis em névoa",
          "ventilação mecânica invasiva",
          "aspiração de secreções das vias aéreas",
        ],
        correta: 1,
        explicacao:
          "Consiste em ofertar O2 acima dos 21% atmosféricos, aumentando a FiO2 do ar inspirado (Smeltzer & Bare, 2005).",
      },
      {
        id: "oxi-02",
        tipo: "mc",
        enunciado: "Sobre os sistemas de BAIXO fluxo, é correto afirmar que:",
        alternativas: [
          "garantem uma FiO2 conhecida e fixa",
          "fornecem O2 suplementar que é diluído com o ar ambiente, resultando em FiO2 baixa e variável (ex.: cânula/cateter nasal)",
          "fornecem sempre 100% de O2",
          "são indicados apenas para ventilação mecânica",
          "dispensam umidificação",
        ],
        correta: 1,
        explicacao:
          "Baixo fluxo: O2 diluído com o ar → FiO2 baixa e variável (24–44%). Ex.: cânula/cateter nasal, fluxo ≤6 L/min.",
      },
      {
        id: "oxi-03",
        tipo: "mc",
        enunciado:
          "Em relação à cânula (cateter) nasal, a regra prática correta é:",
        alternativas: [
          "cada 1 L/min soma cerca de 3–4% na FiO2, devendo-se limitar o fluxo a 6 L/min para evitar ressecamento da mucosa",
          "cada 1 L/min soma 10% na FiO2",
          "pode-se usar fluxo de até 15 L/min sem desconforto",
          "garante FiO2 fixa de 100%",
          "é um dispositivo de alto fluxo",
        ],
        correta: 0,
        explicacao:
          "Regra prática: ~3–4% de FiO2 por litro; limitar a 6 L/min por causa do ressecamento da mucosa nasal.",
      },
      {
        id: "oxi-04",
        tipo: "mc",
        enunciado: "Ao usar a MÁSCARA SIMPLES, o cuidado fundamental é:",
        alternativas: [
          "nunca ultrapassar 3 L/min",
          "nunca usar fluxo menor que 5 L/min, pelo risco de reinalação de CO2 acumulado dentro da máscara",
          "usá-la sempre com fluxo menor que 5 L/min",
          "usá-la apenas em pacientes com DPOC",
          "não é necessária monitorização",
        ],
        correta: 1,
        explicacao:
          "Fluxo mínimo de 5 L/min: abaixo disso o ar expirado (CO2) fica retido na máscara e pode ser reinalado.",
      },
      {
        id: "oxi-05",
        tipo: "mc",
        enunciado: "A MÁSCARA DE VENTURI é caracterizada por:",
        alternativas: [
          "baixo fluxo e FiO2 imprevisível",
          "alto fluxo, com FiO2 exata/conhecida, sendo útil em pacientes com DPOC e no desmame de oxigenação",
          "fornecer sempre 100% de O2",
          "não permitir controle da concentração",
          "ser indicada apenas para inaloterapia",
        ],
        correta: 1,
        explicacao:
          "Venturi = alto fluxo, garante FiO2 conhecida (24–50%); útil em DPOC e desmame.",
      },
      {
        id: "oxi-06",
        tipo: "mc",
        enunciado: "A MÁSCARA NÃO-REINALANTE é indicada quando se deseja:",
        alternativas: [
          "FiO2 de no máximo 40%",
          "FiO2 de até 100% (fluxo de até 15 L/min), em dispneia moderada a grave sem indicação imediata de VNI/VM",
          "reinalação total do ar expirado",
          "baixa concentração para pacientes estáveis",
          "umidificar as vias aéreas apenas",
        ],
        correta: 1,
        explicacao:
          "Máscara não-reinalante: FiO2 até 100%, até 15 L/min, para dispneia moderada-grave sem indicação imediata de VNI/VM.",
      },
      {
        id: "oxi-07",
        tipo: "mc",
        enunciado:
          "Na máscara de Venturi, a cor do dispositivo indica a concentração de O2. A cor correspondente a 60% é:",
        alternativas: [
          "azul (24%)",
          "branco (28%)",
          "amarelo (35%)",
          "verde",
          "vermelho (40%)",
        ],
        correta: 3,
        explicacao:
          "Código de cores: 24% azul, 28% branco, 31% laranja, 35% amarelo, 40% vermelho, 60% verde.",
      },
      {
        id: "oxi-08",
        tipo: "mc",
        enunciado: "Assinale um OBJETIVO CLÍNICO da oxigenoterapia:",
        alternativas: [
          "aumentar a viscosidade do muco",
          "corrigir a hipoxemia (aguda, suspeita ou comprovada) e reduzir a carga de trabalho cardiopulmonar imposta pela hipoxemia",
          "provocar hipercapnia controlada",
          "substituir a inaloterapia",
          "elevar a FiO2 acima de 100%",
        ],
        correta: 1,
        explicacao:
          "Objetivos: corrigir hipoxemia, reduzir sintomas da hipoxemia crônica e diminuir a sobrecarga cardiopulmonar.",
      },
      {
        id: "oxi-09",
        tipo: "vf",
        enunciado:
          "Entre os principais cuidados de enfermagem na oxigenoterapia está manter a saturação de O2 acima de 92%.",
        correta: true,
        explicacao:
          "Verdadeiro. Monitorar SatO2 > 92%, o fluxo/inaloterapia e, no cateter nasal, o risco de lesão.",
      },
      {
        id: "oxi-10",
        tipo: "vf",
        enunciado:
          "A inaloterapia tem como objetivo hidratar o muco estagnado, reduzindo sua viscosidade e aderência.",
        correta: true,
        explicacao:
          "Verdadeiro. Transforma solução em névoa para hidratar o muco; pode associar mucolíticos, broncodilatadores e antibióticos.",
      },
    ],
  },

  // ===================================================================
  // MATÉRIA 5 — Vias de Administração de Medicamentos (Andrezza Serpa Franco)
  // ===================================================================
  {
    id: "vias-administracao",
    titulo: "Vias de Administração de Medicamentos",
    fonte: "Aula — Andrezza Serpa Franco",
    questoes: [
      {
        id: "via-01",
        tipo: "mc",
        enunciado:
          "Farmacocinética é definida como o estudo de como os medicamentos:",
        alternativas: [
          "apenas são absorvidos pela via oral",
          "penetram no corpo, alcançam o local de ação, são metabolizados e deixam o corpo",
          "são fabricados pela indústria farmacêutica",
          "provocam apenas efeitos colaterais",
          "são armazenados na farmácia hospitalar",
        ],
        correta: 1,
        explicacao:
          "Farmacocinética estuda o caminho do medicamento no corpo: absorção, distribuição, metabolização e excreção. É aplicada ao planejar horário, selecionar a via e avaliar a resposta do paciente.",
      },
      {
        id: "via-02",
        tipo: "mc",
        enunciado:
          "A ABSORÇÃO de um medicamento ocorre quando suas moléculas passam para dentro do sangue a partir do local de administração. São fatores que influenciam a absorção, EXCETO:",
        alternativas: [
          "a via de administração",
          "a capacidade de dissolução do fármaco",
          "o fluxo sanguíneo para o local da administração",
          "a área de superfície corpórea",
          "a cor do comprimido ou da cápsula",
        ],
        correta: 4,
        explicacao:
          "Influenciam a absorção: via, capacidade de dissolução, fluxo sanguíneo no local e área de superfície corpórea. A cor do medicamento não interfere.",
      },
      {
        id: "via-03",
        tipo: "mc",
        enunciado:
          "Sobre a capacidade de dissolução e a solubilidade dos medicamentos, é correto afirmar que:",
        alternativas: [
          "comprimidos e cápsulas são absorvidos mais rápido que soluções e suspensões",
          "soluções e suspensões (já líquidas) são absorvidas com maior presteza, e os medicamentos lipossolúveis atravessam facilmente as membranas celulares",
          "medicamentos básicos ultrapassam mais facilmente a mucosa gástrica",
          "medicamentos lipossolúveis não conseguem atravessar a membrana celular",
          "a forma ou preparação do medicamento não influencia a dissolução",
        ],
        correta: 1,
        explicacao:
          "Líquidos (soluções/suspensões) são absorvidos mais rápido que sólidos. Como a membrana celular tem camada de lipídios, os fármacos lipossolúveis a atravessam facilmente. Os mais ácidos ultrapassam a mucosa gástrica; os mais básicos só são absorvidos no intestino delgado.",
      },
      {
        id: "via-04",
        tipo: "vf",
        enunciado:
          "A maior parte da biotransformação (metabolização) dos medicamentos acontece no fígado; por isso, em pacientes com doença hepática o fármaco é eliminado mais lentamente e pode acumular no organismo.",
        correta: true,
        explicacao:
          "Verdadeiro. O fígado é o principal órgão de biotransformação. Na doença hepática a eliminação é lenta e a dosagem se acumula, aumentando o risco de toxicidade.",
      },
      {
        id: "via-05",
        tipo: "mc",
        enunciado:
          "Sobre a excreção dos medicamentos, qual é o principal órgão de excreção?",
        alternativas: [
          "o fígado",
          "os pulmões",
          "os rins",
          "o intestino",
          "as glândulas exócrinas",
        ],
        correta: 2,
        explicacao:
          "Após metabolizados, os fármacos deixam o corpo pelos rins, fígado, intestino, pulmões e glândulas exócrinas. Os RINS são os principais órgãos de excreção de medicamentos.",
      },
      {
        id: "via-06",
        tipo: "mc",
        enunciado:
          "Um efeito adverso PREVISÍVEL e, com frequência, INEVITÁVEL de um medicamento é classificado como:",
        alternativas: [
          "efeito terapêutico",
          "efeito colateral",
          "efeito tóxico",
          "reação alérgica",
          "efeito idiossincrático",
        ],
        correta: 1,
        explicacao:
          "Efeito colateral é o efeito adverso previsível e frequentemente inevitável. Já o efeito terapêutico é a resposta esperada, e o tóxico surge por acúmulo/uso prolongado.",
      },
      {
        id: "via-07",
        tipo: "mc",
        enunciado:
          "Relacione a via parenteral ao ângulo de introdução da agulha. A sequência correta para intramuscular (IM), subcutânea (SC) e intradérmica (ID) é:",
        alternativas: [
          "IM 45°, SC 90°, ID 15°",
          "IM 90°, SC 45°, ID 15°",
          "IM 15°, SC 45°, ID 90°",
          "IM 90°, SC 15°, ID 45°",
          "IM 45°, SC 15°, ID 90°",
        ],
        correta: 1,
        explicacao:
          "IM = 90° (dentro do músculo); SC = 45° (tecido logo abaixo da derme); ID = 15° (dentro da derme, abaixo da epiderme).",
      },
      {
        id: "via-08",
        tipo: "mc",
        enunciado:
          "O músculo VENTROGLÚTEO é considerado local seguro para injeção IM, situado profundamente e afastado dos principais nervos e vasos. Ele é especialmente indicado para:",
        alternativas: [
          "apenas volumes menores que 0,5 mL",
          "volumes maiores que 2 mL, inclusive medicamentos viscosos e irritantes",
          "somente vacinas em lactentes",
          "administração exclusivamente intradérmica",
          "medicamentos aquosos de pequeno volume em veias finas",
        ],
        correta: 1,
        explicacao:
          "O ventroglúteo envolve o glúteo médio, é profundo e afastado de nervos/vasos — seguro para todos, indicado para volumes maiores que 2 mL e medicamentos mais viscosos e irritantes.",
      },
      {
        id: "via-09",
        tipo: "vf",
        enunciado:
          "O músculo deltoide é indicado para grandes volumes de medicamento, sem qualquer risco de lesão, por ser bem desenvolvido em todos os adultos.",
        correta: false,
        explicacao:
          "Falso. O deltoide é usado para volumes MENORES (até 2 mL), muitas vezes não é bem desenvolvido no adulto e tem potencial de lesão porque os nervos axilar, radial e braquial estão próximos.",
      },
      {
        id: "via-10",
        tipo: "mc",
        enunciado:
          "Sobre a via oral e suas variações, assinale a alternativa correta:",
        alternativas: [
          "é a via de absorção mais rápida do organismo",
          "é a via mais fácil e comum; a via sublingual coloca o medicamento sob a língua para dissolver e a bucal o posiciona contra a mucosa da bochecha",
          "a via sublingual exige que o paciente beba água imediatamente para dissolver o comprimido",
          "possui início de ação mais rápido que os medicamentos parenterais",
          "a via bucal consiste em engolir o comprimido inteiro com líquido",
        ],
        correta: 1,
        explicacao:
          "A via oral é a mais fácil e comum, com início de ação mais lento e efeito mais prolongado que a parenteral. Sublingual: sob a língua até dissolver (sem beber nada). Bucal: contra a mucosa da bochecha até dissolver.",
      },
    ],
  },

  // ===================================================================
  // MATÉRIA 6 — Segurança Medicamentosa (Aula 1 — Preparo e Administração)
  // ===================================================================
  {
    id: "seguranca-medicamentosa",
    titulo: "Segurança Medicamentosa",
    fonte: "Aula 1 — Preparo e Administração de Medicamentos",
    questoes: [
      {
        id: "seg-01",
        tipo: "mc",
        enunciado:
          "O tipo de prescrição em que o tratamento deve ser administrado conforme uma necessidade específica do paciente, considerando o tempo mínimo entre as administrações e a dose máxima, é a prescrição:",
        alternativas: [
          "de urgência/emergência",
          "pro re nata (ou 'se necessário')",
          "baseada em protocolos",
          "padrão com data de fechamento",
          "verbal",
        ],
        correta: 1,
        explicacao:
          "Pro re nata (caso necessário): administrada segundo uma necessidade específica, respeitando tempo mínimo entre doses e dose máxima. A de urgência tem dose única; a padrão segue até o prescritor interromper.",
      },
      {
        id: "seg-02",
        tipo: "vf",
        enunciado:
          "A prescrição verbal deve ser restrita às situações de urgência/emergência; quem a recebe deve repetir de volta o que foi dito, ser confirmado pelo prescritor, e a ordem deve ser escrita no formulário assim que possível.",
        correta: true,
        explicacao:
          "Verdadeiro. A ordem verbal é restrita à urgência/emergência: o prescritor fala nome, dose e via com clareza; quem recebe repete (read-back) e é confirmado antes de administrar; depois registra-se por escrito.",
      },
      {
        id: "seg-03",
        tipo: "mc",
        enunciado:
          "Segundo o protocolo de segurança, quais abreviaturas são consideradas as MAIS perigosas, por poderem levar à administração de doses 10 ou 100 vezes maiores que a prescrita?",
        alternativas: [
          "'mg' e 'mL'",
          "'VO' e 'EV'",
          "'U' (unidades) e 'UI' (unidades internacionais)",
          "'8/8h' e '12/12h'",
          "'SF' e 'SG'",
        ],
        correta: 2,
        explicacao:
          "'U' e 'UI' são as mais perigosas — podem ser lidas como zeros e gerar doses 10 a 100 vezes maiores. Deve-se escrever 'unidade' e 'unidade internacional' por extenso.",
      },
      {
        id: "seg-04",
        tipo: "mc",
        enunciado:
          "Quando houver padronização de abreviatura para via de administração, o protocolo recomenda preferir 'EV' em vez de 'IV' porque:",
        alternativas: [
          "'EV' é mais curto de escrever",
          "'IV' pode ser interpretado erroneamente como 'IM', sobretudo com pouca legibilidade",
          "'IV' não é uma via reconhecida",
          "'EV' indica uma via diferente da intravenosa",
          "'IV' só pode ser usado em pediatria",
        ],
        correta: 1,
        explicacao:
          "Prefere-se 'EV' (endovenosa) a 'IV' (intravenosa) pelo risco de confundir 'IV' com 'IM', principalmente quando a prescrição tem pouca legibilidade.",
      },
      {
        id: "seg-05",
        tipo: "mc",
        enunciado:
          "Para definir a concentração de um medicamento, o uso do zero antes da vírgula deve ser evitado. Segundo o exemplo do protocolo, recomenda-se prescrever:",
        alternativas: [
          "'0,5g' em vez de '500mg'",
          "'500mg' em vez de '0,5g', pois '0,5g' pode ser confundido com '5g'",
          "'.5g' em vez de '500mg'",
          "'5g' em vez de '500mg'",
          "'0.5g' com ponto em vez de vírgula",
        ],
        correta: 1,
        explicacao:
          "Recomenda-se '500mg' em vez de '0,5g', pois o zero antes da vírgula pode gerar erro de 10 vezes ('0,5g' lido como '5g').",
      },
      {
        id: "seg-06",
        tipo: "vf",
        enunciado:
          "Ao expressar doses, a unidade 'microgramas' deve ser escrita por extenso, e não se deve usar 'ponto' em substituição à vírgula em números fracionados.",
        correta: true,
        explicacao:
          "Verdadeiro. 'Microgramas' deve ser escrito por extenso e a vírgula não deve ser trocada por ponto — ambas as medidas reduzem o risco de erro de dose (ex.: '2,5 mL' lido como '25 mL').",
      },
      {
        id: "seg-07",
        tipo: "mc",
        enunciado:
          "São exemplos de expressões vagas que devem ser ABOLIDAS das prescrições:",
        alternativas: [
          "'de 8 em 8 horas', 'via oral', 'dose máxima'",
          "'usar como de costume', 'a critério médico', 'se necessário' (sem dose/posologia), 'uso contínuo' e 'não parar'",
          "'administrar 500mg', 'por via intramuscular'",
          "'reconstituir em água destilada', 'infundir lentamente'",
          "'1 hora antes das refeições', 'dose máxima diária 2 gramas'",
        ],
        correta: 1,
        explicacao:
          "Expressões vagas como 'usar como de costume', 'usar como habitual', 'a critério médico', 'se necessário' (sem dose, posologia e condição), 'uso contínuo' e 'não parar' devem ser abolidas por serem imprecisas.",
      },
      {
        id: "seg-08",
        tipo: "mc",
        enunciado:
          "Ao usar a expressão 'se necessário' em uma prescrição, torna-se OBRIGATÓRIO definir:",
        alternativas: [
          "apenas o nome do medicamento",
          "dose, posologia, dose máxima diária e a condição que determina o uso ou a interrupção do medicamento",
          "somente a via de administração",
          "apenas o horário fixo de administração",
          "exclusivamente o nome do prescritor",
        ],
        correta: 1,
        explicacao:
          "Quando 'se necessário' for indispensável, deve-se definir obrigatoriamente: dose; posologia; dose máxima diária; e a condição que determina o uso ou interrupção (ex.: paracetamol 500mg VO 6/6h se temperatura ≥ 37,5°C, máximo 2g/dia).",
      },
      {
        id: "seg-09",
        tipo: "mc",
        enunciado:
          "Sobre a identificação do prescritor em uma prescrição segura, é correto afirmar que deve conter:",
        alternativas: [
          "apenas a assinatura, sem número de registro",
          "nome completo, número de registro do conselho profissional e assinatura, além do nome da instituição e data da prescrição",
          "somente as iniciais do prescritor",
          "apenas o carimbo, dispensando a assinatura e a legibilidade",
          "somente o nome da instituição",
        ],
        correta: 1,
        explicacao:
          "A identificação do prescritor deve ter nome completo, número de registro do conselho e assinatura (manuscrita ou por carimbo), ser legível para conferir autenticidade, e a prescrição precisa conter nome da instituição e data.",
      },
      {
        id: "seg-10",
        tipo: "vf",
        enunciado:
          "Medicamentos com nomes reconhecidamente semelhantes, como DOPAmina e DOBUtamina, devem ser prescritos com destaque (letra maiúscula ou negrito) na parte do nome que os diferencia.",
        correta: true,
        explicacao:
          "Verdadeiro. Nomes semelhantes (DOPAmina/DOBUtamina, ClorproPAMIDA/ClorproMAZINA, VimBLASTina/VinCRIStina) devem ter a parte diferenciadora destacada em maiúscula ou negrito para evitar troca.",
      },
    ],
  },
];
