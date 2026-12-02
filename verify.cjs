#!/usr/bin/env node
/* verify.cjs – Kottenkassan. Oberoende kontroll: handskrivet facit per uppgift
   (räknat för hand, inte ur appens data), entydigt rätt kort, växelaritmetik,
   frågetext, rösttäckning och att appen inte innehåller talsyntes.
   Kör: node verify.cjs */
const fs = require('fs');
const path = require('path');
global.window = {};
require('./public/data.js');
const D = global.window.KK;
let fel = 0, n = 0;
const ok = (villkor, text) => { n++; if (!villkor) { fel++; console.log('FEL:', text); } };

/* ---- handskrivet facit ---- */
const FACIT = [
  15, 12, 20, 26, 35,          // nivå 1: summor
  12, 25, 18, 40, 9,           // nivå 2: priser
  13, 26, 32, 'Swish', 5       // nivå 3: växel + betalningsform
];

const alla = [];
D.nivaer.forEach((niv, lv) => niv.uppgifter.forEach((u) => alla.push({ niv, lv, u })));

ok(D.nivaer.length === 3, `tre nivåer (${D.nivaer.length})`);
ok(alla.length === 15, `15 uppgifter (${alla.length})`);
D.nivaer.forEach((niv, lv) => ok(niv.uppgifter.length === 5, `5 uppgifter i nivå ${lv + 1}`));
ok(D.nivaer[0].typ === 'rakna' && D.nivaer[1].typ === 'betala' && D.nivaer[2].typ === 'vaxel',
   'nivåerna är räkna, betala, växel');

/* riktiga valörer: mynt 1, 2, 5, 10 och sedlar 20, 50, 100 */
const VALORER = [1, 2, 5, 10, 20, 50, 100];
function kollaMynt(mynt, varText) {
  mynt.forEach((v) => ok(VALORER.indexOf(v) >= 0, `${varText}: ${v} är ingen svensk valör`));
}

alla.forEach(({ niv, u }, i) => {
  const s = D.svar(u, niv);
  ok(s === FACIT[i], `uppgift ${i + 1}: svar ${s} men facit säger ${FACIT[i]}`);

  const kort = D.kortFor(u, niv);
  ok(kort.length === 3, `uppgift ${i + 1}: tre kort (${kort.length})`);

  if (niv.typ === 'rakna') {
    kollaMynt(u.mynt, `uppgift ${i + 1}`);
    ok(D.summa(u.mynt) === FACIT[i], `uppgift ${i + 1}: summan stämmer inte`);
    ok(kort.filter((k) => k === FACIT[i]).length === 1, `uppgift ${i + 1}: exakt ett rätt kort`);
    ok(new Set(kort).size === 3, `uppgift ${i + 1}: korten är olika`);
    ok(kort.every((k) => k > 0), `uppgift ${i + 1}: ett kort är noll eller negativt`);
  }

  if (niv.typ === 'betala') {
    u.kort.forEach((k, j) => kollaMynt(k, `uppgift ${i + 1} kort ${j + 1}`));
    const ratt = u.kort.filter((k) => D.summa(k) === u.pris);
    ok(ratt.length === 1, `uppgift ${i + 1}: exakt en betalning är exakt rätt (${ratt.length})`);
    ok(new Set(u.kort.map((k) => k.join('+'))).size === 3, `uppgift ${i + 1}: korten är olika`);
    ok(u.kort.every((k) => k.length > 0), `uppgift ${i + 1}: ett kort är tomt`);
  }

  if (u.typ === 'vaxel') {
    ok(u.betalar > u.pris, `uppgift ${i + 1}: man betalar mer än varan kostar`);
    ok(VALORER.indexOf(u.betalar) >= 0, `uppgift ${i + 1}: ${u.betalar} är ingen valör`);
    ok(FACIT[i] === u.betalar - u.pris, `uppgift ${i + 1}: växeln stämmer inte`);
    ok(u.kort.filter((k) => k === u.betalar - u.pris).length === 1,
       `uppgift ${i + 1}: exakt ett rätt växelkort`);
    ok(new Set(u.kort).size === 3, `uppgift ${i + 1}: växelkorten är olika`);
    ok(u.kort.every((k) => k >= 0), `uppgift ${i + 1}: ett växelkort är negativt`);
  }

  if (u.typ === 'form') {
    ok(u.kort.indexOf(u.ratt) >= 0, `uppgift ${i + 1}: rätt svar finns bland korten`);
    ok(u.kort.filter((k) => k === u.ratt).length === 1, `uppgift ${i + 1}: bara ett rätt ord`);
    ok(u.fraga.indexOf(u.ratt) === -1, `uppgift ${i + 1}: frågan avslöjar svaret`);
  }

  const f = D.fraga(u, niv);
  ok(typeof f === 'string' && f.length > 5, `uppgift ${i + 1}: frågan är tom`);
  if (u.typ === 'vaxel') {
    ok(f.indexOf(String(u.pris)) >= 0 && f.indexOf(String(u.betalar)) >= 0,
       `uppgift ${i + 1}: frågan anger inte pris och betalning`);
  }
  if (niv.typ === 'betala') ok(f.indexOf(String(u.pris)) >= 0, `uppgift ${i + 1}: priset står inte i frågan`);
});

/* ---- röst ---- */
const stemmer = JSON.parse(fs.readFileSync('stemmer.json', 'utf8'));
const men = D.allaMeningar();
const unika = new Set(men);
ok(unika.size === stemmer.length, `unika meningar (${unika.size}) == stemmer.json (${stemmer.length})`);
const lines = fs.readFileSync('public/ljud/lines.js', 'utf8');
const ROST = JSON.parse(lines.replace(/^window\.__ROST\s*=\s*/, '').replace(/;\s*$/, ''));
const nycklar = Object.keys(ROST);
ok(nycklar.length === unika.size, `lines.js har ${nycklar.length} nycklar, appen säger ${unika.size}`);
[...unika].forEach((t) => ok(nycklar.indexOf(t) >= 0, `saknar röstnyckel: ${t}`));
nycklar.forEach((t) => {
  const m = ROST[t];
  ok(fs.existsSync(path.join('public/ljud', m + '.mp3')), `saknar fil för: ${t}`);
  ok(fs.statSync(path.join('public/ljud', m + '.mp3')).size > 400, `för liten fil: ${t}`);
});

/* ---- ingen talsyntes i koden ---- */
['public/app.js', 'public/index.html', 'public/data.js', 'public/ljud/rosten.js'].forEach((f) => {
  const s = fs.readFileSync(f, 'utf8');
  ok(s.indexOf('speechSynthesis') === -1, `${f} innehåller speechSynthesis`);
});

/* ---- HTML-ordning: lines.js före rosten.js ---- */
const html = fs.readFileSync('public/index.html', 'utf8');
ok(html.indexOf('ljud/lines.js') < html.indexOf('ljud/rosten.js'), 'lines.js laddas före rosten.js');
ok(html.indexOf('kotten.js') > 0, 'kotten.js-snutten finns');
ok(html.indexOf('lang="sv"') > 0, 'sidan är märkt svenska');

console.log(`${n} kontroller, ${fel} fel`);
process.exit(fel ? 1 : 0);
