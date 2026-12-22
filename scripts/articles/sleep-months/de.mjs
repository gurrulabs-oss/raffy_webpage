// German copy for the month sleep pages. Every visible string lives here; build.mjs owns data and markup.
// h: own(manifestId, label) internal link, ext(key, label) source link, ev(label)/pr(label) claim tags.
export default (h) => {
  const PR = h.pr("gängige Praxis"), EV = h.ev("belegt");
  const time = (m) => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, "0")}`;
  const dur = (m) => { const x = Math.floor(m / 60), r = m % 60; return !x ? `${r} Min.` : r ? `${x} Std. ${String(r).padStart(2, "0")}` : `${x} Std.`; };
  // ½ keeps the range inside the figure card.
  const half = (m) => `${Math.floor(m / 60)}${m % 60 ? "½" : ""}`;
  const durRange = (a, b) => `${half(a)}–${half(b)} Std.`;
  const helper = `Unsicher? Der ${h.own("tool_nap_transition", "Helfer für die Nickerchen-Umstellung")} sagt dir, ob es so weit ist.`;
  const unofficial = "Das ist eine Raffy-Schätzung: Keine Gesundheitsorganisation veröffentlicht eine Schlafenszeit.";
  const earlyH2 = "Frühes Aufwachen vor 6:00";
  const nhsHelp = (note) => ["NHS (Großbritannien, englisch)", "nhs", "Deinem Baby beim Schlafen helfen", note];

  return {
    fmt: { time, timeRange: (a, b) => `${time(a)}–${time(b)}`, dur, durRange, tick: (x) => `${x}:00` },
    updated: "22. Dezember 2026",
    months: (n) => `${n} Monate`,
    title: (n) => `Schlafplan Baby ${n} Monate: Nickerchen und Wachphasen | Raffy`,
    h1: (n) => `Schlafplan Baby ${n} Monate: <span class="hl">Nickerchen und Wachphasen</span>`,
    totalHours: "12–16 Std.",
    totalSpoken: "12 bis 16 Stunden am Tag",
    answer: ({ n, total, naps: [lo, hi], win: [a, b], bed: [from, to] }) =>
      `Ein Baby mit ${n} Monaten schläft <strong>${total}</strong>, Nickerchen eingerechnet. Die meisten machen <strong>${lo === hi ? lo : `${lo} oder ${hi}`} Nickerchen</strong>, bleiben <strong>${a % 60 || b % 60 ? `zwischen ${dur(a)} und ${dur(b)}` : `${a / 60} bis ${b / 60} Stunden`} wach</strong> zwischen den Schlafphasen und gehen <strong>zwischen ${time(from)} und ${time(to)} Uhr</strong> ins Bett.`,
    crumbs: { home: "Startseite", sleep: "Babyschlaf" },
    byline: { author: "Raffy-Redaktion", read: (m) => `${m} Min. Lesezeit` },
    figs: { total: "Schlaf in 24 Std.", naps: "Nickerchen am Tag", awake: "Wachphase", bed: "Schlafenszeit" },
    tags: { ev: "belegt", pr: "gängige Praxis", raffy: "Raffy-Schätzung" },
    navLabel: "Schlafplan nach Alter",
    allAges: "Alle Altersstufen",
    tocTitle: "Auf dieser Seite",
    tocSummary: (count) => `Auf dieser Seite · ${count} Abschnitte`,
    toc: {
      figures: "Die Zahlen und ihre Quellen", "sample-days": "Zwei Beispieltage", "next-nap": "Das nächste Nickerchen",
      "four-or-three": "4 Nickerchen oder 3?", cycles: "Was sich am Schlaf ändert", "three-to-two": "Von 3 Nickerchen auf 2", solids: "Beikost und Schlaf",
      "two-naps": "2 Nickerchen, noch monatelang", separation: "Weinen, wenn du gehst", "short-naps": "Kurze Nickerchen",
      "early-waking": "Sehr frühes Aufwachen", pediatrician: "Wann du die Kinderarztpraxis anrufst", faq: "Häufige Fragen", sources: "Quellen",
    },
    table: {
      h2: (n) => `Wie viel Schlaf braucht ein Baby mit ${n} Monaten?`,
      p: (n) => `Ein Baby mit ${n} Monaten braucht insgesamt 12 bis 16 Stunden Schlaf, und nur diese Zahl ist durch Forschung belegt. Nickerchen und Wachphasen stammen aus Schlafratgebern: Lies sie als Spanne, nicht als Ziel.`,
      at: (n) => `Mit ${n} Monaten`, range: "Spanne", from: "Woher die Zahl stammt", see: "Zu den Quellen",
      total: "Schlaf in 24 Std., Nickerchen eingerechnet", naps: "Nickerchen am Tag", awake: "Wachphase", bed: "Schlafenszeit",
      wakings: "Nächtliches Aufwachen", normal: "Normal", who: "WHO 2019", aasm: "AASM 2016",
      noBed: "Keine Gesundheitsorganisation veröffentlicht eine Schlafenszeit",
    },
    daysH2: (n) => `Schlafplan mit ${n} Monaten: zwei Beispieltage`,
    daysNote: `Raffy hat diese Tage aus den Spannen der Tabelle zusammengestellt. Du suchst ein anderes Alter? Dann lies die ${h.own("article_sleep_routine", "Schlafroutine für Babys nach Alter, 0 bis 36 Monate")}.`,
    days: {
      "6a": "Früher Start", "6b": "Späterer Start", "6c": "Ein Tag mit kurzen Nickerchen", "4a": "Mit 4 Nickerchen",
      "4b": "Mit 3 Nickerchen", "9a": "Früher Start", "9b": "Späterer Start",
    },
    day: {
      sum: (total, night, naps) => `${total} Schlaf: ${night} nachts und ${naps} Nickerchen`,
      wake: "Aufwachen", nap: (i) => `Nickerchen ${i}`, bed: "Nachtschlaf",
    },
    key: { nap: "Nickerchen", awake: "Wach (mit Dauer)", night: "Nacht" },
    next: {
      h2: "Wann ist das nächste Nickerchen?", age: "Alter", woke: "Aufgewacht um", button: "Für dein Baby berechnen →",
      example: (n, at) => `Beispiel · ${n} Monate, wach seit ${at}`,
      note: "Das ist ein Ausgangspunkt, keine Regel. Die App lernt aus den Einträgen deines Babys und passt den Zeitraum an.",
    },
    coach: {
      pill: "Schlafcoach", h2: "Der Rhythmus deines Babys, nicht der der Tabelle",
      li: ["Berechnet das nächste Nickerchen aus den Einträgen deines Babys", "Erinnert dich etwa 15 Minuten vorher", "Jede Woche eine Sache zum Ausprobieren, ohne Schreienlassen"],
      playLabel: "Jetzt bei Google Play", playSmall: "Jetzt bei", how: "So funktioniert es →",
      next: (range) => `Nächstes Nickerchen <b>${range}</b>. Wir erinnern dich 15 Minuten vorher.`,
      week: "Leo hat diese Woche 14 Std. 5 Min. am Tag geschlafen, im normalen Bereich für sein Alter.", ask: "Fragen zu seinem Schlaf?",
    },
    safety: {
      h2: "Wann du die Kinderarztpraxis anrufen solltest", intro: "Diese Seite dient der Information und ersetzt nicht den Besuch in der Kinderarztpraxis. Such ärztlichen Rat, wenn dein Baby:",
      li: [
        "laut schnarcht, im Schlaf Atempausen macht oder blau anläuft (wähle den Notruf 112, wenn die Atmung länger als 20 Sekunden aussetzt oder die Haut blass, blau oder grau wird);",
        "viel schläfriger ist als sonst oder sich schwer wecken lässt, vor allem bei Fieber;",
        "deutlich weniger schläft als in der Spanne für sein Alter und jeden Tag quengelig ist;",
        "oder wenn du so erschöpft bist, dass du fürchtest, mit ihm auf dem Arm einzuschlafen.",
      ],
      after: `Für sicheren Schlaf: auf dem Rücken, auf einer festen, ebenen Fläche im eigenen Babybett, ohne lose Gegenstände darin. Quellen: ${h.ext("apnea", "AAP zu Anzeichen von Schlafapnoe (englisch)")} und ${h.ext("aapSleep", "AAP: Wie dein Baby einschläft (englisch)")}.`,
    },
    faqH2: "Häufige Fragen",
    sources: {
      h2: "Quellen", checked: "Quellen gelesen am 22. Dezember 2026. Dieser Artikel dient der Information und ist keine medizinische Beratung.", policy: "Redaktionelle Richtlinien",
      hbOrg: "Gängige Praxis · Huckleberry", hbNote: "Schlafratgeber, keine Studien.",
      hb: {
        hbNaps: "Nickerchen nach Alter", hbWin: "Wachphasen nach Alter", hb43: "Von 4 auf 3 Nickerchen", hb32: "Von 3 auf 2 Nickerchen",
        hb21: "Von 2 auf 1 Nickerchen", hbShort: "Zu kurze Nickerchen", hbEarly: "Frühes Aufwachen",
      },
    },
    relatedH2: "Weiterlesen",
    cards: {
      routine: { tag: "Schlafzeiten", h3: "Schlafroutine für Babys nach Alter (2026)", p: "Stunden, Nickerchen und Schlafenszeit Monat für Monat, von 0 bis 36 Monaten." },
      m6: { tag: "6 Monate", h3: "Schlafplan Baby 6 Monate", p: "3 Nickerchen, Wachphasen von 2 bis 3 Stunden und was sich mit dem Beikoststart ändert." },
      m9: { tag: "9 Monate", h3: "Schlafplan Baby 9 Monate", p: "2 Nickerchen, Wachphasen von zweieinhalb bis dreieinhalb Stunden und Trennungsangst." },
      evidence: { tag: "Belege", h3: "Wie das nächste Nickerchen berechnet wird", p: "Was die Forschung über Babyschlaf zeigt und was nur gängige Praxis ist." },
      menu6: { tag: "Essen · 6 Monate", h3: "Beikostplan für ein Baby mit 6 Monaten", p: "Sieben Tage erste Beikost, mit Mengen." },
      menu9: { tag: "Essen · 9 Monate", h3: "Beikostplan für ein Baby mit 9 Monaten", p: "Sieben Tage Mahlzeiten, mit Mengen." },
    },
    cta: {
      h2: "Besserer Schlaf für dein Baby, <em>auch wenn sich die Nickerchen ändern</em>",
      p: "Raffys Coach folgt dem Rhythmus deines Babys: Er berechnet jedes Nickerchen aus den eigenen Einträgen und sagt dir, was in seinem Alter normal ist.",
    },

    ages: {
      4: {
        description: "Schlafplan Baby 4 Monate: 3 oder 4 Nickerchen, 1 Std. 30 bis 2 Std. 30 wach, zwei Beispieltage, kurze Nickerchen und frühes Aufwachen.",
        coverAlt: "Die Giraffe Raffy streckt sich im Morgengrauen auf einer Wolke, mit Mond und Sonne am Himmel",
        night: `${h.ext("nhs", "NHS")}: Mit 3 bis 6 Monaten brauchen Babys weniger Mahlzeiten; manche schlafen 5 bis 8 Stunden am Stück, nicht alle`,
        daysIntro: "Beide Tage beginnen um 7:00 und enden um 19:30. Mit 4 Nickerchen bleibt dein Baby höchstens 2 Stunden wach, mit 3 bis zu zweieinhalb Stunden. Mit 4 Monaten ist beides üblich.",
        next: { p: (at, range) => `Mit 4 Monaten etwa 2 Stunden nach dem Aufwachen. Ist dein Baby um ${at} aufgewacht, steht das nächste Nickerchen meist gegen ${range} an.` },
        transition: {
          h2: "4 Nickerchen oder 3? Mit 4 Monaten geht beides",
          p: `Die meisten Babys wechseln zwischen 4 und 6 Monaten von 4 Nickerchen auf 3 ${PR}. Nimm den Beispieltag, der dazu passt, wie es gerade läuft.`,
          pair: [
            { h3: "Bleib beim Tag mit 4 Nickerchen, wenn…", li: ["dein Baby nach dem Versuch mit 3 Nickerchen quengeliger ist oder nachts öfter aufwacht (zurück auf 4);", "es sich nicht wohlfühlt, wenn es länger als etwa 2 Stunden wach ist."] },
            { h3: "Probier den Tag mit 3 Nickerchen, wenn über mehrere Tage…", li: ["es nach 2 Stunden Wachzeit nicht mehr wie früher einschlafen kann;", "das vierte Nickerchen in die Nacht hineinläuft."] },
          ],
          help: helper,
        },
        cycles: {
          h2: "Was sich mit 4 Monaten am Schlaf ändert",
          p: "Etwa in diesem Alter werden die Schlafzyklen langsam regelmäßig.",
          stat: { n: "≈ 4", unit: "Monate", p: `Bis etwa zu diesem Alter haben Babys keine regelmäßigen Schlafzyklen, so die ${h.ext("aapSleep", "American Academy of Pediatrics")}. Deines ist vielleicht etwas früher oder später dran.` },
          after: `Manche Babys wachen häufiger auf, weil sie anfangen, zwischen den Zyklen ganz wach zu werden; viele nennen das <a href="schlafregression-4-monate.html">Schlafregression mit 4 Monaten</a>. ${PR}`,
        },
        short: {
          h2: "Kurze Nickerchen mit 4 Monaten: Da gibt es nichts zu reparieren",
          p: `Zwischen 3 und 6 Monaten gehören kurze Nickerchen oft einfach zur Entwicklung ${PR}.`,
        },
        early: {
          h2: earlyH2,
          p: `Mit 4 Monaten denk zuerst an Hunger: Es ist normal, dass nachts noch eine Mahlzeit nötig ist (${h.ext("nhs", "NHS")}). Wenn es das nicht ist, prüf Licht und Schlafenszeit ${PR}:`,
          li: ["<strong>Hunger:</strong> Füttere ohne viel Anregung und leg dein Baby wieder hin.", "<strong>Licht:</strong> Lass das Zimmer bis zur Aufstehzeit dunkel.", "<strong>Schlafenszeit:</strong> Sowohl zu früh als auch zu spät kann den Morgen vorziehen."],
        },
        faq: (bed) => [
          ["Wie viele Nickerchen macht ein Baby mit 4 Monaten, 3 oder 4?", "Beides ist üblich. Die meisten Babys wechseln zwischen 4 und 6 Monaten von 4 Nickerchen auf 3."],
          ["Wie lang ist die Wachphase mit 4 Monaten?", "Etwa anderthalb bis zweieinhalb Stunden. In unseren Beispieltagen ist die erste Wachphase die kürzeste und die letzte die längste."],
          ["Ist es normal, dass ein Baby mit 4 Monaten nachts öfter aufwacht?", "Das kann vorkommen. In diesem Alter werden die Schlafzyklen langsam regelmäßig, und manche Babys wachen häufiger auf, weil sie zwischen den Zyklen ganz wach werden. Wenn dich das sorgt oder dein Baby schlechter trinkt, sprich mit der Kinderarztpraxis."],
          ["Braucht ein Baby mit 4 Monaten nachts noch Mahlzeiten?", "Das ist normal. Zwischen 3 und 6 Monaten braucht es nach und nach weniger, und manche schlafen 5 bis 8 Stunden am Stück, aber nicht alle. Sprich mit der Kinderarztpraxis, bevor du Mahlzeiten streichst."],
          ["Wann sollte ein Baby mit 4 Monaten ins Bett?", `An den meisten Tagen zwischen ${bed.replace("–", " und ")} Uhr, je nachdem, wann das letzte Nickerchen endet. ${unofficial}`],
        ],
        sources: [nhsHelp("3 bis 6 Monate: weniger Mahlzeiten in der Nacht; manche Babys schlafen 5 bis 8 Stunden oder länger, nicht alle.")],
      },
      6: {
        description: "Schlafplan Baby 6 Monate: 3 Nickerchen, 2 bis 3 Stunden wach, Beispieltage mit Uhrzeiten, Beikoststart, kurze Nickerchen und frühes Aufwachen.",
        coverAlt: "Die Giraffe Raffy umarmt mit geschlossenen Augen einen leuchtenden Stern zwischen hängenden Sternen in der Nacht",
        night: `${h.ext("aapSleep", "AAP")}: Aufwachen und wieder Einschlafen ist mit 6 Monaten normal`,
        daysIntro: "Mit 3 Nickerchen schläft ein Baby, das um 6:30 aufwacht, meist gegen 19:45 für die Nacht ein; nach einem Start um 7:45 gegen 20:30. Achte auf die Wachzeit, nicht auf die Uhr.",
        next: { p: (at, range) => `Mit 6 Monaten etwa zweieinhalb Stunden nach dem Aufwachen. Ist dein Baby um ${at} aufgewacht, steht das nächste Nickerchen meist gegen ${range} an.` },
        transition: {
          h2: "Von 3 Nickerchen auf 2: Mit 6 Monaten ist es meist früh",
          p: `Die meisten Babys haben das dritte Nickerchen mit 8 bis 9 Monaten abgelegt ${PR}. Mit 6 und 7 Monaten fangen viele an, sich dagegen zu wehren; oft müssen sie vorher nur etwas länger wach bleiben. Mit 6 Monaten ist ein Tag mit 2 Nickerchen die Ausnahme, nicht die Umstellung.`,
          pair: [
            { h3: "Bleib bei 3 Nickerchen, wenn…", li: ["2 Nickerchen jeweils etwa 3 bis 3,5 Std. Wachzeit bedeuten würden und dein Baby das noch nicht schafft;", "es nur an einzelnen Tagen ein Nickerchen auslässt (biete am nächsten Tag wieder 3 an)."] },
            { h3: "Der Wechsel rückt näher, wenn über mehrere Tage…", li: ["es sich gegen das dritte Nickerchen wehrt oder es auslässt;", "die Nickerchen kürzer sind als sonst;", "es früh aufwacht oder nachts lange wach ist."] },
          ],
          help: helper,
        },
        solids: {
          h2: "Schläft dein Baby mit Beikost länger?",
          p: "Nur ein wenig. Die Beikost beginnt mit etwa 6 Monaten, ist aber keine Lösung für die Nächte.",
          stat: { n: "≈ 17", unit: "Minuten mehr pro Nacht", p: `In einer klinischen Studie mit 1.303 Babys schliefen die, die mit 3 Monaten mit fester Nahrung begannen, mit 6 Monaten etwa 17 Minuten länger pro Nacht als die, die gewartet hatten, und wachten 1,7-mal statt 2-mal auf. ${EV} ${h.ext("perkin", "Perkin 2018")}` },
          after: `Der Unterschied ist klein und kein Grund, früher anzufangen: Die ${h.ext("aapSolids", "AAP")} rät bis etwa 6 Monate nur zu Muttermilch. Wenn ihr gerade startet, helfen unser ${h.own("article_solids_guide", "Ratgeber zum Beikoststart")} und ein ${h.own("article_weekly_menu_6_months", "Beikostplan für 6 Monate")}.`,
        },
        short: {
          h2: "Wenn die Nickerchen kurz sind",
          p: `Bis 6 Monate gehören kurze Nickerchen oft einfach zur Entwicklung. Sind ab jetzt fast alle kurz, verkürze die nächste Wachphase oder zieh die Schlafenszeit vor ${PR}.`,
          after: "Und wenn dein Baby mitten im Nickerchen aufwacht, warte eine Minute, bevor du hineingehst: Manchmal schläft es wieder ein. Wenn es weint, geh zu ihm.",
        },
        early: {
          h2: earlyH2,
          p: `Die meisten Babys wachen zwischen 6:00 und 7:00 auf. Ist deines mehrere Tage hintereinander früher wach, prüf diese vier Dinge, eins nach dem anderen ${PR}:`,
          li: ["<strong>Licht:</strong> Lass das Zimmer bis zur Aufstehzeit dunkel.", "<strong>Schlafenszeit:</strong> Sowohl zu früh als auch zu spät kann den Morgen vorziehen.", "<strong>Nickerchen:</strong> Auch zu wenig oder zu viel Tagschlaf spielt eine Rolle; vergleich mit den Beispieltagen.", "<strong>Hunger:</strong> In diesem Alter kann es immer noch daran liegen."],
        },
        faq: (bed) => [
          ["Wie viele Nickerchen sollte ein Baby mit 6 Monaten machen?", "Meist 3: eines am Vormittag, eines um die Mittagszeit und ein kürzeres drittes am Nachmittag. In unseren Beispieltagen sind das zusammen etwa dreieinviertel Stunden."],
          ["Kann ein Baby mit 6 Monaten schon mit 2 Nickerchen auskommen?", "An einzelnen Tagen ja. In der Regel ist es aber früh: Die meisten Babys haben das dritte Nickerchen mit 8 bis 9 Monaten abgelegt, auch wenn viele sich mit 6 oder 7 Monaten dagegen wehren. Lässt dein Baby es aus, zieh die Schlafenszeit vor."],
          ["Sollte ein Baby mit 6 Monaten durchschlafen?", "Viele tun es nicht. In einer Studie mit 388 Babys schliefen 28 % bis 57 % mit 6 und 12 Monaten nicht 6 bis 8 Stunden am Stück, und das hing nicht mit einer schlechteren Entwicklung zusammen."],
          ["Hilft Beikost Babys, besser zu schlafen?", "Nur ein wenig. In einer klinischen Studie schliefen Babys, die mit 3 Monaten mit fester Nahrung begannen, mit 6 Monaten etwa 17 Minuten länger pro Nacht. Das ist kein Grund, früher anzufangen."],
          ["Wann sollte ein Baby mit 6 Monaten ins Bett?", `An den meisten Tagen zwischen ${bed.replace("–", " und ")} Uhr, je nachdem, wann das letzte Nickerchen endet. ${unofficial}`],
        ],
        sources: [
          ["JAMA Pediatrics", "perkin", "Perkin et al. 2018: frühe Einführung fester Nahrung und Säuglingsschlaf", "Studie mit 1.303 Babys: 16,6 Minuten mehr Schlaf pro Nacht mit 6 Monaten und 1,74 statt 2,01 Mal Aufwachen."],
          ["AAP · HealthyChildren.org", "aapSolids", "Mit fester Nahrung beginnen", "Etwa 6 Monate nur Muttermilch, danach zusammen mit anderen Lebensmitteln."],
        ],
      },
      9: {
        description: "Schlafplan Baby 9 Monate: 2 Nickerchen, 2 Std. 30 bis 3 Std. 30 wach, zwei Beispieltage, Trennungsangst, kurze Nickerchen und frühes Aufwachen.",
        coverAlt: "Die Giraffe Raffy lugt zwischen Vorhängen hervor, dahinter eine mondhelle Nacht",
        night: `${h.ext("nhs", "NHS")}: Mit 6 bis 12 Monaten brauchen manche keine Mahlzeiten in der Nacht mehr; Zahnen oder Hunger können sie wecken`,
        daysIntro: "Mit 2 Nickerchen schläft ein Baby, das um 6:15 aufwacht, meist gegen 19:00 für die Nacht ein; nach einem Start um 7:45 gegen 20:00. Die längste Wachphase ist die letzte des Tages.",
        next: {
          p: (at, range) => `Mit 9 Monaten etwa 3 Stunden und 20 Minuten nach dem Aufwachen. Ist dein Baby um ${at} aufgewacht, steht das nächste Nickerchen meist gegen ${range} an.`,
          note: (max) => `In diesem Alter geht der Rechner bis ${max} Wachzeit, etwas mehr als die Tabelle: Die veröffentlichten Ratgeber weichen voneinander ab.`,
        },
        transition: {
          h2: "2 Nickerchen, noch monatelang: Streich jetzt keines",
          p: `Wenn dein Baby an einem Tag das zweite Nickerchen verweigert, heißt das nicht, dass es damit durch ist. Mit 9 Monaten brauchen die meisten noch zwei ${PR}.`,
          stat: { n: "14–18", unit: "Monate", p: `In diesem Alter sind die meisten Kinder bereit, von 2 Nickerchen auf 1 zu wechseln. ${PR}` },
          pair: [
            { h3: "Wenn das zweite Nickerchen heute ausfällt…", li: ["zieh die Schlafenszeit vor;", "biete morgen wieder beide Nickerchen an."] },
            { h3: "Später erkennst du, dass es so weit ist, weil…", li: ["es sich gegen Nickerchen wehrt oder sie auslässt, vor allem das zweite;", "die Nickerchen kürzer werden;", "es früh aufwacht oder nachts eine Weile wach ist."] },
          ],
        },
        separation: {
          h2: "Weinen, wenn du das Zimmer verlässt",
          p: `Meist ist das Trennungsangst, häufig zwischen 6 Monaten und 3 Jahren (${h.ext("nhsSep", "NHS")}).`,
          li: ["<strong>Tagsüber:</strong> Spielt Guck-guck und übt ganz kurze Trennungen, jedes Mal etwas länger.", "<strong>Beim Schlafengehen:</strong> Verabschiede dich ruhig und liebevoll.", "<strong>Wenn dein Baby weint:</strong> Geh zu ihm. Du musst es nicht weinen lassen."],
          after: "Der NHS schlägt außerdem vor, ihm etwas dazulassen, das nach dir riecht. Mach das nur tagsüber und wenn jemand aufpasst: Im Babybett sollte nichts Loses liegen. Ist dein Baby sehr verzweifelt, sprich mit der Kinderarztpraxis. Viele Eltern kennen diese Phase als <a href=\"schlafregression-8-monate.html\">Schlafregression mit 8 Monaten</a>.",
        },
        short: {
          h2: "Kurze Nickerchen mit 9 Monaten",
          p: `Sind nach 6 Monaten fast alle Nickerchen kurz, gibt es meist einen Grund. Schau zuerst, wie lange dein Baby wach war ${PR}:`,
          li: ["<strong>Weniger als 2 Std. 30:</strong> Vielleicht war es noch nicht müde genug. Warte etwas länger.", "<strong>Mehr als 3 Std. 30:</strong> Vielleicht ist es übermüdet, was Nickerchen ebenfalls verkürzt. Leg es früher hin."],
        },
        early: {
          h2: earlyH2,
          p: `Mit 2 Nickerchen schau zuerst, wie der Tag aufgeteilt ist, und dann auf das Zimmer ${PR}:`,
          li: ["<strong>Nickerchen:</strong> Zu wenig oder zu viel Tagschlaf spielt eine Rolle; in unseren Beispielen sind es zusammen etwa 3 Stunden.", "<strong>Schlafenszeit:</strong> Sowohl zu früh als auch zu spät kann den Morgen vorziehen.", "<strong>Licht:</strong> Lass das Zimmer bis zur Aufstehzeit dunkel."],
        },
        faq: (bed) => [
          ["Wie viele Nickerchen macht ein Baby mit 9 Monaten?", "Meist 2: eines am Vormittag und eines am Nachmittag. In unseren Beispieltagen sind das zusammen etwa 3 Stunden."],
          ["Kann ein Baby mit 9 Monaten mit 1 Nickerchen auskommen?", "An einzelnen Tagen ja. In der Regel ist es früh: Die meisten Kinder sind zwischen 14 und 18 Monaten bereit für ein einziges Nickerchen."],
          ["Warum weint mein Baby mit 9 Monaten, wenn ich das Zimmer verlasse?", "Meist ist es Trennungsangst, häufig zwischen 6 Monaten und 3 Jahren. Kurze Trennungen am Tag zu üben und sich ruhig zu verabschieden hilft."],
          ["Was tun, wenn mein Baby mit 9 Monaten das zweite Nickerchen verweigert?", "Zieh die Schlafenszeit vor und biete morgen wieder beide Nickerchen an."],
          ["Wann sollte ein Baby mit 9 Monaten ins Bett?", `An den meisten Tagen zwischen ${bed.replace("–", " und ")} Uhr, je nachdem, wann das zweite Nickerchen endet. ${unofficial}`],
        ],
        sources: [
          nhsHelp("6 bis 12 Monate: Manche Babys brauchen keine Mahlzeiten in der Nacht mehr; Zahnen oder Hunger können sie wecken."),
          ["NHS (Großbritannien, englisch)", "nhsSep", "Trennungsangst", "Häufig zwischen 6 Monaten und 3 Jahren; was du tun kannst und wann du Hilfe holen solltest."],
        ],
      },
    },
  };
};
