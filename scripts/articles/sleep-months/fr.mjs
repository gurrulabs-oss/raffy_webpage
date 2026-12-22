// French copy for the month sleep pages. Every visible string lives here; build.mjs owns data and markup.
// h: own(manifestId, label) internal link, ext(key, label) source link, ev(label)/pr(label) claim tags.

// French typography: non-breaking space before : ; ? ! » and after «, applied to every string (and function result).
const nbsp = (v) =>
  typeof v === "string" ? v.replace(/ (?=[:;?!»])/g, "\u00a0").replace(/« /g, "«\u00a0")
  : typeof v === "function" ? (...a) => nbsp(v(...a))
  : Array.isArray(v) ? v.map(nbsp)
  : v && typeof v === "object" ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, nbsp(x)]))
  : v;

export default (h) => {
  const PR = h.pr("pratique courante"), EV = h.ev("données probantes");
  const time = (m) => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, "0")}`;
  const dur = (m) => { const x = Math.floor(m / 60), r = m % 60; return !x ? `${r} min` : r ? `${x} h ${String(r).padStart(2, "0")}` : `${x} h`; };
  const durRange = (a, b) => (a % 60 || b % 60 ? `${dur(a)}–${dur(b)}` : `${a / 60}–${b / 60} h`);
  const helper = `Un doute ? L'${h.own("tool_nap_transition", "assistant de transition des siestes")} vous dit si c'est le moment.`;
  const unofficial = "C'est une estimation de Raffy : aucun organisme de santé ne publie d'heure de coucher.";
  const earlyH2 = "Réveils avant 6:00";
  const nhsHelp = (note) => ["NHS (Royaume-Uni, en anglais)", "nhs", "Aider votre bébé à dormir", note];

  return nbsp({
    fmt: { time, timeRange: (a, b) => `${time(a)}–${time(b)}`, dur, durRange, tick: (x) => `${x}:00` },
    updated: "22 déc. 2026",
    months: (n) => `${n} mois`,
    title: (n) => `Sommeil bébé ${n} mois : journée type, siestes et temps d'éveil | Raffy`,
    h1: (n) => `Sommeil bébé ${n} mois : <span class="hl">journée type, siestes et temps d'éveil</span>`,
    totalHours: "12–16 h",
    totalSpoken: "entre 12 et 16 heures par jour",
    answer: ({ n, total, naps: [lo, hi], win: [a, b], bed: [from, to] }) =>
      `À ${n} mois, un bébé dort <strong>${total}</strong>, siestes comprises. La plupart font <strong>${lo === hi ? lo : `${lo} ou ${hi}`} siestes</strong>, restent <strong>éveillés ${a % 60 || b % 60 ? `entre ${dur(a)} et ${dur(b)}` : `${a / 60} à ${b / 60} heures`}</strong> entre deux sommes et se couchent <strong>entre ${time(from)} et ${time(to)}</strong>.`,
    crumbs: { home: "Accueil", sleep: "Sommeil du bébé" },
    byline: { author: "L'équipe éditoriale de Raffy", read: (m) => `${m} min de lecture` },
    figs: { total: "Sommeil sur 24 h", naps: "Siestes par jour", awake: "Temps d'éveil", bed: "Heure du coucher" },
    tags: { ev: "données probantes", pr: "pratique courante", raffy: "estimation de Raffy" },
    navLabel: "Journée type par âge",
    allAges: "Tous les âges",
    tocTitle: "Sur cette page",
    tocSummary: (count) => `Sur cette page · ${count} sections`,
    toc: {
      figures: "Les chiffres et leurs sources", "sample-days": "Deux journées types", "next-nap": "La prochaine sieste",
      "four-or-three": "4 siestes ou 3 ?", cycles: "Ce qui change dans son sommeil", "three-to-two": "De 3 siestes à 2", solids: "Diversification et sommeil",
      "two-naps": "2 siestes, pour des mois", separation: "Il pleure quand vous partez", "short-naps": "Siestes courtes",
      "early-waking": "Réveils très matinaux", pediatrician: "Quand appeler le pédiatre", faq: "Questions fréquentes", sources: "Sources",
    },
    table: {
      h2: (n) => `Combien d'heures dort un bébé de ${n} mois ?`,
      p: (n) => `Un bébé de ${n} mois a besoin de 12 à 16 heures de sommeil au total, et c'est le seul chiffre qui repose sur des études. Les siestes et les temps d'éveil viennent des guides sur le sommeil : lisez-les comme une fourchette, pas comme un objectif.`,
      at: (n) => `À ${n} mois`, range: "Fourchette", from: "D'où vient le chiffre", see: "Voir les sources",
      total: "Sommeil sur 24 h, siestes comprises", naps: "Siestes par jour", awake: "Temps d'éveil", bed: "Heure du coucher",
      wakings: "Réveils nocturnes", normal: "Normaux", who: "OMS 2019", aasm: "AASM 2016",
      noBed: "Aucun organisme de santé ne publie d'heure de coucher",
    },
    daysH2: (n) => `Journée type à ${n} mois : deux exemples`,
    daysNote: `Raffy a construit ces journées à partir des fourchettes du tableau. Vous cherchez un autre âge ? Voyez les ${h.own("article_sleep_routine", "horaires de sommeil du bébé par âge, de 0 à 36 mois")}.`,
    days: {
      "6a": "Réveil tôt", "6b": "Réveil plus tard", "6c": "Un jour de siestes courtes", "4a": "Avec 4 siestes",
      "4b": "Avec 3 siestes", "9a": "Réveil tôt", "9b": "Réveil plus tard",
    },
    day: {
      sum: (total, night, naps) => `${total} de sommeil : ${night} la nuit et ${naps} de siestes`,
      wake: "Réveil", nap: (i) => `Sieste ${i}`, bed: "Endormi pour la nuit",
    },
    key: { nap: "Sieste", awake: "Éveil (avec sa durée)", night: "Nuit" },
    next: {
      h2: "À quelle heure est la prochaine sieste ?", age: "Âge", woke: "Réveil à", button: "Calculer celle de votre bébé →",
      example: (n, at) => `Exemple · ${n} mois, réveil à ${at}`,
      note: "C'est un point de départ, pas une règle. L'appli apprend à partir de ce que vous notez sur votre bébé et ajuste la fourchette.",
    },
    coach: {
      pill: "Coach sommeil", h2: "Le rythme de votre bébé, pas celui du tableau",
      li: ["Calcule la prochaine sieste à partir de ce que vous notez sur votre bébé", "Vous prévient environ 15 minutes avant", "Une chose à essayer chaque semaine, sans le laisser pleurer"],
      playLabel: "Disponible sur Google Play", playSmall: "Disponible sur", how: "Voir comment ça marche →",
      next: (range) => `Prochaine sieste <b>${range}</b>. On vous prévient 15 minutes avant.`,
      week: "Léo a dormi 14 h 05 par jour cette semaine, dans la norme pour son âge.", ask: "Une question sur son sommeil ?",
    },
    safety: {
      h2: "Quand appeler le pédiatre", intro: "Cette page est éducative et ne remplace pas votre pédiatre. Demandez conseil si votre bébé :",
      li: [
        "ronfle fort, fait des pauses respiratoires ou devient bleu en dormant (appelez les urgences, le 15 ou le 112, si sa respiration s'arrête plus de 20 secondes ou si sa peau devient pâle, bleutée ou grise) ;",
        "est beaucoup plus somnolent que d'habitude ou difficile à réveiller, surtout avec de la fièvre ;",
        "dort bien moins que la fourchette de son âge et est irritable tous les jours ;",
        "ou si vous êtes si épuisé que vous craignez de vous endormir avec lui dans les bras.",
      ],
      after: `Pour un sommeil sûr : sur le dos, sur une surface ferme et plane, dans son propre lit, sans aucun objet, coussin ni couverture. Sources : ${h.ext("apnea", "AAP sur les signes d'apnée du sommeil")} et ${h.ext("aapSleep", "AAP sur l'endormissement du bébé")}.`,
    },
    faqH2: "Questions fréquentes",
    sources: {
      h2: "Sources", checked: "Sources consultées le 22 décembre 2026. Cet article est éducatif, pas un avis médical.", policy: "Politique éditoriale",
      hbOrg: "Pratique courante · Huckleberry", hbNote: "Des guides sur le sommeil, pas des études.",
      hb: {
        hbNaps: "Siestes par âge", hbWin: "Temps d'éveil par âge", hb43: "De 4 siestes à 3", hb32: "De 3 siestes à 2",
        hb21: "De 2 siestes à 1", hbShort: "Siestes trop courtes", hbEarly: "Réveils trop matinaux",
      },
    },
    relatedH2: "À lire aussi",
    cards: {
      routine: { tag: "Horaires", h3: "Horaires de sommeil du bébé par âge (2026)", p: "Heures, siestes et coucher mois par mois, de 0 à 36 mois." },
      m6: { tag: "6 mois", h3: "Sommeil bébé 6 mois : journée type", p: "3 siestes, 2 à 3 heures d'éveil et ce qui change quand la diversification commence." },
      m9: { tag: "9 mois", h3: "Sommeil bébé 9 mois : journée type", p: "2 siestes, des temps d'éveil de 2 heures et demie à 3 heures et demie et l'angoisse de la séparation." },
      evidence: { tag: "Science du sommeil", h3: "Comment est prédite la prochaine sieste", p: "Ce que les études montrent sur le sommeil du bébé et ce qui n'est que pratique courante." },
      menu6: { tag: "Alimentation · 6 mois", h3: "Menu de la semaine pour un bébé de 6 mois", p: "Sept jours de premiers aliments, avec les quantités." },
      menu9: { tag: "Alimentation · 9 mois", h3: "Menu de la semaine pour un bébé de 9 mois", p: "Sept jours de repas, avec les quantités." },
    },
    cta: {
      h2: "Un meilleur sommeil pour votre bébé, <em>même quand les siestes changent</em>",
      p: "Le coach de Raffy suit le rythme de votre bébé : il calcule chaque sieste à partir de ce que vous notez et vous dit ce qui est normal à son âge.",
    },

    ages: {
      4: {
        description: "Sommeil bébé 4 mois : 3 ou 4 siestes, 1 h 30 à 2 h 30 d'éveil, deux journées types, siestes courtes et réveils très matinaux.",
        coverAlt: "La girafe Raffy s'étire sur un nuage à l'aube, avec la lune et le soleil dans le ciel",
        night: `${h.ext("nhs", "NHS")} : de 3 à 6 mois, les bébés ont besoin de moins de tétées ; certains dorment 5 à 8 heures d'affilée, pas tous`,
        daysIntro: "Les deux journées commencent à 7:00 et finissent à 19:30. Avec 4 siestes, votre bébé reste éveillé 2 heures au maximum ; avec 3, jusqu'à 2 heures et demie. À 4 mois, les deux sont courantes.",
        next: { p: (at, range) => `À 4 mois, environ 2 heures après le réveil. Si votre bébé s'est réveillé à ${at}, la sieste suivante tombe en général vers ${range}.` },
        transition: {
          h2: "4 siestes ou 3 ? À 4 mois, les deux conviennent",
          p: `La plupart des bébés passent de 4 siestes à 3 entre 4 et 6 mois ${PR}. Choisissez la journée type selon comment ça se passe.`,
          pair: [
            { h3: "Gardez la journée à 4 siestes si…", li: ["après avoir essayé 3 siestes, votre bébé est plus grognon ou se réveille davantage la nuit (revenez à 4) ;", "il n'est pas à l'aise éveillé plus de 2 heures environ."] },
            { h3: "Essayez la journée à 3 siestes si, depuis plusieurs jours…", li: ["il n'arrive plus à s'endormir après 2 heures d'éveil, comme avant ;", "la quatrième sieste empiète sur la nuit."] },
          ],
          help: helper,
        },
        cycles: {
          h2: "Ce qui change dans le sommeil à 4 mois",
          p: "Vers cet âge, les cycles de sommeil commencent à devenir réguliers.",
          stat: { n: "≈ 4", unit: "mois", p: `Jusqu'à cet âge environ, les bébés n'ont pas de cycles de sommeil réguliers, selon l'${h.ext("aapSleep", "Académie américaine de pédiatrie")}. Le vôtre peut y arriver un peu plus tôt ou plus tard.` },
          after: `Certains bébés se réveillent plus souvent parce qu'ils commencent à se réveiller complètement entre deux cycles ; beaucoup de gens appellent cela la <a href="regression-sommeil-4-mois.html">régression du sommeil à 4 mois</a>. ${PR}`,
        },
        short: {
          h2: "Siestes courtes à 4 mois : rien à corriger",
          p: `Entre 3 et 6 mois, les siestes courtes font souvent simplement partie du développement ${PR}.`,
        },
        early: {
          h2: earlyH2,
          p: `À 4 mois, pensez d'abord à la faim : il est normal qu'il ait encore besoin d'une tétée de nuit (${h.ext("nhs", "NHS")}). Si ce n'est pas ça, regardez la lumière et l'heure du coucher ${PR} :`,
          li: ["<strong>Faim :</strong> nourrissez-le sans trop le stimuler et recouchez-le.", "<strong>Lumière :</strong> gardez la chambre dans le noir jusqu'à l'heure du lever.", "<strong>Coucher :</strong> trop tôt comme trop tard, cela peut avancer le réveil."],
        },
        faq: (bed) => [
          ["Combien de siestes fait un bébé de 4 mois, 3 ou 4 ?", "Les deux sont courants. La plupart des bébés passent de 4 siestes à 3 entre 4 et 6 mois."],
          ["Quel est le temps d'éveil d'un bébé de 4 mois ?", "Environ 1 heure et demie à 2 heures et demie. Dans nos journées types, le premier temps d'éveil est le plus court et le dernier le plus long."],
          ["Est-il normal qu'un bébé de 4 mois se réveille plus la nuit ?", "Cela peut arriver. Les cycles de sommeil commencent à devenir réguliers à cet âge et certains bébés se réveillent davantage parce qu'ils se réveillent complètement entre deux cycles. Si cela vous inquiète ou s'il mange moins, parlez-en à votre pédiatre."],
          ["Un bébé de 4 mois a-t-il encore besoin de tétées de nuit ?", "C'est normal si c'est le cas. Entre 3 et 6 mois, il en a progressivement moins besoin, et certains dorment 5 à 8 heures d'affilée, mais pas tous. Parlez à votre pédiatre avant de supprimer des tétées."],
          ["À quelle heure coucher un bébé de 4 mois ?", `Entre ${bed.replace("–", " et ")} la plupart des jours, selon l'heure à laquelle se termine la dernière sieste. ${unofficial}`],
        ],
        sources: [nhsHelp("De 3 à 6 mois : moins de tétées de nuit ; certains bébés dorment 5 à 8 heures ou plus, pas tous.")],
      },
      6: {
        description: "Sommeil bébé 6 mois : 3 siestes, 2 à 3 heures d'éveil, journées types avec horaires, début de la diversification, siestes courtes et réveils matinaux.",
        coverAlt: "La girafe Raffy, les yeux fermés, serre une étoile lumineuse parmi des étoiles suspendues dans la nuit",
        night: `${h.ext("aapSleep", "AAP")} : à 6 mois, se réveiller puis se rendormir est normal`,
        daysIntro: "Avec 3 siestes, un bébé qui se réveille à 6:30 s'endort en général pour la nuit vers 19:45 ; après un réveil à 7:45, vers 20:30. Regardez le temps d'éveil, pas l'horloge.",
        next: { p: (at, range) => `À 6 mois, environ 2 heures et demie après le réveil. Si votre bébé s'est réveillé à ${at}, la sieste suivante tombe en général vers ${range}.` },
        transition: {
          h2: "De 3 siestes à 2 : à 6 mois, c'est en général tôt",
          p: `La plupart des bébés ont abandonné la troisième sieste à 8 ou 9 mois ${PR}. À 6 et 7 mois, beaucoup commencent à la refuser ; souvent, ils ont juste besoin de rester éveillés un peu plus longtemps avant. À 6 mois, une journée à 2 siestes est une exception, pas la transition.`,
          pair: [
            { h3: "Restez à 3 siestes si…", li: ["avec 2 siestes, il faudrait tenir environ 3 à 3,5 h d'éveil à chaque fois, et votre bébé n'y arrive pas encore ;", "il ne saute une sieste qu'un jour de temps en temps (proposez-en 3 à nouveau le lendemain)."] },
            { h3: "Le changement approche si, depuis plusieurs jours…", li: ["il refuse ou saute la troisième sieste ;", "les siestes sont plus courtes que d'habitude ;", "il se réveille tôt ou reste longtemps éveillé la nuit."] },
          ],
          help: helper,
        },
        solids: {
          h2: "La diversification aidera-t-elle votre bébé à dormir plus longtemps ?",
          p: "Un peu seulement. La diversification commence vers 6 mois, mais ce n'est pas une solution pour les nuits.",
          stat: { n: "≈ 17", unit: "minutes de plus par nuit", p: `Dans un essai clinique auprès de 1 303 bébés, ceux qui ont commencé les aliments solides à 3 mois dormaient environ 17 minutes de plus par nuit à 6 mois que ceux qui avaient attendu, et se réveillaient 1,7 fois au lieu de 2. ${EV} ${h.ext("perkin", "Perkin 2018")}` },
          after: `La différence est faible et ne justifie pas de commencer plus tôt : l'${h.ext("aapSolids", "AAP")} conseille le lait maternel seul jusqu'à environ 6 mois. Si vous vous lancez, voici notre ${h.own("article_solids_guide", "guide pour commencer la diversification")} et un ${h.own("article_weekly_menu_6_months", "menu de la semaine pour 6 mois")}.`,
        },
        short: {
          h2: "Si les siestes sont courtes",
          p: `Jusqu'à 6 mois, les siestes courtes font souvent simplement partie du développement. Si à partir de maintenant presque toutes le sont, raccourcissez le temps d'éveil suivant ou avancez le coucher ${PR}.`,
          after: "Et quand votre bébé se réveille au milieu d'une sieste, attendez une minute avant d'entrer : il se rendort parfois. S'il pleure, allez le voir.",
        },
        early: {
          h2: earlyH2,
          p: `La plupart des bébés se réveillent entre 6:00 et 7:00. Si le vôtre se lève plus tôt plusieurs jours de suite, vérifiez ces quatre points, un à la fois ${PR} :`,
          li: ["<strong>Lumière :</strong> gardez la chambre dans le noir jusqu'à l'heure du lever.", "<strong>Coucher :</strong> trop tôt comme trop tard, cela peut avancer le réveil.", "<strong>Siestes :</strong> trop peu ou trop de sommeil le jour compte aussi ; comparez avec les journées types.", "<strong>Faim :</strong> à cet âge, ça peut encore être la cause."],
        },
        faq: (bed) => [
          ["Combien de siestes doit faire un bébé de 6 mois ?", "En général 3 : une le matin, une vers midi et une troisième, plus courte, l'après-midi. Dans nos journées types, elles totalisent environ 3 heures et quart."],
          ["Un bébé de 6 mois peut-il ne faire que 2 siestes ?", "De temps en temps, oui. En règle générale, c'est tôt : la plupart des bébés ont abandonné la troisième sieste à 8 ou 9 mois, même si beaucoup commencent à la refuser à 6 ou 7 mois. Si votre bébé la saute, avancez le coucher."],
          ["Un bébé de 6 mois doit-il faire ses nuits ?", "Beaucoup ne les font pas. Dans une étude auprès de 388 bébés, 28 % à 57 % ne dormaient pas 6 à 8 heures d'affilée à 6 et 12 mois, et cela n'était pas lié à un moins bon développement."],
          ["La diversification aide-t-elle les bébés à mieux dormir ?", "Un peu seulement. Dans un essai clinique, les bébés qui ont commencé les aliments solides à 3 mois dormaient environ 17 minutes de plus par nuit à 6 mois. Ce n'est pas une raison pour commencer plus tôt."],
          ["À quelle heure coucher un bébé de 6 mois ?", `Entre ${bed.replace("–", " et ")} la plupart des jours, selon l'heure à laquelle se termine la dernière sieste. ${unofficial}`],
        ],
        sources: [
          ["JAMA Pediatrics", "perkin", "Perkin et al. 2018 : introduction précoce des aliments solides et sommeil du nourrisson", "Essai auprès de 1 303 bébés : 16,6 minutes de sommeil en plus par nuit à 6 mois et 1,74 réveil au lieu de 2,01."],
          ["AAP · HealthyChildren.org", "aapSolids", "Commencer les aliments solides", "Lait maternel seul pendant environ 6 mois, puis avec d'autres aliments."],
        ],
      },
      9: {
        description: "Sommeil bébé 9 mois : 2 siestes, 2 h 30 à 3 h 30 d'éveil, deux journées types, angoisse de la séparation, siestes courtes et réveils matinaux.",
        coverAlt: "La girafe Raffy jette un œil entre des rideaux, avec une nuit éclairée par la lune derrière elle",
        night: `${h.ext("nhs", "NHS")} : de 6 à 12 mois, certains n'ont plus besoin de tétées de nuit ; les dents ou la faim peuvent les réveiller`,
        daysIntro: "Avec 2 siestes, un bébé qui se réveille à 6:15 s'endort en général pour la nuit vers 19:00 ; après un réveil à 7:45, vers 20:00. Le temps d'éveil le plus long est le dernier de la journée.",
        next: {
          p: (at, range) => `À 9 mois, environ 3 heures et 20 minutes après le réveil. Si votre bébé s'est réveillé à ${at}, la sieste suivante tombe en général vers ${range}.`,
          note: (max) => `À cet âge, le calculateur va jusqu'à ${max} d'éveil, un peu plus que le tableau : les guides publiés ne disent pas tous la même chose.`,
        },
        transition: {
          h2: "2 siestes, pour des mois encore : n'en supprimez pas une maintenant",
          p: `Refuser la deuxième sieste un jour ne veut pas dire que votre bébé n'en a plus besoin. À 9 mois, la plupart en ont encore besoin de deux ${PR}.`,
          stat: { n: "14–18", unit: "mois", p: `C'est l'âge auquel la plupart des enfants sont prêts à passer de 2 siestes à 1. ${PR}` },
          pair: [
            { h3: "Si la deuxième sieste n'a pas lieu aujourd'hui…", li: ["avancez le coucher ;", "proposez à nouveau les deux siestes demain."] },
            { h3: "Plus tard, vous saurez que c'est le moment parce que…", li: ["il refuse ou saute des siestes, surtout la deuxième ;", "les siestes raccourcissent ;", "il se réveille tôt ou reste éveillé par moments la nuit."] },
          ],
        },
        separation: {
          h2: "Il pleure quand vous quittez la chambre",
          p: `C'est en général l'angoisse de la séparation, fréquente entre 6 mois et 3 ans (${h.ext("nhsSep", "NHS")}).`,
          li: ["<strong>En journée :</strong> jouez à « coucou » et entraînez-vous à de très courtes séparations, un peu plus longues à chaque fois.", "<strong>Au coucher :</strong> dites-lui au revoir avec calme et tendresse.", "<strong>Si votre bébé pleure :</strong> allez le voir. Inutile de le laisser pleurer."],
          after: "Le NHS suggère aussi de lui laisser quelque chose qui porte votre odeur. Ne le faites qu'en journée, avec quelqu'un qui surveille : rien ne doit traîner dans le lit. Si votre bébé est très angoissé, parlez-en à votre pédiatre. Beaucoup de parents appellent cette période la <a href=\"regression-sommeil-8-mois.html\">régression du sommeil à 8 mois</a>.",
        },
        short: {
          h2: "Siestes courtes à 9 mois",
          p: `Après 6 mois, si presque toutes les siestes sont courtes, il y a en général une raison. Regardez d'abord depuis combien de temps votre bébé était éveillé ${PR} :`,
          li: ["<strong>Moins de 2 h 30 :</strong> il n'avait peut-être pas encore assez sommeil. Attendez un peu plus.", "<strong>Plus de 3 h 30 :</strong> il est peut-être trop fatigué, ce qui raccourcit aussi les siestes. Couchez-le plus tôt."],
        },
        early: {
          h2: earlyH2,
          p: `Avec 2 siestes, regardez d'abord la répartition de la journée, puis la chambre ${PR} :`,
          li: ["<strong>Siestes :</strong> trop peu ou trop de sommeil le jour compte ; dans nos exemples, elles totalisent environ 3 heures.", "<strong>Coucher :</strong> trop tôt comme trop tard, cela peut avancer le réveil.", "<strong>Lumière :</strong> gardez la chambre dans le noir jusqu'à l'heure du lever."],
        },
        faq: (bed) => [
          ["Combien de siestes fait un bébé de 9 mois ?", "En général 2 : une le matin et une l'après-midi. Dans nos journées types, elles totalisent environ 3 heures."],
          ["Un bébé de 9 mois peut-il ne faire qu'une sieste ?", "De temps en temps, oui. En règle générale, c'est tôt : la plupart des enfants sont prêts à passer à une seule sieste entre 14 et 18 mois."],
          ["Pourquoi mon bébé de 9 mois pleure-t-il quand je quitte la chambre ?", "C'est en général l'angoisse de la séparation, fréquente entre 6 mois et 3 ans. De courtes séparations en journée et un au revoir calme aident."],
          ["Que faire si mon bébé de 9 mois refuse la deuxième sieste ?", "Avancez le coucher et proposez à nouveau les deux siestes demain."],
          ["À quelle heure coucher un bébé de 9 mois ?", `Entre ${bed.replace("–", " et ")} la plupart des jours, selon l'heure à laquelle se termine la deuxième sieste. ${unofficial}`],
        ],
        sources: [
          nhsHelp("De 6 à 12 mois : certains bébés n'ont plus besoin de tétées de nuit ; les dents ou la faim peuvent les réveiller."),
          ["NHS (Royaume-Uni, en anglais)", "nhsSep", "Angoisse de la séparation", "Fréquente entre 6 mois et 3 ans ; que faire et quand demander de l'aide."],
        ],
      },
    },
  });
};
