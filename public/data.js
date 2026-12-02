/* Kottenkassan – uppgifterna. All text som appen säger byggs här, så generate.py
   kan plocka ut exakt samma meningar till röstfilerna. */
(function () {
  var nivaer = [
    {
      namn: "Nivå 1", typ: "rakna",
      intro: "Nivå 1. Räkna pengarna.",
      uppgifter: [
        { mynt: [10, 5] },
        { mynt: [5, 5, 2] },
        { mynt: [20] },
        { mynt: [10, 10, 5, 1] },
        { mynt: [20, 10, 5] }
      ]
    },
    {
      namn: "Nivå 2", typ: "betala",
      intro: "Nivå 2. Betala med rätt pengar.",
      uppgifter: [
        { pris: 12, sak: "glass", kort: [[10, 2], [5, 5, 5], [10, 5]] },
        { pris: 25, sak: "bok", kort: [[10, 10], [20, 5], [20, 10]] },
        { pris: 18, sak: "apple", kort: [[10, 10], [10, 5, 2, 1], [5, 5, 5]] },
        { pris: 40, sak: "boll", kort: [[20, 20], [50], [10, 10, 10]] },
        { pris: 9, sak: "penna", kort: [[5, 5], [5, 2, 2], [10]] }
      ]
    },
    {
      namn: "Nivå 3", typ: "vaxel",
      intro: "Nivå 3. Växel och betalning.",
      uppgifter: [
        { typ: "vaxel", pris: 37, betalar: 50, kort: [13, 23, 3] },
        { typ: "vaxel", pris: 24, betalar: 50, kort: [26, 24, 34] },
        { typ: "vaxel", pris: 68, betalar: 100, kort: [32, 42, 28] },
        {
          typ: "form",
          fraga: "Du har bara mobilen med dig. Hur betalar du i affären?",
          kort: ["Swish", "Kontanter", "Presentkort"], ratt: "Swish"
        },
        { typ: "vaxel", pris: 15, betalar: 20, kort: [5, 15, 10] }
      ]
    }
  ];

  function summa(mynt) {
    return mynt.reduce(function (a, b) { return a + b; }, 0);
  }

  function svar(u, niv) {
    if (niv.typ === "rakna") return summa(u.mynt);
    if (niv.typ === "betala") return u.pris;
    if (u.typ === "form") return u.ratt;
    return u.betalar - u.pris;
  }

  function fraga(u, niv) {
    if (niv.typ === "rakna") return "Hur mycket är det?";
    if (niv.typ === "betala")
      return "Det kostar " + u.pris + " kronor. Vilka pengar betalar du med?";
    if (u.typ === "form") return u.fraga;
    return "Det kostar " + u.pris + " kronor. Du betalar med " + u.betalar +
      " kronor. Hur mycket får du tillbaka?";
  }

  /* korten som visas: tal (kronor) eller ord */
  function kortFor(u, niv) {
    if (niv.typ === "rakna") {
      var r = summa(u.mynt);
      return [r + 1, r, r - 1];
    }
    return u.kort;
  }

  var fasta = [
    "Kottenkassan. Räkna pengarna och tryck på rätt kort. Rätt svar ger en stjärna, fel kostar inget – försök igen.",
    "Rätt!",
    "Nästan. Räkna pengarna en gång till.",
    "Titta på kortet som pulserar. Där är svaret.",
    "Nivån är klar!",
    "Alla nivåer är klara! Du kan pengar!"
  ];

  function allaMeningar() {
    var ut = fasta.slice();
    nivaer.forEach(function (niv) {
      ut.push(niv.intro);
      niv.uppgifter.forEach(function (u) { ut.push(fraga(u, niv)); });
    });
    return ut;
  }

  window.KK = {
    nivaer: nivaer, summa: summa, svar: svar, fraga: fraga,
    kortFor: kortFor, allaMeningar: allaMeningar
  };
})();
