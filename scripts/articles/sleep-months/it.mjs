// Italian copy for the month sleep pages. Every visible string lives here; build.mjs owns data and markup.
// h: own(manifestId, label) internal link, ext(key, label) source link, ev(label)/pr(label) claim tags.
export default (h) => {
  const PR = h.pr("prassi comune"), EV = h.ev("evidenza");
  const time = (m) => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, "0")}`;
  const dur = (m) => { const x = Math.floor(m / 60), r = m % 60; return !x ? `${r} min` : r ? `${x} h ${String(r).padStart(2, "0")}` : `${x} h`; };
  const durRange = (a, b) => (a % 60 || b % 60 ? `${dur(a)}–${dur(b)}` : `${a / 60}–${b / 60} h`);
  const helper = `Hai dubbi? L'${h.own("tool_nap_transition", "assistente per la transizione dei pisolini")} ti dice se è il momento.`;
  const unofficial = "È una stima di Raffy: nessun ente sanitario pubblica un orario per andare a letto.";
  const earlyH2 = "Risvegli prima delle 6:00";
  const nhsHelp = (note) => ["NHS (Regno Unito, in inglese)", "nhs", "Aiutare il bambino a dormire", note];

  return {
    fmt: { time, timeRange: (a, b) => `${time(a)}–${time(b)}`, dur, durRange, tick: (x) => `${x}:00` },
    updated: "22 dicembre 2026",
    months: (n) => `${n} mesi`,
    title: (n) => `Routine sonno neonato ${n} mesi: pisolini e finestre di veglia | Raffy`,
    h1: (n) => `Routine sonno neonato ${n} mesi: <span class="hl">pisolini e finestre di veglia</span>`,
    totalHours: "12–16 h",
    totalSpoken: "tra le 12 e le 16 ore al giorno",
    answer: ({ n, total, naps: [lo, hi], win: [a, b], bed: [from, to] }) =>
      `A ${n} mesi un bambino dorme <strong>${total}</strong>, pisolini compresi. Di solito fa <strong>${lo === hi ? lo : `${lo} o ${hi}`} pisolini</strong>, resta <strong>sveglio ${a % 60 || b % 60 ? `da ${dur(a)} a ${dur(b)}` : `da ${a / 60} a ${b / 60} ore`}</strong> tra un sonno e l'altro e va a letto <strong>tra le ${time(from)} e le ${time(to)}</strong>.`,
    crumbs: { home: "Home", sleep: "Sonno del neonato" },
    byline: { author: "Redazione Raffy", read: (m) => `${m} min di lettura` },
    figs: { total: "Sonno in 24 h", naps: "Pisolini al giorno", awake: "Finestra di veglia", bed: "Ora della nanna" },
    tags: { ev: "evidenza", pr: "prassi comune", raffy: "stima di Raffy" },
    navLabel: "Routine per età",
    allAges: "Tutte le età",
    tocTitle: "In questa pagina",
    tocSummary: (count) => `In questa pagina · ${count} sezioni`,
    toc: {
      figures: "I numeri e le loro fonti", "sample-days": "Due giornate di esempio", "next-nap": "Il prossimo pisolino",
      "four-or-three": "4 pisolini o 3?", cycles: "Cosa cambia nel suo sonno", "three-to-two": "Da 3 pisolini a 2", solids: "Svezzamento e sonno",
      "two-naps": "2 pisolini, ancora per mesi", separation: "Piange quando esci", "short-naps": "Pisolini brevi",
      "early-waking": "Risvegli molto presto", pediatrician: "Quando chiamare il pediatra", faq: "Domande frequenti", sources: "Fonti",
    },
    table: {
      h2: (n) => `Quanto dorme un neonato di ${n} mesi?`,
      p: (n) => `Un bambino di ${n} mesi ha bisogno di 12-16 ore di sonno in totale, ed è l'unico dato con degli studi alle spalle. Pisolini e finestre di veglia vengono dalle guide sul sonno: leggili come un intervallo, non come un obiettivo.`,
      at: (n) => `A ${n} mesi`, range: "Intervallo", from: "Da dove viene", see: "Vedi le fonti",
      total: "Sonno in 24 h, pisolini inclusi", naps: "Pisolini al giorno", awake: "Finestra di veglia", bed: "Ora della nanna",
      wakings: "Risvegli notturni", normal: "Normali", who: "OMS 2019", aasm: "AASM 2016",
      noBed: "Nessun ente sanitario pubblica un orario per andare a letto",
    },
    daysH2: (n) => `Routine a ${n} mesi: due giornate di esempio`,
    daysNote: `Raffy ha costruito queste giornate a partire dagli intervalli della tabella. Cerchi un'altra età? Guarda gli ${h.own("article_sleep_routine", "orari del sonno del neonato per età, da 0 a 36 mesi")}.`,
    days: {
      "6a": "Se si sveglia presto", "6b": "Se si sveglia più tardi", "6c": "Una giornata di pisolini brevi", "4a": "Con 4 pisolini",
      "4b": "Con 3 pisolini", "9a": "Se si sveglia presto", "9b": "Se si sveglia più tardi",
    },
    day: {
      sum: (total, night, naps) => `${total} di sonno: ${night} di notte e ${naps} di pisolini`,
      wake: "Si sveglia", nap: (i) => `Pisolino ${i}`, bed: "Si addormenta per la notte",
    },
    key: { nap: "Pisolino", awake: "Sveglio (con la durata)", night: "Notte" },
    next: {
      h2: "Quando è il prossimo pisolino?", age: "Età", woke: "Risveglio alle", button: "Calcola quello del tuo bambino →",
      example: (n, at) => `Esempio · ${n} mesi, sveglio dalle ${at}`,
      note: "È un punto di partenza, non una regola. L'app impara dai dati del tuo bambino e adatta l'intervallo.",
    },
    coach: {
      pill: "Coach del sonno", h2: "Il ritmo del tuo bambino, non quello della tabella",
      li: ["Calcola il prossimo pisolino dai dati registrati sul tuo bambino", "Ti avvisa circa 15 minuti prima", "Una cosa da provare ogni settimana, senza lasciarlo piangere"],
      playLabel: "Disponibile su Google Play", playSmall: "Disponibile su", how: "Scopri come funziona →",
      next: (range) => `Prossimo pisolino <b>${range}</b>. Ti avvisiamo 15 minuti prima.`,
      week: "Leo ha dormito 14 h 05 al giorno questa settimana, nella norma per la sua età.", ask: "Qualche dubbio sul suo sonno?",
    },
    safety: {
      h2: "Quando chiamare il pediatra", intro: "Questa pagina ha scopo educativo e non sostituisce il pediatra. Chiedi un parere se il tuo bambino:",
      li: [
        "russa forte, fa pause nel respiro o diventa bluastro mentre dorme (chiama il 112 o il 118 se il respiro si ferma per più di 20 secondi o se la pelle diventa pallida, bluastra o grigia);",
        "è molto più assonnato del solito o difficile da svegliare, soprattutto con la febbre;",
        "dorme molto meno dell'intervallo previsto per la sua età ed è irritabile ogni giorno;",
        "oppure sei così stanco da temere di addormentarti con lui in braccio.",
      ],
      after: `Per un sonno sicuro: a pancia in su su una superficie piana e rigida, nel suo lettino, senza nulla di morbido o sciolto. Fonti: ${h.ext("apnea", "AAP sui segnali dell'apnea del sonno")} e ${h.ext("aapSleep", "AAP su come far addormentare il tuo bambino")}.`,
    },
    faqH2: "Domande frequenti",
    sources: {
      h2: "Fonti", checked: "Fonti consultate il 22 dicembre 2026. Questo articolo ha scopo educativo, non è un parere medico.", policy: "Politica editoriale",
      hbOrg: "Prassi comune · Huckleberry", hbNote: "Guide sul sonno, non studi.",
      hb: {
        hbNaps: "Pisolini per età", hbWin: "Finestre di veglia per età", hb43: "Da 4 pisolini a 3", hb32: "Da 3 pisolini a 2",
        hb21: "Da 2 pisolini a 1", hbShort: "Pisolini troppo brevi", hbEarly: "Risvegli troppo presto",
      },
    },
    relatedH2: "Continua a leggere",
    cards: {
      routine: { tag: "Orari", h3: "Orari del sonno del neonato per età (2026)", p: "Ore, pisolini e ora della nanna mese per mese, da 0 a 36 mesi." },
      m6: { tag: "6 mesi", h3: "Routine sonno neonato 6 mesi", p: "3 pisolini, finestre di veglia di 2-3 ore e cosa cambia con l'inizio dello svezzamento." },
      m9: { tag: "9 mesi", h3: "Routine sonno neonato 9 mesi", p: "2 pisolini, finestre di veglia da 2 ore e mezza a 3 ore e mezza e l'ansia da separazione." },
      evidence: { tag: "Evidenze", h3: "Come si prevede il prossimo pisolino", p: "Cosa mostrano le ricerche sul sonno del neonato e cosa è solo prassi comune." },
      menu6: { tag: "Alimentazione · 6 mesi", h3: "Menù settimanale per un bambino di 6 mesi", p: "Sette giorni di primi solidi, con le quantità." },
      menu9: { tag: "Alimentazione · 9 mesi", h3: "Menù settimanale per un bambino di 9 mesi", p: "Sette giorni di pasti, con le quantità." },
    },
    cta: {
      h2: "Un sonno migliore per il tuo bambino, <em>anche quando cambiano i pisolini</em>",
      p: "Il coach di Raffy segue il ritmo del tuo bambino: calcola ogni pisolino dai suoi dati e ti dice cosa è normale alla sua età.",
    },

    ages: {
      4: {
        description: "Routine sonno neonato 4 mesi: 3 o 4 pisolini, finestre di veglia da 1 h 30 a 2 h 30, due giornate di esempio, pisolini brevi e risvegli presto.",
        coverAlt: "La giraffa Raffy si stiracchia su una nuvola all'alba, con la luna e il sole nel cielo",
        night: `${h.ext("nhs", "NHS")}: dai 3 ai 6 mesi i bambini hanno bisogno di meno poppate; alcuni dormono dalle 5 alle 8 ore di fila, non tutti`,
        daysIntro: "Entrambe le giornate iniziano alle 7:00 e finiscono alle 19:30. Con 4 pisolini il bambino resta sveglio al massimo 2 ore; con 3, fino a 2 ore e mezza. A 4 mesi sono comuni entrambe.",
        next: { p: (at, range) => `A 4 mesi, circa 2 ore dopo il risveglio. Se il tuo bambino si è svegliato alle ${at}, il pisolino successivo cade di solito verso le ${range}.` },
        transition: {
          h2: "4 pisolini o 3? A 4 mesi vanno bene entrambi",
          p: `La maggior parte dei bambini passa da 4 pisolini a 3 tra i 4 e i 6 mesi ${PR}. Scegli la giornata di esempio in base a come vanno le cose.`,
          pair: [
            { h3: "Resta sulla giornata con 4 pisolini se…", li: ["dopo aver provato con 3 pisolini il bambino è più irritabile o si sveglia di più la notte (torna a 4);", "non sta bene sveglio per più di circa 2 ore."] },
            { h3: "Prova la giornata con 3 pisolini se, per diversi giorni…", li: ["non riesce più ad addormentarsi dopo 2 ore di veglia, come faceva prima;", "il quarto pisolino sconfina nella notte."] },
          ],
          help: helper,
        },
        cycles: {
          h2: "Cosa cambia nel sonno a 4 mesi",
          p: "Intorno a questa età i cicli di sonno cominciano a diventare regolari.",
          stat: { n: "≈ 4", unit: "mesi", p: `Fino a circa questa età i bambini non hanno cicli di sonno regolari, secondo l'${h.ext("aapSleep", "Accademia Americana di Pediatria")}. Il tuo potrebbe arrivarci un po' prima o un po' dopo.` },
          after: `Alcuni bambini si svegliano più spesso perché cominciano a svegliarsi del tutto tra un ciclo e l'altro; molti la chiamano <a href="regressione-sonno-4-mesi.html">regressione del sonno dei 4 mesi</a>. ${PR}`,
        },
        short: {
          h2: "Pisolini brevi a 4 mesi: niente da correggere",
          p: `Tra i 3 e i 6 mesi i pisolini brevi sono spesso semplicemente parte dello sviluppo ${PR}.`,
        },
        early: {
          h2: earlyH2,
          p: `A 4 mesi pensa prima alla fame: è normale che abbia ancora bisogno di una poppata notturna (${h.ext("nhs", "NHS")}). Se non è quello, controlla la luce e l'ora della nanna ${PR}:`,
          li: ["<strong>Fame:</strong> allattalo senza stimolarlo troppo e rimettilo giù.", "<strong>Luce:</strong> tieni la stanza al buio finché non è ora di alzarsi.", "<strong>Ora della nanna:</strong> sia troppo presto sia troppo tardi può anticipare il mattino."],
        },
        faq: (bed) => [
          ["Quanti pisolini fa un bambino di 4 mesi, 3 o 4?", "Sono comuni entrambi. La maggior parte dei bambini passa da 4 pisolini a 3 tra i 4 e i 6 mesi."],
          ["Qual è la finestra di veglia di un bambino di 4 mesi?", "Da circa 1 ora e mezza a 2 ore e mezza. Nelle nostre giornate di esempio, il primo tratto di veglia è il più corto e l'ultimo il più lungo."],
          ["È normale che un bambino di 4 mesi si svegli di più la notte?", "Può succedere. A questa età i cicli di sonno cominciano a diventare regolari e alcuni bambini si svegliano di più perché si svegliano del tutto tra un ciclo e l'altro. Se ti preoccupa o mangia meno, parlane con il pediatra."],
          ["Un bambino di 4 mesi ha ancora bisogno di poppate notturne?", "È normale che sia così. Tra i 3 e i 6 mesi ne ha via via meno bisogno, e alcuni dormono dalle 5 alle 8 ore di fila, ma non tutti. Parla con il pediatra prima di togliere delle poppate."],
          ["A che ora deve andare a letto un bambino di 4 mesi?", `Tra le ${bed.replace("–", " e le ")} nella maggior parte dei giorni, a seconda di quando finisce l'ultimo pisolino. ${unofficial}`],
        ],
        sources: [nhsHelp("Dai 3 ai 6 mesi: meno poppate notturne; alcuni bambini dormono dalle 5 alle 8 ore o più, non tutti.")],
      },
      6: {
        description: "Routine sonno neonato 6 mesi: 3 pisolini, finestre di veglia di 2-3 ore, giornate di esempio con orari, svezzamento, pisolini brevi e risvegli presto.",
        coverAlt: "La giraffa Raffy, a occhi chiusi, abbraccia una stella luminosa tra stelle appese nella notte",
        night: `${h.ext("aapSleep", "AAP")}: a 6 mesi svegliarsi e riaddormentarsi è normale`,
        daysIntro: "Con 3 pisolini, un bambino che si sveglia alle 6:30 di solito si addormenta per la notte verso le 19:45; se si sveglia alle 7:45, verso le 20:30. Guarda quanto resta sveglio, non l'orologio.",
        next: { p: (at, range) => `A 6 mesi, circa 2 ore e mezza dopo il risveglio. Se il tuo bambino si è svegliato alle ${at}, il pisolino successivo cade di solito verso le ${range}.` },
        transition: {
          h2: "Da 3 pisolini a 2: a 6 mesi di solito è presto",
          p: `La maggior parte dei bambini ha già lasciato il terzo pisolino a 8-9 mesi ${PR}. A 6 e 7 mesi molti cominciano a rifiutarlo; spesso hanno solo bisogno di restare svegli un po' di più prima. A 6 mesi una giornata con 2 pisolini è un'eccezione, non la transizione.`,
          pair: [
            { h3: "Resta su 3 pisolini se…", li: ["con 2 pisolini dovrebbe restare sveglio circa 3-3,5 h ogni volta, e il tuo bambino non ce la fa ancora;", "salta un pisolino solo ogni tanto (il giorno dopo riproponine 3)."] },
            { h3: "Il cambio è vicino se, per diversi giorni…", li: ["si oppone al terzo pisolino o lo salta;", "i pisolini sono più brevi del solito;", "si sveglia presto o resta a lungo sveglio di notte."] },
          ],
          help: helper,
        },
        solids: {
          h2: "Lo svezzamento farà dormire di più il tuo bambino?",
          p: "Solo un po'. Lo svezzamento inizia intorno ai 6 mesi, ma non è una soluzione per le notti.",
          stat: { n: "≈ 17", unit: "minuti in più a notte", p: `In uno studio clinico su 1.303 bambini, quelli che hanno iniziato i cibi solidi a 3 mesi dormivano a 6 mesi circa 17 minuti in più a notte rispetto a quelli che avevano aspettato, e si svegliavano 1,7 volte invece di 2. ${EV} ${h.ext("perkin", "Perkin 2018")}` },
          after: `La differenza è piccola e non è un motivo per iniziare prima: l'${h.ext("aapSolids", "AAP")} consiglia solo latte materno fino a circa 6 mesi. Se state iniziando, ecco la nostra ${h.own("article_solids_guide", "guida per iniziare lo svezzamento")} e un ${h.own("article_weekly_menu_6_months", "menù settimanale per i 6 mesi")}.`,
        },
        short: {
          h2: "Se i pisolini sono brevi",
          p: `Fino a 6 mesi i pisolini brevi sono spesso semplicemente parte dello sviluppo. Se da ora in poi lo sono quasi tutti, accorcia la finestra di veglia successiva o anticipa la nanna ${PR}.`,
          after: "E quando il bambino si sveglia a metà pisolino, aspetta un minuto prima di entrare: a volte si riaddormenta. Se piange, vai da lui.",
        },
        early: {
          h2: earlyH2,
          p: `La maggior parte dei bambini si sveglia tra le 6:00 e le 7:00. Se il tuo si alza prima per diversi giorni di fila, controlla queste quattro cose, una alla volta ${PR}:`,
          li: ["<strong>Luce:</strong> tieni la stanza al buio finché non è ora di alzarsi.", "<strong>Ora della nanna:</strong> sia troppo presto sia troppo tardi può anticipare il mattino.", "<strong>Pisolini:</strong> conta anche dormire troppo poco o troppo di giorno; confronta con le giornate di esempio.", "<strong>Fame:</strong> a questa età può ancora essere quello."],
        },
        faq: (bed) => [
          ["Quanti pisolini deve fare un bambino di 6 mesi?", "Di solito 3: uno al mattino, uno verso mezzogiorno e un terzo, più breve, nel pomeriggio. Nelle nostre giornate di esempio fanno in tutto circa 3 ore e un quarto."],
          ["Un bambino di 6 mesi può fare solo 2 pisolini?", "Ogni tanto sì. Di regola è presto: la maggior parte dei bambini lascia il terzo pisolino entro gli 8-9 mesi, anche se molti cominciano a rifiutarlo a 6 o 7 mesi. Se il tuo lo salta, anticipa la nanna."],
          ["Un bambino di 6 mesi dovrebbe dormire tutta la notte?", "Molti non lo fanno. In uno studio su 388 bambini, dal 28% al 57% non dormiva 6-8 ore di fila a 6 e 12 mesi, e questo non era collegato a uno sviluppo peggiore."],
          ["Lo svezzamento aiuta i bambini a dormire meglio?", "Solo un po'. In uno studio clinico, i bambini che hanno iniziato i cibi solidi a 3 mesi dormivano a 6 mesi circa 17 minuti in più a notte. Non è un motivo per iniziare prima."],
          ["A che ora deve andare a letto un bambino di 6 mesi?", `Tra le ${bed.replace("–", " e le ")} nella maggior parte dei giorni, a seconda di quando finisce l'ultimo pisolino. ${unofficial}`],
        ],
        sources: [
          ["JAMA Pediatrics", "perkin", "Perkin et al. 2018: introduzione precoce dei cibi solidi e sonno del neonato", "Studio su 1.303 bambini: 16,6 minuti di sonno in più a notte a 6 mesi e 1,74 risvegli contro 2,01."],
          ["AAP · HealthyChildren.org", "aapSolids", "Iniziare i cibi solidi", "Solo latte materno per circa 6 mesi, poi insieme ad altri alimenti."],
        ],
      },
      9: {
        description: "Routine sonno neonato 9 mesi: 2 pisolini, finestre di veglia da 2 h 30 a 3 h 30, due giornate di esempio, ansia da separazione e risvegli presto.",
        coverAlt: "La giraffa Raffy sbircia tra le tende, con una notte illuminata dalla luna alle spalle",
        night: `${h.ext("nhs", "NHS")}: dai 6 ai 12 mesi alcuni non hanno più bisogno di poppate notturne; i dentini o la fame possono svegliarli`,
        daysIntro: "Con 2 pisolini, un bambino che si sveglia alle 6:15 di solito si addormenta per la notte verso le 19:00; se si sveglia alle 7:45, verso le 20:00. La finestra di veglia più lunga è l'ultima della giornata.",
        next: {
          p: (at, range) => `A 9 mesi, circa 3 ore e 20 minuti dopo il risveglio. Se il tuo bambino si è svegliato alle ${at}, il pisolino successivo cade di solito verso le ${range}.`,
          note: (max) => `A questa età il calcolatore arriva fino a ${max} di veglia, un po' più della tabella: le guide pubblicate non concordano.`,
        },
        transition: {
          h2: "2 pisolini, ancora per mesi: non toglierne uno adesso",
          p: `Se un giorno rifiuta il secondo pisolino, non vuol dire che non gli serva più. A 9 mesi la maggior parte dei bambini ne ha ancora bisogno di due ${PR}.`,
          stat: { n: "14–18", unit: "mesi", p: `È l'età in cui la maggior parte dei bambini è pronta a passare da 2 pisolini a 1. ${PR}` },
          pair: [
            { h3: "Se oggi il secondo pisolino salta…", li: ["anticipa la nanna;", "domani riproponi entrambi i pisolini."] },
            { h3: "Più avanti capirai che è il momento perché…", li: ["si oppone ai pisolini o li salta, soprattutto il secondo;", "i pisolini si accorciano;", "si sveglia presto o resta sveglio per un po' di notte."] },
          ],
        },
        separation: {
          h2: "Piange quando esci dalla stanza",
          p: `Di solito è ansia da separazione, comune tra i 6 mesi e i 3 anni (${h.ext("nhsSep", "NHS")}).`,
          li: ["<strong>Di giorno:</strong> giocate a cucù e provate separazioni molto brevi, ogni volta un po' più lunghe.", "<strong>All'ora della nanna:</strong> salutalo con calma e affetto.", "<strong>Se il bambino piange:</strong> vai da lui. Non serve lasciarlo piangere."],
          after: "L'NHS suggerisce anche di lasciargli qualcosa che abbia il tuo odore. Fallo solo di giorno e con qualcuno che controlla: nel lettino non deve esserci nulla di sciolto. Se il bambino è molto agitato, parlane con il pediatra. Molti genitori conoscono questa fase come la <a href=\"regressione-sonno-8-mesi.html\">regressione del sonno degli 8 mesi</a>.",
        },
        short: {
          h2: "Pisolini brevi a 9 mesi",
          p: `Dopo i 6 mesi, se quasi tutti i pisolini sono brevi di solito c'è un motivo. Guarda prima da quanto tempo il bambino era sveglio ${PR}:`,
          li: ["<strong>Meno di 2 h 30:</strong> forse non aveva ancora abbastanza sonno. Aspetta un po' di più.", "<strong>Più di 3 h 30:</strong> forse è troppo stanco, e anche questo accorcia i pisolini. Mettilo giù prima."],
        },
        early: {
          h2: earlyH2,
          p: `Con 2 pisolini, guarda prima come è divisa la giornata e poi la stanza ${PR}:`,
          li: ["<strong>Pisolini:</strong> conta dormire troppo poco o troppo di giorno; nei nostri esempi fanno in tutto circa 3 ore.", "<strong>Ora della nanna:</strong> sia troppo presto sia troppo tardi può anticipare il mattino.", "<strong>Luce:</strong> tieni la stanza al buio finché non è ora di alzarsi."],
        },
        faq: (bed) => [
          ["Quanti pisolini fa un bambino di 9 mesi?", "Di solito 2: uno al mattino e uno al pomeriggio. Nelle nostre giornate di esempio fanno in tutto circa 3 ore."],
          ["Un bambino di 9 mesi può fare un solo pisolino?", "Ogni tanto sì. Di regola è presto: la maggior parte dei bambini è pronta a passare a un solo pisolino tra i 14 e i 18 mesi."],
          ["Perché il mio bambino di 9 mesi piange quando esco dalla stanza?", "Di solito è ansia da separazione, comune tra i 6 mesi e i 3 anni. Aiutano brevi separazioni di prova durante il giorno e un saluto tranquillo."],
          ["Cosa fare se il mio bambino di 9 mesi rifiuta il secondo pisolino?", "Anticipa la nanna e domani riproponi entrambi i pisolini."],
          ["A che ora deve andare a letto un bambino di 9 mesi?", `Tra le ${bed.replace("–", " e le ")} nella maggior parte dei giorni, a seconda di quando finisce il secondo pisolino. ${unofficial}`],
        ],
        sources: [
          nhsHelp("Dai 6 ai 12 mesi: alcuni bambini non hanno più bisogno di poppate notturne; i dentini o la fame possono svegliarli."),
          ["NHS (Regno Unito, in inglese)", "nhsSep", "Ansia da separazione", "Comune tra i 6 mesi e i 3 anni; cosa fare e quando chiedere aiuto."],
        ],
      },
    },
  };
};
