/* app.js – Kottenkassan. Pengar, betalning och växel i åk 1–3
   (Lgr22 SH.1-3.3.10: pengars användning och värde, betalningsformer,
   vad varor kostar). Allt ritas i kod, ingen bildfil, ingen talsyntes. */
(function () {
'use strict';
const D = window.KK;
const $ = (s) => document.querySelector(s);

const S = {
  niva: 0, i: 0, stjarnor: [0, 0, 0], fel: 0, svarat: false, ljud: true, hint: false
};

let duk, ctx, scen;

function tala(text) {
  if (!S.ljud || !text) return;
  if (window.__rost && window.__rost(text)) return;
  console.warn('saknar mp3:', text);
}

/* ---------- Kotten: Skolappar's official pictures (kotten/*.svg) ---------- */
function kotten(uttryck) {
  const bild = { glad: 'hej', hejar: 'jublar', firar: 'jublar' }[uttryck] || 'hej';
  return `<img src="kotten/${bild}.svg" alt="" width="120" height="120">`;
}

/* ---------- pengar ritade i kod ---------- */
const MINT = '#E8B94A', MINTKANT = '#B98B22';
const SEDLAR = {
  20:  { b: '#C8A9D6', t: '#5B3F6B' },
  50:  { b: '#A9C6E8', t: '#2F4F73' },
  100: { b: '#BFD8A9', t: '#3E5B2C' }
};

function ritaMynt(cx, cy, r, v) {
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fillStyle = MINT;
  ctx.fill();
  ctx.lineWidth = Math.max(2, r * 0.11);
  ctx.strokeStyle = MINTKANT;
  ctx.stroke();
  ctx.fillStyle = '#5C3A20';
  ctx.font = '700 ' + Math.round(r * 0.95) + 'px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(String(v), cx, cy + r * 0.04);
}

function ritaSedel(cx, cy, w, h, v) {
  const f = SEDLAR[v] || { b: '#D9D2C2', t: '#4A4436' };
  ctx.beginPath();
  ctx.roundRect(cx - w / 2, cy - h / 2, w, h, Math.min(12, h * 0.12));
  ctx.fillStyle = f.b;
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = f.t;
  ctx.stroke();
  ctx.fillStyle = f.t;
  ctx.font = '700 ' + Math.round(h * 0.46) + 'px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(String(v), cx, cy);
}

/* en rad pengar, centrerad */
function ritaPengar(mynt, x0, y0, bredd, hojd) {
  const n = mynt.length;
  const r = Math.min(hojd * 0.30, (bredd / Math.max(n, 1)) * 0.30);
  const steg = Math.min(bredd / n, r * 2.7);
  const start = x0 + bredd / 2 - ((n - 1) * steg) / 2;
  mynt.forEach(function (v, k) {
    const cx = start + k * steg;
    if (v >= 20) ritaSedel(cx, y0 + hojd / 2, Math.min(steg * 0.92, r * 2.5), r * 1.55, v);
    else ritaMynt(cx, y0 + hojd / 2, r, v);
  });
}

function ritaPrisSkylt(cx, cy, text) {
  ctx.font = '700 ' + Math.round(scen.h * 0.11) + 'px system-ui, sans-serif';
  const m = ctx.measureText(text).width;
  const w = m + scen.h * 0.12, h = scen.h * 0.19;
  ctx.beginPath();
  ctx.roundRect(cx - w / 2, cy - h / 2, w, h, h * 0.25);
  ctx.fillStyle = '#fff';
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = '#C9BFA9';
  ctx.stroke();
  ctx.fillStyle = '#2C2A26';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, cx, cy + 2);
}

function ritaSak(namn, cx, cy, s) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.lineWidth = Math.max(3, s * 0.05);
  ctx.strokeStyle = '#2C2A26';
  if (namn === 'glass') {
    ctx.beginPath(); ctx.moveTo(-s * 0.42, -s * 0.05); ctx.lineTo(0, s * 0.62);
    ctx.lineTo(s * 0.42, -s * 0.05); ctx.closePath();
    ctx.fillStyle = '#E9C68B'; ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(-s * 0.18, -s * 0.22, s * 0.28, 0, 7); ctx.fillStyle = '#F2A0B5'; ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(s * 0.20, -s * 0.22, s * 0.28, 0, 7); ctx.fillStyle = '#FBF7EF'; ctx.fill(); ctx.stroke();
  } else if (namn === 'bok') {
    /* a closed book: dark spine, cover, page edges and a title band */
    ctx.beginPath(); ctx.roundRect(-s * 0.4, -s * 0.38, s * 0.86, s * 0.76, s * 0.04);
    ctx.fillStyle = '#FBF7EF'; ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.roundRect(-s * 0.5, -s * 0.38, s * 0.86, s * 0.76, s * 0.06);
    ctx.fillStyle = '#8FB7D9'; ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.roundRect(-s * 0.5, -s * 0.38, s * 0.16, s * 0.76, s * 0.06);
    ctx.fillStyle = '#4F7FA8'; ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.roundRect(-s * 0.22, -s * 0.2, s * 0.46, s * 0.16, s * 0.03);
    ctx.fillStyle = '#FBF7EF'; ctx.fill();
    ctx.lineWidth = Math.max(2, s * 0.025);
    [-0.2, 0, 0.2].forEach(function (k) { ctx.beginPath(); ctx.moveTo(s * 0.38, s * k); ctx.lineTo(s * 0.44, s * k); ctx.stroke(); });
  } else if (namn === 'apple') {
    ctx.beginPath(); ctx.arc(0, s * 0.08, s * 0.40, 0, 7); ctx.fillStyle = '#D9534F'; ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, -s * 0.3); ctx.lineTo(s * 0.05, -s * 0.52); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(s * 0.18, -s * 0.5, s * 0.14, s * 0.07, -0.5, 0, 7); ctx.fillStyle = '#5C9E52'; ctx.fill();
  } else if (namn === 'boll') {
    /* a football: white ball with a black patch in the middle and part-patches at the edge */
    const r = s * 0.42;
    ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.fillStyle = '#FBF7EF'; ctx.fill();
    ctx.save(); ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.clip();
    ctx.fillStyle = '#2C2A26';
    const patch = function (px, py, pr) {
      ctx.beginPath();
      for (let k = 0; k < 5; k++) {
        const a = -Math.PI / 2 + k * Math.PI * 2 / 5;
        ctx.lineTo(px + Math.cos(a) * pr, py + Math.sin(a) * pr);
      }
      ctx.closePath(); ctx.fill();
    };
    patch(0, 0, r * 0.34);
    for (let k = 0; k < 5; k++) {
      const a = -Math.PI / 2 + k * Math.PI * 2 / 5;
      patch(Math.cos(a) * r * 1.02, Math.sin(a) * r * 1.02, r * 0.3);
    }
    ctx.restore();
    ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.stroke();
  } else if (namn === 'penna') {
    ctx.beginPath(); ctx.roundRect(-s * 0.44, -s * 0.12, s * 0.78, s * 0.24, s * 0.04);
    ctx.fillStyle = '#F0C24B'; ctx.fill(); ctx.stroke();
    /* pink eraser and its metal band at the back end */
    ctx.beginPath(); ctx.roundRect(-s * 0.54, -s * 0.12, s * 0.12, s * 0.24, s * 0.05);
    ctx.fillStyle = '#F2A0B5'; ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.rect(-s * 0.44, -s * 0.12, s * 0.07, s * 0.24);
    ctx.fillStyle = '#B9B4AA'; ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(s * 0.34, -s * 0.12); ctx.lineTo(s * 0.54, 0); ctx.lineTo(s * 0.34, s * 0.12);
    ctx.closePath(); ctx.fillStyle = '#EBD9B4'; ctx.fill(); ctx.stroke();
    /* graphite tip */
    ctx.beginPath(); ctx.moveTo(s * 0.45, -s * 0.055); ctx.lineTo(s * 0.55, 0); ctx.lineTo(s * 0.45, s * 0.055);
    ctx.closePath(); ctx.fillStyle = '#2C2A26'; ctx.fill();
  }
  ctx.restore();
}

function ritaMobil(cx, cy, s) {
  ctx.beginPath();
  ctx.roundRect(cx - s * 0.28, cy - s * 0.46, s * 0.56, s * 0.92, s * 0.10);
  ctx.fillStyle = '#3A3A3C'; ctx.fill();
  ctx.beginPath();
  ctx.roundRect(cx - s * 0.22, cy - s * 0.38, s * 0.44, s * 0.72, s * 0.05);
  ctx.fillStyle = '#FBF7EF'; ctx.fill();
  ctx.fillStyle = '#2E7D4F';
  ctx.font = '700 ' + Math.round(s * 0.20) + 'px system-ui, sans-serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('Swish', cx, cy - s * 0.02);
}

function layout() {
  const r = scen.getBoundingClientRect();
  if (!r.width || !r.height) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  duk.width = Math.round(r.width * dpr);
  duk.height = Math.round(r.height * dpr);
  duk.style.width = r.width + 'px';
  duk.style.height = r.height + 'px';
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  rita(r.width, r.height);
}

function rita(w, h) {
  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = '#FBF7EF';
  ctx.fillRect(0, 0, w, h);
  const n = niva(), u = uppgift();
  if (!u) return;

  if (n.typ === 'rakna') {
    /* pengarna håller sig till vänster om Kotten i hörnet */
    ritaPengar(u.mynt, w * 0.04, h * 0.10, w * 0.70, h * 0.80);
  } else if (n.typ === 'betala') {
    const s = Math.min(h * 0.52, w * 0.22);
    ritaSak(u.sak, w * 0.5, h * 0.42, s);
    ritaPrisSkylt(w * 0.5, h * 0.86, u.pris + ' kr');
  } else if (u.typ === 'form') {
    ritaMobil(w * 0.5, h * 0.5, Math.min(h * 0.8, w * 0.5));
  } else {
    const s = Math.min(h * 0.36, w * 0.17);
    ritaSedel(w * 0.5, h * 0.34, s * 2.2, s * 1.1, u.betalar);
    ritaPrisSkylt(w * 0.5, h * 0.82, u.pris + ' kr');
  }
}

/* ---------- uppgifter ---------- */
function niva() { return D.nivaer[S.niva]; }
function uppgift() { return niva().uppgifter[S.i]; }

function visaPrickar() {
  const p = $('#prickar');
  p.innerHTML = '';
  niva().uppgifter.forEach(function (_, k) {
    const i = document.createElement('i');
    if (k < S.i) i.className = 'gjord';
    if (k === S.i) i.className = 'nu';
    p.appendChild(i);
  });
}

function kortText(k) {
  if (Array.isArray(k)) return k.join(' + ') + ' kr';
  if (typeof k === 'number') return k + ' kr';
  return String(k);
}

function arRatt(k, u, n) {
  if (n.typ === 'betala') return D.summa(k) === u.pris;
  return k === D.svar(u, n);
}

function visaKort() {
  const rad = $('#kortrad');
  const n = niva(), u = uppgift();
  rad.innerHTML = '';
  // blandade, så att rätt svar inte alltid ligger på samma plats
  const kort = D.kortFor(u, n).slice();
  for (let j = kort.length - 1; j > 0; j--) {
    const r = Math.floor(Math.random() * (j + 1));
    const t = kort[j]; kort[j] = kort[r]; kort[r] = t;
  }
  kort.forEach(function (k) {
    const b = document.createElement('button');
    b.kort = k;
    b.type = 'button';
    b.className = 'kort';
    b.innerHTML = '<span class="korttext">' + kortText(k) + '</span>';
    b.setAttribute('aria-label', kortText(k));
    b.addEventListener('click', function () { svara(b, k); });
    rad.appendChild(b);
  });
}

function startNiva(nr, tyst) {
  S.niva = nr;
  S.i = 0;
  S.fel = 0;
  S.svarat = false;
  S.hint = false;
  $('#nivaKnapp').textContent = niva().namn;
  $('#ruta').hidden = true;
  $('#stjarnText').textContent = S.stjarnor[nr];
  visaPrickar();
  visaUppgift();
  if (!tyst) tala(niva().intro);
}

function visaUppgift() {
  const n = niva(), u = uppgift();
  S.svarat = false;
  S.fel = 0;
  S.hint = false;
  $('#fragText').textContent = D.fraga(u, n);
  $('#svarText').textContent = '';
  $('#svarText').className = '';
  $('#nasta').hidden = true;
  $('#kotte').className = 'hopp';
  setTimeout(function () { $('#kotte').className = ''; }, 300);
  visaPrickar();
  visaKort();
  layout();
  tala(D.fraga(u, n));
}

function svara(knapp, k) {
  if (S.svarat) return;
  const n = niva(), u = uppgift();
  if (arRatt(k, u, n)) {
    S.svarat = true;
    S.hint = false;
    S.stjarnor[S.niva] += S.fel === 0 ? 1 : 0;
    $('#stjarnText').textContent = S.stjarnor[S.niva];
    knapp.classList.add('ratt');
    $('#svarText').textContent = 'Rätt!';
    $('#svarText').className = 'ratt';
    $('#kotte').innerHTML = kotten('firar');
    $('#kotte').className = 'hopp';
    tala('Rätt!');
    if (window.skolappar && window.skolappar.event) window.skolappar.event('round_done', 100);
    setTimeout(function () {
      $('#kotte').className = '';
      $('#kotte').innerHTML = kotten('glad');
      $('#nasta').hidden = false;
    }, 900);
    return;
  }

  S.fel += 1;
  knapp.classList.add('fel');
  setTimeout(function () { knapp.classList.remove('fel'); }, 500);
  $('#svarText').className = 'fel';
  if (S.fel === 1) {
    $('#svarText').textContent = 'Nästan. Räkna pengarna en gång till.';
    tala('Nästan. Räkna pengarna en gång till.');
    if (window.skolappar && window.skolappar.event) window.skolappar.event('hint');
  } else {
    S.hint = true;
    $('#svarText').textContent = 'Titta på kortet som pulserar. Där är svaret.';
    tala('Titta på kortet som pulserar. Där är svaret.');
    pulsaRatt();
  }
}

function pulsaRatt() {
  const n = niva(), u = uppgift();
  const knappar = [].slice.call(document.querySelectorAll('#kortrad .kort'));
  knappar.forEach(function (b) {
    if (arRatt(b.kort, u, n)) b.classList.add('puls');
  });
}

function nasta() {
  if (!S.svarat) return;
  S.i += 1;
  if (S.i >= niva().uppgifter.length) return klartNiva();
  visaUppgift();
}

function klartNiva() {
  const sista = S.niva === D.nivaer.length - 1;
  $('#ruta').hidden = false;
  $('#rutaKotte').innerHTML = kotten(sista ? 'firar' : 'hejar');
  $('#rutaText').textContent = sista ? 'Alla nivåer är klara! Du kan pengar!' : 'Nivån är klar!';
  $('#rutaSiffra').textContent = 'Du har ' + S.stjarnor[S.niva] + ' av ' +
    niva().uppgifter.length + ' stjärnor på den här nivån.';
  $('#rutaKnapp').textContent = sista ? '↺' : '▶';
  tala(sista ? 'Alla nivåer är klara! Du kan pengar!' : 'Nivån är klar!');
  if (window.skolappar && window.skolappar.event) {
    window.skolappar.event('level', S.niva + 1);
    if (sista) window.skolappar.event('round_done', 100);
  }
}

/* ---------- start ---------- */
function starta() {
  $('#startskarm').hidden = true;
  $('#hud').hidden = false;
  $('#spel').hidden = false;
  $('#kotte').innerHTML = kotten('glad');
  startNiva(0);
  layout();
  if (window.skolappar && window.skolappar.event) window.skolappar.event('round_start');
}

function init() {
  duk = $('#duk');
  ctx = duk.getContext('2d');
  scen = $('#scen');
  $('#kotte').innerHTML = kotten('glad');
  $('#startkotte').innerHTML = kotten('glad');

  $('#spela').addEventListener('click', starta);
  $('#nasta').addEventListener('click', nasta);

  $('#nivaKnapp').addEventListener('click', function () {
    startNiva((S.niva + 1) % D.nivaer.length);
  });

  $('#rutaKnapp').addEventListener('click', function () {
    const n2 = S.niva + 1;
    if (n2 >= D.nivaer.length) {
      S.stjarnor = [0, 0, 0];
      startNiva(0);
    } else {
      startNiva(n2);
    }
  });

  $('#ljud').addEventListener('click', function () {
    S.ljud = !S.ljud;
    this.textContent = S.ljud ? '🔊' : '🔇';
    this.setAttribute('aria-pressed', String(S.ljud));
    this.setAttribute('aria-label', S.ljud ? 'Stäng av ljudet' : 'Sätt på ljudet');
    if (!S.ljud) {
      if (window.__rostStopp) window.__rostStopp();
      if (window.skolappar && window.skolappar.event) window.skolappar.event('sound_off');
    }
  });

  /* tangentbord: 1, 2, 3 väljer kort, Enter går vidare */
  document.addEventListener('keydown', function (ev) {
    if ($('#spel').hidden) return;
    const knappar = document.querySelectorAll('#kortrad .kort');
    const nr = ['1', '2', '3'].indexOf(ev.key);
    if (nr >= 0 && knappar[nr] && !S.svarat) { knappar[nr].click(); ev.preventDefault(); }
    if ((ev.key === 'Enter' || ev.key === ' ') && !$('#nasta').hidden) { nasta(); ev.preventDefault(); }
  });

  window.addEventListener('resize', function () { if (!$('#spel').hidden) layout(); });

  window.__game = {
    S: S, startNiva: startNiva, visaUppgift: visaUppgift, svara: svara,
    nasta: nasta, niva: niva, uppgift: uppgift, arRatt: arRatt
  };
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
else init();
})();
