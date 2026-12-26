// Newborn weight-loss check (calculator widget). One script for the tool page and the in-article widget:
// every [data-wl-root] on the page is initialised. All calculation happens in the browser; the only thing
// sent anywhere is the anonymous Mixpanel events (band, day, pct), never the weights.
// Node-importable: the DOM is only touched inside the `typeof document` guard at the bottom.

const NBSP = "\u00a0";
// Last day of each row of the usual-weight text (LOCALES[x].rows, same order).
const ROW_ENDS = [0, 1, 2, 4, 6, 9, 13, 20, 28];
// Source links for every locale; LOCALES[x].urls overrides one, LOCALES[x].links names them.
const URLS = {
  aap: "https://www.healthychildren.org/English/ages-stages/baby/breastfeeding/Pages/How-to-Tell-if-Baby-is-Getting-Enough-Milk.aspx",
  aap2: "https://www.healthychildren.org/English/ages-stages/baby/breastfeeding/Pages/Warning-Signs-of-Breastfeeding-Problems.aspx",
  abm: "https://www.bfmed.org/protocols",
  who: "https://www.who.int/tools/child-growth-standards/standards/weight-velocity",
  nhs: "https://www.nhs.uk/baby/babys-development/height-weight-and-reviews/baby-height-and-weight/",
  mac: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC1763225/"
};

const LOCALES = {
  es: {
    tag: "es-ES", pct: " %",
    urls: { aap: "https://www.healthychildren.org/Spanish/ages-stages/baby/breastfeeding/Paginas/how-to-tell-if-baby-is-getting-enough-milk.aspx" },
    links: { aap: "AAP", aap2: "AAP", abm: "ABM", who: "OMS", nhs: "NHS", mac: "Macdonald 2003" },
    levels: { ok: "Esperable", near: "Conviene seguirlo", call: "Llama al pediatra" },
    titles: {
      recovered: "Ya ha recuperado su peso al nacer",
      ok: "Dentro de lo esperable",
      near0: "Todavía puede ser normal, pero está cerca del límite",
      near7: "Va algo por detrás de lo habitual: conviene seguirlo",
      near15: "Aún no ha recuperado su peso: coméntalo con tu pediatra",
      dropNear: "Pesa algo menos que la última vez: repite la medida",
      call: "Llama a tu pediatra",
      dropCall: "Ha bajado desde el último peso: llama a tu pediatra",
      today: "Llama a tu pediatra hoy"
    },
    lost: "perdido", gained: "ganado", same: "sin cambios",
    less: "{g}\u00a0g menos que al nacer", more: "{g}\u00a0g más que al nacer",
    recoveredTick: "Recuperado",
    usual: "Lo habitual el día {day}:",
    rows: [
      "se anota el peso al nacer, con el que se comparan todos los demás.",
      "a menudo, un 4-5\u00a0% por debajo del peso al nacer al terminar el primer día.",
      "sigue bajando, normalmente hacia un 6-8\u00a0% por debajo del peso al nacer.",
      "suele ser el punto más bajo, hacia un 5-9\u00a0% por debajo del peso al nacer.",
      "la bajada suele haberse detenido y el peso empieza a subir.",
      "muchos bebés ya han recuperado el peso al nacer y a otros les falta poco.",
      "la mayoría ha recuperado el peso al nacer o está muy cerca.",
      "haber recuperado ya el peso al nacer.",
      "casi todos los bebés han recuperado ya el peso al nacer."
    ],
    rowFormulaEarly: "el peso todavía puede estar bajando; con fórmula suele bajar menos que con pecho.",
    whereRecovered: "Tu bebé ya está en su peso al nacer o por encima.",
    whereOkUpTo: "Tu bebé está un {p} por debajo: en la franja esperable (hasta un {from}\u00a0%).",
    whereOkUnder: "Tu bebé está un {p} por debajo: en la franja esperable (menos de un {from}\u00a0%).",
    whereNear: "Tu bebé está un {p} por debajo: en la franja que conviene seguir ({from}-{to}\u00a0%).",
    whereNearUpTo: "Tu bebé está un {p} por debajo: en la franja que conviene seguir (hasta el {to}\u00a0%).",
    whereCall: "Tu bebé está un {p} por debajo: pasa del {to}\u00a0%, el límite para llamar.",
    whereCallAny: "Tu bebé está un {p} por debajo: a estas alturas, cualquier diferencia merece una llamada.",
    srcLead: "De dónde sale el límite.",
    src: {
      early: "{aap}: no más del 8-10\u00a0% en los primeros días. {abm}: un 10\u00a0% es motivo para valorar al bebé.",
      earlyFormula: "{mac}: el 95\u00a0% de los bebés con fórmula perdió como mucho un 8,4\u00a0%, y el 97,5\u00a0%, un 9,5\u00a0%.",
      d7: "{who}: cambio de peso en los primeros 7 días.",
      d13: "{who}: cambio de peso en los primeros 7 días. Del día 8 en adelante mantenemos ese límite: es un criterio nuestro.",
      formula17: "{mac}: el 97,5\u00a0% de los bebés con fórmula ya había recuperado su peso a los 16,7 días.",
      d20: "{aap2}: seguir por debajo del peso al nacer a las 2 semanas está entre las señales que conviene consultar. El límite del 8\u00a0% es un criterio nuestro.",
      d28: "{nhs}: la mayoría ya lo ha recuperado a las 3 semanas; si no, conviene que un profesional lo valore. {abm}: el 97,5\u00a0% ya lo ha recuperado el día 21."
    },
    alert: "No significa que algo vaya mal, sino que conviene que lo revisen y vean cómo come. Si está flácido, muy dormido, no se despierta para comer o lleva muchas horas sin mojar el pañal, acude a urgencias ahora mismo.",
    lastLessEarly: "Pesa {g}\u00a0g menos que el día {day}. En los primeros días es lo esperable.",
    lastLessNoGain: "Pesa {g}\u00a0g menos que el día {day}. A partir del día 5 lo habitual es que ya no siga bajando.",
    lastLessRepeat: "Pesa {g}\u00a0g menos que el día {day}. Vuelve a pesarlo en la misma báscula; si sigue bajando, llama a tu pediatra.",
    lastGainOne: "Ha ganado {g}\u00a0g en 1 día, desde el día {day}.",
    lastGainMany: "Ha ganado {g}\u00a0g en {days} días, desde el día {day}.",
    lastSame: "Pesa lo mismo que el día {day}.",
    tipRepeat: "Vuelve a pesarlo en los próximos días, en la misma báscula, y anota las tomas.",
    tipLimit: "Para tu bebé, el {to}\u00a0% son {ten}\u00a0g: por debajo de {limit}\u00a0g, llama a tu pediatra.",
    feed: {
      pecho: "Con pecho, la mitad de los bebés pierde como mucho un 6,6\u00a0% y recupera su peso en unos 8 días. ({mac})",
      formula: "Con fórmula, la mitad de los bebés pierde como mucho un 3,5\u00a0% y recupera su peso en unos 6 o 7 días. ({mac})",
      mixta: "El estudio que usamos no da cifras de lactancia mixta, así que aplicamos la regla general."
    },
    tipAddLast: '¿Tienes un peso anterior? <a href="#" data-add-last>Añádelo</a> y vemos si está subiendo.',
    tipDiapers: "Fíjate también en los pañales y en cómo come: menos de 6 pañales mojados al día a partir del día 5 merece una llamada.",
    grams: "{g}\u00a0g",
    appDay: "Día {day}",
    app: {
      track: { title: "Hoy pesa {now}\u00a0g.\n¿Y la próxima vez?", sub: "Apunta sus pesos en Raffy y mira cómo va su curva.", cta: "Seguir su peso" },
      up: { title: "Ya ha recuperado su peso. Ahora, a verlo crecer", sub: "Apunta sus pesos en Raffy y sigue su curva mes a mes.", cta: "Ver su curva" },
      call: { title: "Primero, llama a tu pediatra. Después, ten sus pesos a mano", sub: "Apunta en Raffy sus pesos y sus tomas para enseñárselos.", cta: "Apuntar sus pesos" }
    },
    errBirth: "Introduce el peso al nacer en gramos (1.500-6.000 g) o en kilos (p. ej. 3,4).",
    errNow: "Introduce el peso de hoy en gramos o en kilos.",
    errNowFar: "Es más de un 30\u00a0% menos o un 50\u00a0% más que el peso al nacer. Revisa las dos cifras.",
    errDay: "Introduce un número entero de días entre 0 y 28.",
    errDayOld: 'Para bebés de más de 4 semanas usa la <a href="/es/herramientas/calculadora-percentiles-bebe-oms.html">calculadora de percentiles OMS</a>.',
    errLastw: "Revisa el último peso: en gramos o en kilos.",
    errLastwMissing: "Falta el último peso. Si no lo tienes, borra también el día.",
    errLastd: "Tiene que ser un día anterior al de hoy.",
    errLastdMissing: "Falta qué día lo pesaste. Si no lo sabes, borra el último peso."
  },
  en: {
    tag: "en-US", pct: "%",
    links: { aap: "AAP", aap2: "AAP", abm: "ABM", who: "WHO", nhs: "NHS", mac: "Macdonald 2003" },
    levels: { ok: "Expected", near: "Worth watching", call: "Call the pediatrician" },
    titles: {
      recovered: "Already back to birth weight",
      ok: "Within the expected range",
      near0: "Can still be normal, but close to the limit",
      near7: "A little behind the usual: worth keeping an eye on",
      near15: "Not back to birth weight yet: mention it to your pediatrician",
      dropNear: "A little lighter than last time: weigh again",
      call: "Call your pediatrician",
      dropCall: "Down since the last weight: call your pediatrician",
      today: "Call your pediatrician today"
    },
    lost: "lost",
    gained: "gained",
    same: "no change",
    less: "{g}\u00a0g below birth weight",
    more: "{g}\u00a0g above birth weight",
    recoveredTick: "Regained",
    usual: "What is usual on day {day}:",
    rows: [
      "the birth weight is written down, and every later weight is compared with it.",
      "often 4-5% below birth weight by the end of the first day.",
      "still dropping, usually towards 6-8% below birth weight.",
      "usually the lowest point, around 5-9% below birth weight.",
      "the drop has usually stopped and weight is starting to rise.",
      "many babies are already back to birth weight and others are nearly there.",
      "most babies are back to birth weight or very close to it.",
      "to be back to birth weight already.",
      "almost all babies are back to birth weight."
    ],
    rowFormulaEarly: "weight may still be dropping; formula-fed babies usually lose less than breastfed ones.",
    whereRecovered: "Your baby is at or above birth weight.",
    whereOkUpTo: "Your baby is {p} below: within the expected range (up to {from}%).",
    whereOkUnder: "Your baby is {p} below: within the expected range (less than {from}%).",
    whereNear: "Your baby is {p} below: in the range worth watching ({from}-{to}%).",
    whereNearUpTo: "Your baby is {p} below: in the range worth watching (up to {to}%).",
    whereCall: "Your baby is {p} below: that is over {to}%, the point at which to call.",
    whereCallAny: "Your baby is {p} below: at this age, any shortfall is worth a call.",
    srcLead: "Where the limit comes from.",
    src: {
      early: "{aap}: no more than 8-10% in the first days. {abm}: a 10% loss is a reason to have the baby assessed.",
      earlyFormula: "{mac}: 95% of formula-fed babies lost at most 8.4%, and 97.5% at most 9.5%.",
      d7: "{who}: weight change in the first 7 days.",
      d13: "{who}: weight change in the first 7 days. From day 8 on we keep that limit: this is our own criterion.",
      formula17: "{mac}: 97.5% of formula-fed babies were back to birth weight by 16.7 days.",
      d20: "{aap2}: still being below birth weight at 2 weeks is one of the signs worth raising. The 8% limit is our own criterion.",
      d28: "{nhs}: most babies are back to birth weight by 3 weeks; if not, a professional should check. {abm}: 97.5% are back to it by day 21."
    },
    alert: "This does not mean something is wrong, but your baby should be checked and someone should look at how feeding is going. If your baby is floppy, very sleepy, won't wake up to feed or has gone many hours without a wet diaper, go to the emergency room right now.",
    lastLessEarly: "{g}\u00a0g less than on day {day}. That is expected in the first days.",
    lastLessNoGain: "{g}\u00a0g less than on day {day}. From day 5 on, weight has usually stopped dropping.",
    lastLessRepeat: "{g}\u00a0g less than on day {day}. Weigh again on the same scale; if it keeps dropping, call your pediatrician.",
    lastGainOne: "Up {g}\u00a0g in 1 day, since day {day}.",
    lastGainMany: "Up {g}\u00a0g in {days} days, since day {day}.",
    lastSame: "Same weight as on day {day}.",
    tipRepeat: "Weigh again in the next few days, on the same scale, and note down the feeds.",
    tipLimit: "For your baby, {to}% is {ten}\u00a0g: below {limit}\u00a0g, call your pediatrician.",
    feed: {
      pecho: "With breastfeeding, half of babies lose at most 6.6% and are back to birth weight in about 8 days. ({mac})",
      formula: "With formula, half of babies lose at most 3.5% and are back to birth weight in about 6 or 7 days. ({mac})",
      mixta: "The study we use has no figures for mixed feeding, so we apply the general rule."
    },
    tipAddLast: 'Do you have an earlier weight? <a href="#" data-add-last>Add it</a> and we will see whether it is going up.',
    tipDiapers: "Also watch the diapers and how feeding is going: fewer than 6 wet diapers a day from day 5 on is worth a call.",
    grams: "{g}\u00a0g",
    appDay: "Day {day}",
    app: {
      track: { title: "Today: {now}\u00a0g.\nAnd next time?", sub: "Log each weight in Raffy and see how the curve is going.", cta: "Track the weight" },
      up: { title: "Back to birth weight. Now watch the growth", sub: "Log each weight in Raffy and follow the curve month by month.", cta: "See the curve" },
      call: { title: "First, call your pediatrician. Then keep the weights handy", sub: "Log weights and feeds in Raffy to show at the visit.", cta: "Log the weights" }
    },
    errBirth: "Enter the birth weight in grams (1,500-6,000 g) or kilos (e.g. 3.4).",
    errNow: "Enter today's weight in grams or kilos.",
    errNowFar: "That is over 30% below or 50% above birth weight. Check both numbers.",
    errDay: "Enter a whole number of days from 0 to 28.",
    errDayOld: 'For babies older than 4 weeks, use the <a href="/en/tools/baby-growth-percentile-calculator-who.html">WHO growth percentile calculator</a>.',
    errLastw: "Check the last weight: grams or kilos.",
    errLastwMissing: "The last weight is missing. If you don't have it, clear the day too.",
    errLastd: "It has to be a day before today's.",
    errLastdMissing: "Which day was that weight? If you don't know, clear the last weight."
  },
  pt: {
    tag: "pt-BR", pct: "%",
    links: { aap: "AAP", aap2: "AAP", abm: "ABM", who: "OMS", nhs: "NHS", mac: "Macdonald 2003" },
    levels: { ok: "Esperado", near: "Vale acompanhar", call: "Ligue para o pediatra" },
    titles: {
      recovered: "Já recuperou o peso do nascimento",
      ok: "Dentro do esperado",
      near0: "Ainda pode ser normal, mas está perto do limite",
      near7: "Um pouco atrás do habitual: vale acompanhar",
      near15: "Ainda não recuperou o peso: comente com o pediatra",
      dropNear: "Pesa um pouco menos que da última vez: pese de novo",
      call: "Ligue para o pediatra",
      dropCall: "O peso caiu desde a última pesagem: ligue para o pediatra",
      today: "Ligue para o pediatra hoje"
    },
    lost: "perdido",
    gained: "ganho",
    same: "sem mudança",
    less: "{g}\u00a0g a menos que ao nascer",
    more: "{g}\u00a0g a mais que ao nascer",
    recoveredTick: "Recuperado",
    usual: "O habitual no dia {day}:",
    rows: [
      "anota-se o peso ao nascer, com o qual todos os outros são comparados.",
      "muitas vezes, 4-5% abaixo do peso ao nascer no fim do primeiro dia.",
      "continua caindo, normalmente até uns 6-8% abaixo do peso ao nascer.",
      "costuma ser o ponto mais baixo, cerca de 5-9% abaixo do peso ao nascer.",
      "a queda geralmente já parou e o peso começa a subir.",
      "muitos bebês já recuperaram o peso ao nascer e para outros falta pouco.",
      "a maioria já recuperou o peso ao nascer ou está muito perto.",
      "já ter recuperado o peso ao nascer.",
      "quase todos os bebês já recuperaram o peso ao nascer."
    ],
    rowFormulaEarly: "o peso ainda pode estar caindo; com fórmula, costuma cair menos que no peito.",
    whereRecovered: "O seu bebê está no peso ao nascer ou acima dele.",
    whereOkUpTo: "O seu bebê está {p} abaixo: na faixa esperada (até {from}%).",
    whereOkUnder: "O seu bebê está {p} abaixo: na faixa esperada (menos de {from}%).",
    whereNear: "O seu bebê está {p} abaixo: na faixa que vale acompanhar ({from}-{to}%).",
    whereNearUpTo: "O seu bebê está {p} abaixo: na faixa que vale acompanhar (até {to}%).",
    whereCall: "O seu bebê está {p} abaixo: passa de {to}%, o limite para ligar.",
    whereCallAny: "O seu bebê está {p} abaixo: nesta idade, qualquer diferença merece uma ligação.",
    srcLead: "De onde vem o limite.",
    src: {
      early: "{aap}: não mais que 8-10% nos primeiros dias. {abm}: uma perda de 10% é motivo para avaliar o bebê.",
      earlyFormula: "{mac}: 95% dos bebês com fórmula perderam no máximo 8,4%, e 97,5%, no máximo 9,5%.",
      d7: "{who}: mudança de peso nos primeiros 7 dias.",
      d13: "{who}: mudança de peso nos primeiros 7 dias. Do dia 8 em diante mantemos esse limite: é um critério nosso.",
      formula17: "{mac}: 97,5% dos bebês com fórmula já tinham recuperado o peso aos 16,7 dias.",
      d20: "{aap2}: continuar abaixo do peso ao nascer com 2 semanas está entre os sinais que vale comentar. O limite de 8% é um critério nosso.",
      d28: "{nhs}: a maioria já o recuperou com 3 semanas; se não, vale a avaliação de um profissional. {abm}: 97,5% já o recuperaram no dia 21."
    },
    alert: "Não significa que há algo errado, mas vale fazer o bebê ser avaliado e ver como ele está mamando. Se ele estiver molinho, muito sonolento, não acordar para mamar ou passar muitas horas sem molhar a fralda, vá ao pronto-socorro agora mesmo.",
    lastLessEarly: "Pesa {g}\u00a0g a menos que no dia {day}. Nos primeiros dias, isso é esperado.",
    lastLessNoGain: "Pesa {g}\u00a0g a menos que no dia {day}. A partir do dia 5, o habitual é o peso já ter parado de cair.",
    lastLessRepeat: "Pesa {g}\u00a0g a menos que no dia {day}. Pese de novo na mesma balança; se continuar caindo, ligue para o pediatra.",
    lastGainOne: "Ganhou {g}\u00a0g em 1 dia, desde o dia {day}.",
    lastGainMany: "Ganhou {g}\u00a0g em {days} dias, desde o dia {day}.",
    lastSame: "Pesa o mesmo que no dia {day}.",
    tipRepeat: "Pese de novo nos próximos dias, na mesma balança, e anote as mamadas.",
    tipLimit: "Para o seu bebê, {to}% são {ten}\u00a0g: abaixo de {limit}\u00a0g, ligue para o pediatra.",
    feed: {
      pecho: "No peito, metade dos bebês perde no máximo 6,6% e recupera o peso em cerca de 8 dias. ({mac})",
      formula: "Com fórmula, metade dos bebês perde no máximo 3,5% e recupera o peso em cerca de 6 ou 7 dias. ({mac})",
      mixta: "O estudo que usamos não traz números de aleitamento misto, então aplicamos a regra geral."
    },
    tipAddLast: 'Tem um peso anterior? <a href="#" data-add-last>Adicione</a> e vemos se está subindo.',
    tipDiapers: "Observe também as fraldas e como ele mama: menos de 6 fraldas molhadas por dia a partir do dia 5 merece uma ligação.",
    grams: "{g}\u00a0g",
    appDay: "Dia {day}",
    app: {
      track: { title: "Hoje: {now}\u00a0g.\nE da próxima vez?", sub: "Anote os pesos no Raffy e veja como vai a curva.", cta: "Acompanhar o peso" },
      up: { title: "Peso do nascimento recuperado. Agora, é ver crescer", sub: "Anote os pesos no Raffy e acompanhe a curva mês a mês.", cta: "Ver a curva" },
      call: { title: "Primeiro, ligue para o pediatra. Depois, tenha os pesos à mão", sub: "Anote pesos e mamadas no Raffy para mostrar na consulta.", cta: "Anotar os pesos" }
    },
    errBirth: "Digite o peso ao nascer em gramas (1.500-6.000 g) ou em quilos (ex.: 3,4).",
    errNow: "Digite o peso de hoje em gramas ou em quilos.",
    errNowFar: "É mais de 30% abaixo ou 50% acima do peso ao nascer. Confira os dois valores.",
    errDay: "Digite um número inteiro de dias entre 0 e 28.",
    errDayOld: 'Para bebês com mais de 4 semanas, use a <a href="/pt/ferramentas/calculadora-percentis-bebe-oms.html">calculadora de percentis da OMS</a>.',
    errLastw: "Confira o último peso: em gramas ou em quilos.",
    errLastwMissing: "Falta o último peso. Se não tiver, apague também o dia.",
    errLastd: "Precisa ser um dia anterior ao de hoje.",
    errLastdMissing: "Em que dia foi essa pesagem? Se não souber, apague o último peso."
  },
  fr: {
    tag: "fr-FR", pct: "\u00a0%",
    links: { aap: "AAP", aap2: "AAP", abm: "ABM", who: "OMS", nhs: "NHS", mac: "Macdonald 2003" },
    levels: { ok: "Attendu", near: "À surveiller", call: "Appelez le pédiatre" },
    titles: {
      recovered: "Votre bébé a déjà retrouvé son poids de naissance",
      ok: "Dans la fourchette attendue",
      near0: "Cela peut rester normal, mais on approche de la limite",
      near7: "Un peu en deçà de ce qui est habituel\u00a0: à surveiller",
      near15: "Poids de naissance pas encore retrouvé\u00a0: parlez-en à votre pédiatre",
      dropNear: "Un peu moins lourd que la dernière fois\u00a0: repesez-le",
      call: "Appelez votre pédiatre",
      dropCall: "Le poids a baissé depuis la dernière pesée\u00a0: appelez votre pédiatre",
      today: "Appelez votre pédiatre aujourd'hui"
    },
    lost: "perdu",
    gained: "pris",
    same: "inchangé",
    less: "{g}\u00a0g de moins qu'à la naissance",
    more: "{g}\u00a0g de plus qu'à la naissance",
    recoveredTick: "Retrouvé",
    usual: "Le plus souvent, au jour {day}\u00a0:",
    rows: [
      "on note le poids de naissance, auquel on compare toutes les pesées suivantes.",
      "souvent 4-5\u00a0% sous le poids de naissance à la fin de la première journée.",
      "le poids baisse encore, en général vers 6-8\u00a0% sous le poids de naissance.",
      "c'est en général le point le plus bas, vers 5-9\u00a0% sous le poids de naissance.",
      "la baisse s'est le plus souvent arrêtée et le poids commence à remonter.",
      "beaucoup de bébés ont déjà retrouvé leur poids de naissance et d'autres n'en sont pas loin.",
      "la plupart ont retrouvé leur poids de naissance ou en sont très proches.",
      "le poids de naissance est déjà retrouvé.",
      "presque tous les bébés ont retrouvé leur poids de naissance."
    ],
    rowFormulaEarly: "le poids peut encore baisser\u00a0; au lait infantile, il baisse en général moins qu'au sein.",
    whereRecovered: "Votre bébé est à son poids de naissance ou au-dessus.",
    whereOkUpTo: "Votre bébé est à {p} en dessous\u00a0: dans la fourchette attendue (jusqu'à {from}\u00a0%).",
    whereOkUnder: "Votre bébé est à {p} en dessous\u00a0: dans la fourchette attendue (moins de {from}\u00a0%).",
    whereNear: "Votre bébé est à {p} en dessous\u00a0: dans la zone à surveiller ({from}-{to}\u00a0%).",
    whereNearUpTo: "Votre bébé est à {p} en dessous\u00a0: dans la zone à surveiller (jusqu'à {to}\u00a0%).",
    whereCall: "Votre bébé est à {p} en dessous\u00a0: cela dépasse {to}\u00a0%, le seuil pour appeler.",
    whereCallAny: "Votre bébé est à {p} en dessous\u00a0: à cet âge, tout écart mérite un appel.",
    srcLead: "D'où vient la limite.",
    src: {
      early: "{aap}\u00a0: pas plus de 8-10\u00a0% les premiers jours. {abm}\u00a0: une perte de 10\u00a0% justifie de faire examiner le bébé.",
      earlyFormula: "{mac}\u00a0: 95\u00a0% des bébés au lait infantile ont perdu au plus 8,4\u00a0%, et 97,5\u00a0% au plus 9,5\u00a0%.",
      d7: "{who}\u00a0: évolution du poids les 7 premiers jours.",
      d13: "{who}\u00a0: évolution du poids les 7 premiers jours. À partir du jour 8, nous gardons cette limite\u00a0: c'est un critère que nous avons choisi.",
      formula17: "{mac}\u00a0: 97,5\u00a0% des bébés au lait infantile avaient retrouvé leur poids à 16,7 jours.",
      d20: "{aap2}\u00a0: être encore sous le poids de naissance à 2 semaines fait partie des signes à signaler. La limite de 8\u00a0% est un critère que nous avons choisi.",
      d28: "{nhs}\u00a0: la plupart l'ont retrouvé à 3 semaines\u00a0; sinon, mieux vaut qu'un professionnel l'examine. {abm}\u00a0: 97,5\u00a0% l'ont retrouvé au jour 21."
    },
    alert: "Cela ne veut pas dire que quelque chose ne va pas, mais il vaut mieux faire examiner votre bébé et vérifier comment il mange. S'il est mou, très endormi, ne se réveille pas pour manger ou reste de nombreuses heures sans mouiller sa couche, rendez-vous aux urgences tout de suite.",
    lastLessEarly: "{g}\u00a0g de moins qu'au jour {day}. C'est attendu les premiers jours.",
    lastLessNoGain: "{g}\u00a0g de moins qu'au jour {day}. À partir du jour 5, le poids a en général fini de baisser.",
    lastLessRepeat: "{g}\u00a0g de moins qu'au jour {day}. Repesez-le sur la même balance\u00a0; s'il continue de baisser, appelez votre pédiatre.",
    lastGainOne: "{g}\u00a0g de pris en 1 jour, depuis le jour {day}.",
    lastGainMany: "{g}\u00a0g de pris en {days} jours, depuis le jour {day}.",
    lastSame: "Même poids qu'au jour {day}.",
    tipRepeat: "Repesez-le dans les prochains jours, sur la même balance, et notez les tétées et les biberons.",
    tipLimit: "Pour votre bébé, {to}\u00a0% représentent {ten}\u00a0g\u00a0: en dessous de {limit}\u00a0g, appelez votre pédiatre.",
    feed: {
      pecho: "Au sein, la moitié des bébés perdent au plus 6,6\u00a0% et retrouvent leur poids en 8 jours environ. ({mac})",
      formula: "Au lait infantile, la moitié des bébés perdent au plus 3,5\u00a0% et retrouvent leur poids en 6 ou 7 jours environ. ({mac})",
      mixta: "L'étude que nous utilisons ne donne pas de chiffres pour l'allaitement mixte\u00a0: nous appliquons la règle générale."
    },
    tipAddLast: 'Vous avez une pesée précédente\u00a0? <a href="#" data-add-last>Ajoutez-la</a> et nous verrons si le poids remonte.',
    tipDiapers: "Surveillez aussi les couches et la façon dont il mange\u00a0: moins de 6 couches mouillées par jour à partir du jour 5 justifie un appel.",
    grams: "{g}\u00a0g",
    appDay: "Jour {day}",
    app: {
      track: { title: "Aujourd'hui\u00a0: {now}\u00a0g.\nEt la prochaine fois\u00a0?", sub: "Notez ses pesées dans Raffy et suivez sa courbe.", cta: "Suivre son poids" },
      up: { title: "Poids de naissance retrouvé. Place à la croissance", sub: "Notez ses pesées dans Raffy et suivez sa courbe mois après mois.", cta: "Voir sa courbe" },
      call: { title: "D'abord, appelez le pédiatre. Ensuite, gardez ses pesées sous la main", sub: "Notez pesées et tétées ou biberons dans Raffy pour les lui montrer.", cta: "Noter ses pesées" }
    },
    errBirth: "Saisissez le poids de naissance en grammes (1\u00a0500-6\u00a0000 g) ou en kilos (ex. 3,4).",
    errNow: "Saisissez le poids du jour en grammes ou en kilos.",
    errNowFar: "C'est plus de 30\u00a0% en dessous ou 50\u00a0% au-dessus du poids de naissance. Vérifiez les deux.",
    errDay: "Saisissez un nombre entier de jours entre 0 et 28.",
    errDayOld: 'Pour un bébé de plus de 4 semaines, utilisez le <a href="/fr/outils/calculateur-percentiles-bebe-oms.html">calculateur de percentiles OMS</a>.',
    errLastw: "Vérifiez le dernier poids\u00a0: en grammes ou en kilos.",
    errLastwMissing: "Il manque le dernier poids. Si vous ne l'avez pas, effacez aussi le jour.",
    errLastd: "Ce doit être un jour antérieur à celui d'aujourd'hui.",
    errLastdMissing: "Quel jour l'avez-vous pesé\u00a0? Si vous ne savez pas, effacez le dernier poids."
  },
  it: {
    tag: "it-IT", pct: "%",
    links: { aap: "AAP", aap2: "AAP", abm: "ABM", who: "OMS", nhs: "NHS", mac: "Macdonald 2003" },
    levels: { ok: "Nella norma", near: "Da tenere d'occhio", call: "Chiama il pediatra" },
    titles: {
      recovered: "Ha già recuperato il peso della nascita",
      ok: "Entro i valori attesi",
      near0: "Può ancora essere normale, ma è vicino al limite",
      near7: "È un po' indietro rispetto al solito: meglio tenerlo d'occhio",
      near15: "Non ha ancora recuperato il peso: parlane con il pediatra",
      dropNear: "Pesa un po' meno dell'ultima volta: ripeti la pesata",
      call: "Chiama il pediatra",
      dropCall: "È calato dall'ultimo peso: chiama il pediatra",
      today: "Chiama oggi il pediatra"
    },
    lost: "perso",
    gained: "preso",
    same: "invariato",
    less: "{g}\u00a0g in meno rispetto alla nascita",
    more: "{g}\u00a0g in più rispetto alla nascita",
    recoveredTick: "Recuperato",
    usual: "Di solito al giorno {day}:",
    rows: [
      "si annota il peso alla nascita, con cui si confrontano tutti gli altri.",
      "spesso il 4-5% sotto il peso alla nascita alla fine del primo giorno.",
      "continua a scendere, di norma verso il 6-8% sotto il peso alla nascita.",
      "in genere è il punto più basso, circa il 5-9% sotto il peso alla nascita.",
      "il calo di solito si è fermato e il peso comincia a risalire.",
      "molti neonati hanno già recuperato il peso alla nascita e ad altri manca poco.",
      "la maggior parte ha recuperato il peso alla nascita o ci è molto vicina.",
      "il peso alla nascita è già stato recuperato.",
      "quasi tutti i neonati hanno recuperato il peso alla nascita."
    ],
    rowFormulaEarly: "il peso può ancora scendere; con il latte artificiale di solito cala meno che al seno.",
    whereRecovered: "Il tuo bambino è al peso della nascita o sopra.",
    whereOkUpTo: "Il tuo bambino è a -{p} dal peso alla nascita: nella fascia attesa (limite: {from}%).",
    whereOkUnder: "Il tuo bambino è a -{p} dal peso alla nascita: nella fascia attesa (sotto la soglia di {from}%).",
    whereNear: "Il tuo bambino è a -{p} dal peso alla nascita: nella fascia da tenere d'occhio ({from}-{to}%).",
    whereNearUpTo: "Il tuo bambino è a -{p} dal peso alla nascita: nella fascia da tenere d'occhio (limite: {to}%).",
    whereCall: "Il tuo bambino è a -{p} dal peso alla nascita: oltre la soglia per chiamare ({to}%).",
    whereCallAny: "Il tuo bambino è a -{p} dal peso alla nascita: a questa età qualsiasi differenza merita una telefonata.",
    srcLead: "Da dove viene il limite.",
    src: {
      early: "{aap}: non più dell'8-10% nei primi giorni. {abm}: un calo del 10% è un motivo per far valutare il bambino.",
      earlyFormula: "{mac}: il 95% dei neonati con latte artificiale ha perso al massimo l'8,4%, e il 97,5% al massimo il 9,5%.",
      d7: "{who}: variazione di peso nei primi 7 giorni.",
      d13: "{who}: variazione di peso nei primi 7 giorni. Dal giorno 8 manteniamo quel limite: è un criterio nostro.",
      formula17: "{mac}: il 97,5% dei neonati con latte artificiale aveva recuperato il peso entro 16,7 giorni.",
      d20: "{aap2}: essere ancora sotto il peso alla nascita a 2 settimane è tra i segnali da riferire. Il limite dell'8% è un criterio nostro.",
      d28: "{nhs}: la maggior parte lo ha recuperato a 3 settimane; altrimenti è bene che lo valuti un professionista. {abm}: il 97,5% lo ha recuperato entro il giorno 21."
    },
    alert: "Non vuol dire che qualcosa non va, ma è bene farlo controllare e vedere come mangia. Se è molle, molto assonnato, non si sveglia per mangiare o resta molte ore senza bagnare il pannolino, vai subito al pronto soccorso.",
    lastLessEarly: "Pesa {g}\u00a0g in meno del giorno {day}. Nei primi giorni è previsto.",
    lastLessNoGain: "Pesa {g}\u00a0g in meno del giorno {day}. Dal giorno 5 di solito il peso ha smesso di scendere.",
    lastLessRepeat: "Pesa {g}\u00a0g in meno del giorno {day}. Ripesalo sulla stessa bilancia; se continua a scendere, chiama il pediatra.",
    lastGainOne: "Ha preso {g}\u00a0g in 1 giorno, dal giorno {day}.",
    lastGainMany: "Ha preso {g}\u00a0g in {days} giorni, dal giorno {day}.",
    lastSame: "Pesa come il giorno {day}.",
    tipRepeat: "Ripesalo nei prossimi giorni, sulla stessa bilancia, e annota le poppate.",
    tipLimit: "Per il tuo bambino la soglia ({to}%) corrisponde a {ten}\u00a0g: sotto i {limit}\u00a0g, chiama il pediatra.",
    feed: {
      pecho: "Con l'allattamento al seno, metà dei neonati perde al massimo il 6,6% e recupera il peso in circa 8 giorni. ({mac})",
      formula: "Con il latte artificiale, metà dei neonati perde al massimo il 3,5% e recupera il peso in circa 6 o 7 giorni. ({mac})",
      mixta: "Lo studio che usiamo non riporta dati sull'allattamento misto, quindi applichiamo la regola generale."
    },
    tipAddLast: 'Hai un peso precedente? <a href="#" data-add-last>Aggiungilo</a> e vediamo se sta salendo.',
    tipDiapers: "Guarda anche i pannolini e come mangia: meno di 6 pannolini bagnati al giorno dal giorno 5 merita una telefonata.",
    grams: "{g}\u00a0g",
    appDay: "Giorno {day}",
    app: {
      track: { title: "Oggi: {now}\u00a0g.\nE la prossima volta?", sub: "Annota i suoi pesi in Raffy e guarda come va la curva.", cta: "Segui il peso" },
      up: { title: "Peso della nascita recuperato. Ora guardalo crescere", sub: "Annota i suoi pesi in Raffy e segui la curva mese dopo mese.", cta: "Guarda la curva" },
      call: { title: "Prima chiama il pediatra. Poi tieni i pesi a portata di mano", sub: "Annota pesi e poppate in Raffy da mostrare al pediatra.", cta: "Annota i pesi" }
    },
    errBirth: "Inserisci il peso alla nascita in grammi (1.500-6.000 g) o in chili (es. 3,4).",
    errNow: "Inserisci il peso di oggi in grammi o in chili.",
    errNowFar: "È oltre il 30% in meno o il 50% in più del peso alla nascita. Controlla i due valori.",
    errDay: "Inserisci un numero intero di giorni tra 0 e 28.",
    errDayOld: 'Per i neonati con più di 4 settimane usa il <a href="/it/strumenti/calcolatore-percentili-oms.html">calcolatore di percentili OMS</a>.',
    errLastw: "Controlla l'ultimo peso: in grammi o in chili.",
    errLastwMissing: "Manca l'ultimo peso. Se non ce l'hai, cancella anche il giorno.",
    errLastd: "Deve essere un giorno precedente a oggi.",
    errLastdMissing: "In che giorno l'hai pesato? Se non lo sai, cancella l'ultimo peso."
  },
  de: {
    tag: "de-DE", pct: "\u00a0%",
    links: { aap: "AAP", aap2: "AAP", abm: "ABM", who: "WHO", nhs: "NHS", mac: "Macdonald 2003" },
    levels: { ok: "Zu erwarten", near: "Im Auge behalten", call: "Kinderarztpraxis anrufen" },
    titles: {
      recovered: "Das Geburtsgewicht ist schon wieder erreicht",
      ok: "Im erwarteten Bereich",
      near0: "Kann noch normal sein, liegt aber nahe an der Grenze",
      near7: "Etwas langsamer als üblich: im Auge behalten",
      near15: "Geburtsgewicht noch nicht erreicht: sprich es in der Kinderarztpraxis an",
      dropNear: "Etwas leichter als beim letzten Mal: wiege noch einmal",
      call: "Ruf in der Kinderarztpraxis an",
      dropCall: "Seit dem letzten Wiegen abgenommen: ruf in der Kinderarztpraxis an",
      today: "Ruf heute noch in der Kinderarztpraxis an"
    },
    lost: "verloren",
    gained: "zugenommen",
    same: "unverändert",
    less: "{g}\u00a0g weniger als bei der Geburt",
    more: "{g}\u00a0g mehr als bei der Geburt",
    recoveredTick: "Erreicht",
    usual: "Üblich an Tag {day}:",
    rows: [
      "Das Geburtsgewicht wird notiert; damit wird jedes spätere Gewicht verglichen.",
      "Am Ende des ersten Tages oft 4-5\u00a0% unter dem Geburtsgewicht.",
      "Das Gewicht sinkt weiter, meist auf etwa 6-8\u00a0% unter dem Geburtsgewicht.",
      "Meist der tiefste Punkt, etwa 5-9\u00a0% unter dem Geburtsgewicht.",
      "Die Abnahme hat meist aufgehört und das Gewicht beginnt zu steigen.",
      "Viele Babys haben ihr Geburtsgewicht schon wieder erreicht, anderen fehlt nur noch wenig.",
      "Die meisten haben ihr Geburtsgewicht wieder erreicht oder sind ganz nah dran.",
      "Das Geburtsgewicht ist schon wieder erreicht.",
      "Fast alle Babys haben ihr Geburtsgewicht wieder erreicht."
    ],
    rowFormulaEarly: "Das Gewicht kann noch sinken; mit Säuglingsnahrung meist weniger als beim Stillen.",
    whereRecovered: "Dein Baby hat sein Geburtsgewicht erreicht oder liegt darüber.",
    whereOkUpTo: "Dein Baby liegt {p} darunter: im erwarteten Bereich (bis {from}\u00a0%).",
    whereOkUnder: "Dein Baby liegt {p} darunter: im erwarteten Bereich (weniger als {from}\u00a0%).",
    whereNear: "Dein Baby liegt {p} darunter: in dem Bereich, den du im Auge behalten solltest ({from}-{to}\u00a0%).",
    whereNearUpTo: "Dein Baby liegt {p} darunter: in dem Bereich, den du im Auge behalten solltest (bis {to}\u00a0%).",
    whereCall: "Dein Baby liegt {p} darunter: mehr als {to}\u00a0%, ab da solltest du anrufen.",
    whereCallAny: "Dein Baby liegt {p} darunter: In diesem Alter ist jeder Rückstand einen Anruf wert.",
    srcLead: "Woher die Grenze kommt.",
    src: {
      early: "{aap}: in den ersten Tagen nicht mehr als 8-10\u00a0%. {abm}: 10\u00a0% Verlust sind ein Grund, das Baby untersuchen zu lassen.",
      earlyFormula: "{mac}: 95\u00a0% der Babys mit Säuglingsnahrung verloren höchstens 8,4\u00a0%, 97,5\u00a0% höchstens 9,5\u00a0%.",
      d7: "{who}: Gewichtsveränderung in den ersten 7 Tagen.",
      d13: "{who}: Gewichtsveränderung in den ersten 7 Tagen. Ab Tag 8 behalten wir diese Grenze bei: Das ist unser eigenes Kriterium.",
      formula17: "{mac}: 97,5\u00a0% der Babys mit Säuglingsnahrung hatten ihr Gewicht nach 16,7 Tagen wieder erreicht.",
      d20: "{aap2}: Mit 2 Wochen noch unter dem Geburtsgewicht zu liegen, gehört zu den Zeichen, die man ansprechen sollte. Die Grenze von 8\u00a0% ist unser eigenes Kriterium.",
      d28: "{nhs}: Die meisten haben es mit 3 Wochen wieder erreicht; wenn nicht, sollte eine Fachperson draufschauen. {abm}: 97,5\u00a0% haben es an Tag 21 erreicht."
    },
    alert: "Das heißt nicht, dass etwas nicht stimmt, aber dein Baby sollte angeschaut und das Trinken geprüft werden. Ist es schlaff, sehr schläfrig, wacht es zum Trinken nicht auf oder hatte es viele Stunden keine nasse Windel, fahre sofort in die Notaufnahme.",
    lastLessEarly: "{g}\u00a0g weniger als an Tag {day}. In den ersten Tagen ist das zu erwarten.",
    lastLessNoGain: "{g}\u00a0g weniger als an Tag {day}. Ab Tag 5 sinkt das Gewicht meist nicht mehr.",
    lastLessRepeat: "{g}\u00a0g weniger als an Tag {day}. Wiege noch einmal auf derselben Waage; sinkt es weiter, ruf in der Kinderarztpraxis an.",
    lastGainOne: "{g}\u00a0g zugenommen in 1 Tag, seit Tag {day}.",
    lastGainMany: "{g}\u00a0g zugenommen in {days} Tagen, seit Tag {day}.",
    lastSame: "Gleich schwer wie an Tag {day}.",
    tipRepeat: "Wiege in den nächsten Tagen noch einmal, auf derselben Waage, und notiere die Mahlzeiten.",
    tipLimit: "Für dein Baby sind {to}\u00a0% genau {ten}\u00a0g: Unter {limit}\u00a0g ruf in der Kinderarztpraxis an.",
    feed: {
      pecho: "Beim Stillen verliert die Hälfte der Babys höchstens 6,6\u00a0% und hat ihr Gewicht nach etwa 8 Tagen wieder. ({mac})",
      formula: "Mit Säuglingsnahrung verliert die Hälfte der Babys höchstens 3,5\u00a0% und hat ihr Gewicht nach etwa 6 oder 7 Tagen wieder. ({mac})",
      mixta: "Die Studie, die wir nutzen, nennt keine Zahlen für Zwiemilch, daher wenden wir die allgemeine Regel an."
    },
    tipAddLast: 'Hast du ein früheres Gewicht? <a href="#" data-add-last>Trag es ein</a>, dann sehen wir, ob es steigt.',
    tipDiapers: "Achte auch auf die Windeln und das Trinkverhalten: Weniger als 6 nasse Windeln pro Tag ab Tag 5 sind einen Anruf wert.",
    grams: "{g}\u00a0g",
    appDay: "Tag {day}",
    app: {
      track: { title: "Heute: {now}\u00a0g.\nUnd beim nächsten Mal?", sub: "Trag die Gewichte in Raffy ein und sieh, wie die Kurve verläuft.", cta: "Gewicht verfolgen" },
      up: { title: "Geburtsgewicht erreicht. Jetzt beim Wachsen zusehen", sub: "Trag die Gewichte in Raffy ein und verfolge die Kurve Monat für Monat.", cta: "Kurve ansehen" },
      call: { title: "Erst in der Praxis anrufen. Dann die Gewichte parat haben", sub: "Notiere Gewichte und Mahlzeiten in Raffy, um sie zu zeigen.", cta: "Gewichte notieren" }
    },
    errBirth: "Gib das Geburtsgewicht in Gramm (1.500-6.000 g) oder Kilogramm (z.\u00a0B. 3,4) ein.",
    errNow: "Gib das heutige Gewicht in Gramm oder Kilogramm ein.",
    errNowFar: "Mehr als 30\u00a0% unter oder 50\u00a0% über dem Geburtsgewicht. Prüfe beide Werte.",
    errDay: "Gib eine ganze Zahl von 0 bis 28 Tagen ein.",
    errDayOld: 'Für Babys, die älter als 4 Wochen sind, nutze den <a href="/de/tools/perzentilenrechner-baby-who.html">WHO-Perzentilrechner</a>.',
    errLastw: "Prüfe das letzte Gewicht: Gramm oder Kilogramm.",
    errLastwMissing: "Das letzte Gewicht fehlt. Hast du keins, lösche auch den Tag.",
    errLastd: "Es muss ein Tag vor dem heutigen sein.",
    errLastdMissing: "An welchem Tag hast du gewogen? Sonst lösche das letzte Gewicht."
  }
};

// "3400", "3.400", "3,4" and "3.4" all mean 3400 g: under 20 it is read as kilos.
function grams(raw) {
  const v = Number(String(raw ?? "").trim().replace(/\s/g, "").replace(",", "."));
  if (!raw || !Number.isFinite(v) || v <= 0) return NaN;
  return v < 20 ? v * 1000 : v;
}

// Limits in tenths of a % so the comparisons stay exact. A loss of `from` is still "ok" only when fromOk is true.
function bands(day, feed) {
  if (day <= 6) return feed === "formula" ? { from: 84, to: 95, fromOk: true } : { from: 80, to: 100, fromOk: false };
  if (day <= 13) return { from: 50, to: 80, fromOk: false };
  if (day <= 20 && !(feed === "formula" && day >= 17)) return { from: 0, to: 80, fromOk: true };
  return { from: 0, to: 0, fromOk: true };
}

function check(birth, now, day, feed, lastW, lastD) {
  const lostG = birth - now, x = lostG * 1000, B = bands(day, feed);
  let level = "ok", why = lostG <= 0 ? "recovered" : "ok";
  if (x > 100 * birth) { level = "call"; why = "today"; }
  else if (lostG > 0 && x > B.to * birth) { level = "call"; why = "call"; }
  else if (lostG > 0 && (B.fromOk ? x > B.from * birth : x >= B.from * birth)) { level = "near"; why = day <= 6 ? "near0" : day <= 13 ? "near7" : "near15"; }
  const pct = level; // verdict from the % alone
  const drop = lastW ? lastW - now : 0; // a drop can only raise the verdict, never soften it
  if (drop > 50 && lastD >= 5) { if (level !== "call") { level = "call"; why = "dropCall"; } }
  else if (drop > 0 && day >= 5 && level === "ok") { level = "near"; why = "dropNear"; }
  return { lost: lostG / birth * 100, diff: lostG, level, why, B, drop, pct };
}

// Parses and validates the raw field values. bad.* is false or the LOCALES key of the error message.
function parseInputs(rawBirth, rawNow, rawDay, rawLastW, rawLastD) {
  const text = (raw) => String(raw ?? "").trim();
  const whole = (raw) => Math.round(grams(raw)); // whole grams keep the band comparisons exact
  const b = whole(rawBirth);
  const c = whole(rawNow);
  const dRaw = text(rawDay), d = Number(dRaw);
  const lwr = text(rawLastW), ldr = text(rawLastD), ld = Number(ldr);
  const lw = lwr ? whole(lwr) : 0;
  const far = (w) => Boolean(b) && (w < b * 0.7 || w > b * 1.5);
  const out = (w) => !(w >= 1000 && w <= 9000); // 6000 g birth + 50 %
  return {
    b, c, d, lw, ld,
    bad: {
      birth: !(b >= 1500 && b <= 6000) && "errBirth",
      now: out(c) ? "errNow" : far(c) && "errNowFar",
      day: d > 28 ? "errDayOld" : (dRaw === "" || !Number.isInteger(d) || d < 0) && "errDay",
      lastw: ldr !== "" && lwr === "" ? "errLastwMissing" : lwr !== "" && (out(lw) || far(lw)) && "errLastw",
      lastd: lwr !== "" && ldr === "" ? "errLastdMissing" : ldr !== "" && (!Number.isInteger(ld) || ld < 0 || ld >= d) && "errLastd"
    }
  };
}

// Self-check of the bands (runs on load, logs only on failure).
function selfCheck() {
  [ // [birth, now, day, feed, lastW, lastD, expected level]
    [3400, 3170, 3, "", 0, 0, "ok"],
    [1000, 920, 3, "", 0, 0, "near"],
    [1000, 900, 3, "", 0, 0, "near"],
    [1000, 899, 3, "", 0, 0, "call"],
    [1000, 951, 7, "", 0, 0, "ok"],
    [1000, 950, 7, "", 0, 0, "near"],
    [1000, 920, 7, "", 0, 0, "near"],
    [1000, 910, 10, "", 0, 0, "call"],
    [3400, 3140, 14, "", 0, 0, "near"],
    [1000, 951, 13, "", 0, 0, "ok"],
    [1000, 997, 14, "", 0, 0, "near"],
    [1000, 997, 15, "", 0, 0, "near"],
    [1000, 919, 18, "", 0, 0, "call"],
    [1000, 997, 21, "", 0, 0, "call"],
    [1000, 916, 3, "formula", 0, 0, "ok"],
    [1000, 910, 3, "formula", 0, 0, "near"],
    [1000, 904, 3, "formula", 0, 0, "call"],
    [1000, 997, 17, "formula", 0, 0, "call"],
    [1000, 904, 3, "pecho", 0, 0, "near"],
    [3400, 3450, 12, "", 3530, 9, "call"],
    [3400, 3490, 12, "", 3530, 9, "near"],
    [3400, 3410, 12, "", 3530, 6, "call"],
    [3400, 3300, 6, "", 3360, 5, "call"],
    [3400, 3300, 6, "", 3350, 5, "near"],
    [3400, 3300, 6, "", 3360, 4, "near"]
  ].forEach(([b, c, d, feed, lw, ld, want]) => {
    const got = check(b, c, d, feed, lw, ld).level;
    if (got !== want) console.error("band check", b, c, d, feed, lw, ld, got, "!=", want);
  });
  // today-weight limits: -30 % / +50 % of birth weight
  [[3000, 4200, false], [3000, 4500, false], [3000, 4600, true], [3000, 2100, false], [3000, 2090, true]].forEach(([b, c, want]) => {
    if (Boolean(parseInputs(b, c, 25).bad.now) !== want) console.error("now-limit check", b, c, "!=", want);
  });
  // last weight: both or neither, and on an earlier day
  [["", "", false, false], ["3200", "2", false, false], ["", "2", true, false], ["3200", "", false, true], ["3200", "3", false, true], ["9", "2", true, false]].forEach(([lw, ld, w, day]) => {
    const { bad } = parseInputs(3400, 3170, 3, lw, ld);
    if (Boolean(bad.lastw) !== w || Boolean(bad.lastd) !== day) console.error("last-weight check", lw, ld);
  });
}

function init(root) {
  const lang = (document.documentElement.lang || "en").slice(0, 2).toLowerCase();
  const L = LOCALES[lang] || LOCALES.en;
  const trackLang = LOCALES[lang] ? lang : "en";
  const fmt = (n, dec) => n.toLocaleString(L.tag, { minimumFractionDigits: dec, maximumFractionDigits: dec, useGrouping: "always" });
  const fill = (tpl, vars) => tpl.replace(/\{(\w+)\}/g, (_, k) => vars[k]);
  // tool-cluster.js is loaded lazily so this module also works where it is not needed (and in Node).
  const tracker = import("./tool-cluster.js").then((m) => m.trackToolEvent).catch(() => () => {});
  const track = (suffix, props) => tracker.then((t) => t("weightloss", suffix, { language: trackLang, ...props }));

  const form = root.querySelector("form");
  const res = root.querySelector(".pane.res");
  const q = (sel) => res.querySelector(sel);
  const field = (n) => form.elements[n].closest(".field");
  const setView = (view, initial) => {
    root.dataset.view = view;
    // Tool pages hide the sticky app bar through body.state-* (same as the other tools); the article has no such class.
    if (/\bstate-/.test(document.body.className)) {
      document.body.classList.remove("state-empty", "state-result", "state-error");
      document.body.classList.add("state-" + view);
    }
    if (view === "result") window.RaffyStickyCta?.show();
    else if (!initial) window.RaffyStickyCta?.hide(); // not on load: hide() would block the article's scroll-triggered bar
  };

  function run() {
    const E = form.elements, more = root.querySelector(".wl-more");
    const feed = E.feed.value;
    const { b, c, d, lw, ld, bad } = parseInputs(E.birth.value, E.now.value, E.day.value, E.lastw.value, E.lastd.value);
    track("Submit Clicked", Number.isInteger(d) && d >= 0 && d <= 28 && String(E.day.value).trim() !== "" ? { day: d } : {});
    Object.keys(bad).forEach((k) => {
      field(k).classList.toggle("has-error", !!bad[k]);
      E[k].toggleAttribute("aria-invalid", !!bad[k]);
      field(k).querySelector(".err span:last-child").innerHTML = bad[k] ? L[bad[k]] : "";
    });
    if (bad.lastw || bad.lastd) more.open = true;
    if (Object.values(bad).some(Boolean)) { setView("error"); return; }

    const r = check(b, c, d, feed, lw, ld), gained = r.diff < 0, B = r.B;
    const num = (n) => fmt(n, 0);
    const pc = (t) => fmt(t / 10, t % 10 ? 1 : 0); // tenths -> "8" / "8,4"
    // Two decimals when one would round onto a limit the baby has not reached (7.97 % shown as 8.0 %).
    const dec = [B.from, B.to, 100].some((v) => Math.round(r.lost * 10) === v && r.lost * 10 !== v) ? 2 : 1;
    const level = q("[data-r-level]");
    level.textContent = L.levels[r.level];
    level.className = "wl-level " + r.level;
    q("[data-r-pct]").textContent = (gained ? "+" : "") + fmt(Math.abs(r.lost), dec) + L.pct;
    q("[data-r-pct-label]").textContent = gained ? L.gained : (r.diff ? L.lost : L.same);
    q("[data-r-grams]").textContent = fill(gained ? L.more : L.less, { g: num(Math.abs(r.diff)) });
    q("[data-r-title]").textContent = L.titles[r.why];

    // Scale: a "recovered" zone (first 16 %), then 0-12 %
    const at = (p) => 16 + Math.min(p, 12) / 12 * 84, ok = at(B.from / 10), to = at(B.to / 10);
    q(".wl-bar").style.background = `linear-gradient(90deg, var(--mint-150, #bfe8d8) 0 ${ok}%, #ffd98a ${ok}% ${to}%, #f7b4ac ${to}% 100%)`;
    q(".wl-marker").style.left = (r.diff <= 0 ? 8 : Math.min(at(r.lost), 98)) + "%";
    q(".wl-ticks").innerHTML = "<span>" + L.recoveredTick + "</span>" +
      [B.from, B.to].filter((v, i, a) => v > 0 && a.indexOf(v) === i).map((v) => `<span style="left:${at(v / 10)}%">${pc(v)}</span>`).join("") +
      (B.to >= 95 ? "<span></span>" : "<span>12" + L.pct + "+</span>"); // 10 and 12 collide at 390 px

    const where = r.diff <= 0 ? L.whereRecovered :
      r.pct === "ok" ? (B.fromOk ? L.whereOkUpTo : L.whereOkUnder) :
      r.pct === "near" ? (B.from ? L.whereNear : L.whereNearUpTo) :
      B.to ? L.whereCall : L.whereCallAny;
    const usual = feed === "formula" && d >= 1 && d <= 4 ? L.rowFormulaEarly : L.rows[ROW_ENDS.findIndex((end) => d <= end)];
    q("[data-r-day]").innerHTML = "<b>" + fill(L.usual, { day: d }) + "</b> " + usual +
      ' <b class="wl-where">' + fill(where, { p: fmt(r.lost, dec) + L.pct, from: pc(B.from), to: pc(B.to) }) + "</b>";

    const src = d <= 6 ? (feed === "formula" ? "earlyFormula" : "early") : d === 7 ? "d7" : d <= 13 ? "d13" :
      feed === "formula" && d >= 17 ? "formula17" : d <= 20 ? "d20" : "d28";
    const links = {};
    Object.entries({ ...URLS, ...L.urls }).forEach(([k, url]) => { links[k] = `<a href="${url}" target="_blank" rel="noopener">${L.links[k]}</a>`; });
    q("[data-r-src]").innerHTML = "<b>" + L.srcLead + "</b> " + fill(L.src[src], links);

    q("[data-r-alert]").hidden = r.level !== "call";
    q("[data-r-alert] > span:last-child").textContent = L.alert;

    const tips = [], maxLoss = Math.floor(b * B.to / 1000); // whole grams still inside the limit
    // A drop on its own must not sound reassuring when the % already asks for a call or for watching.
    const soothing = r.drop > 0 && !(r.drop > 50 && ld >= 5) && (r.level === "call" || (d < 5 && r.level !== "ok"));
    if (lw && !soothing) {
      const vars = { g: num(Math.abs(r.drop)), day: ld, days: d - ld };
      const tpl = r.drop > 0 ? (d < 5 ? L.lastLessEarly : r.drop > 50 && ld >= 5 ? L.lastLessNoGain : L.lastLessRepeat) :
        r.drop < 0 ? (d - ld === 1 ? L.lastGainOne : L.lastGainMany) : L.lastSame;
      tips.push(fill(tpl, vars));
    }
    if (r.level === "near" && !r.why.startsWith("drop")) tips.push(L.tipRepeat);
    if (r.level !== "call" && r.diff > 0 && B.to) tips.push(fill(L.tipLimit, { to: pc(B.to), ten: num(maxLoss), limit: num(b - maxLoss) }));
    if (L.feed[feed]) tips.push(fill(L.feed[feed], links));
    if (!lw && d >= 5) tips.push(L.tipAddLast);
    tips.push(L.tipDiapers);
    q("[data-r-tips]").innerHTML = tips.map((t) => '<li><span class="dot" aria-hidden="true"></span><span>' + t + "</span></li>").join("");

    // Download banner: on "call" the pediatrician goes first; celebrate only when nothing else is wrong.
    const app = L.app[r.level === "call" ? "call" : r.diff <= 0 && r.level === "ok" ? "up" : "track"];
    q("[data-app-title]").textContent = fill(app.title, { now: num(c) });
    q("[data-app-sub]").textContent = app.sub;
    q("[data-app-cta]").textContent = app.cta;
    q("[data-app-birth]").textContent = fill(L.grams, { g: num(b) });
    q("[data-app-now]").textContent = fill(L.grams, { g: num(c) });
    q("[data-app-day]").textContent = fill(L.appDay, { day: d });
    setView("result");
    track("Results Shown", { band: r.level, day: d, pct: Math.round(r.lost * 10) / 10 });
    if (window.matchMedia("(max-width: 980px)").matches) res.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  form.addEventListener("submit", (e) => { e.preventDefault(); run(); });
  form.addEventListener("reset", () => setTimeout(() => {
    form.querySelectorAll(".has-error").forEach((f) => f.classList.remove("has-error"));
    form.querySelectorAll("[aria-invalid]").forEach((el) => el.removeAttribute("aria-invalid"));
    setView("empty");
  }));
  root.addEventListener("click", (e) => {
    if (!e.target.closest("[data-add-last]")) return;
    e.preventDefault();
    root.querySelector(".wl-more").open = true;
    form.elements.lastw.focus();
  });
  setView("empty", true);
}

selfCheck();
if (typeof document !== "undefined") document.querySelectorAll("[data-wl-root]").forEach(init);

export { LOCALES, grams, bands, check, parseInputs, selfCheck };
