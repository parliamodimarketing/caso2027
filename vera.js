/* VÉRA: gruppo, invio delle risposte alla docente, prima lettura di Luca */
{
const URL_RACCOLTA = ''; // indirizzo dell'app web Google Apps Script: lo inserisce la docente
const EN = document.documentElement.lang === 'en';
const T = EN ? {
  gh: 'Your group', gp: 'Before you start, write your group’s name and each member’s name and email. Your lecturer will send feedback on your answers to these addresses.',
  gn: 'Group name', skip: 'Skip (preview)', mn: 'Name and surname', me: 'Email', add: 'Add a member', save: 'Save the group', saved: 'Group saved.',
  need: 'Write the group name and at least one member with a valid email.', lock: 'First save your group, above.',
  bar: 'Group: ', ch: 'change', priv: 'Names and emails are used only to send you feedback on this case.',
  sent: 'Your answers have been sent to your lecturer.', sending: 'Sending your answers…', fail: 'Sending failed. Check your connection and confirm again.',
  prev: 'In this preview answers are not sent: use the course link.', nocfg: 'Collection of answers is not active yet.',
  lh: 'Luca · a first reading of your reasoning', li: 'I won’t tell you whether your choice is right: we’ll see that in class. I can tell you whether your reasoning holds up.',
  c_why: ['You cite a precise figure.', 'Your reasoning has no number: which figure is guiding you?'],
  c_ver: ['Your measure can be checked.', 'Your measure has no number to watch: how would you know you were wrong?'],
  c_reply: ['You answer the team’s objection.', 'Your reply to the team is too short to hold up in class.'],
  c_doubt: ['You weighed an alternative.', 'You didn’t say which option you left out, and why.'],
  c_md: ['You name a moment of the journey and say why.', 'Which moment of the journey do you mean, and which data shows it?'],
  c_pe: ['You link the journeys to a force from stage 01.', 'I cannot see the link with the forces from stage 01: which one do you find, and where?'],
  c_ex: ['Your explanation says what decides each choice.', 'Your explanation stays general: say, for each person, what decided the choice.'],
  c_ev: ['You cite facts that can be found in the story.', 'I cannot find the facts you cite in the story: reread it and use its words.'],
  c_elo: ['Your own action starts from customers.', 'It looks to me like a product or selling action: is it really for the customer?', 'I cannot tell whether your action starts from customers: be ready to explain it in class.'],
  ok: 'Your reasoning holds up. In class we’ll see whether the choice does too.', mid: 'A good base, but one point is still weak: work on it before class.', ko: 'Your reasoning is still fragile: work on the points above before class.'
} : {
  gh: 'Il vostro gruppo', gp: 'Prima di cominciare scrivete il nome del gruppo e, per ogni componente, nome e mail. La docente vi manderà a questi indirizzi un feedback sulle vostre risposte.',
  gn: 'Nome del gruppo', skip: 'Salta (anteprima)', mn: 'Nome e cognome', me: 'Mail', add: 'Aggiungi un componente', save: 'Salva il gruppo', saved: 'Gruppo salvato.',
  need: 'Scrivete il nome del gruppo e almeno un componente con una mail valida.', lock: 'Prima salvate il vostro gruppo, qui sopra.',
  bar: 'Gruppo: ', ch: 'cambia', priv: 'Nomi e mail servono solo per inviarvi il feedback su questo caso.',
  sent: 'Le vostre risposte sono state inviate alla docente.', sending: 'Invio delle risposte…', fail: 'Invio non riuscito. Controllate la connessione e confermate di nuovo.',
  prev: 'In questa anteprima le risposte non vengono inviate: usate il link del corso.', nocfg: 'La raccolta delle risposte non è ancora attiva.',
  lh: 'Luca · una prima lettura del vostro ragionamento', li: 'Non vi dico se la scelta è giusta: quello lo vediamo in aula. Vi dico se il ragionamento regge.',
  c_why: ['Citate un dato preciso.', 'Nel ragionamento non c’è un numero: quale dato vi guida?'],
  c_ver: ['La vostra misura si può verificare.', 'Nella misura manca un numero da guardare: come capireste di aver sbagliato?'],
  c_reply: ['Rispondete all’obiezione del team.', 'La risposta al team è troppo breve per reggere in aula.'],
  c_doubt: ['Avete pesato un’alternativa.', 'Non avete detto quale opzione avete escluso, e perché.'],
  c_md: ['Indicate un momento del percorso e dite perché.', 'Quale momento del percorso intendete, e quale dato lo mostra?'],
  c_pe: ['Collegate i percorsi a una forza della tappa 01.', 'Non vedo il legame con le forze della tappa 01: quale ritrovate, e dove?'],
  c_ex: ['La spiegazione dice che cosa decide ciascuna scelta.', 'La spiegazione resta generale: dite, per ciascuno, che cosa ha deciso la scelta.'],
  c_ev: ['Citate fatti che si ritrovano nella storia.', 'Non ritrovo nella storia i fatti che citate: rileggetela e usate le sue parole.'],
  c_elo: ['La vostra azione parte dai clienti.', 'Mi sembra un’azione di prodotto o di vendita: è davvero per il cliente?', 'Non riesco a capire se la vostra azione parte dai clienti: preparatevi a spiegarlo in aula.'],
  ok: 'Il ragionamento regge. In aula vediamo se regge anche la scelta.', mid: 'Buona base, ma un punto è ancora debole: lavorateci prima dell’aula.', ko: 'Il ragionamento è ancora fragile: lavorate sui punti qui sopra prima dell’aula.'
};
const KEY = 'vera-gruppo';
const PREVIEW = !/github\.io$/.test(location.hostname) || location.hash === '#prova';
const get = () => { try { return JSON.parse(localStorage.getItem(KEY) || 'null') } catch (e) { return null } };
const put = g => { try { localStorage.setItem(KEY, JSON.stringify(g)) } catch (e) {} };
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const okMail = m => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(m);

const css = document.createElement('style');
css.textContent = `.vg{background:#f4f1ec;color:#171615;border-radius:18px;padding:20px;margin:0 auto 24px;max-width:1180px;font:16px/1.5 Inter,system-ui,sans-serif}
.vg h2{font:800 24px/1.15 "Inter Tight",Inter,sans-serif;margin:0 0 6px;color:#171615}.vg p{margin:0 0 12px;color:#4a4540;font-size:15px}
.vg label{display:block;font-size:13px;font-weight:600;margin:8px 0 4px;color:#171615}
.vg input{width:100%;font:16px Inter,sans-serif;padding:10px 12px;border:1px solid #cfc8bd;border-radius:10px;background:#fff;color:#171615;min-height:44px}
.vg .row{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:8px;margin-bottom:6px}
.vg button{font:600 15px Inter,sans-serif;border:0;border-radius:999px;padding:11px 18px;min-height:44px;cursor:pointer;margin:10px 8px 0 0}
.vg .pri{background:#e87722;color:#1a0d02}.vg .sec{background:#fff;color:#171615;border:1px solid #cfc8bd}
.vg button:focus-visible,.vg input:focus-visible{outline:3px solid #e87722;outline-offset:2px}
.vg .msg{font-size:14px;margin-top:8px;color:#a14a00;min-height:1em}.vg .small{font-size:12px;color:#6f685f;margin-top:10px}
.vbar{max-width:1180px;margin:0 auto 12px;font:14px Inter,sans-serif;color:inherit;opacity:.85}.vbar button{font:inherit;background:none;border:0;color:#e87722;text-decoration:underline;cursor:pointer;padding:0 4px;min-height:32px}
.vl{margin-top:16px;border-left:4px solid #e87722;padding:12px 14px;background:rgba(232,119,34,.08);border-radius:0 12px 12px 0}
.vl h4{margin:0 0 6px;font:700 16px Inter,sans-serif}.vl ul{margin:6px 0;padding-left:0;list-style:none}.vl li{margin:4px 0}.vl .s{font-size:13px;margin-top:8px;opacity:.85}
@media(max-width:560px){.vg .row{grid-template-columns:1fr}}`;
document.head.appendChild(css);

function form(g, done) {
  const box = document.createElement('section');
  box.className = 'vg'; box.id = 'vgruppo';
  const ms = (g && g.membri && g.membri.length) ? g.membri : [{ n: '', e: '' }, { n: '', e: '' }, { n: '', e: '' }];
  const row = (m, i) => `<div class="row"><div><label for="vgn${i}">${T.mn}</label><input id="vgn${i}" value="${esc(m.n)}" autocomplete="name"></div><div><label for="vge${i}">${T.me}</label><input id="vge${i}" type="email" value="${esc(m.e)}" autocomplete="email"></div></div>`;
  box.innerHTML = `<h2>${T.gh}</h2><p>${T.gp}</p><label for="vgname">${T.gn}</label><input id="vgname" value="${esc(g && g.gruppo)}"><div id="vgrows">${ms.map(row).join('')}</div>
<button type="button" class="sec" id="vgadd">${T.add}</button><button type="button" class="pri" id="vgsave">${T.save}</button>${PREVIEW ? `<button type="button" class="sec" id="vgskip">${T.skip}</button>` : ''}<div class="msg" id="vgmsg" role="status"></div><div class="small">${T.priv}</div>`;
  let n = ms.length;
  if (PREVIEW) setTimeout(() => { const k = box.querySelector('#vgskip'); if (k) k.onclick = () => box.remove() });
  box.querySelector('#vgadd').onclick = () => { if (n < 8) box.querySelector('#vgrows').insertAdjacentHTML('beforeend', row({ n: '', e: '' }, n++)) };
  box.querySelector('#vgsave').onclick = () => {
    const gruppo = box.querySelector('#vgname').value.trim();
    const membri = [];
    for (let i = 0; i < n; i++) { const a = box.querySelector('#vgn' + i), b = box.querySelector('#vge' + i); if (a && b && (a.value.trim() || b.value.trim())) membri.push({ n: a.value.trim(), e: b.value.trim() }) }
    const msg = box.querySelector('#vgmsg');
    if (!gruppo || !membri.length || membri.some(m => !m.n || !okMail(m.e))) { msg.textContent = T.need; return }
    const ng = { gruppo, membri }; put(ng); msg.textContent = T.saved; done(ng, box);
  };
  return box;
}
function bar(g, host, before) {
  const b = document.createElement('div'); b.className = 'vbar'; b.id = 'vbar';
  b.innerHTML = `${T.bar}<b>${esc(g.gruppo)}</b> · ${esc(g.membri.map(m => m.n).join(', '))} <button type="button">${T.ch}</button>`;
  b.querySelector('button').onclick = () => { const f = form(g, (ng, box) => { box.replaceWith(bar(ng, host, null)) }); b.replaceWith(f); f.querySelector('#vgname').focus() };
  if (before) host.insertBefore(b, before); else host.appendChild(b);
  return b;
}
function mount(host, before) {
  const g = get();
  if (g) return bar(g, host, before);
  const f = form(null, (ng, box) => box.replaceWith(bar(ng, host, null)));
  if (before) host.insertBefore(f, before); else host.appendChild(f);
}

const tappa = document.documentElement.getAttribute('data-tappa') || document.body.getAttribute('data-tappa') || (document.querySelector('[data-tappa]') || {}).getAttribute?.('data-tappa');
const isTappa = /\/\d\d-\d{4}(-a)?\.html$/.test(location.pathname);

if (!isTappa) {
  /* indice delle tappe: gruppo prima di aprire una tappa */
  const list = document.getElementById('list');
  if (list) {
    mount(list.parentNode, list);
    const LIVE = /github\.io$/.test(location.hostname) && location.hash !== '#prova';
    addEventListener('submit', e => { if (LIVE && !get()) { e.preventDefault(); e.stopImmediatePropagation(); const m = e.target.querySelector('.msg'); if (m) m.textContent = T.lock; const f = document.getElementById('vgname'); if (f) f.focus() } }, true);
  }
} else {
  const first = document.querySelector('main > section, main > header, body > section, body > header');
  const anchor = document.getElementById('storia') || (first && first.nextElementSibling);
  if (anchor) mount(anchor.parentNode, anchor);
  document.addEventListener('click', e => { if (e.target.closest && e.target.closest('#final')) { snap(); setTimeout(after, 300) } }, true);
}


/* la domanda della sessione (dal syllabus) e la risposta finale del gruppo */
const DOM = EN ? {
  '01': 'In which market does our company operate, and which opportunities to create value can we identify?',
  '02': 'How do our company’s potential customers look for information and choose?',
  '03': 'What experience do we want to offer our company’s customers?',
  '04': 'Which customers could our company address, and which needs do we intend to meet first?'
} : {
  '01': 'In quale mercato si inserisce la nostra impresa e quali opportunità di creazione di valore possiamo identificare?',
  '02': 'Come cercano informazioni e scelgono i potenziali clienti della nostra impresa?',
  '03': 'Quale esperienza vogliamo offrire ai clienti della nostra impresa?',
  '04': 'A quali clienti potrebbe rivolgersi la nostra impresa e quali bisogni intendiamo soddisfare prioritariamente?'
};
const TD = EN ? { k: 'The question of the session', p: 'Today’s decision helps you answer it. Before the plenary discussion your group writes its answer at the end of the page.', fk: 'Your group’s answer', fp: 'Write it at the end of your group work, before the plenary: four or five lines, starting from the decision you took and the data behind it. It reaches your lecturer and you will get feedback.', ph: 'Our answer…', btn: 'Send our answer', short: 'Write at least three lines.', ok: 'Answer sent to your lecturer. You can still correct it and send it again.', nosend: 'Answer saved on this device.' }
 : { k: 'La domanda della sessione', p: 'La decisione di oggi vi aiuta a rispondere. Prima della plenaria il vostro gruppo scrive la sua risposta nel riquadro in fondo alla pagina.', fk: 'La risposta del vostro gruppo', fp: 'Scrivetela alla fine del lavoro in gruppo, prima della plenaria: quattro o cinque righe, partendo dalla decisione presa e dai dati che la reggono. Arriva alla docente e riceverete un feedback.', ph: 'La nostra risposta…', btn: 'Invia la risposta', short: 'Scrivete almeno tre righe.', ok: 'Risposta inviata alla docente. Potete ancora correggerla e inviarla di nuovo.', nosend: 'Risposta salvata su questo dispositivo.' };
const css2 = document.createElement('style');
css2.textContent = `.vq{max-width:1180px;margin:0 auto 18px;background:#e87722;color:#1a0d02;border-radius:18px;padding:18px 20px;font:16px/1.5 Inter,system-ui,sans-serif}
.vq .k{font-size:13px;font-weight:700;margin-bottom:4px;color:#1a0d02}.vq b{display:block;font:800 clamp(20px,3vw,26px)/1.2 "Inter Tight",Inter,sans-serif;margin-bottom:6px}.vq p{margin:0;font-size:14px;color:#2b1503}
.vf{margin-top:16px;background:#f4f1ec;color:#171615;border-radius:14px;padding:16px}.vf h4{margin:0 0 4px;font:800 18px/1.2 "Inter Tight",Inter,sans-serif;color:#171615}.vf .q{font-weight:600;margin:6px 0}.vf p{margin:0 0 8px;font-size:14px;color:#4a4540}
.vf textarea{width:100%;min-height:130px;font:16px/1.5 Inter,sans-serif;padding:10px 12px;border:1px solid #cfc8bd;border-radius:10px;background:#fff;color:#171615}
.vf button{font:600 15px Inter,sans-serif;border:0;border-radius:999px;padding:11px 18px;min-height:44px;cursor:pointer;margin-top:10px;background:#e87722;color:#1a0d02}.vf .m{font-size:14px;margin-top:8px;color:#a14a00;min-height:1em}`;
document.head.appendChild(css2);
const NT = (location.pathname.match(/(\d\d)-\d{4}(?:-a)?\.html$/) || [])[1];
if (isTappa && NT && DOM[NT]) {
  const q = document.createElement('section'); q.className = 'vq'; q.id = 'vdomanda';
  q.innerHTML = `<div class="k">${TD.k}</div><b>${DOM[NT]}</b><p>${TD.p}</p>`;
  const h = document.querySelector('h1'), lead = h && h.nextElementSibling;
  if (lead) { q.style.margin = '18px 0'; lead.after(q) }
  else { const a = document.getElementById('storia'); if (a) a.parentNode.insertBefore(q, a) }
}
const RK = 'vera-risposta-' + location.pathname.split('/').slice(-2).join('/');
function finalBox() {
  if (!NT || !DOM[NT] || document.getElementById('vfinal')) return;
  let draft = ''; try { draft = localStorage.getItem(RK) || '' } catch (e) {}
  const sec = document.createElement('section');
  sec.className = 'band'; sec.id = 'vfinal-band';
  sec.innerHTML = `<div class="w"><div class="vf" id="vfinal"><div class="k" style="color:#a14a00;font-size:13px;font-weight:700">${TD.k}</div><h4>${TD.fk}</h4><div class="q">${DOM[NT]}</div><p>${TD.fp}</p><label for="vrisposta" style="position:absolute;left:-9999px">${TD.fk}</label><textarea id="vrisposta" placeholder="${TD.ph}">${esc(draft)}</textarea><button type="button" id="vrsend">${TD.btn}</button><div class="m" id="vrmsg" role="status"></div></div></div>`;
  const anchor = document.getElementById('stampa') || document.querySelector('footer');
  if (anchor) anchor.parentNode.insertBefore(sec, anchor); else document.body.appendChild(sec);
  const t = document.getElementById('vrisposta');
  t.addEventListener('input', () => { try { localStorage.setItem(RK, t.value) } catch (e) {} });
  document.getElementById('vrsend').onclick = async () => {
    const m = document.getElementById('vrmsg'), v = t.value.trim();
    if (v.length < 120) { m.textContent = TD.short; return }
    const r = await post({ tipo: 'risposta', risposta: v.slice(0, 4000) });
    m.textContent = r === 'ok' ? TD.ok : r === 'prev' ? T.prev : r === 'nocfg' ? TD.nosend + ' ' + T.nocfg : r === 'nogroup' ? T.lock : T.fail;
  };
}
if (isTappa) finalBox();

let SNAP = {};
function snap() {
  SNAP = {}; PICK = null;
  for (const n of ['pj', 'mo', 'mp']) { const i = document.querySelector(`input[name="${n}"]:checked`); if (i) { const l = i.closest('label') || document.querySelector(`label[for="${i.id}"]`); const b = l && (l.querySelector('b,strong') || l); PICK = { n, v: i.value, t: b ? b.innerText.split('\n')[0].trim() : '' }; break } }
  document.querySelectorAll('textarea, select, input[type=text], input[type=number], input:not([type])').forEach(i => { if (i.id && !/^vg/.test(i.id)) SNAP[i.id] = i.value.trim() });
}
function val(id) { return id in SNAP ? SNAP[id] : null }
const Q = EN ? {
  mk: { vendita: 'If sales are down 1%, what tells you a discount is needed rather than a pause?', prodotto: 'Kodak made the best film: what tells you people want a connected bottle?', produzione: 'If you compete on cost with Quechua, how does VÉRA win?', cliente: 'What will you do in the coming months, while you find out what is changing for customers?' },
  mp: { prodotto: 'Replaceable caps came from listening to customers: has VÉRA really been only product-oriented?', vendita: 'Where did the growth come from: a push in shops or a new model?', cliente: 'If VÉRA was customer-oriented, why has the user survey never been discussed?', produzione: 'What does VÉRA produce, if partners manufacture for it?' },
  mo: { con: 'How will you show in June that VÉRA got onto the lists, if sales don’t move straight away?', val: 'The reviews score 3.9: will you work on the score, or on who reads them?', acq: 'The +18% came from 12 chosen shops: what makes you think it holds in the others?', dop: 'Word of mouth takes 12–18 months: what will you bring in June?' },
  pj: { everyday: 'If design is where you score lowest, what makes your style credible?', conscious: 'What do you promise on durability while spare parts are postponed?', practical: 'Where does the growth Elena asks for come from, if you stay on the core?', active: 'What makes you think you can win where pressure is high and credibility 58%?', smart: 'Who would believe VÉRA without sensors or apps?', tutti: 'If the launch is for everyone, who would choose it first, and why?', soddisf: 'What are the 85% satisfied with: the product or the experience?', recensioni: 'After your reply, what changes for someone who cannot find the spare part?', uso: 'Who chooses the bottle in corporate supplies, and who uses it?', tenuta: 'For whom does leak-proofing decide the choice, and how many are they?', indagare: 'What will VÉRA do in spring, while it waits for the answers?', design: 'If design weighs 0.2 for Marta, whom do you risk losing?', prezzo: 'What exactly do 42% and 34% measure?', ai: 'If VÉRA gets into the AI shortlist, where can it still lose Davide?', scelta: 'Product sheets help people choosing: what happens to existing customers looking for a spare part?', pulizia: 'Andrea says it can be done: but what does it change in the share?', ricambi: 'How will people who have yet to choose you find out that spare parts are now easy to find?', meta: 'What do you take to distributors in March, if neither project is ready?' }
} : {
  mk: { vendita: 'Se le vendite calano dell’1%, che cosa vi dice che serve uno sconto e non è una pausa?', prodotto: 'Kodak faceva la pellicola migliore: che cosa vi dice che le persone vogliono una borraccia connessa?', produzione: 'Se competete sul costo con Quechua, su che cosa vince VÉRA?', cliente: 'Che cosa fate nei prossimi mesi, mentre scoprite che cosa sta cambiando per i clienti?' },
  mp: { prodotto: 'Tappi e guarnizioni sostituibili sono nati ascoltando i clienti: VÉRA è stata davvero solo orientata al prodotto?', vendita: 'Da dove sono nate le crescite: da una spinta nei negozi o da un modello nuovo?', cliente: 'Se VÉRA era orientata al cliente, perché la ricerca sugli utenti non è mai stata discussa?', produzione: 'Che cosa produce VÉRA, se fa produrre da partner?' },
  mo: { con: 'Come dimostrerete a giugno che VÉRA è entrata nelle liste, se le vendite non si muovono subito?', val: 'Le recensioni hanno un voto di 3,9: lavorate sul voto o su chi le legge?', acq: 'Il +18% veniva da 12 negozi scelti: che cosa vi fa pensare che regga negli altri?', dop: 'Il passaparola richiede 12–18 mesi: che cosa portate a giugno?' },
  pj: { everyday: 'Se sul design siete il brand più debole, che cosa rende credibile il vostro stile?', conscious: 'Che cosa promettete sulla durata, mentre i ricambi sono rinviati?', practical: 'Da dove viene la crescita che chiede Elena, se restate sul core?', active: 'Che cosa vi fa pensare di vincere dove la pressione è alta e la credibilità 58%?', smart: 'Chi crederebbe a VÉRA senza sensori né app?', tutti: 'Se il lancio è per tutti, chi lo sceglierebbe per primo, e perché?', soddisf: 'Di che cosa è soddisfatto quell’85%: del prodotto o dell’esperienza?', recensioni: 'Dopo la vostra risposta, che cosa cambia per chi non trova il ricambio?', uso: 'Nelle forniture alle aziende chi sceglie la borraccia, e chi la usa?', tenuta: 'Per chi la tenuta decide la scelta, e quanti sono?', indagare: 'Che cosa fa VÉRA in primavera, mentre aspetta le risposte?', design: 'Se per Marta il design pesa 0,2, chi rischiate di perdere?', prezzo: 'Che cosa misurano esattamente il 42% e il 34%?', ai: 'Se VÉRA entra nella rosa dell’AI, dove può ancora perdere Davide?', scelta: 'Le schede aiutano chi deve scegliere: che cosa succede a chi è già cliente e cerca un ricambio?', pulizia: 'Andrea dice che si può fare: ma che cosa cambia nella quota?', ricambi: 'Come lo scopre chi deve ancora scegliervi, che ora i ricambi si trovano?', meta: 'Che cosa portate ai distributori a marzo, se nessun progetto è pronto?' }
};
const L2 = EN ? { pick: 'You chose: ', pickmp: 'For you, so far VÉRA has been oriented ', good: 'What works: ', imp: 'To strengthen before class', q: 'A question to bring to class', v_why: 'you start from a precise figure', v_reply: 'you answer the team with an argument', v_doubt: 'you weighed an alternative', v_ver: 'your measure can be checked', v_none: 'you took a clear position, which is the first step', v_evtxt: 'you cite facts from the story', v_expl: 'you explain how they choose', v_pest: 'you link the journeys to stage 01', v_mdv: 'you name the moment of truth and back it up', v_elown: 'your own action starts from customers' }
 : { pick: 'Avete scelto: ', pickmp: 'Per voi, finora VÉRA è stata orientata ', good: 'Che cosa funziona: ', imp: 'Da rafforzare prima dell’aula', q: 'Una domanda da portare in aula', v_why: 'partite da un dato preciso', v_reply: 'rispondete al team con un argomento', v_doubt: 'avete pesato un’alternativa', v_ver: 'la vostra misura si può verificare', v_none: 'avete preso una posizione chiara, ed è il primo passo', v_evtxt: 'citate fatti della storia', v_expl: 'spiegate come scelgono', v_pest: 'collegate i percorsi alla tappa 01', v_mdv: 'indicate il momento della verità e lo motivate', v_elown: 'la vostra azione parte dai clienti' };
const cut = t => { t = t.replace(/\s+/g, ' ').trim().replace(/[.;:!]+$/, ''); return t.length > 110 ? t.slice(0, 107).replace(/\s\S*$/, '') + '…' : t };
let PICK = null;
const KW = {
  fact: /tecnic|technic|durat|durab|material|chiusur|closure|confezion|packag|\bbox\b|ricerch|research|ascolt|listen|negozi|retailer|partner|ricamb|spare|guarnizion|gasket|tapp|\bcaps?\b|12[,.]99|124[,.]99|thermal|active/i,
  bad: /scont|discount|promo|nuov[oa] (modell|borracc)|new (model|bottle)|\bapp\b|pubblicit|advert|prezz[oi] più bass|lower price/i,
  good: /client|customer|utent|\buser|intervist|interview|osserv|observ|ascolt|listen|ricerc|research|bisogn|\bneed|occasion|feedback|recension|review|chi (la )?usa|who use|people who/i
};

// ---- lettura approfondita della tappa 03: che cosa dice il testo, non solo se ci sono parole ----
const X3 = {
  mom: {
    scelta: { kw: /scel[tg]|schede?|informaz|capacit|compatib|prima dell.acquist|si informa|confront|choos|sheet|inform|capacity|compatib|before buy|compar/i, dat: /\b96\b|32\s?%|0[,.]8\b|36\s?%|2 su 3|2 in 3|due catene|two chains/i },
    uso: { kw: /pulizi|pulir|lav[ao]|lavaggio|spazzol|nell.uso|ogni giorno|clean|wash|brush|in use|every day/i, dat: /\b75\b|25\s?%|0[,.]9\b|1[.,]?850|22\s?%/i },
    aiuto: { kw: /ricamb|assisten|aiuto|introvabil|non trova|guarnizion|tapp[oi] (rott|da cambi|nuov)|spare|service|help|can.?t find|cannot find|gasket/i, dat: /\b60\b|20\s?%|1[,.]9\b|50\s?%|30 su 60|30 of 60|40 su 60|40 of 60|uno su tre|one in three|28\s?%|[−-]\s?30\b/i },
    racconto: { kw: /recension|raccont|passaparola|consigli|review|word of mouth|tells? others|recommend/i, dat: /12\s?%|\b180\b|1[.,]?500|36\s?%|38\s?%/i }
  },
  ret: /torn|ritorn|riacquist|ricompr|fedel|detrattor|abbandon|lasci|cambi\w* (brand|borraccia)|altro brand|altra borraccia|passa(no)? a|perd|delus|scontent|come back|return|repeat|loyal|detractor|switch|another (brand|bottle)|lose|disappoint/i,
  freq: /più frequent|il più comune|più client|più persone|tanti|maggioranza|most (frequent|common)|most customers|more people|majority/i,
  trap85: /85\s?%|255/, trapIG: /4[,.]6|instagram/i, trapCall: /1[.,]?850|chiamat|calls?\b/i,
  pjm: { scelta: 'scelta', ricambi: 'aiuto', pulizia: 'uso', recensioni: 'racconto', soddisf: '', meta: '' },
  ver: {
    scelta: /recension|reclam|resi|domand|richiest|vendit|scaffal|negozi|penetraz|prova|review|complaint|return|question|request|sales|shelf|shop|penetration|trial/i,
    ricambi: /trovat|primo tentativo|found|first (attempt|try)|ricamb\w* (trovat|vendut|ordinat)|trova\w* il ricambio|riacquist|tornan|detrattor|richiest\w* (di |all.)assisten|spare\w* (found|sold|ordered)|find the spare|repeat|come back|detractor/i,
    pulizia: /chiamat|pulizi|guarnizion|intensit|uso|call|clean|gasket|intensity|use/i,
    recensioni: /recension|stell|voto|risposte|review|star|rating|repl/i,
    soddisf: /./, meta: /./
  },
  obj: {
    scelta: /già client|chi (è )?già|ricamb|existing|already|spare/i,
    ricambi: /negozi|espositor|distribut|scaffal|chi deve (ancora )?sceglier|recension|futur|nuovi client|shop|display|distribut|shelf|yet to choose|review|new customers/i,
    pulizia: /guarnizion|spazzol|basta|gasket|brush|enough/i,
    recensioni: /ricamb|introvabil|non cambia|resta|spare|still|doesn.t change/i,
    soddisf: /prodott|esperienz|recension|product|experience|review/i,
    meta: /marzo|tempo|pront|trattativ|march|time|ready|negotiat/i
  }
};
const T3 = EN ? {
  mn: { scelta: 'before buying (looking into it and choosing)', uso: 'in use (washing it every day)', aiuto: 'when help is needed (a cap, a gasket)', racconto: 'when the customer tells others (advice, reviews)' },
  none: 'I cannot tell which moment you mean: before buying, in use, when help is needed, or when the customer tells others?',
  many: 'You name several moments: which one really decides whether the customer comes back?',
  mgood: m => `you name a precise moment, ${T3.mn[m]}, and back it with a figure from that moment`,
  mnodat: m => `You name a moment, ${T3.mn[m]}: which figure shows that this is where customers decide? Look at that moment’s gap and detractors.`,
  mwrong: (m, o) => `The figure you cite concerns another moment, ${T3.mn[o]}, not ${T3.mn[m]}: which figure from your moment supports it?`,
  noret: 'Link the moment to the decision to come back: what happens next to someone disappointed there?',
  freq: 'You argue that it is the most frequent problem: is it also the most serious? Compare gaps and detractors.',
  t85: 'The 85% are satisfied with the product: what does that say about the experience?',
  tig: 'People who comment on Instagram already follow VÉRA: do they represent those who had a problem?',
  tcall: 'Does the number of calls measure how serious a problem is? Who does not call?',
  coh: 'the initiative acts on the very moment you named: your reasoning holds together',
  incoh: (m, p) => `Your moment of truth is ${T3.mn[m]}, but the initiative acts ${T3.mn[p]}: explain why you start there. It can be a good choice, if you say what you give up.`,
  why_ok: 'the figure you cite concerns the moment your initiative acts on',
  why_off: 'The figure in your justification concerns another moment of the journey: which figure supports this initiative?',
  ver_nps: 'NPS will not move by March, and no initiative has a measured effect on it: what can you count before then?',
  ver_ok: 'your measure counts something the initiative really changes',
  ver_off: 'Your measure does not watch what this initiative changes: what would you count, and with which threshold?',
  ver_num: 'Your measure needs a number or a threshold: how would you know you were wrong?',
  rep_ok: 'you answer the very point the team raised',
  rep_off: 'Your reply does not touch the point raised by the team: go back to the objection and answer that.'
} : {
  mn: { scelta: 'prima dell’acquisto (informarsi e scegliere)', uso: 'nell’uso (lavarla ogni giorno)', aiuto: 'quando serve aiuto (un tappo, una guarnizione)', racconto: 'quando il cliente racconta (consigli, recensioni)' },
  none: 'Non capisco quale momento intendete: prima dell’acquisto, nell’uso, quando serve aiuto o quando il cliente racconta?',
  many: 'Indicate più momenti: quale decide davvero se il cliente torna?',
  mgood: m => `indicate un momento preciso, ${T3.mn[m]}, e lo sostenete con un dato di quel momento`,
  mnodat: m => `Indicate un momento, ${T3.mn[m]}: quale dato mostra che è lì che il cliente decide? Guardate divario e detrattori di quel momento.`,
  mwrong: (m, o) => `Il dato che citate riguarda un altro momento, ${T3.mn[o]}, non ${T3.mn[m]}: quale dato del vostro momento lo sostiene?`,
  noret: 'Collegate il momento alla decisione di tornare: che cosa succede dopo a chi resta deluso lì?',
  freq: 'Sostenete che è il problema più frequente: è anche il più grave? Confrontate divari e detrattori.',
  t85: 'L’85% è soddisfatto del prodotto: che cosa dice dell’esperienza?',
  tig: 'Chi commenta su Instagram segue già VÉRA: rappresenta chi ha avuto un problema?',
  tcall: 'Il numero di chiamate misura la gravità di un problema? Chi non chiama?',
  coh: 'l’intervento agisce proprio sul momento che avete indicato: il ragionamento sta in piedi',
  incoh: (m, p) => `Il vostro momento della verità è ${T3.mn[m]}, ma l’intervento agisce ${T3.mn[p]}: spiegate perché partite da lì. Può essere una buona scelta, se dite a che cosa rinunciate.`,
  why_ok: 'il dato che citate riguarda il momento su cui agisce l’intervento',
  why_off: 'Il dato della giustificazione riguarda un altro momento del percorso: quale dato sostiene questo intervento?',
  ver_nps: 'L’NPS non si muove entro marzo e nessun intervento ha un effetto misurato: che cosa potete contare prima?',
  ver_ok: 'la misura conta qualcosa che l’intervento cambia davvero',
  ver_off: 'La misura non guarda ciò che questo intervento cambia: che cosa contereste, e con quale soglia?',
  ver_num: 'Alla misura serve un numero o una soglia: come capireste di aver sbagliato?',
  rep_ok: 'rispondete proprio al punto sollevato dal team',
  rep_off: 'La risposta non tocca il punto sollevato dal team: tornate all’obiezione e rispondete a quella.'
};
function momentsIn(t) { return Object.keys(X3.mom).filter(k => X3.mom[k].kw.test(t)) }
function dataMoment(t) { return Object.keys(X3.mom).filter(k => X3.mom[k].dat.test(t)) }
function deep03() {
  const G = [], W = [];
  const md = val('mdv') || '', w = val('why') || '', v = val('ver') || '', r = val('reply') || '';
  const pj = PICK && PICK.n === 'pj' ? PICK.v : '';
  const ms = momentsIn(md), dm = dataMoment(md);
  let m = ms.length === 1 ? ms[0] : (ms.length === 2 && dm.length && ms.includes(dm[0]) ? dm[0] : '');
  if (!ms.length) W.push(T3.none);
  else if (!m) W.push(T3.many);
  else {
    if (dm.includes(m)) G.push(['mdv', T3.mgood(m), md]);
    else if (dm.length) W.push(T3.mwrong(m, dm[0]));
    else W.push(T3.mnodat(m));
  }
  if (md && !X3.ret.test(md)) W.push(T3.noret);
  const all = md + ' ' + w;
  if (X3.freq.test(all) && !/grav|divari|detrattor|serious|gap|detractor/i.test(all)) W.push(T3.freq);
  if (X3.trap85.test(all) && !/esperienz|experience|non (dice|riguarda|misura)|solo (il|del) prodott|only (the )?product|not the experience/i.test(all)) W.push(T3.t85);
  if (X3.trapIG.test(all)) W.push(T3.tig);
  if (X3.trapCall.test(all) && !/non chiam|don.t call|do not call/i.test(all)) W.push(T3.tcall);
  const pm = X3.pjm[pj];
  if (m && pm) { if (m === pm) G.push(['coh', T3.coh, '']); else W.push(T3.incoh(m, pm)) }
  if (pm && w) { const wd = dataMoment(w); if (wd.includes(pm)) G.push(['why', T3.why_ok, w]); else if (wd.length) W.push(T3.why_off) }
  if (v) {
    if (/\bnps\b/i.test(v) && !(X3.ver[pj] || /./).test(v.replace(/nps/ig, ''))) W.push(T3.ver_nps);
    else if (pj && X3.ver[pj] && !X3.ver[pj].test(v)) W.push(T3.ver_off);
    else if (!/\d|%|soglia|threshold|almeno|at least|da .* a /i.test(v)) W.push(T3.ver_num);
    else G.push(['ver', T3.ver_ok, v]);
  }
  if (r && pj && X3.obj[pj]) { if (X3.obj[pj].test(r)) G.push(['reply', T3.rep_ok, r]); else W.push(T3.rep_off) }
  return { G, W };
}

// ---- lettura approfondita della tappa 04 ----
const X4 = {
  ben: {
    everyday: /design|stil|estetic|bell[ao]|personalizz|esprim|identit|mostrar|notare|look|style|express|personal|identity|show|beautiful/i,
    conscious: /dur[aei]|ricamb|verific|garanz|ripar|sostenib|ambient|spreco|last|spare|verif|repair|sustain|waste|guarantee/i,
    practical: /pratic|semplic|affidab|comod|prezzo|convenien|practical|simple|reliab|easy|price|value|affordab/i,
    active: /sport|allenament|corsa|palestra|prestaz|bici|running|gym|train|perform/i,
    smart: /monitor|\bapp\b|sensor|tracci|quanto bev|track|how much/i
  },
  axes: { everyday: [['des'], ['prat', 'dur']], conscious: [['dur'], ['prat', 'des', 'conv']], practical: [['prat'], ['conv', 'dur']], active: [['prat', 'dur'], ['prat', 'dur', 'conv']], smart: [[], []] },
  dat: { everyday: /62\s?%|69\s?%|58\s?%|30\s?%|\b180\b|33|access/i, conscious: /65\s?%|74\s?%|31\s?%|12\s?%|\b72\b|35\s?€|€\s?35/i, practical: /35\s?%|78\s?%|\b210\b|18/i, active: /48\s?%|58\s?%|15\s?%|\b90\b|24/i, smart: /75\s?%|19\s?%|8\s?%|48/i },
  spend: /€|euro|spes|spend|prezz|price|potere d.acquisto|purchasing power|disposti a pagare|willing to pay/i,
  size: /quota del campione|\b(210|180|90|72)\b|\b(35|30|15|12)\s?% (del|of)|più grand|grande|dimension|numeros|più persone|size|large|biggest|share of the sample/i,
  job: /quando|ogni volta|mentre|così da|per poter|in modo da|voglio|when|whenever|while|so that|so I can|I want/i,
  feat: /acciaio|tapp[oi]|litr|\bml\b|\bmateriale|steel|\bcap\b|litre|liter/i,
  diff: /a differenza|rispetto a|diversamente|più di|meno di|invece di|unic[ao]|sol[ao] (borraccia|brand)|che (gli )?altri non|nessun altr|unlike|compared|than|instead of|only (bottle|brand)|no other/i,
  verm: /intenzion|credibil|concept|test|vendit|quot|penetraz|consideraz|recension|riacquist|prova|intention|credib|sales|share|penetration|consideration|review|repeat|trial/i,
  obj: { everyday: /design|stil|24\s?bottles|stanley|core|practical|credib|4[,.]8|style/i, conscious: /ricamb|promett|quando|rinvi|spare|promise|when|postpon/i, practical: /cresc|quechua|convenien|core|grow|value/i, active: /credib|pression|vinc|48|58|pressure|win/i, smart: /sensor|\bapp\b|19|competenz|capabilit/i, tutti: /a chi|chi|promess|differenz|who|promise|differ/i }
};
const PV4 = {
 everyday: { vera: { prat: 8.8, des: 4.8, dur: 7.0, conv: 7.8 }, quechua: { prat: 8.6, des: 4.5, dur: 5.8, conv: 8.8 }, b24: { prat: 7.4, des: 8.5, dur: 6.6, conv: 5.8 }, guzzini: { prat: 6.9, des: 8.0, dur: 5.6, conv: 6.2 }, stanley: { prat: 7.0, des: 8.6, dur: 8.3, conv: 5.0 } },
 practical: { vera: { prat: 9.3, des: 5.0, dur: 7.4, conv: 8.4 }, quechua: { prat: 9.0, des: 4.2, dur: 6.2, conv: 9.3 }, b24: { prat: 7.0, des: 7.8, dur: 6.2, conv: 5.0 }, guzzini: { prat: 6.6, des: 7.4, dur: 5.8, conv: 5.7 }, stanley: { prat: 6.8, des: 8.0, dur: 8.0, conv: 4.4 } },
 active: { vera: { prat: 8.4, des: 5.2, dur: 7.0, conv: 7.8 }, quechua: { prat: 8.8, des: 5.0, dur: 6.4, conv: 9.0 }, b24: { prat: 7.2, des: 8.0, dur: 6.3, conv: 5.4 }, guzzini: { prat: 6.4, des: 7.2, dur: 5.4, conv: 5.8 }, stanley: { prat: 7.6, des: 8.4, dur: 8.8, conv: 4.9 } },
 conscious: { vera: { prat: 9.0, des: 5.3, dur: 7.6, conv: 8.0 }, quechua: { prat: 8.2, des: 4.4, dur: 5.4, conv: 8.6 }, b24: { prat: 7.6, des: 8.6, dur: 6.8, conv: 5.6 }, guzzini: { prat: 7.0, des: 8.2, dur: 6.0, conv: 6.1 }, stanley: { prat: 7.2, des: 8.5, dur: 8.6, conv: 4.6 } },
 smart: { vera: { prat: 8.6, des: 4.9, dur: 6.8, conv: 7.6 }, quechua: { prat: 8.4, des: 4.6, dur: 5.9, conv: 8.7 }, b24: { prat: 7.3, des: 8.7, dur: 6.4, conv: 5.4 }, guzzini: { prat: 6.9, des: 8.1, dur: 5.8, conv: 6.0 }, stanley: { prat: 6.9, des: 8.8, dur: 8.0, conv: 4.7 } } };
const BN4 = { quechua: 'Quechua', b24: '24Bottles', guzzini: 'Guzzini', stanley: 'Stanley' };
const T4 = EN ? {
  sn: { everyday: 'Everyday lifestyle', conscious: 'Conscious', practical: 'Practical', active: 'Active performance', smart: 'Smart wellness', tutti: 'all segments' },
  an: { prat: 'practicality', des: 'design', dur: 'durability', conv: 'value for money' },
  ax_ok: s => `the axes you chose are the benefits the ${T4.sn[s]} segment looks for`,
  ax_off: s => `The ${T4.sn[s]} segment looks for something else: which two attributes matter most to it? Check what each segment looks for.`,
  ax_smart: 'None of the four attributes measures monitoring or apps: what does that tell you about VÉRA and this segment?',
  segmis: (m, p) => `You built the map for the ${T4.sn[m]} segment, but you chose ${p === 'tutti' ? 'all segments' : 'the ' + T4.sn[p] + ' segment'} as your target: the map has to speak about your target.`,
  st_near: b => `Your star sits right next to ${b}: what would make VÉRA different there?`,
  st_far: a => `The star is far from where VÉRA is today on ${T4.an[a]}: what makes the leap credible?`,
  st_ok: 'the star sits in a space no competitor occupies, within reach of where VÉRA is today',
  j_ok: 'you describe a job, a situation and an outcome, not just a product',
  j_feat: 'Your job describes the bottle, not what the customer wants to get done: when do they need it, and to achieve what?',
  j_seg: s => `The job you describe does not sound like what the ${T4.sn[s]} segment looks for: whose job is it?`,
  j_none: 'Write the job as a situation and an outcome: “when…, I want…, so that…”.',
  w_ok: 'the figure you cite is about the segment you chose',
  w_off: 'The figure in your justification is about another segment: which figure supports your target?',
  w_trap: 'Purchase intention is high here, but what about credibility? Do they want to buy from VÉRA?',
  v_ok: 'your proposition promises a benefit the target looks for and says how VÉRA differs',
  v_ben: s => `Your proposition does not name the benefit the ${T4.sn[s]} segment looks for: what do you promise them?`,
  v_diff: 'Your proposition does not say why VÉRA rather than the alternatives: against whom do you set yourself apart?',
  m_ok: 'your measure can be checked',
  m_off: 'Your measure needs a number to watch on the target: intention, credibility, a concept test, sales in the segment?',
  r_ok: 'you answer the very point the team raised',
  r_off: 'Your reply does not touch the point raised by the team: go back to the objection and answer that.',
  all: 'A launch for everyone has no target: who would choose it first, and why?',
  sz_only: 'You weigh how big the segment is: how much does it spend? Size times spend tells you what it is worth.',
  sp_only: 'You weigh how much the segment spends: how many are they? Spend times size tells you what it is worth.'
} : {
  sn: { everyday: 'Everyday lifestyle', conscious: 'Conscious', practical: 'Practical', active: 'Active performance', smart: 'Smart wellness', tutti: 'tutti i segmenti' },
  an: { prat: 'sulla praticità', des: 'sul design', dur: 'sulla durata', conv: 'sulla convenienza' },
  ax_ok: s => `gli assi che avete scelto sono i benefici che cerca il segmento ${T4.sn[s]}`,
  ax_off: s => `Il segmento ${T4.sn[s]} cerca altro: quali sono i due attributi che contano di più per lui? Rileggete che cosa cerca ciascun segmento.`,
  ax_smart: 'Nessuno dei quattro attributi misura monitoraggio o app: che cosa vi dice su VÉRA e su questo segmento?',
  segmis: (m, p) => `Avete costruito la mappa per il segmento ${T4.sn[m]}, ma come target avete scelto ${p === 'tutti' ? 'tutti i segmenti' : 'il segmento ' + T4.sn[p]}: la mappa deve parlare del vostro target.`,
  st_near: b => `La stella è appoggiata a ${b}: lì che cosa renderebbe VÉRA diversa?`,
  st_far: a => `La stella è lontana da dove VÉRA è oggi ${T4.an[a]}: che cosa rende credibile il salto?`,
  st_ok: 'la stella sta in uno spazio che nessun concorrente occupa, a una distanza raggiungibile da dove VÉRA è oggi',
  j_ok: 'descrivete un lavoro, con una situazione e un risultato, non solo un prodotto',
  j_feat: 'Il lavoro che descrivete parla della borraccia, non di che cosa vuole ottenere il cliente: quando gli serve, e per fare che cosa?',
  j_seg: s => `Il lavoro che descrivete non somiglia a ciò che cerca il segmento ${T4.sn[s]}: di chi è questo lavoro?`,
  j_none: 'Scrivete il lavoro come una situazione e un risultato: «quando…, voglio…, così da…».',
  w_ok: 'il dato che citate riguarda il segmento che avete scelto',
  w_off: 'Il dato della giustificazione riguarda un altro segmento: quale dato sostiene il vostro target?',
  w_trap: 'Qui l’intenzione d’acquisto è alta, ma la credibilità? Vogliono comprare da VÉRA?',
  v_ok: 'la proposta promette un beneficio che il target cerca e dice in che cosa VÉRA è diversa',
  v_ben: s => `La proposta non nomina il beneficio che cerca il segmento ${T4.sn[s]}: che cosa promettete loro?`,
  v_diff: 'La proposta non dice perché VÉRA e non le alternative: rispetto a chi vi distinguete?',
  m_ok: 'la vostra misura si può verificare',
  m_off: 'Alla misura serve un numero da guardare sul target: intenzione, credibilità, un concept test, vendite nel segmento?',
  r_ok: 'rispondete proprio al punto sollevato dal team',
  r_off: 'La risposta non tocca il punto sollevato dal team: tornate all’obiezione e rispondete a quella.',
  all: 'Un lancio per tutti non ha un target: chi lo sceglierebbe per primo, e perché?',
  sz_only: 'Pesate quanto è grande il segmento: e quanto spende? Dimensione per spesa vi dice quanto vale.',
  sp_only: 'Pesate quanto spende il segmento: e quanti sono? Spesa per dimensione vi dice quanto vale.'
};
function deep04() {
  const G = [], W = [];
  const pj = PICK && PICK.n === 'pj' ? PICK.v : '';
  const ms = val('mseg') || '', ax = val('ax') || '', ay = val('ay') || '';
  const sx = parseFloat(val('st_x')), sy = parseFloat(val('st_y'));
  const j = val('jtbd') || '', w = val('why') || '', pv = val('val') || '', v = val('ver') || '', r = val('reply') || '';
  if (pj === 'tutti') W.push(T4.all);
  if (pj === 'smart' && /75/.test(w) && !/19/.test(w)) W.push(T4.w_trap);
  // mappa: assi
  if (ms === 'smart') W.push(T4.ax_smart);
  else if (ms && X4.axes[ms]) { const [need, alt] = X4.axes[ms], s = [ax, ay]; const ok = need.some(a => s.includes(a)) && s.every(a => need.includes(a) || alt.includes(a)); if (ok) G.push(['ax', T4.ax_ok(ms), '']); else W.push(T4.ax_off(ms)) }
  if (ms && pj && pj !== 'tutti' && ms !== pj) W.push(T4.segmis(ms, pj));
  // stella
  if (isFinite(sx) && isFinite(sy) && ax && ay && ax !== ay && PV4[ms]) {
    const M = PV4[ms]; let near = null, dmin = 99;
    for (const b in BN4) { const d = Math.hypot(M[b][ax] - sx, M[b][ay] - sy); if (d < dmin) { dmin = d; near = b } }
    const fx = Math.abs(sx - M.vera[ax]), fy = Math.abs(sy - M.vera[ay]);
    if (dmin < 1.2) W.push(T4.st_near(BN4[near]));
    else if (Math.max(fx, fy) > 4) W.push(T4.st_far(fx >= fy ? ax : ay));
    else G.push(['st', T4.st_ok, '']);
  }
  // lavoro da svolgere
  if (j) {
    if (X4.feat.test(j) && !X4.job.test(j)) W.push(T4.j_feat);
    else if (!X4.job.test(j)) W.push(T4.j_none);
    else if (pj && X4.ben[pj] && !X4.ben[pj].test(j)) W.push(T4.j_seg(pj));
    else G.push(['jtbd', T4.j_ok, j]);
  }
  // dato
  if (pj && X4.dat[pj] && w) {
    if (pj === 'smart' && /75/.test(w) && !/19/.test(w)) { }
    else if (X4.dat[pj].test(w)) G.push(['why', T4.w_ok, w]);
    else if (Object.keys(X4.dat).some(k => k !== pj && X4.dat[k].test(w))) W.push(T4.w_off);
  }
  // proposta di valore
  if (pv && pj && pj !== 'tutti') {
    const ben = X4.ben[pj] && X4.ben[pj].test(pv), dif = X4.diff.test(pv) || /quechua|24\s?bottles|guzzini|stanley/i.test(pv);
    if (ben && dif) G.push(['val', T4.v_ok, pv]); else W.push(!ben ? T4.v_ben(pj) : T4.v_diff);
  }
  const wd = w + ' ' + (val('doubt') || '');
  if (pj && w) { const hs = X4.size.test(wd), hp = X4.spend.test(wd); if (hs && !hp) W.push(T4.sz_only); else if (hp && !hs) W.push(T4.sp_only) }
  if (v) { if (/\d|%/.test(v) && X4.verm.test(v)) G.push(['ver', T4.m_ok, v]); else W.push(T4.m_off) }
  if (r && pj && X4.obj[pj]) { if (X4.obj[pj].test(r)) G.push(['reply', T4.r_ok, r]); else W.push(T4.r_off) }
  return { G, W };
}
function luca() {
  const C = [];
  const w = val('why'), v = val('ver'), r = val('reply'), d = val('doubt');
  if (w !== null) C.push(['why', /\d/.test(w), T.c_why, w]);
  if (v !== null) C.push(['ver', /\d|%/.test(v) && v.length >= 20, T.c_ver, v]);
  if (r !== null) C.push(['reply', r.length >= 60, T.c_reply, r]);
  if (d !== null) C.push(['doubt', d.length >= 15, T.c_doubt, d]);
  const md = val('mdv');
  if (md !== null) C.push(['mdv', /scel|acquist|compr|uso|usa|pulizi|lav|ricamb|assisten|aiuto|recension|informaz|choos|buy|use|clean|wash|spare|service|help|review|inform/i.test(md) && /\d|perch|because|since|dato|data/i.test(md), T.c_md, md]);
  const pe = val('pest');
  if (pe !== null) C.push(['pest', /social|econom|abitudin|habit|occasion|budget|prezz|price|spes|spend|fuori casa|outside|sport|pendolar|commut|tren|train/i.test(pe), T.c_pe, pe]);
  const ex = val('expl');
  if (ex !== null) C.push(['expl', /soglia|tenuta|esclu|condizion|almeno 8|prima di|threshold|leak|exclud|condition|at least 8|before/i.test(ex), T.c_ex, ex]);
  const ev = val('evtxt'), eo = val('elown');
  if (ev !== null) C.push(['evtxt', KW.fact.test(ev), T.c_ev, ev]);
  if (eo !== null) { const b = KW.bad.test(eo), g = KW.good.test(eo); C.push(['elown', g && !b, [T.c_elo[0], b ? T.c_elo[1] : T.c_elo[2]], eo]) }
  if (NT === '03' || NT === '04') {
    const { G, W } = NT === '03' ? deep03() : deep04();
    const d = val('doubt');
    if (d !== null && d.trim().length >= 15) G.push(['doubt', L2.v_doubt, d]);
    const okn = G.length, totn = G.length + W.length || 1;
    const tot3 = !W.length ? T.ok : W.length <= 1 ? T.mid : T.ko;
    const gl = G.slice(0, 2).map(g => `<p style="margin:8px 0 0">✓ <b>${L2.good}</b>${g[1]}${g[2] ? `: ${EN ? '“' : '«'}${esc(cut(g[2]))}${EN ? '”' : '»'}` : ''}.</p>`).join('') || `<p style="margin:8px 0 0">✓ <b>${L2.good}</b>${L2.v_none}.</p>`;
    const q3 = PICK && Q[PICK.n] && Q[PICK.n][PICK.v];
    return { html: `<div class="vl" id="vluca"><h4>${T.lh}</h4><div>${T.li}</div>
${PICK && PICK.t ? `<p style="margin:10px 0 0">${L2.pick}<b>${esc(PICK.t)}</b>.</p>` : ''}
${gl}
${W.length ? `<p style="margin:10px 0 2px"><b>${L2.imp}</b></p><ul>${W.slice(0, 3).map(x => `<li>→ ${x}</li>`).join('')}</ul>` : ''}
${q3 ? `<p style="margin:10px 0 2px"><b>${L2.q}</b></p><p style="margin:0">${q3}</p>` : ''}
<p style="margin:10px 0 0"><b>${tot3}</b></p><div class="s" id="vsend" role="status"></div></div>`, punti: okn + '/' + totn };
  }
  const ok = C.filter(c => c[1]).length;
  const tot = ok === C.length ? T.ok : ok >= C.length - 1 ? T.mid : T.ko;
  const best = ['mdv', 'pest', 'expl', 'evtxt', 'elown', 'why', 'reply', 'doubt', 'ver'].map(k => C.find(c => c[0] === k && c[1])).find(Boolean);
  const good = best ? `${L2['v_' + best[0]]}: ${EN ? '“' : '«'}${esc(cut(best[3]))}${EN ? '”' : '»'}.` : L2.v_none + '.';
  const weak = C.filter(c => !c[1]).sort((a, b) => (['mdv', 'pest', 'expl', 'evtxt', 'elown'].includes(b[0]) ? 1 : 0) - (['mdv', 'pest', 'expl', 'evtxt', 'elown'].includes(a[0]) ? 1 : 0)).slice(0, 2);
  const q = PICK && Q[PICK.n] && Q[PICK.n][PICK.v];
  return { html: `<div class="vl" id="vluca"><h4>${T.lh}</h4><div>${T.li}</div>
${PICK && PICK.t ? `<p style="margin:10px 0 0">${PICK.n === 'mp' ? L2.pickmp : L2.pick}<b>${esc(PICK.t)}</b>.</p>` : ''}
<p style="margin:8px 0 0">✓ <b>${L2.good}</b>${good}</p>
${weak.length ? `<p style="margin:10px 0 2px"><b>${L2.imp}</b></p><ul>${weak.map(c => `<li>→ ${c[2][1]}</li>`).join('')}</ul>` : ''}
${q ? `<p style="margin:10px 0 2px"><b>${L2.q}</b></p><p style="margin:0">${q}</p>` : ''}
<p style="margin:10px 0 0"><b>${tot}</b></p><div class="s" id="vsend" role="status"></div></div>`, punti: ok + '/' + C.length };
}
function after() {
  const vd = document.querySelector('.verdict') || document.getElementById('vd');
  if (!vd || vd.offsetParent === null) return;
  const old = document.getElementById('vluca'); if (old) old.remove();
  const L = luca();
  vd.insertAdjacentHTML('beforeend', L.html);
  send(vd, L.punti);
}
function base() {
  const g = get();
  const key = (location.pathname.match(/(\d\d)-(\d{4})(?:-a)?\.html$/) || [])[2] || '';
  return { tappa: tappa || NT || '', key, lang: EN ? 'en' : 'it', livello: /-a\.html$/.test(location.pathname) ? 'avanzato' : 'base', gruppo: g ? g.gruppo : '', membri: g ? g.membri : [], domanda: DOM[NT] || '' };
}
async function post(extra) {
  if (!/github\.io$/.test(location.hostname) && !/^localhost$|^127\./.test(location.hostname)) return 'prev';
  if (!URL_RACCOLTA) return 'nocfg';
  if (!get()) return 'nogroup';
  try { await fetch(URL_RACCOLTA, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(Object.assign(base(), extra)) }); return 'ok' }
  catch (e) { return 'fail' }
}
async function send(vd, punti) {
  const s = document.getElementById('vsend');
  const scelte = [...document.querySelectorAll('input[type=radio]:checked, input[type=checkbox]:checked')].map(i => { const l = i.closest('label') || document.querySelector(`label[for="${i.id}"]`); return (l ? l.innerText : i.value).replace(/\s+/g, ' ').trim().slice(0, 300) });
  const campi = {};
  for (const [k, v] of Object.entries(SNAP)) if (v) campi[k] = v.slice(0, 2000);
  s.textContent = T.sending;
  const r = await post({ tipo: 'proposta', scelte, campi, punti, riepilogo: vd.innerText.replace(/\n{2,}/g, '\n').slice(0, 5000) });
  s.textContent = r === 'ok' ? T.sent : r === 'prev' ? T.prev : r === 'nocfg' ? T.nocfg : r === 'nogroup' ? T.lock : T.fail;
}
}

// contatore sotto i campi con una lunghezza minima
(function(){
  const en=document.documentElement.lang==='en';
  function wire(){
    document.querySelectorAll('textarea[data-min]').forEach(t=>{
      if(t.dataset.cw)return;t.dataset.cw='1';
      const n=+t.dataset.min,h=document.createElement('div');
      h.className='note';h.style.margin='4px 0 0';h.setAttribute('aria-live','polite');
      t.insertAdjacentElement('afterend',h);
      const up=()=>{const l=t.value.trim().length;
        h.textContent=l>=n?(en?'✓ Long enough':'✓ Lunghezza sufficiente'):(en?`At least ${n} characters: ${n-l} to go.`:`Almeno ${n} caratteri: ne mancano ${n-l}.`);
        h.style.color=l>=n?'':'var(--ord)'};
      t.addEventListener('input',up);up();
    })}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',wire);else wire();
  new MutationObserver(wire).observe(document.documentElement,{childList:true,subtree:true});
})();
