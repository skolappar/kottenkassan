# Kottenkassan – koncept

**Mål (en sak):** barnet ska kunna räkna ihop pengar, betala en vara med rätt
pengar och räkna växel – och veta att man kan betala med mobil, kort eller
kontanter.

**Målgrupp:** åk 1–3 (katalogkategori FK–2), 6–9 år. Tidiga läsare: frågan står
kort på skärmen och läses upp.

**Kärnmekanik (touch först):** en scen ritas i kod (mynt och sedlar, en vara med
prisskylt, en sedel och en prisskylt, en mobil). Tre stora kort under scenen;
ett tryck svarar direkt. Ingen drag, inget Kolla-steg.

**5-minuterssession:** 3 nivåer × 5 uppgifter, 15 stjärnor.

**Belöning barnet kan berätta om:** "Jag fick 15 stjärnor och kan räkna växel."

**Vad barnet lär:** pengars värde i bruk – valörer 1, 2, 5, 10, 20, 50, 100 kr,
summering, exakt betalning, växel, betalningsformer.

**Lgr22:** SH.1-3.3.10 "Pengars användning och värde. Olika exempel på
betalningsformer och vad några vanliga varor och tjänster kan kosta."
(ordagrant ur Skolverkets kursplan, via katalogens curriculum-API)

**Varför iPad:** allt ryms på en skärm, korten är ≥ 80 px höga, frågan läses upp
så att appen fungerar med ljudet avstängt, inga konton, inga länkar ut.

## Testplan (mätbara krav)

1. Spelbart med bara fingrar: hela rundan med `Input.dispatchTouchEvent`.
2. Allt ryms: `scrollHeight-innerHeight == 0` och `scrollWidth-innerWidth == 0`
   i 1024×768, 768×1024, 390×844, 1440×900, mätt efter Spela.
3. Minsta tryckyta ≥ 44 px (korten ≥ 80 px).
4. Svensk text i barnets nivå, å/ä/ö, "du".
5. Återkoppling + nytt försök: fel kostar ingen stjärna, efter två fel pulserar
   rätt kort.
6. Ingen inloggning, ingen reklam, inga länkar ut, ingen talsyntes.
7. Korrekt fakta: riktiga valörer, all aritmetik kontrollerad mot handskrivet
   facit i `verify.cjs`.

## Testresultat 2026-12-02

- `node verify.cjs`: 238 kontroller, 0 fel.
- Hela rundan med äkta touch: nivå 1 5/5, nivå 2 5/5, nivå 3 5/5 →
  "Alla nivåer är klara! Du kan pengar!", 15 stjärnor, 18 mp3-anrop live.
- Felvägen: fel 1 ger ledtråd, fel 2 pulserar rätt kort, ingen stjärna förlorad.
- 0 px scroll i alla fyra storlekar, minsta knapp ≥ 44 px (korten 95 px höga).
- En bugg hittad i testet och rättad: myntraden gick in i Kottens hörn längst
  ned till höger – pengarna ritas nu inom 70 % av bredden.
