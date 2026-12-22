// Spanish (Spain) copy for the month sleep pages. Every visible string lives here; build.mjs owns data and markup.
// h: own(manifestId, label) internal link, ext(key, label) source link, ev(label)/pr(label) claim tags.
export default (h) => {
  const PR = h.pr("práctica habitual"), EV = h.ev("evidencia");
  const time = (m) => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, "0")}`;
  const dur = (m) => { const x = Math.floor(m / 60), r = m % 60; return !x ? `${r} min` : r ? `${x} h ${String(r).padStart(2, "0")}` : `${x} h`; };
  const durRange = (a, b) => (a % 60 || b % 60 ? `${dur(a)}–${dur(b)}` : `${a / 60}–${b / 60} h`);
  const helper = `¿Dudas? El ${h.own("tool_nap_transition", "ayudante de transición de siestas")} te dice si toca.`;
  const unofficial = "Es una estimación de Raffy: ningún organismo de salud publica una hora.";
  const earlyH2 = "Si se despierta antes de las 6:00";
  const nhsHelp = (note) => ["NHS", "nhs", "Cómo ayudar a tu bebé a dormir", note];

  return {
    fmt: { time, timeRange: (a, b) => `${time(a)}–${time(b)}`, dur, durRange, tick: (x) => `${x}:00` },
    updated: "22 dic 2026",
    months: (n) => `${n} meses`,
    title: (n) => `Horario de sueño de un bebé de ${n} meses: siestas y ventanas de sueño | Raffy`,
    h1: (n) => `Horario de sueño de un bebé de ${n} meses: <span class="hl">siestas y ventanas de sueño</span>`,
    totalHours: "12–16 h",
    totalSpoken: "entre 12 y 16 horas al día",
    answer: ({ n, total, naps: [lo, hi], win: [a, b], bed: [from, to] }) =>
      `A los ${n} meses, un bebé duerme <strong>${total}</strong>, siestas incluidas. Lo habitual es hacer <strong>${lo === hi ? lo : `${lo} o ${hi}`} siestas</strong>, estar <strong>${a % 60 || b % 60 ? `entre ${dur(a)} y ${dur(b)}` : `de ${a / 60} a ${b / 60} horas`} despierto</strong> entre sueños y acostarse <strong>entre las ${time(from)} y las ${time(to)}</strong>.`,
    crumbs: { home: "Inicio", sleep: "Sueño del bebé" },
    byline: { author: "Equipo editorial de Raffy", read: (m) => `${m} min de lectura` },
    figs: { total: "Sueño en 24 h", naps: "Siestas al día", awake: "Despierto entre sueños", bed: "Hora de acostarse" },
    tags: { ev: "evidencia", pr: "práctica habitual", raffy: "estimación de Raffy" },
    navLabel: "Horario por edad",
    allAges: "Todas las edades",
    tocTitle: "En esta página",
    tocSummary: (count) => `En esta página · ${count} secciones`,
    toc: {
      figures: "Las cifras y de dónde salen", "sample-days": "Dos días de ejemplo", "next-nap": "La próxima siesta",
      "four-or-three": "¿4 siestas o 3?", cycles: "Qué cambia en su sueño", "three-to-two": "De 3 siestas a 2", solids: "Sólidos y sueño",
      "two-naps": "2 siestas, y para meses", separation: "Llora cuando sales", "short-naps": "Siestas cortas",
      "early-waking": "Se despierta muy pronto", pediatrician: "Cuándo llamar al pediatra", faq: "Preguntas frecuentes", sources: "Fuentes",
    },
    table: {
      h2: (n) => `Cuánto duerme un bebé de ${n} meses`,
      p: (n) => `Un bebé de ${n} meses duerme de 12 a 16 horas en total, y solo esa cifra tiene estudios detrás. Las siestas y el tiempo despierto son lo que usan las guías de sueño; tómalos como un rango, no como un objetivo.`,
      at: (n) => `A los ${n} meses`, range: "Rango", from: "De dónde sale", see: "Ver fuentes",
      total: "Sueño en 24 h, siestas incluidas", naps: "Siestas al día", awake: "Despierto entre sueños", bed: "Hora de acostarse",
      wakings: "Despertares nocturnos", normal: "Normales", who: "OMS 2019", aasm: "AASM 2016",
      noBed: "Ningún organismo de salud publica una hora",
    },
    daysH2: (n) => `Dos días de ejemplo a los ${n} meses`,
    daysNote: `Horarios hechos por Raffy con los rangos de la tabla. ¿Buscas otra edad? Está en el ${h.own("article_sleep_routine", "horario de sueño por edad, de 0 a 36 meses")}.`,
    days: {
      "6a": "Si madruga", "6b": "Si se despierta más tarde", "6c": "Un día de siestas cortas", "4a": "Con 4 siestas",
      "4b": "Con 3 siestas", "9a": "Si madruga", "9b": "Si se despierta más tarde",
    },
    day: {
      sum: (total, night, naps) => `${total} de sueño: ${night} de noche y ${naps} de siestas`,
      wake: "Se despierta", nap: (i) => `${i}.ª siesta`, bed: "Se duerme de noche",
    },
    key: { nap: "Siesta", awake: "Despierto (con su duración)", night: "Noche" },
    next: {
      h2: "¿Cuándo le toca la próxima siesta?", age: "Edad", woke: "Se despertó a las", button: "Calcular la suya →",
      example: (n, at) => `Ejemplo · ${n} meses, despierto desde las ${at}`,
      note: "Es un punto de partida, no una regla. La app aprende de los registros de tu bebé y ajusta la franja.",
    },
    coach: {
      pill: "Coach de sueño", h2: "Su horario, no el de la tabla",
      li: ["Calcula la próxima siesta con los registros de tu bebé", "Te avisa unos 15 minutos antes", "Una cosa que probar cada semana, sin dejarle llorar"],
      playLabel: "Disponible en Google Play", playSmall: "Disponible en", how: "Mira cómo funciona →",
      next: (range) => `Próxima siesta <b>${range}</b>. Te avisamos 15 minutos antes.`,
      week: "Leo ha dormido 14 h 05 al día esta semana, dentro de lo normal para su edad.", ask: "¿Alguna duda con su sueño?",
    },
    safety: {
      h2: "Cuándo llamar al pediatra", intro: "Esta página es educativa y no sustituye a tu pediatra. Consulta si tu bebé:",
      li: [
        "ronca fuerte, hace pausas al respirar o se pone azulado mientras duerme (llama al 112 o al número de emergencias de tu país si deja de respirar más de 20 segundos o su piel se pone pálida, azulada o grisácea);",
        "está mucho más dormilón de lo habitual o cuesta despertarlo, sobre todo si tiene fiebre;",
        "duerme mucho menos que el rango de su edad y está irritable todos los días;",
        "o tú estás tan agotado que te preocupa quedarte dormido con él en brazos.",
      ],
      after: `Para dormir seguro: boca arriba, sobre una superficie firme y plana, en su propia cuna y sin objetos sueltos. Fuentes: ${h.ext("apnea", "AAP sobre la apnea del sueño")} y ${h.ext("aapSleep", "AAP sobre cómo ayudar a tu bebé a dormir")}.`,
    },
    faqH2: "Preguntas frecuentes",
    sources: {
      h2: "Fuentes", checked: "Fuentes leídas el 22 de diciembre de 2026. Este artículo es educativo, no es consejo médico.", policy: "Política editorial",
      hbOrg: "Práctica habitual · Huckleberry", hbNote: "Guías de sueño, no estudios.",
      hb: {
        hbNaps: "Siestas por edad", hbWin: "Tiempo despierto por edad", hb43: "De 4 siestas a 3", hb32: "De 3 siestas a 2",
        hb21: "De 2 siestas a 1", hbShort: "Siestas demasiado cortas", hbEarly: "Madrugones",
      },
    },
    relatedH2: "Sigue leyendo",
    cards: {
      routine: { tag: "Horarios", h3: "Horario de sueño del bebé por edad (2026)", p: "Horas, siestas y hora de acostarse mes a mes, de 0 a 36 meses." },
      m6: { tag: "6 meses", h3: "Horario de sueño de un bebé de 6 meses", p: "3 siestas, de 2 a 3 horas despierto y qué pasa al empezar con los sólidos." },
      m9: { tag: "9 meses", h3: "Horario de sueño de un bebé de 9 meses", p: "2 siestas, de 2 horas y media a 3 y media despierto y la ansiedad por separación." },
      evidence: { tag: "Evidencia", h3: "Cómo se calcula la próxima siesta", p: "Qué está demostrado sobre el sueño del bebé y qué es solo práctica habitual." },
      menu6: { tag: "Comida · 6 meses", h3: "Menú semanal para un bebé de 6 meses", p: "Siete días de primeros sólidos, con cantidades." },
      menu9: { tag: "Comida · 9 meses", h3: "Menú semanal para un bebé de 9 meses", p: "Siete días de comidas, con cantidades." },
    },
    cta: {
      h2: "Mejor sueño para tu bebé, <em>también cuando cambien sus siestas</em>",
      p: "El coach de Raffy sigue su ritmo: calcula cada siesta con sus propios registros y te cuenta qué es normal a su edad.",
    },

    ages: {
      4: {
        description: "Horario de sueño del bebé de 4 meses: 3 o 4 siestas, de 1 h 30 a 2 h 30 despierto, dos días de ejemplo, siestas cortas y madrugones.",
        coverAlt: "La jirafa Raffy se estira sobre una nube al amanecer, con la luna y el sol en el cielo",
        night: `${h.ext("nhs", "NHS")}: entre los 3 y los 6 meses necesitan menos tomas; algunos duermen de 5 a 8 horas seguidas, no todos`,
        daysIntro: "Los dos días empiezan a las 7:00 y acaban a las 19:30. Con 4 siestas aguanta despierto hasta 2 horas; con 3, hasta 2 horas y media. A los 4 meses, los dos son habituales.",
        next: { p: (at, range) => `A los 4 meses, unas dos horas después de despertarse. Si abrió los ojos a las ${at}, la siguiente siesta suele tocar hacia las ${range}.` },
        transition: {
          h2: "¿4 siestas o 3? A los 4 meses valen las dos",
          p: `La mayoría de los bebés pasa de 4 siestas a 3 entre los 4 y los 6 meses ${PR}. Elige el día de ejemplo según cómo le vaya.`,
          pair: [
            { h3: "Usa el día de 4 si…", li: ["al probar 3 siestas está más irritable o se despierta más de noche (vuelve a 4);", "no está a gusto despierto más de unas 2 horas."] },
            { h3: "Prueba el de 3 si, durante días…", li: ["ya no consigue dormirse tras 2 horas despierto, como antes;", "la cuarta siesta se alarga hasta juntarse con la noche."] },
          ],
          help: helper,
        },
        cycles: {
          h2: "Qué cambia en su sueño a los 4 meses",
          p: "Hacia esta edad sus ciclos de sueño empiezan a ser regulares.",
          stat: { n: "≈ 4", unit: "meses", p: `Hasta esta edad, más o menos, los bebés no tienen ciclos de sueño regulares, según la ${h.ext("aapSleep", "Academia Americana de Pediatría")}. El tuyo puede ir algo antes o después.` },
          after: `Algunos bebés se despiertan más porque empiezan a desvelarse del todo entre un ciclo y otro; mucha gente lo llama <a href="regresion-sueno-4-meses.html">regresión del sueño de los 4 meses</a>. ${PR}`,
        },
        short: {
          h2: "Siestas cortas a los 4 meses: no hay nada que arreglar",
          p: `Entre los 3 y los 6 meses, las siestas cortas suelen ser parte del desarrollo ${PR}.`,
        },
        early: {
          h2: earlyH2,
          p: `A los 4 meses, piensa primero en el hambre: es normal que aún necesite alguna toma de noche (${h.ext("nhs", "NHS")}). Si no es eso, revisa la luz y la hora de acostarse ${PR}:`,
          li: ["<strong>Hambre:</strong> dale la toma sin estimularlo y vuelve a acostarlo.", "<strong>Luz:</strong> deja la habitación a oscuras hasta la hora de levantarse.", "<strong>Hora de acostarse:</strong> tanto demasiado pronto como demasiado tarde puede adelantar la mañana."],
        },
        faq: (bed) => [
          ["¿Cuántas siestas hace un bebé de 4 meses, 3 o 4?", "Las dos cosas son habituales. La mayoría pasa de 4 a 3 entre los 4 y los 6 meses."],
          ["¿Cuánto tiempo aguanta despierto un bebé de 4 meses?", "Entre 1 hora y media y 2 horas y media. En nuestros días de ejemplo, el primer rato es el más corto y el último, el más largo."],
          ["¿Es normal que a los 4 meses se despierte más?", "Puede pasar. A esta edad sus ciclos de sueño empiezan a ser regulares y algunos bebés se despiertan más porque se desvelan del todo entre ciclo y ciclo. Si te preocupa o come peor, consulta con tu pediatra."],
          ["¿Un bebé de 4 meses sigue necesitando tomas de noche?", "Es normal que sí. Entre los 3 y los 6 meses van necesitando menos, y algunos duermen de 5 a 8 horas seguidas, pero no todos. Antes de quitar tomas, háblalo con tu pediatra."],
          ["¿A qué hora debe acostarse un bebé de 4 meses?", `Entre las ${bed.replace("–", " y las ")} en la mayoría de los días, según cuándo acabe la última siesta. ${unofficial}`],
        ],
        sources: [nhsHelp("De 3 a 6 meses: menos tomas nocturnas; algunos duermen de 5 a 8 horas o más, no todos.")],
      },
      6: {
        description: "Horario de sueño del bebé de 6 meses: 3 siestas, de 2 a 3 horas despierto, días de ejemplo, sólidos, siestas cortas y madrugones.",
        coverAlt: "La jirafa Raffy, con los ojos cerrados, abraza una estrella brillante entre estrellas colgadas en la noche",
        night: `${h.ext("aapSleep", "AAP")}: despertarse y volver a dormirse a los 6 meses es normal`,
        daysIntro: "Con 3 siestas, un bebé que se despierta a las 6:30 suele dormirse de noche hacia las 19:45; si se despierta a las 7:45, hacia las 20:30. Mira cuánto aguanta despierto, no el reloj.",
        next: { p: (at, range) => `A los 6 meses, unas dos horas y media después de despertarse. Si abrió los ojos a las ${at}, la siguiente siesta suele tocar hacia las ${range}.` },
        transition: {
          h2: "De 3 siestas a 2: a los 6 meses suele ser pronto",
          p: `La mayoría de los bebés ya ha dejado la tercera siesta a los 8–9 meses ${PR}. A los 6 y 7 meses muchos empiezan a resistirse a ella; a menudo solo necesitan aguantar un poco más despiertos antes. A los 6 meses, un día de 2 siestas es una excepción, no el cambio.`,
          pair: [
            { h3: "Sigue con 3 si…", li: ["con 2 siestas tendría que aguantar unas 3–3,5 h despierto cada vez, y todavía no puede;", "se salta una siesta solo algún día (al día siguiente, vuelve a ofrecerle 3)."] },
            { h3: "Se acerca el cambio si, durante días…", li: ["rechaza o se salta la tercera siesta;", "las siestas se acortan más de lo habitual;", "se despierta antes por la mañana o pasa ratos largos despierto de noche."] },
          ],
          help: helper,
        },
        solids: {
          h2: "Empezar con los sólidos, ¿le hará dormir más?",
          p: "Poco. Empezar con los sólidos coincide con los 6 meses, pero no es un remedio para las noches.",
          stat: { n: "≈ 17", unit: "minutos más por noche", p: `En un ensayo clínico con 1.303 bebés, los que empezaron con sólidos a los 3 meses dormían unos 17 minutos más por noche a los 6 meses que los que esperaron, y se despertaban 1,7 veces en vez de 2. ${EV} ${h.ext("perkin", "Perkin 2018")}` },
          after: `La diferencia es pequeña y no justifica adelantarlos: la ${h.ext("aapSolids", "AAP")} aconseja solo leche materna hasta los 6 meses, más o menos. Si estás empezando, tienes la ${h.own("article_solids_guide", "guía para empezar con los sólidos")} y un ${h.own("article_weekly_menu_6_months", "menú semanal de 6 meses")}.`,
        },
        short: {
          h2: "Si las siestas son cortas",
          p: `Hasta los 6 meses, las siestas cortas suelen ser parte del desarrollo. Si a partir de ahora son casi todas así, acorta el siguiente rato despierto o adelanta la noche ${PR}.`,
          after: "Y cuando se despierte a mitad de siesta, espera un minuto antes de entrar: a veces se vuelve a dormir. Si llora, ve con él.",
        },
        early: {
          h2: earlyH2,
          p: `La mayoría de los bebés se despierta entre las 6:00 y las 7:00. Si el tuyo lo hace antes varios días seguidos, revisa estas cuatro cosas, de una en una ${PR}:`,
          li: ["<strong>Luz:</strong> deja la habitación a oscuras hasta la hora de levantarse.", "<strong>Hora de acostarse:</strong> tanto demasiado pronto como demasiado tarde puede adelantar la mañana.", "<strong>Siestas:</strong> dormir muy poco o demasiado de día también influye; compáralo con los días de ejemplo.", "<strong>Hambre:</strong> a esta edad todavía puede ser eso."],
        },
        faq: (bed) => [
          ["¿Cuántas siestas hace un bebé de 6 meses?", "Lo habitual son 3: una por la mañana, otra a mediodía y una tercera, más corta, por la tarde. En nuestros días de ejemplo suman unas 3 horas y cuarto."],
          ["¿Puede hacer solo 2 siestas a los 6 meses?", "Algún día suelto, sí. Como norma suele ser pronto: la mayoría ha dejado la tercera siesta a los 8–9 meses, aunque a los 6 y 7 meses muchos empiezan a resistirse. Si un día se la salta, adelanta la hora de acostarse."],
          ["¿Un bebé de 6 meses duerme toda la noche?", "Muchos no. En un estudio con 388 bebés, entre el 28 % y el 57 % no dormía de 6 a 8 horas seguidas a los 6 y a los 12 meses, y eso no se asoció a un peor desarrollo."],
          ["¿Los sólidos ayudan a dormir mejor?", "Poco. En un ensayo clínico, los bebés que empezaron con sólidos a los 3 meses dormían unos 17 minutos más por noche a los 6 meses. No es motivo para adelantarlos."],
          ["¿A qué hora debe acostarse un bebé de 6 meses?", `Entre las ${bed.replace("–", " y las ")} en la mayoría de los días, según cuándo acabe la última siesta. ${unofficial}`],
        ],
        sources: [
          ["JAMA Pediatrics", "perkin", "Perkin et al. 2018: introducción temprana de sólidos y sueño del bebé", "Ensayo con 1.303 bebés: 16,6 minutos más de sueño por noche a los 6 meses y 1,74 despertares frente a 2,01."],
          ["AAP · HealthyChildren.org", "aapSolids", "Cuándo empezar con los sólidos", "Solo leche materna unos 6 meses; después, junto con otros alimentos."],
        ],
      },
      9: {
        description: "Horario de sueño del bebé de 9 meses: 2 siestas, de 2 h 30 a 3 h 30 despierto, días de ejemplo, ansiedad por separación y madrugones.",
        coverAlt: "La jirafa Raffy se asoma entre unas cortinas, con la noche iluminada por la luna detrás",
        night: `${h.ext("nhs", "NHS")}: entre los 6 y los 12 meses, algunos ya no necesitan tomas; los dientes o el hambre pueden despertarlos`,
        daysIntro: "Con 2 siestas, un bebé que se despierta a las 6:15 suele dormirse de noche hacia las 19:00; si se despierta a las 7:45, hacia las 20:00. El rato despierto más largo es el último del día.",
        next: {
          p: (at, range) => `A los 9 meses, unas tres horas y veinte después de despertarse. Si abrió los ojos a las ${at}, la siguiente siesta suele tocar hacia las ${range}.`,
          note: (max) => `A esta edad, la calculadora da hasta ${max} despierto, algo más que la tabla: las guías publicadas varían.`,
        },
        transition: {
          h2: "2 siestas, y para meses: no quites otra todavía",
          p: `Que un día rechace la segunda siesta no significa que le sobre. A los 9 meses, la mayoría todavía necesita dos ${PR}.`,
          stat: { n: "14–18", unit: "meses", p: `Es la edad a la que la mayoría está lista para pasar de 2 siestas a 1. ${PR}` },
          pair: [
            { h3: "Si hoy rechaza la segunda…", li: ["adelanta la hora de acostarse;", "mañana vuelve a ofrecerle las dos."] },
            { h3: "Más adelante, el cambio se nota porque…", li: ["rechaza o se salta siestas, sobre todo la segunda;", "las siestas se acortan;", "madruga o pasa ratos despierto de noche."] },
          ],
        },
        separation: {
          h2: "Llora cuando sales de la habitación",
          p: `Suele ser ansiedad por separación, habitual entre los 6 meses y los 3 años (${h.ext("nhsSep", "NHS")}).`,
          li: ["<strong>De día:</strong> juega al cucú y practica separaciones muy cortas, cada vez un poco más largas.", "<strong>Al acostarlo:</strong> despídete con calma y con cariño.", "<strong>Si llora:</strong> ve con él. No hace falta dejarle llorar."],
          after: "El NHS también propone dejarle algo con tu olor. Hazlo solo de día y con alguien delante: en la cuna no debe haber objetos sueltos. Si le angustia mucho, coméntalo con tu pediatra. Muchos padres conocen esta etapa como la <a href=\"regresion-sueno-8-meses.html\">regresión del sueño de los 8 meses</a>.",
        },
        short: {
          h2: "Si las siestas son cortas a los 9 meses",
          p: `A partir de los 6 meses, si casi todas son cortas suele haber un motivo. Mira primero cuánto llevaba despierto ${PR}:`,
          li: ["<strong>Menos de 2 h 30:</strong> quizá aún no tenía bastante sueño. Espera un poco más.", "<strong>Más de 3 h 30:</strong> puede llegar pasado de cansancio, y eso también acorta la siesta. Acuéstalo antes."],
        },
        early: {
          h2: earlyH2,
          p: `Con 2 siestas, revisa primero cómo se reparte el día y después la habitación ${PR}:`,
          li: ["<strong>Siestas:</strong> dormir muy poco o demasiado de día influye; en nuestros ejemplos suman unas 3 horas.", "<strong>Hora de acostarse:</strong> tanto demasiado pronto como demasiado tarde puede adelantar la mañana.", "<strong>Luz:</strong> deja la habitación a oscuras hasta la hora de levantarse."],
        },
        faq: (bed) => [
          ["¿Cuántas siestas hace un bebé de 9 meses?", "Lo habitual son 2: una por la mañana y otra por la tarde. En nuestros días de ejemplo suman unas 3 horas."],
          ["¿Puede hacer solo 1 siesta a los 9 meses?", "Algún día suelto, sí. Como norma es pronto: la mayoría está lista para pasar a una sola siesta entre los 14 y los 18 meses."],
          ["¿Por qué llora cuando salgo de la habitación?", "Suele ser ansiedad por separación, habitual entre los 6 meses y los 3 años. Ayuda practicar separaciones cortas de día y despedirse con calma."],
          ["¿Qué hago si no quiere la segunda siesta?", "Adelanta la hora de acostarse y mañana vuelve a ofrecerle las dos siestas."],
          ["¿A qué hora debe acostarse un bebé de 9 meses?", `Entre las ${bed.replace("–", " y las ")} en la mayoría de los días, según cuándo acabe la segunda siesta. ${unofficial}`],
        ],
        sources: [
          nhsHelp("De 6 a 12 meses: algunos ya no necesitan tomas nocturnas; los dientes o el hambre pueden despertarlos."),
          ["NHS", "nhsSep", "Ansiedad por separación", "Habitual entre los 6 meses y los 3 años; qué hacer y cuándo pedir ayuda."],
        ],
      },
    },
  };
};
