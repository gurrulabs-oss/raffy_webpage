// US English copy for the month sleep pages. Every visible string lives here; build.mjs owns data and markup.
// h: own(manifestId, label) internal link, ext(key, label) source link, ev(label)/pr(label) claim tags.
export default (h) => {
  const PR = h.pr("common practice"), EV = h.ev("evidence");
  const clock = (m) => `${Math.floor(m / 60) % 12 || 12}:${String(m % 60).padStart(2, "0")}`;
  const ampm = (m) => (m % 1440 < 720 ? "am" : "pm");
  const time = (m) => `${clock(m)} ${ampm(m)}`;
  const timeRange = (a, b) => (ampm(a) === ampm(b) ? `${clock(a)}–${time(b)}` : `${time(a)}–${time(b)}`);
  const dur = (m) => { const x = Math.floor(m / 60), r = m % 60; return !x ? `${r} min` : r ? `${x} h ${String(r).padStart(2, "0")}` : `${x} h`; };
  const durRange = (a, b) => (a % 60 || b % 60 ? `${dur(a)}–${dur(b)}` : `${a / 60}–${b / 60} h`);
  const helper = `Not sure? The ${h.own("tool_nap_transition", "nap transition helper")} tells you whether it is time.`;
  const unofficial = "This is Raffy's estimate: no health body publishes a bedtime.";
  const earlyH2 = "Early wake-ups before 6 am";
  const nhsHelp = (note) => ["NHS", "nhs", "Helping your baby to sleep", note];

  return {
    fmt: { time, timeRange, dur, durRange, tick: (x) => `${x % 12 || 12} ${x < 12 ? "am" : "pm"}` },
    updated: "Dec 22, 2026",
    months: (n) => `${n} months`,
    title: (n) => `${n} Month Old Sleep Schedule: Naps and Wake Windows | Raffy`,
    h1: (n) => `${n} month old sleep schedule: <span class="hl">naps and wake windows</span>`,
    totalHours: "12–16 h",
    totalSpoken: "12 to 16 hours a day",
    answer: ({ n, total, naps: [lo, hi], win: [a, b], bed: [from, to] }) =>
      `A ${n} month old sleeps <strong>${total}</strong>, naps included. Most take <strong>${lo === hi ? lo : `${lo} or ${hi}`} naps</strong>, stay <strong>awake ${a % 60 || b % 60 ? `${dur(a)} to ${dur(b)}` : `${a / 60} to ${b / 60} hours`}</strong> between sleeps, and go to bed <strong>between ${time(from)} and ${time(to)}</strong>.`,
    crumbs: { home: "Home", sleep: "Baby sleep" },
    byline: { author: "Raffy editorial team", read: (m) => `${m} min read` },
    figs: { total: "Sleep in 24 h", naps: "Naps a day", awake: "Wake window", bed: "Bedtime" },
    tags: { ev: "evidence", pr: "common practice", raffy: "Raffy estimate" },
    navLabel: "Schedule by age",
    allAges: "All ages",
    tocTitle: "On this page",
    tocSummary: (count) => `On this page · ${count} sections`,
    toc: {
      figures: "The numbers and their sources", "sample-days": "Two sample days", "next-nap": "The next nap",
      "four-or-three": "4 naps or 3?", cycles: "What changes in their sleep", "three-to-two": "From 3 naps to 2", solids: "Solids and sleep",
      "two-naps": "2 naps, for months yet", separation: "Crying when you leave", "short-naps": "Short naps",
      "early-waking": "Early wake-ups", pediatrician: "When to call the pediatrician", faq: "Common questions", sources: "Sources",
    },
    table: {
      h2: (n) => `How much sleep does a ${n} month old need?`,
      p: (n) => `A ${n} month old needs 12 to 16 hours of sleep in total, and that is the only figure with research behind it. Naps and wake windows come from sleep guides: read them as a range, not a target.`,
      at: (n) => `At ${n} months`, range: "Range", from: "Where it comes from", see: "See sources",
      total: "Sleep in 24 h, naps included", naps: "Naps a day", awake: "Wake window", bed: "Bedtime",
      wakings: "Night waking", normal: "Normal", who: "WHO 2019", aasm: "AASM 2016",
      noBed: "No health body publishes a bedtime",
    },
    daysH2: (n) => `${n} month old schedule: two sample days`,
    daysNote: `Raffy built these days from the ranges in the table. Looking for another age? See the ${h.own("article_sleep_routine", "baby sleep schedule by age, 0 to 36 months")}.`,
    days: {
      "6a": "Early start", "6b": "Later start", "6c": "A short-nap day", "4a": "With 4 naps",
      "4b": "With 3 naps", "9a": "Early start", "9b": "Later start",
    },
    day: {
      sum: (total, night, naps) => `${total} of sleep: ${night} at night and ${naps} of naps`,
      wake: "Wakes up", nap: (i) => `Nap ${i}`, bed: "Asleep for the night",
    },
    key: { nap: "Nap", awake: "Awake (with length)", night: "Night" },
    next: {
      h2: "When is the next nap?", age: "Age", woke: "Woke up at", button: "Calculate your baby's →",
      example: (n, at) => `Example · ${n} months, awake since ${at}`,
      note: "It is a starting point, not a rule. The app learns from your baby's logs and adjusts the window.",
    },
    coach: {
      pill: "Sleep coach", h2: "Your baby's schedule, not the chart's",
      li: ["Works out the next nap from your baby's own logs", "Reminds you about 15 minutes before", "One thing to try each week, with no crying it out"],
      playLabel: "Get it on Google Play", playSmall: "Get it on", how: "See how it works →",
      next: (range) => `Next nap <b>${range}</b>. We'll remind you 15 minutes before.`,
      week: "Leo slept 14 h 05 a day this week, within the normal range for his age.", ask: "Any questions about his sleep?",
    },
    safety: {
      h2: "When to call the pediatrician", intro: "This page is educational and does not replace your pediatrician. Get advice if your baby:",
      li: [
        "snores loudly, pauses while breathing or turns bluish during sleep (call 911 or your local emergency number if breathing stops for more than 20 seconds or the skin turns pale, bluish or grayish);",
        "is much sleepier than usual or hard to wake, especially with a fever;",
        "sleeps far less than the range for their age and is irritable every day;",
        "or if you are so exhausted that you worry about falling asleep while holding them.",
      ],
      after: `For safe sleep: on the back, on a firm, flat surface, in their own crib, with nothing loose in it. Sources: ${h.ext("apnea", "AAP on sleep apnea")} and ${h.ext("aapSleep", "AAP on getting your baby to sleep")}.`,
    },
    faqH2: "Common questions",
    sources: {
      h2: "Sources", checked: "Sources read on December 22, 2026. This article is educational, not medical advice.", policy: "Editorial policy",
      hbOrg: "Common practice · Huckleberry", hbNote: "Sleep guides, not studies.",
      hb: {
        hbNaps: "Naps by age", hbWin: "Wake windows by age", hb43: "4 to 3 naps", hb32: "3 to 2 naps",
        hb21: "2 to 1 nap", hbShort: "Naps that are too short", hbEarly: "Early waking",
      },
    },
    relatedH2: "Keep reading",
    cards: {
      routine: { tag: "Schedules", h3: "Baby sleep schedule by age (2026)", p: "Hours, naps and bedtime month by month, from 0 to 36 months." },
      m6: { tag: "6 months", h3: "6 month old sleep schedule", p: "3 naps, 2 to 3 hour wake windows and what changes when solids start." },
      m9: { tag: "9 months", h3: "9 month old sleep schedule", p: "2 naps, wake windows of 2 and a half to 3 and a half hours, and separation anxiety." },
      evidence: { tag: "Evidence", h3: "How the next nap is predicted", p: "What research shows about baby sleep and what is only common practice." },
      menu6: { tag: "Food · 6 months", h3: "Weekly menu for a 6 month old", p: "Seven days of first solids, with amounts." },
      menu9: { tag: "Food · 9 months", h3: "Weekly menu for a 9 month old", p: "Seven days of meals, with amounts." },
    },
    cta: {
      h2: "Better sleep for your baby, <em>even as naps change</em>",
      p: "Raffy's coach follows your baby's rhythm: it works out each nap from their own logs and tells you what is normal at their age.",
    },

    ages: {
      4: {
        description: "4 month old sleep schedule: 3 or 4 naps, wake windows of 1 h 30 to 2 h 30, two sample days, short naps and early wake-ups.",
        coverAlt: "Raffy the giraffe stretching on a cloud at dawn, with the moon and the sun in the sky",
        night: `${h.ext("nhs", "NHS")}: from 3 to 6 months babies need fewer feeds; some sleep 5 to 8 hours in a row, not all`,
        daysIntro: "Both days start at 7:00 am and end at 7:30 pm. With 4 naps, your baby stays up for 2 hours at most; with 3, up to 2 and a half hours. At 4 months, both are common.",
        next: { p: (at, range) => `At 4 months, about 2 hours after waking up. If your baby woke at ${at}, the next nap usually falls around ${range}.` },
        transition: {
          h2: "4 naps or 3? At 4 months, both work",
          p: `Most babies move from 4 naps to 3 between 4 and 6 months ${PR}. Pick the sample day that fits how things are going.`,
          pair: [
            { h3: "Use the 4-nap day if…", li: ["after trying 3 naps, your baby is fussier or wakes more at night (go back to 4);", "they aren't comfortable awake for longer than about 2 hours."] },
            { h3: "Try the 3-nap day if, for several days…", li: ["they can no longer fall asleep after 2 hours awake, as they used to;", "the fourth nap runs into the night."] },
          ],
          help: helper,
        },
        cycles: {
          h2: "What changes in sleep at 4 months",
          p: "Around this age, sleep cycles start to become regular.",
          stat: { n: "≈ 4", unit: "months", p: `Until about this age, babies do not have regular sleep cycles, according to the ${h.ext("aapSleep", "American Academy of Pediatrics")}. Yours may get there a little earlier or later.` },
          after: `Some babies wake more often because they start to wake fully between cycles; many people call this the <a href="4-month-sleep-regression.html">4-month sleep regression</a>. ${PR}`,
        },
        short: {
          h2: "Short naps at 4 months: nothing to fix",
          p: `Between 3 and 6 months, short naps are often just part of development ${PR}.`,
        },
        early: {
          h2: earlyH2,
          p: `At 4 months, think of hunger first: it is normal to still need a night feed (${h.ext("nhs", "NHS")}). If that is not it, look at light and bedtime ${PR}:`,
          li: ["<strong>Hunger:</strong> feed without much stimulation and put your baby back down.", "<strong>Light:</strong> keep the room dark until it is time to get up.", "<strong>Bedtime:</strong> both too early and too late can bring the morning forward."],
        },
        faq: (bed) => [
          ["How many naps does a 4 month old take, 3 or 4?", "Both are common. Most babies move from 4 naps to 3 between 4 and 6 months."],
          ["What is the wake window for a 4 month old?", "About 1 and a half to 2 and a half hours. In our sample days, the first stretch is the shortest and the last one the longest."],
          ["Is it normal for a 4 month old to wake more at night?", "It can happen. Sleep cycles start to become regular at this age, and some babies wake more because they wake fully between cycles. If it worries you or feeding drops off, talk to your pediatrician."],
          ["Does a 4 month old still need night feeds?", "It is normal if they do. Between 3 and 6 months they gradually need fewer, and some sleep 5 to 8 hours in a row, but not all. Talk to your pediatrician before dropping feeds."],
          ["What time should a 4 month old go to bed?", `Between ${bed.replace("–", " and ")} on most days, depending on when the last nap ends. ${unofficial}`],
        ],
        sources: [nhsHelp("3 to 6 months: fewer night feeds; some babies sleep 5 to 8 hours or longer, not all.")],
      },
      6: {
        description: "6 month old sleep schedule: 3 naps, 2 to 3 hour wake windows, sample days with times, starting solids, short naps and early wake-ups.",
        coverAlt: "Raffy the giraffe, eyes closed, hugging a glowing star among hanging stars at night",
        night: `${h.ext("aapSleep", "AAP")}: waking and going back to sleep is normal at 6 months`,
        daysIntro: "On 3 naps, a baby who wakes at 6:30 am usually falls asleep for the night around 7:45 pm; after a 7:45 am start, around 8:30 pm. Watch the time awake, not the clock.",
        next: { p: (at, range) => `At 6 months, about 2 and a half hours after waking up. If your baby woke at ${at}, the next nap usually falls around ${range}.` },
        transition: {
          h2: "From 3 naps to 2: 6 months is usually early",
          p: `Most babies have dropped the third nap by 8 to 9 months ${PR}. At 6 and 7 months many start resisting it; often they just need to stay up a bit longer first. At 6 months, a 2-nap day is an exception, not the transition.`,
          pair: [
            { h3: "Stay on 3 naps if…", li: ["2 naps would mean about 3 to 3.5 hours awake at a time, and your baby can't manage that yet;", "they skip a nap only on the odd day (offer 3 again the next day)."] },
            { h3: "The change is near if, for several days…", li: ["they resist or skip the third nap;", "naps are shorter than usual;", "they wake early or spend long stretches awake at night."] },
          ],
          help: helper,
        },
        solids: {
          h2: "Will starting solids help your baby sleep longer?",
          p: "Only a little. Solids start around 6 months, but they are not a fix for the nights.",
          stat: { n: "≈ 17", unit: "more minutes a night", p: `In a clinical trial with 1,303 babies, those who started solids at 3 months slept about 17 minutes more a night at 6 months than those who waited, and woke 1.7 times instead of 2. ${EV} ${h.ext("perkin", "Perkin 2018")}` },
          after: `The difference is small and no reason to start early: the ${h.ext("aapSolids", "AAP")} advises breast milk only until about 6 months. If you are getting started, here is our ${h.own("article_solids_guide", "guide to starting solids")} and a ${h.own("article_weekly_menu_6_months", "weekly menu for 6 months")}.`,
        },
        short: {
          h2: "If naps are short",
          p: `Up to 6 months, short naps are often just part of development. If from now on nearly all of them are short, shorten the next wake window or move bedtime earlier ${PR}.`,
          after: "And when your baby wakes mid-nap, give it a minute before going in: sometimes they fall back asleep. If they cry, go to them.",
        },
        early: {
          h2: earlyH2,
          p: `Most babies wake between 6 and 7 am. If yours is up earlier several days in a row, check these four things, one at a time ${PR}:`,
          li: ["<strong>Light:</strong> keep the room dark until it is time to get up.", "<strong>Bedtime:</strong> both too early and too late can bring the morning forward.", "<strong>Naps:</strong> too little or too much day sleep matters too; compare with the sample days.", "<strong>Hunger:</strong> at this age it can still be that."],
        },
        faq: (bed) => [
          ["How many naps should a 6 month old take?", "Usually 3: one in the morning, one around midday and a shorter third one in the afternoon. In our sample days they add up to about 3 and a quarter hours."],
          ["Can a 6 month old be on 2 naps?", "On the odd day, yes. As a rule it is usually early: most babies have dropped the third nap by 8 to 9 months, though many start resisting it at 6 or 7 months. If your baby skips it, bring bedtime forward."],
          ["Should a 6 month old sleep through the night?", "Many don't. In a study of 388 babies, 28% to 57% did not sleep 6 to 8 hours in a row at 6 and 12 months, and this was not linked to worse development."],
          ["Do solids help babies sleep better?", "Only a little. In a clinical trial, babies who started solids at 3 months slept about 17 minutes more a night at 6 months. It is no reason to start early."],
          ["What time should a 6 month old go to bed?", `Between ${bed.replace("–", " and ")} on most days, depending on when the last nap ends. ${unofficial}`],
        ],
        sources: [
          ["JAMA Pediatrics", "perkin", "Perkin et al. 2018: early introduction of solids and infant sleep", "Trial with 1,303 babies: 16.6 more minutes of sleep a night at 6 months and 1.74 wakings instead of 2.01."],
          ["AAP · HealthyChildren.org", "aapSolids", "Starting solid foods", "Breast milk only for about 6 months, then alongside other foods."],
        ],
      },
      9: {
        description: "9 month old sleep schedule: 2 naps, wake windows of 2 h 30 to 3 h 30, two sample days, separation anxiety, short naps and early wake-ups.",
        coverAlt: "Raffy the giraffe peeking out between curtains, with a moonlit night behind",
        night: `${h.ext("nhs", "NHS")}: from 6 to 12 months some no longer need night feeds; teething or hunger can wake them`,
        daysIntro: "On 2 naps, a baby who wakes at 6:15 am usually falls asleep for the night around 7:00 pm; after a 7:45 am start, around 8:00 pm. The longest wake window is the last one of the day.",
        next: {
          p: (at, range) => `At 9 months, about 3 hours and 20 minutes after waking up. If your baby woke at ${at}, the next nap usually falls around ${range}.`,
          note: (max) => `At this age the calculator goes up to ${max} awake, a bit more than the table: published guides vary.`,
        },
        transition: {
          h2: "2 naps, for months yet: don't drop one now",
          p: `Refusing the second nap one day does not mean your baby is done with it. At 9 months, most still need two ${PR}.`,
          stat: { n: "14–18", unit: "months", p: `That is when most children are ready to move from 2 naps to 1. ${PR}` },
          pair: [
            { h3: "If the second nap doesn't happen today…", li: ["bring bedtime forward;", "offer both naps again tomorrow."] },
            { h3: "Later on, you will know it is time because…", li: ["they resist or skip naps, especially the second one;", "naps get shorter;", "they wake early or spend stretches awake at night."] },
          ],
        },
        separation: {
          h2: "Crying when you leave the room",
          p: `This is usually separation anxiety, common between 6 months and 3 years (${h.ext("nhsSep", "NHS")}).`,
          li: ["<strong>In the daytime:</strong> play peek-a-boo and practice very short separations, a little longer each time.", "<strong>At bedtime:</strong> say goodbye calmly and warmly.", "<strong>If your baby cries:</strong> go to them. There is no need to leave them crying."],
          after: "The NHS also suggests leaving them something that smells of you. Do that only in the daytime with someone watching: there should be nothing loose in the crib. If your baby is very distressed, talk to your pediatrician. Many parents know this stage as the <a href=\"8-month-sleep-regression.html\">8 month sleep regression</a>.",
        },
        short: {
          h2: "Short naps at 9 months",
          p: `After 6 months, if nearly all naps are short there is usually a reason. First look at how long your baby had been awake ${PR}:`,
          li: ["<strong>Less than 2 h 30:</strong> they may not have been sleepy enough yet. Wait a little longer.", "<strong>More than 3 h 30:</strong> they may be overtired, which also cuts naps short. Put them down sooner."],
        },
        early: {
          h2: earlyH2,
          p: `On 2 naps, look first at how the day is split and then at the room ${PR}:`,
          li: ["<strong>Naps:</strong> too little or too much day sleep matters; in our examples they add up to about 3 hours.", "<strong>Bedtime:</strong> both too early and too late can bring the morning forward.", "<strong>Light:</strong> keep the room dark until it is time to get up."],
        },
        faq: (bed) => [
          ["How many naps does a 9 month old take?", "Usually 2: one in the morning and one in the afternoon. In our sample days they add up to about 3 hours."],
          ["Can a 9 month old be on 1 nap?", "On the odd day, yes. As a rule it is early: most children are ready to move to a single nap between 14 and 18 months."],
          ["Why does my 9 month old cry when I leave the room?", "It is usually separation anxiety, common between 6 months and 3 years. Practicing short separations in the daytime and saying a calm goodbye both help."],
          ["What if my 9 month old refuses the second nap?", "Bring bedtime forward and offer both naps again tomorrow."],
          ["What time should a 9 month old go to bed?", `Between ${bed.replace("–", " and ")} on most days, depending on when the second nap ends. ${unofficial}`],
        ],
        sources: [
          nhsHelp("6 to 12 months: some babies no longer need night feeds; teething or hunger may wake them."),
          ["NHS", "nhsSep", "Separation anxiety", "Common between 6 months and 3 years; what to do and when to get help."],
        ],
      },
    },
  };
};
