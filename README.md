# Kottenkassan

Pengar, betalning och växel i samhällskunskap åk 1–3 (Lgr22 SH.1-3.3.10).
Statisk app: `public/` serveras som den är.

- Nivå 1: räkna mynt och sedlar (1, 2, 5, 10, 20, 50, 100 kronor).
- Nivå 2: betala en vara med exakt summa.
- Nivå 3: räkna växel och välj betalningsform (Swish, kort, kontanter).

Allt ritas i kod. Röst: `public/ljud/*.mp3` (Shipholms röst omni, OmniVoice) med
`ljud/lines.js` som karta. Ingen talsyntes i koden.

## Verktyg

    node verify.cjs        # facit, valörer, rösttäckning, ingen speechSynthesis
    python3 generate.py    # alla repliker ur data.js -> stemmer.json
    python3 mp3.py         # stemmer.json -> public/ljud/*.mp3 + lines.js
    python3 gor_ikon.py    # ikoner ur myntmotivet

## Testat

- 0 px scroll i 1024×768, 768×1024, 390×844, 1440×900 (efter Spela).
- Hela rundan (15 uppgifter) spelad med äkta touch: 15/15 stjärnor.
- Felvägen: fel 1 ger ledtråd, fel 2 pulserar rätt kort, ingen stjärna förlorad.
