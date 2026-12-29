'use strict';
const API = 'https://blowpfrmmerzxqwegsma.supabase.co/rest/v1/rpc/';
const KEY = 'sb_publishable_4YQT11i05WiEiK9icNkIrw_wUBmAOc9'; // public by design; tables are closed, access needs the group code from the link
const T = {
  en: { title: 'Where shall we go?', helloT: 'Pick our day trips', hello: 'Swipe right on what you like and left on what you don’t. Then see what the family agrees on. No account needed.', name: 'Your first name', start: 'Start swiping', privacy: 'Your name and votes are visible to everyone who has this link.', needName: 'Please enter your name.', noCode: 'This link is incomplete', noCodeP: 'Please open the full link from the family chat. It ends with # and a code.', netErr: 'No connection. Please try again.', saved: 'Saved on this phone. It will be sent when you are back online.', badVote: 'That vote could not be saved.', vote: 'Vote', rank: 'Results', no: 'No', yes: 'Yes', sup: 'Love it', undo: 'Undo', details: 'All details', photo: 'Other photo', drive: 'min drive', of: 'of', doneT: 'All done!', doneP: 'You can still change your votes in the results.', see: 'See results', rankT: 'What the family likes', voters: 'Voted so far', nobody: 'No votes yet. Be the first!', all: 'Everyone who voted likes it', love: 'Love it', like: 'Yes', dis: 'No', hours: 'Opening hours', price: 'Price', dur: 'Time needed', effort: 'Effort', high: 'Highlights', tip: 'Tip', map: 'Open in Google Maps', site: 'Official website', close: 'Close', upd: 'Checked on 29 Dec 2026. Hours can change, so check the official website before you go. Drive time is an estimate without traffic.', yourVote: 'Your vote', stale: 'Results could not be refreshed.', st: { open: 'Open', outdoor: 'Always open, outdoors', partial: 'Outside only', closed: 'Closed', unconfirmed: 'Hours not confirmed' }, days: ['Wed 30 Dec', 'Thu 31 Dec', 'Fri 1 Jan', 'Sat 2 Jan', 'Sun 3 Jan'], modified: 'cropped' },
  es: { title: '¿A dónde vamos?', helloT: 'Elijamos los paseos', hello: 'Desliza a la derecha lo que te gusta y a la izquierda lo que no. Después mira en qué coincide la familia. No necesitas cuenta.', name: 'Tu nombre', start: 'Empezar', privacy: 'Tu nombre y tus votos son visibles para todos los que tengan este enlace.', needName: 'Escribe tu nombre.', noCode: 'Este enlace está incompleto', noCodeP: 'Abre el enlace completo del chat familiar. Termina con # y un código.', netErr: 'Sin conexión. Inténtalo de nuevo.', saved: 'Guardado en este teléfono. Se enviará cuando vuelva la conexión.', badVote: 'No se pudo guardar ese voto.', vote: 'Votar', rank: 'Resultados', no: 'No', yes: 'Sí', sup: 'Me encanta', undo: 'Deshacer', details: 'Todos los detalles', photo: 'Otra foto', drive: 'min en auto', of: 'de', doneT: '¡Listo!', doneP: 'Todavía puedes cambiar tus votos en los resultados.', see: 'Ver resultados', rankT: 'Lo que le gusta a la familia', voters: 'Ya votaron', nobody: 'Todavía no hay votos. ¡Empieza tú!', all: 'Les gusta a todos los que votaron', love: 'Me encanta', like: 'Sí', dis: 'No', hours: 'Horarios', price: 'Precio', dur: 'Tiempo necesario', effort: 'Esfuerzo', high: 'Lo mejor', tip: 'Consejo', map: 'Abrir en Google Maps', site: 'Sitio oficial', close: 'Cerrar', upd: 'Revisado el 29 dic 2026. Los horarios pueden cambiar: consulta el sitio oficial antes de salir. El tiempo en auto es una estimación sin tráfico.', yourVote: 'Tu voto', stale: 'No se pudieron actualizar los resultados.', st: { open: 'Abierto', outdoor: 'Siempre abierto, al aire libre', partial: 'Solo por fuera', closed: 'Cerrado', unconfirmed: 'Horario sin confirmar' }, days: ['Mié 30 dic', 'Jue 31 dic', 'Vie 1 ene', 'Sáb 2 ene', 'Dom 3 ene'], modified: 'recortada' },
  pt: { title: 'Aonde vamos?', helloT: 'Vamos escolher os passeios', hello: 'Deslize para a direita o que você gosta e para a esquerda o que não gosta. Depois veja no que a família combina. Não precisa de conta.', name: 'Seu primeiro nome', start: 'Começar', privacy: 'Seu nome e seus votos ficam visíveis para todos que têm este link.', needName: 'Digite seu nome.', noCode: 'Este link está incompleto', noCodeP: 'Abra o link completo do grupo da família. Ele termina com # e um código.', netErr: 'Sem conexão. Tente de novo.', saved: 'Salvo neste celular. Será enviado quando a conexão voltar.', badVote: 'Não foi possível salvar esse voto.', vote: 'Votar', rank: 'Resultados', no: 'Não', yes: 'Sim', sup: 'Adorei', undo: 'Desfazer', details: 'Todos os detalhes', photo: 'Outra foto', drive: 'min de carro', of: 'de', doneT: 'Pronto!', doneP: 'Você ainda pode mudar seus votos nos resultados.', see: 'Ver resultados', rankT: 'O que a família curte', voters: 'Já votaram', nobody: 'Ainda não há votos. Comece você!', all: 'Todos que votaram gostaram', love: 'Adorei', like: 'Sim', dis: 'Não', hours: 'Horários', price: 'Preço', dur: 'Tempo necessário', effort: 'Esforço', high: 'Destaques', tip: 'Dica', map: 'Abrir no Google Maps', site: 'Site oficial', close: 'Fechar', upd: 'Verificado em 29 dez 2026. Os horários podem mudar: confira o site oficial antes de sair. O tempo de carro é uma estimativa sem trânsito.', yourVote: 'Seu voto', stale: 'Não foi possível atualizar os resultados.', st: { open: 'Aberto', outdoor: 'Sempre aberto, ao ar livre', partial: 'Só por fora', closed: 'Fechado', unconfirmed: 'Horário não confirmado' }, days: ['Qua 30 dez', 'Qui 31 dez', 'Sex 1 jan', 'Sáb 2 jan', 'Dom 3 jan'], modified: 'cortada' },
};
const IC = { no: 'M6 6l12 12M18 6L6 18', yes: 'M12 20S4 14.6 4 9a4.3 4.3 0 0 1 8-2 4.3 4.3 0 0 1 8 2c0 5.6-8 11-8 11z', sup: 'M12 3l2.7 5.8 6.3.7-4.7 4.3 1.3 6.2L12 16.900l-5.600 3.100 1.300-6.200L3 9.500l6.300-.700z', undo: 'M9 14L4 9l5-5M4 9h10a6 6 0 0 1 0 12h-3' };
const $ = s => document.querySelector(s);
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const icon = n => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${IC[n]}"/></svg>`;
const P = window.PLACES, byId = Object.fromEntries(P.map(p => [p.id, p]));
let code = decodeURIComponent(location.hash.slice(1)).trim();
const SK = 'tripvote:' + code;
const store = { get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { } } };
const uuid = () => crypto.randomUUID ? crypto.randomUUID() : '10000000-1000-4000-8000-100000000000'.replace(/[018]/g, c => (+c ^ crypto.getRandomValues(new Uint8Array(1))[0] & 15 >> +c / 4).toString(16));
let me = Object.assign({ token: uuid(), name: '', votes: {}, pending: {}, order: [] }, store.get(SK));
const nav = (navigator.language || 'en').slice(0, 2);
let lang = store.get('tripvote:lang'); if (!T[lang]) lang = T[nav] ? nav : 'en';
let tab = 'vote', results = null, stale = false, flushing = false, busy = false;
const t = k => T[lang][k];
const save = () => store.set(SK, me);
const drive = p => p.min === p.max ? `${p.min}` : `${p.min}–${p.max}`;

async function rpc(fn, body) {
  const ctl = new AbortController(), timer = setTimeout(() => ctl.abort(), 12000);
  try {
    const r = await fetch(API + fn, { method: 'POST', signal: ctl.signal, headers: { apikey: KEY, 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    if (!r.ok) { const e = new Error((await r.json().catch(() => ({}))).message || 'http ' + r.status); e.server = r.status < 500 && r.status !== 429; throw e; }
    const s = await r.text(); return s ? JSON.parse(s) : null;
  } finally { clearTimeout(timer); }
}
let toastTimer;
function toast(m) { const el = $('#toast'); el.textContent = m; el.classList.add('on'); clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove('on'), 3500); }

// Votes are kept on the phone first and sent one at a time, so a weak signal never loses one.
async function flush() {
  if (flushing || !me.name) return; flushing = true;
  try {
    for (let id; (id = Object.keys(me.pending)[0]);) {
      const v = me.pending[id];
      try { await rpc('trip_vote', { p_code: code, p_token: me.token, p_place: id, p_vote: v }); }
      catch (e) {
        if (e.message === 'unknown_voter') { await rpc('trip_join', { p_code: code, p_token: me.token, p_name: me.name }); continue; }
        if (!e.server) throw e;
        toast(t('badVote'));
      }
      if (me.pending[id] === v) delete me.pending[id];
      save();
    }
  } catch { toast(t('saved')); }
  flushing = false;
}
function setVote(id, v) {
  if (v === null) delete me.votes[id]; else me.votes[id] = v;
  me.pending[id] = v; save(); flush();
}

function render() {
  document.documentElement.lang = lang === 'pt' ? 'pt-BR' : lang;
  document.title = $('#title').textContent = t('title');
  document.querySelectorAll('[data-lang]').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === lang));
  const ok = code && me.name; $('#tabs').hidden = !ok;
  document.querySelectorAll('[data-tab]').forEach(b => { b.textContent = t(b.dataset.tab); b.dataset.tab === tab ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current'); });
  if (!code) $('#main').innerHTML = `<div class="panel"><h2>${t('noCode')}</h2><p>${t('noCodeP')}</p></div>`;
  else if (!me.name) renderJoin(); else if (tab === 'vote') renderDeck(); else renderRank();
}
function renderJoin() {
  const old = $('#nm')?.value || '';
  $('#main').innerHTML = `<form class="panel"><h2>${t('helloT')}</h2><p>${t('hello')}</p><label for="nm">${t('name')}</label><input id="nm" maxlength="30" autocomplete="given-name"><button class="go">${t('start')}</button><p class="err" role="alert"></p><p class="small">${t('privacy')}</p></form>`;
  $('#nm').value = old;
  $('form').onsubmit = async e => {
    e.preventDefault(); const n = $('#nm').value.trim(), err = $('.err'), b = $('.go');
    if (!n) { err.textContent = t('needName'); return; }
    b.disabled = true; err.textContent = '';
    try { await rpc('trip_join', { p_code: code, p_token: me.token, p_name: n }); me.name = n; save(); render(); }
    catch (x) { err.textContent = x.message === 'unknown_group' ? t('noCodeP') : t('netErr'); b.disabled = false; }
  };
}
const status = p => `<span class="st ${p.status}">${t('st')[p.status]}</span>`;
const cardHtml = (p, cls) => { const x = p[lang]; return `<article class="card ${cls}" data-id="${p.id}"><div class="pic"><img src="${p.images[0].src}" alt="${esc(p.images[0].alt)}" draggable="false">${p.images[1] ? `<button class="swap">${t('photo')}</button>` : ''}<div class="stamp yes">${t('yes')}</div><div class="stamp no">${t('no')}</div><div class="stamp sup">${t('sup')}</div></div><div class="txt"><h2>${esc(x.name)}</h2><div class="facts"><span>${drive(p)} ${t('drive')}</span>${status(p)}</div><p class="sum">${esc(x.summary)}</p><button class="more">${t('details')}</button></div></article>`; };
function renderDeck() {
  const left = P.filter(p => !(p.id in me.votes)), n = P.length - left.length;
  if (!left.length) {
    $('#main').innerHTML = `<div class="panel"><h2>${t('doneT')}</h2><p>${t('doneP')}</p><button class="go" id="see">${t('see')}</button><button class="go alt" id="un">${t('undo')}</button></div>`;
    $('#see').onclick = () => go('rank'); $('#un').onclick = undo; $('#un').hidden = !me.order.length; return;
  }
  $('#main').innerHTML = `<div class="count"><span>${n + 1} ${t('of')} ${P.length}</span><div class="bar"><i style="width:${n / P.length * 100}%"></i></div></div><div class="deck">${left[1] ? cardHtml(left[1], 'next') : ''}${cardHtml(left[0], 'top')}</div><div class="acts">${['undo', 'no', 'sup', 'yes'].map(a => `<button class="${a}" data-act="${a}"><span>${icon(a)}</span>${t(a)}</button>`).join('')}</div>`;
  const nx = $('.card.next'); if (nx) { nx.inert = true; nx.setAttribute('aria-hidden', 'true'); }
  $('.acts .undo').disabled = !me.order.length;
  $('.acts').onclick = e => { const b = e.target.closest('[data-act]'); if (b) b.dataset.act === 'undo' ? undo() : decide(b.dataset.act); };
  const c = $('.card.top'), p = left[0]; let pic = 0;
  c.querySelector('.more').onclick = () => openSheet(p);
  const sw = c.querySelector('.swap'); if (sw) sw.onclick = () => { pic ^= 1; const i = c.querySelector('img'); i.src = p.images[pic].src; i.alt = p.images[pic].alt; };
  drag(c);
}
function drag(c) {
  let x0, y0, dx = 0, dy = 0, on = false;
  const stamp = (k, o) => c.querySelector('.stamp.' + k).style.opacity = Math.max(0, Math.min(1, o));
  c.onpointerdown = e => { if (busy || e.target.closest('button') || e.button) return; x0 = e.clientX; y0 = e.clientY; dx = dy = 0; on = true; c.classList.remove('back'); c.setPointerCapture(e.pointerId); };
  c.onpointermove = e => { if (!on) return; dx = e.clientX - x0; dy = e.clientY - y0; c.style.transform = `translateX(${dx}px) rotate(${dx / 22}deg)`; stamp('yes', dx / 90); stamp('no', -dx / 90); };
  const end = ok => { if (!on) return; on = false; if (ok && Math.abs(dx) > 90 && Math.abs(dx) > Math.abs(dy)) return decide(dx > 0 ? 'yes' : 'no'); c.classList.add('back'); c.style.transform = ''; stamp('yes', 0); stamp('no', 0); };
  c.onpointerup = () => end(true); c.onpointercancel = () => end(false);
}
function decide(a) {
  const c = $('.card.top'); if (!c || busy) return; busy = true;
  c.querySelector('.stamp.' + a).style.opacity = 1; c.classList.remove('back'); c.classList.add('fly');
  c.style.transform = a === 'sup' ? 'translateY(-110%)' : `translateX(${a === 'yes' ? 130 : -130}%) rotate(${a === 'yes' ? 16 : -16}deg)`; c.style.opacity = 0;
  const id = c.dataset.id; me.order.push(id); setVote(id, { no: 0, yes: 1, sup: 2 }[a]);
  setTimeout(() => { busy = false; if (tab === 'vote') render(); }, 280);
}
function undo() { if (busy) return; const id = me.order.pop(); if (!id) return; setVote(id, null); render(); }
function openSheet(p) {
  const x = p[lang], d = $('#sheet'), h = x.hours;
  d.innerHTML = `<div class="gal" tabindex="0">${p.images.map(i => `<figure><img src="${i.src}" alt="${esc(i.alt)}"><figcaption><a href="${esc(i.link)}" target="_blank" rel="noopener">${esc(i.credit)}</a>, ${i.licenseUrl ? `<a href="${esc(i.licenseUrl)}" target="_blank" rel="noopener">${esc(i.license)}</a>` : esc(i.license)}, ${t('modified')}</figcaption></figure>`).join('')}</div><div class="d"><h2>${esc(x.name)}</h2><p class="small">${esc(p.czName)}</p><div class="facts"><span>${drive(p)} ${t('drive')}</span>${status(p)}</div><p>${esc(x.summary)}</p><h3>${t('high')}</h3><ul>${x.highlights.map(v => `<li>${esc(v)}</li>`).join('')}</ul><h3>${t('hours')}</h3><table>${['dec30', 'dec31', 'jan1', 'jan2', 'jan3'].map((k, i) => `<tr><td>${t('days')[i]}</td><td>${esc(h[k])}</td></tr>`).join('')}</table><p class="small">${esc(h.note)}</p>${['price', 'dur', 'effort', 'tip'].map(k => `<h3>${t(k)}</h3><p>${esc(x[k === 'dur' ? 'duration' : k])}</p>`).join('')}<div class="links"><a href="https://www.google.com/maps/dir/?api=1&destination=${p.lat},${p.lon}" target="_blank" rel="noopener">${t('map')}</a>${p.url ? `<a href="${esc(p.url)}" target="_blank" rel="noopener">${t('site')}</a>` : ''}</div><p class="small" style="margin-top:14px">${t('upd')}</p></div><div class="close"><button class="go" style="margin:0">${t('close')}</button></div>`;
  d.querySelector('.close button').onclick = () => d.close(); d.showModal(); d.scrollTop = 0;
}
$('#sheet').onclick = e => { if (e.target === e.currentTarget) e.currentTarget.close(); };
function renderRank() {
  const people = (results || []).filter(v => Object.keys(v.votes).length);
  const rows = P.map((p, i) => { const who = [[], [], []]; people.forEach(v => { if (p.id in v.votes) who[v.votes[p.id]].push(v.name); }); return { p, i, who, n: who[0].length + who[1].length + who[2].length, score: who[2].length * 2 + who[1].length - who[0].length }; }).sort((a, b) => b.score - a.score || b.who[2].length - a.who[2].length || a.i - b.i);
  const foc = document.activeElement?.dataset?.k;
  $('#main').innerHTML = `<div class="rankhead"><h2>${t('rankT')}</h2><p>${people.length ? `${t('voters')}: ${esc(people.map(v => v.name).join(', '))}` : results ? t('nobody') : '…'}</p>${stale ? `<p role="status">${t('stale')}</p>` : ''}</div><ol class="rows">${rows.map(r => { const m = people.length > 1 && r.n === people.length && !r.who[0].length; return `<li class="${m ? 'match' : ''}"><img class="th" src="${r.p.images[0].src}" alt="" loading="lazy"><div class="b"><h3>${esc(r.p[lang].name)}</h3>${m ? `<p class="m">${t('all')}</p>` : ''}<p>${drive(r.p)} ${t('drive')} ${status(r.p)}</p>${[[2, 'love'], [1, 'like'], [0, 'dis']].map(([v, k]) => r.who[v].length ? `<p><b>${t(k)} (${r.who[v].length}):</b> ${esc(r.who[v].join(', '))}</p>` : '').join('')}<div class="mine" role="group" aria-label="${t('yourVote')}">${[[0, 'no'], [1, 'yes'], [2, 'sup']].map(([v, k]) => `<button data-k="${r.p.id}-${v}" data-id="${r.p.id}" data-v="${v}" aria-pressed="${me.votes[r.p.id] === v}">${t(k)}</button>`).join('')}<button data-k="${r.p.id}-i" data-id="${r.p.id}">${t('details')}</button></div></div></li>`; }).join('')}</ol>`;
  if (foc) $(`[data-k="${foc}"]`)?.focus({ preventScroll: true });
}
$('#main').addEventListener('click', async e => {
  const b = e.target.closest('.mine button'); if (!b) return; const id = b.dataset.id;
  if (!('v' in b.dataset)) return openSheet(byId[id]);
  const v = +b.dataset.v; me.order = me.order.filter(x => x !== id); setVote(id, me.votes[id] === v ? null : v);
  document.querySelectorAll(`.mine [data-id="${id}"][data-v]`).forEach(x => x.setAttribute('aria-pressed', me.votes[id] === +x.dataset.v));
  setTimeout(refresh, 700);
});
let last = '';
async function refresh() {
  if (!me.name || tab !== 'rank' || document.hidden) return;
  await flush();
  let bad = false, r;
  try { r = await rpc('trip_results', { p_code: code }); } catch { bad = true; }
  if (tab !== 'rank') return;
  const s = JSON.stringify(r) + bad; if (!bad) results = r; stale = bad;
  if (s !== last) { last = s; const y = scrollY; renderRank(); scrollTo(0, y); }
}
function go(x) { tab = x; last = ''; render(); scrollTo(0, 0); if (x === 'rank') refresh(); }
$('#tabs').onclick = e => { const b = e.target.closest('[data-tab]'); if (b) go(b.dataset.tab); };
$('.langs').onclick = e => { const b = e.target.closest('[data-lang]'); if (b) { lang = b.dataset.lang; store.set('tripvote:lang', lang); render(); } };
addEventListener('keydown', e => { if (tab !== 'vote' || !me.name || $('#sheet').open || e.target.matches('input')) return; const a = { ArrowLeft: 'no', ArrowRight: 'yes', ArrowUp: 'sup' }[e.key]; if (a && $('.card.top')) { e.preventDefault(); decide(a); } });
addEventListener('hashchange', () => location.reload());
addEventListener('online', flush);
document.addEventListener('visibilitychange', refresh);
setInterval(refresh, 8000);
render(); flush();
