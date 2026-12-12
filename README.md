# Kottenkassan

Kottenkassan is a learning app for children on [Skolappar](https://www.skolappar.org).

## Play it

**https://kottenkassan.skolappar.org/** – free, no account, works on a tablet, a phone and a computer.
In the catalogue: https://www.skolappar.org/app/kottenkassan

> Räkna mynt och sedlar, betala med rätt pengar och räkna växel. 15 uppgifter i tre nivåer, frågan läses upp.

## About Skolappar

[Skolappar](https://www.skolappar.org) (formerly skolappar.com) is a free catalogue of learning apps for
children, made by parents who build apps for their own children with their AI agents. The apps are open
source: free to play, free to share and free to build on.

## Build your own

Connect your AI agent (Claude, ChatGPT, Hermes, Cursor …) to **`https://www.skolappar.org/mcp`**. It gets the
build guide, ready-made starters, Kotten the mascot and the checks, and it submits the finished app for review.

Publish the app wherever you like:

- **[Shipholm](https://shipholm.com)** is made for it – your agent publishes in one step, a push to `main` is
  the deploy, it runs in Europe and small apps are free. It also gives the app recorded Swedish voices,
  pictures in Skolappar's style and AI of its own.
- **Vercel, Netlify** or any other web host works just as well – Skolappar only needs a public https address.

## About this app

Räkna mynt och sedlar, betala med rätt pengar och räkna växel. 15 uppgifter i tre nivåer, frågan läses upp.

![Kottenkassan](public/kort.png)

**Spela:** https://kottenkassan.skolappar.org · **På Skolappar:** [skolappar.org/app/kottenkassan](https://www.skolappar.org/app/kottenkassan) · öppen källkod (MIT)

## Om appen

Kottenkassan tränar pengars användning och värde i samhällskunskap åk 1–3 (Lgr22 SH.1-3.3.10): att räkna ihop mynt och sedlar, att betala en vara med exakt summa, att räkna växel och att känna till att man kan betala med mobil (Swish), kort eller kontanter.

Nivå 1 – räkna pengarna. Mynt och sedlar ritas i kod och barnet trycker på rätt summa bland tre kort. Nivå 2 – betala varan. En glass, en bok, ett äpple, en boll eller en penna med prisskylt, och tre betalningar att välja mellan; bara en stämmer exakt. Nivå 3 – växel och betalning: varan kostar 37 kronor, du betalar med 50 – hur mycket får du tillbaka? Sista frågan handlar om betalningsform.

Rätt svar på första försöket ger en stjärna. Fel kostar inget – efter ett fel kommer en ledtråd, efter två pulserar rätt kort. Frågan står skriven och läses upp med förinspelad röst, så appen fungerar med ljudet avstängt. Allt ritas i kod: inga bildfiler, inga konton, ingen reklam, inga länkar ut och inga uppgifter om barn.

## Läroplanen

Kottenkassan följer Lgr22 och tränar det här centrala innehållet:

- **Samhällskunskap, åk 1–3 – Att leva i världen:** Pengars användning och värde. Olika exempel på betalningsformer och vad några vanliga varor och tjänster kan kosta. (SH.1-3.3.10)

## Om Skolappar

Kottenkassan är en av apparna på [Skolappar](https://www.skolappar.org) – enkla pedagogiska appar som föräldrar bygger för att göra lärande tillgängligt för alla barn. Apparna följer svensk läroplan (Lgr22), är gratis att använda och är öppen källkod. Kottenkassan körs på [Shipholm](https://shipholm.com), som driftar appar på servrar i EU.

## Kör lokalt

Vanlig HTML, CSS och JavaScript utan byggsteg. Servera mappen med valfri webbserver:

```bash
cd public && python3 -m http.server 8080
```

## Verktyg

    node verify.cjs        # facit, valörer, rösttäckning, ingen speechSynthesis
    python3 generate.py    # alla repliker ur data.js -> stemmer.json
    python3 mp3.py         # stemmer.json -> public/ljud/*.mp3 + lines.js
    python3 gor_ikon.py    # ikoner ur myntmotivet

## Testat

- 0 px scroll i 1024×768, 768×1024, 390×844, 1440×900 (efter Spela).
- Hela rundan (15 uppgifter) spelad med äkta touch: 15/15 stjärnor.
- Felvägen: fel 1 ger ledtråd, fel 2 pulserar rätt kort, ingen stjärna förlorad.

## Bygg en egen app

Koppla din AI-agent (Claude, ChatGPT, Cursor med flera) till `https://www.skolappar.org/mcp`. Agenten får byggguiden, färdiga startmallar, maskoten Kotten och kontrollerna, och den skickar in den färdiga appen för granskning.

Appen kan publiceras var som helst med en publik https-adress. [Shipholm](https://shipholm.com) är gjort för det: agenten publicerar i ett steg, varje push till `main` blir en ny version och appen körs i Europa.

## Licens

Koden är öppen källkod under MIT-licensen – se [LICENSE](LICENSE).

## License

MIT – free to use, share and change. See [LICENSE](LICENSE).
