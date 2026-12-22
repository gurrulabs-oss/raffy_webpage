// Brazilian Portuguese copy for the month sleep pages. Every visible string lives here; build.mjs owns data and markup.
// h: own(manifestId, label) internal link, ext(key, label) source link, ev(label)/pr(label) claim tags.
export default (h) => {
  const PR = h.pr("prática comum"), EV = h.ev("evidência");
  const time = (m) => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, "0")}`;
  const dur = (m) => { const x = Math.floor(m / 60), r = m % 60; return !x ? `${r} min` : r ? `${x} h ${String(r).padStart(2, "0")}` : `${x} h`; };
  const durRange = (a, b) => (a % 60 || b % 60 ? `${dur(a)}–${dur(b)}` : `${a / 60}–${b / 60} h`);
  const helper = `Na dúvida? O ${h.own("tool_nap_transition", "ajudante de transição de sonecas")} diz se já é hora.`;
  const unofficial = "É uma estimativa do Raffy: nenhum órgão de saúde publica um horário para dormir.";
  const earlyH2 = "Quando o bebê acorda antes das 6:00";
  const nhsHelp = (note) => ["NHS (Reino Unido, em inglês)", "nhs", "Como ajudar o bebê a dormir", note];

  return {
    fmt: { time, timeRange: (a, b) => `${time(a)}–${time(b)}`, dur, durRange, tick: (x) => `${x}:00` },
    updated: "22 dez 2026",
    months: (n) => `${n} meses`,
    title: (n) => `Rotina de sono do bebê de ${n} meses: sonecas e janelas de sono | Raffy`,
    h1: (n) => `Rotina de sono do bebê de ${n} meses: <span class="hl">sonecas e janelas de sono</span>`,
    totalHours: "12–16 h",
    totalSpoken: "de 12 a 16 horas por dia",
    answer: ({ n, total, naps: [lo, hi], win: [a, b], bed: [from, to] }) =>
      `Aos ${n} meses, um bebê dorme <strong>${total}</strong>, contando as sonecas. O mais comum é fazer <strong>${lo === hi ? lo : `${lo} ou ${hi}`} sonecas</strong>, ficar <strong>acordado ${a % 60 || b % 60 ? `de ${dur(a)} a ${dur(b)}` : `de ${a / 60} a ${b / 60} horas`}</strong> entre um sono e outro e ir dormir <strong>entre ${time(from)} e ${time(to)}</strong>.`,
    crumbs: { home: "Início", sleep: "Sono do bebê" },
    byline: { author: "Equipe editorial do Raffy", read: (m) => `${m} min de leitura` },
    figs: { total: "Sono em 24 h", naps: "Sonecas por dia", awake: "Janela de sono", bed: "Hora de dormir" },
    tags: { ev: "evidência", pr: "prática comum", raffy: "estimativa do Raffy" },
    navLabel: "Rotina por idade",
    allAges: "Todas as idades",
    tocTitle: "Nesta página",
    tocSummary: (count) => `Nesta página · ${count} seções`,
    toc: {
      figures: "Os números e de onde vêm", "sample-days": "Dois dias de exemplo", "next-nap": "A próxima soneca",
      "four-or-three": "4 sonecas ou 3?", cycles: "O que muda no sono", "three-to-two": "De 3 sonecas para 2", solids: "Comida sólida e sono",
      "two-naps": "2 sonecas, por meses ainda", separation: "Chora quando você sai", "short-naps": "Sonecas curtas",
      "early-waking": "Acorda cedo demais", pediatrician: "Quando chamar o pediatra", faq: "Perguntas frequentes", sources: "Fontes",
    },
    table: {
      h2: (n) => `Quanto dorme um bebê de ${n} meses?`,
      p: (n) => `Um bebê de ${n} meses precisa de 12 a 16 horas de sono no total, e esse é o único número com pesquisa por trás. As sonecas e as janelas de sono vêm de guias de sono: leia como uma faixa, não como uma meta.`,
      at: (n) => `Aos ${n} meses`, range: "Faixa", from: "De onde vem", see: "Ver fontes",
      total: "Sono em 24 h, sonecas incluídas", naps: "Sonecas por dia", awake: "Janela de sono", bed: "Hora de dormir",
      wakings: "Despertares noturnos", normal: "Normais", who: "OMS 2019", aasm: "AASM 2016",
      noBed: "Nenhum órgão de saúde publica um horário para dormir",
    },
    daysH2: (n) => `Rotina aos ${n} meses: dois dias de exemplo`,
    daysNote: `O Raffy montou esses dias a partir das faixas da tabela. Procurando outra idade? Veja o ${h.own("article_sleep_routine", "horário de sono do bebê por idade, de 0 a 36 meses")}.`,
    days: {
      "6a": "Acordando cedo", "6b": "Acordando mais tarde", "6c": "Um dia de sonecas curtas", "4a": "Com 4 sonecas",
      "4b": "Com 3 sonecas", "9a": "Acordando cedo", "9b": "Acordando mais tarde",
    },
    day: {
      sum: (total, night, naps) => `${total} de sono: ${night} à noite e ${naps} de sonecas`,
      wake: "Acorda", nap: (i) => `Soneca ${i}`, bed: "Dorme à noite",
    },
    key: { nap: "Soneca", awake: "Acordado (com a duração)", night: "Noite" },
    next: {
      h2: "Quando é a próxima soneca?", age: "Idade", woke: "Acordou às", button: "Calcular a do seu bebê →",
      example: (n, at) => `Exemplo · ${n} meses, acordado desde as ${at}`,
      note: "É um ponto de partida, não uma regra. O app aprende com os registros do seu bebê e ajusta a faixa.",
    },
    coach: {
      pill: "Coach do sono", h2: "A rotina do seu bebê, não a da tabela",
      li: ["Calcula a próxima soneca com os registros do seu próprio bebê", "Avisa você uns 15 minutos antes", "Uma coisinha para testar a cada semana, sem deixar chorando"],
      playLabel: "Disponível no Google Play", playSmall: "Disponível no", how: "Veja como funciona →",
      next: (range) => `Próxima soneca <b>${range}</b>. Avisamos você 15 minutos antes.`,
      week: "O Leo dormiu 14 h 05 por dia nesta semana, dentro do normal para a idade dele.", ask: "Alguma dúvida sobre o sono dele?",
    },
    safety: {
      h2: "Quando chamar o pediatra", intro: "Esta página é educativa e não substitui o seu pediatra. Procure orientação se o seu bebê:",
      li: [
        "ronca alto, faz pausas na respiração ou fica azulado enquanto dorme (chame a emergência, no Brasil o SAMU, 192, se a respiração parar por mais de 20 segundos ou se a pele ficar pálida, azulada ou acinzentada);",
        "está muito mais sonolento que o normal ou difícil de acordar, principalmente com febre;",
        "dorme bem menos que a faixa da idade e fica irritado todos os dias;",
        "ou se você está tão exausto que tem medo de pegar no sono com ele no colo.",
      ],
      after: `Para um sono seguro: de barriga para cima, em uma superfície firme e plana, no próprio berço, sem nada solto dentro. Fontes: ${h.ext("apnea", "AAP sobre sinais de apneia do sono")} e ${h.ext("aapSleep", "AAP sobre como fazer o bebê dormir")}.`,
    },
    faqH2: "Perguntas frequentes",
    sources: {
      h2: "Fontes", checked: "Fontes consultadas em 22 de dezembro de 2026. Este artigo é educativo, não é orientação médica.", policy: "Política editorial",
      hbOrg: "Prática comum · Huckleberry", hbNote: "Guias de sono, não estudos.",
      hb: {
        hbNaps: "Sonecas por idade", hbWin: "Janelas de vigília por idade", hb43: "De 4 sonecas para 3", hb32: "De 3 sonecas para 2",
        hb21: "De 2 sonecas para 1", hbShort: "Sonecas curtas demais", hbEarly: "Acordar cedo demais",
      },
    },
    relatedH2: "Continue lendo",
    cards: {
      routine: { tag: "Horários", h3: "Horário de sono do bebê por idade (2026)", p: "Horas, sonecas e hora de dormir mês a mês, de 0 a 36 meses." },
      m6: { tag: "6 meses", h3: "Rotina de sono do bebê de 6 meses", p: "3 sonecas, janelas de 2 a 3 horas e o que muda quando começa a comida sólida." },
      m9: { tag: "9 meses", h3: "Rotina de sono do bebê de 9 meses", p: "2 sonecas, janelas de 2 horas e meia a 3 horas e meia e a ansiedade de separação." },
      evidence: { tag: "Evidências", h3: "Como a próxima soneca é prevista", p: "O que a pesquisa mostra sobre o sono do bebê e o que é só prática comum." },
      menu6: { tag: "Alimentação · 6 meses", h3: "Cardápio semanal para bebê de 6 meses", p: "Sete dias de primeiros sólidos, com quantidades." },
      menu9: { tag: "Alimentação · 9 meses", h3: "Cardápio semanal para bebê de 9 meses", p: "Sete dias de refeições, com quantidades." },
    },
    cta: {
      h2: "Um sono melhor para o seu bebê, <em>mesmo quando as sonecas mudam</em>",
      p: "O coach do Raffy acompanha o ritmo do seu bebê: calcula cada soneca com os registros dele e conta o que é normal na idade dele.",
    },

    ages: {
      4: {
        description: "Rotina de sono do bebê de 4 meses: 3 ou 4 sonecas, janelas de 1 h 30 a 2 h 30, dois dias de exemplo, sonecas curtas e despertar cedo.",
        coverAlt: "A girafa Raffy se espreguiça em uma nuvem ao amanhecer, com a lua e o sol no céu",
        night: `${h.ext("nhs", "NHS")}: dos 3 aos 6 meses os bebês precisam de menos mamadas; alguns dormem de 5 a 8 horas seguidas, não todos`,
        daysIntro: "Os dois dias começam às 7:00 e terminam às 19:30. Com 4 sonecas, o bebê fica acordado no máximo 2 horas; com 3, até 2 horas e meia. Aos 4 meses, os dois são comuns.",
        next: { p: (at, range) => `Aos 4 meses, cerca de 2 horas depois de acordar. Se o seu bebê acordou às ${at}, a próxima soneca costuma cair por volta de ${range}.` },
        transition: {
          h2: "4 sonecas ou 3? Aos 4 meses, as duas opções funcionam",
          p: `A maioria dos bebês passa de 4 sonecas para 3 entre os 4 e os 6 meses ${PR}. Escolha o dia de exemplo de acordo com o andamento das coisas.`,
          pair: [
            { h3: "Fique no dia de 4 sonecas se…", li: ["ao tentar 3 sonecas, o bebê fica mais irritado ou acorda mais à noite (volte para 4);", "ele não aguenta bem ficar acordado por mais de umas 2 horas."] },
            { h3: "Tente o dia de 3 sonecas se, por vários dias…", li: ["ele já não consegue pegar no sono depois de 2 horas acordado, como antes;", "a quarta soneca invade a noite."] },
          ],
          help: helper,
        },
        cycles: {
          h2: "O que muda no sono aos 4 meses",
          p: "Por volta dessa idade, os ciclos de sono começam a ficar regulares.",
          stat: { n: "≈ 4", unit: "meses", p: `Até mais ou menos essa idade, os bebês não têm ciclos de sono regulares, segundo a ${h.ext("aapSleep", "Academia Americana de Pediatria")}. O seu pode chegar lá um pouco antes ou depois.` },
          after: `Alguns bebês acordam mais porque passam a despertar de vez entre um ciclo e outro; muita gente chama isso de <a href="regressao-sono-4-meses.html">regressão do sono dos 4 meses</a>. ${PR}`,
        },
        short: {
          h2: "Sonecas curtas aos 4 meses: não há o que consertar",
          p: `Entre os 3 e os 6 meses, sonecas curtas costumam ser só parte do desenvolvimento ${PR}.`,
        },
        early: {
          h2: earlyH2,
          p: `Aos 4 meses, pense primeiro na fome: é normal ainda precisar de uma mamada à noite (${h.ext("nhs", "NHS")}). Se não for isso, olhe a luz e a hora de dormir ${PR}:`,
          li: ["<strong>Fome:</strong> alimente sem estimular muito e coloque o bebê de volta para dormir.", "<strong>Luz:</strong> deixe o quarto escuro até a hora de levantar.", "<strong>Hora de dormir:</strong> cedo demais ou tarde demais pode adiantar a manhã."],
        },
        faq: (bed) => [
          ["Quantas sonecas faz um bebê de 4 meses, 3 ou 4?", "As duas opções são comuns. A maioria dos bebês passa de 4 sonecas para 3 entre os 4 e os 6 meses."],
          ["Qual é a janela de sono de um bebê de 4 meses?", "Mais ou menos de 1 hora e meia a 2 horas e meia. Nos nossos dias de exemplo, o primeiro período acordado é o mais curto e o último, o mais longo."],
          ["É normal um bebê de 4 meses acordar mais à noite?", "Pode acontecer. Os ciclos de sono começam a ficar regulares nessa idade, e alguns bebês acordam mais porque despertam de vez entre um ciclo e outro. Se isso preocupar você ou se as mamadas diminuírem, fale com o pediatra."],
          ["Um bebê de 4 meses ainda precisa mamar à noite?", "É normal que sim. Entre os 3 e os 6 meses ele vai precisando de menos mamadas, e alguns dormem de 5 a 8 horas seguidas, mas não todos. Fale com o pediatra antes de tirar mamadas."],
          ["A que horas um bebê de 4 meses deve dormir?", `Entre ${bed.replace("–", " e ")} na maioria dos dias, dependendo de quando termina a última soneca. ${unofficial}`],
        ],
        sources: [nhsHelp("De 3 a 6 meses: menos mamadas noturnas; alguns bebês dormem de 5 a 8 horas ou mais, não todos.")],
      },
      6: {
        description: "Rotina de sono do bebê de 6 meses: 3 sonecas, janelas de 2 a 3 horas, dias de exemplo com horários, comida sólida, sonecas curtas e despertar cedo.",
        coverAlt: "A girafa Raffy, de olhos fechados, abraça uma estrela brilhante entre estrelas penduradas na noite",
        night: `${h.ext("aapSleep", "AAP")}: acordar e voltar a dormir aos 6 meses é normal`,
        daysIntro: "Com 3 sonecas, um bebê que acorda às 6:30 costuma pegar no sono da noite por volta das 19:45; acordando às 7:45, por volta das 20:30. Observe o tempo acordado, não o relógio.",
        next: { p: (at, range) => `Aos 6 meses, cerca de 2 horas e meia depois de acordar. Se o seu bebê acordou às ${at}, a próxima soneca costuma cair por volta de ${range}.` },
        transition: {
          h2: "De 3 sonecas para 2: aos 6 meses costuma ser cedo",
          p: `A maioria dos bebês já largou a terceira soneca aos 8–9 meses ${PR}. Aos 6 e 7 meses, muitos começam a resistir a ela; muitas vezes só precisam ficar um pouco mais acordados antes. Aos 6 meses, um dia com 2 sonecas é exceção, não a transição.`,
          pair: [
            { h3: "Continue com 3 sonecas se…", li: ["com 2 sonecas, seriam cerca de 3 a 3,5 h acordado de cada vez, e o bebê ainda não aguenta;", "ele só pula uma soneca de vez em quando (ofereça 3 de novo no dia seguinte)."] },
            { h3: "A mudança está perto se, por vários dias…", li: ["ele resiste à terceira soneca ou a pula;", "as sonecas ficam mais curtas que o normal;", "ele acorda cedo ou passa longos períodos acordado à noite."] },
          ],
          help: helper,
        },
        solids: {
          h2: "Começar a comida sólida faz o bebê dormir mais?",
          p: "Só um pouco. A introdução alimentar começa por volta dos 6 meses, mas não é solução para as noites.",
          stat: { n: "≈ 17", unit: "minutos a mais por noite", p: `Em um ensaio clínico com 1.303 bebês, os que começaram os sólidos aos 3 meses dormiam cerca de 17 minutos a mais por noite aos 6 meses do que os que esperaram, e acordavam 1,7 vez em vez de 2. ${EV} ${h.ext("perkin", "Perkin 2018")}` },
          after: `A diferença é pequena e não é motivo para começar antes: a ${h.ext("aapSolids", "AAP")} recomenda só leite materno até cerca dos 6 meses. Se vocês estão começando, veja o nosso ${h.own("article_solids_guide", "guia de introdução alimentar")} e um ${h.own("article_weekly_menu_6_months", "cardápio semanal de 6 meses")}.`,
        },
        short: {
          h2: "Se as sonecas são curtas",
          p: `Até os 6 meses, sonecas curtas costumam ser só parte do desenvolvimento. Se daqui para a frente quase todas forem curtas, encurte a janela de sono seguinte ou antecipe a hora de dormir ${PR}.`,
          after: "E quando o bebê acordar no meio da soneca, espere um minuto antes de entrar: às vezes ele volta a dormir. Se chorar, vá até ele.",
        },
        early: {
          h2: earlyH2,
          p: `A maioria dos bebês acorda entre 6:00 e 7:00. Se o seu levanta mais cedo vários dias seguidos, confira estas quatro coisas, uma de cada vez ${PR}:`,
          li: ["<strong>Luz:</strong> deixe o quarto escuro até a hora de levantar.", "<strong>Hora de dormir:</strong> cedo demais ou tarde demais pode adiantar a manhã.", "<strong>Sonecas:</strong> sono de menos ou de mais durante o dia também pesa; compare com os dias de exemplo.", "<strong>Fome:</strong> nessa idade ainda pode ser isso."],
        },
        faq: (bed) => [
          ["Quantas sonecas um bebê de 6 meses deve fazer?", "Em geral 3: uma de manhã, uma perto do meio-dia e uma terceira, mais curta, à tarde. Nos nossos dias de exemplo elas somam cerca de 3 horas e 15 minutos."],
          ["Um bebê de 6 meses pode fazer só 2 sonecas?", "De vez em quando, sim. Como regra, costuma ser cedo: a maioria dos bebês larga a terceira soneca até os 8–9 meses, embora muitos comecem a resistir aos 6 ou 7. Se o bebê pular essa soneca, antecipe a hora de dormir."],
          ["Um bebê de 6 meses deve dormir a noite toda?", "Muitos não dormem. Em um estudo com 388 bebês, de 28% a 57% não dormiam 6 a 8 horas seguidas aos 6 e aos 12 meses, e isso não teve relação com um desenvolvimento pior."],
          ["Comida sólida ajuda o bebê a dormir melhor?", "Só um pouco. Em um ensaio clínico, os bebês que começaram os sólidos aos 3 meses dormiam cerca de 17 minutos a mais por noite aos 6 meses. Não é motivo para começar antes."],
          ["A que horas um bebê de 6 meses deve dormir?", `Entre ${bed.replace("–", " e ")} na maioria dos dias, dependendo de quando termina a última soneca. ${unofficial}`],
        ],
        sources: [
          ["JAMA Pediatrics", "perkin", "Perkin et al. 2018: introdução precoce de sólidos e sono do bebê", "Ensaio com 1.303 bebês: 16,6 minutos a mais de sono por noite aos 6 meses e 1,74 despertar contra 2,01."],
          ["AAP · HealthyChildren.org", "aapSolids", "Como começar os alimentos sólidos", "Só leite materno por cerca de 6 meses; depois, junto com outros alimentos."],
        ],
      },
      9: {
        description: "Rotina de sono do bebê de 9 meses: 2 sonecas, janelas de 2 h 30 a 3 h 30, dois dias de exemplo, ansiedade de separação e despertar cedo.",
        coverAlt: "A girafa Raffy espia entre cortinas, com a noite enluarada ao fundo",
        night: `${h.ext("nhs", "NHS")}: dos 6 aos 12 meses alguns já não precisam mamar à noite; os dentes ou a fome podem acordá-los`,
        daysIntro: "Com 2 sonecas, um bebê que acorda às 6:15 costuma pegar no sono da noite por volta das 19:00; acordando às 7:45, por volta das 20:00. A janela de sono mais longa é a última do dia.",
        next: {
          p: (at, range) => `Aos 9 meses, cerca de 3 horas e 20 minutos depois de acordar. Se o seu bebê acordou às ${at}, a próxima soneca costuma cair por volta de ${range}.`,
          note: (max) => `Nessa idade, a calculadora vai até ${max} acordado, um pouco mais que a tabela: os guias publicados variam.`,
        },
        transition: {
          h2: "2 sonecas, por meses ainda: não tire uma agora",
          p: `Recusar a segunda soneca um dia não quer dizer que o bebê não precise mais dela. Aos 9 meses, a maioria ainda precisa de duas ${PR}.`,
          stat: { n: "14–18", unit: "meses", p: `É quando a maioria das crianças está pronta para passar de 2 sonecas para 1. ${PR}` },
          pair: [
            { h3: "Se a segunda soneca não acontecer hoje…", li: ["antecipe a hora de dormir;", "ofereça as duas sonecas de novo amanhã."] },
            { h3: "Mais adiante, você vai saber que chegou a hora porque…", li: ["ele resiste ou pula sonecas, principalmente a segunda;", "as sonecas ficam mais curtas;", "ele acorda cedo ou passa um tempo acordado à noite."] },
          ],
        },
        separation: {
          h2: "Choro quando você sai do quarto",
          p: `Geralmente é ansiedade de separação, comum entre os 6 meses e os 3 anos (${h.ext("nhsSep", "NHS")}).`,
          li: ["<strong>Durante o dia:</strong> brinque de “Cadê? Achou!” e treine separações bem curtas, um pouco mais longas a cada vez.", "<strong>Na hora de dormir:</strong> despeça-se com calma e carinho.", "<strong>Se o bebê chorar:</strong> vá até ele. Não é preciso deixar chorando."],
          after: "O NHS também sugere deixar com ele algo com o seu cheiro. Faça isso só de dia e com alguém olhando: não deve haver nada solto no berço. Se o bebê ficar muito angustiado, fale com o pediatra. Muitos pais conhecem essa fase como a <a href=\"regressao-sono-8-meses.html\">regressão do sono dos 8 meses</a>.",
        },
        short: {
          h2: "Sonecas curtas aos 9 meses",
          p: `Depois dos 6 meses, se quase todas as sonecas são curtas, costuma haver um motivo. Veja primeiro há quanto tempo o bebê estava acordado ${PR}:`,
          li: ["<strong>Menos de 2 h 30:</strong> talvez ele ainda não estivesse com sono suficiente. Espere um pouco mais.", "<strong>Mais de 3 h 30:</strong> ele pode estar cansado demais, o que também encurta a soneca. Coloque para dormir mais cedo."],
        },
        early: {
          h2: earlyH2,
          p: `Com 2 sonecas, olhe primeiro como o dia está dividido e depois o quarto ${PR}:`,
          li: ["<strong>Sonecas:</strong> sono de menos ou de mais durante o dia pesa; nos nossos exemplos elas somam cerca de 3 horas.", "<strong>Hora de dormir:</strong> cedo demais ou tarde demais pode adiantar a manhã.", "<strong>Luz:</strong> deixe o quarto escuro até a hora de levantar."],
        },
        faq: (bed) => [
          ["Quantas sonecas faz um bebê de 9 meses?", "Em geral 2: uma de manhã e outra à tarde. Nos nossos dias de exemplo elas somam cerca de 3 horas."],
          ["Um bebê de 9 meses pode fazer só 1 soneca?", "De vez em quando, sim. Como regra, é cedo: a maioria das crianças está pronta para passar a uma soneca só entre 14 e 18 meses."],
          ["Por que meu bebê de 9 meses chora quando saio do quarto?", "Geralmente é ansiedade de separação, comum entre os 6 meses e os 3 anos. Treinar separações curtas durante o dia e se despedir com calma ajudam."],
          ["O que fazer se meu bebê de 9 meses recusa a segunda soneca?", "Antecipe a hora de dormir e ofereça as duas sonecas de novo amanhã."],
          ["A que horas um bebê de 9 meses deve dormir?", `Entre ${bed.replace("–", " e ")} na maioria dos dias, dependendo de quando termina a segunda soneca. ${unofficial}`],
        ],
        sources: [
          nhsHelp("De 6 a 12 meses: alguns bebês já não precisam de mamadas noturnas; os dentes ou a fome podem acordá-los."),
          ["NHS (Reino Unido, em inglês)", "nhsSep", "Ansiedade de separação", "Comum entre os 6 meses e os 3 anos; o que fazer e quando buscar ajuda."],
        ],
      },
    },
  };
};
