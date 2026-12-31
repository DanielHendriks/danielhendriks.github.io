'use strict';
const API = 'https://blowpfrmmerzxqwegsma.supabase.co/rest/v1/rpc/';
const KEY = 'sb_publishable_4YQT11i05WiEiK9icNkIrw_wUBmAOc9'; // public by design; tables are closed, access needs the group code from the link
const T = {
  en: { plan: 'Plan', planT: 'Our plan', planP: 'A suggestion based on your votes and ideas. Times are approximate.', planNone: 'There is no plan yet.', planBy: 'Idea:', planOpt: 'optional', planPark: 'Where to park', planMapT: 'Map of this day', planMap: 'Map', planInfo: 'More info', planOld: 'No connection. This is the last saved version.', idea: 'Share an idea', ideaP: 'Missing a trip, or something this page should do? Tell us.', ideaK: { trip: 'Trip idea', page: 'Page feature' }, ideaL: 'Your idea', ideaS: 'Send idea', ideaPriv: 'Only the trip organizer sees this, together with your name.', ideaOk: 'Thanks! Your idea was sent.', ideaNone: 'Please write your idea first.', ideaMax: 'You have already sent 20 ideas, which is the limit.', howT: 'Swipe to vote', howUndo: 'Undo last vote', howPic: 'Tap the photo for another picture', howTxt: 'Tap the text for all details', howOk: 'Got it', catLabel: 'Category', catAll: 'All', cats: { sights: 'Sights', nature: 'Outdoors', culture: 'Culture', active: 'Active', relax: 'Relax', food: 'Food & drink', party: 'Holidays' }, catDone: 'Nothing left here', catDoneP: 'You have voted on everything in this category.', catMore: 'Show the rest', sym: 'example photo', wk: ['open', 'closed', 'not confirmed'], title: 'Where shall we go?', helloT: 'Pick our day trips', hello: 'Swipe right on what you like and left on what you don’t. Then see what the family agrees on. No account needed.', name: 'Your first name', start: 'Start swiping', privacy: 'Your name and votes are visible to everyone who has this link.', needName: 'Please enter your name.', noCode: 'This link is incomplete', noCodeP: 'Please open the full link from the family chat. It ends with # and a code.', netErr: 'No connection. Please try again.', saved: 'Saved on this phone. It will be sent when you are back online.', badVote: 'That vote could not be saved.', vote: 'Vote', rank: 'Results', no: 'No', yes: 'Yes', sup: 'Love it', undo: 'Undo', details: 'All details', photo: 'Other photo', drive: 'min drive', of: 'of', doneT: 'All done!', doneP: 'You can still change your votes in the results.', see: 'See results', rankT: 'What the family likes', voters: 'Voted so far', nobody: 'No votes yet. Be the first!', all: 'Everyone who voted likes it', love: 'Love it', like: 'Yes', dis: 'No', hours: 'Opening hours', price: 'Price', rate: 'Euro amounts are rounded, at about 24.5 CZK per euro (29 Dec 2026).', dur: 'Time needed', effort: 'Effort', high: 'Highlights', tip: 'Tip', map: 'Open in Google Maps', site: 'Official website', close: 'Close', upd: 'Checked on 29 Dec 2026. Hours can change, so check the official website before you go. Drive time is an estimate without traffic.', yourVote: 'Your vote', stale: 'Results could not be refreshed.', st: { open: 'Open', outdoor: 'Always open, outdoors', partial: 'Outside only', closed: 'Closed', unconfirmed: 'Hours not confirmed' }, days: ['Wed 30 Dec', 'Thu 31 Dec', 'Fri 1 Jan', 'Sat 2 Jan', 'Sun 3 Jan'], modified: 'cropped' },
  es: { plan: 'Plan', planT: 'Nuestro plan', planP: 'Una propuesta según sus votos e ideas. Las horas son aproximadas.', planNone: 'Todavía no hay plan.', planBy: 'Idea:', planOpt: 'opcional', planPark: 'Dónde parquear', planMapT: 'Mapa de este día', planMap: 'Mapa', planInfo: 'Más información', planOld: 'Sin conexión. Esta es la última versión guardada.', idea: 'Enviar una idea', ideaP: '¿Falta un paseo o algo que esta página debería hacer? Cuéntanos.', ideaK: { trip: 'Idea de paseo', page: 'Función de la página' }, ideaL: 'Tu idea', ideaS: 'Enviar idea', ideaPriv: 'Solo la ve quien organiza el viaje, junto con tu nombre.', ideaOk: '¡Gracias! Tu idea fue enviada.', ideaNone: 'Primero escribe tu idea.', ideaMax: 'Ya enviaste 20 ideas, que es el máximo.', howT: 'Desliza para votar', howUndo: 'Deshacer el último voto', howPic: 'Toca la foto para ver otra', howTxt: 'Toca el texto para ver los detalles', howOk: 'Listo', catLabel: 'Categoría', catAll: 'Todo', cats: { sights: 'Lugares', nature: 'Naturaleza', culture: 'Cultura', active: 'Activo', relax: 'Relax', food: 'Comer y beber', party: 'Fiestas' }, catDone: 'Nada más por aquí', catDoneP: 'Ya votaste todo en esta categoría.', catMore: 'Ver el resto', sym: 'foto de ejemplo', wk: ['abierto', 'cerrado', 'sin confirmar'], title: '¿A dónde vamos?', helloT: 'Elijamos los paseos', hello: 'Desliza a la derecha lo que te gusta y a la izquierda lo que no. Después mira en qué coincide la familia. No necesitas cuenta.', name: 'Tu nombre', start: 'Empezar', privacy: 'Tu nombre y tus votos son visibles para todos los que tengan este enlace.', needName: 'Escribe tu nombre.', noCode: 'Este enlace está incompleto', noCodeP: 'Abre el enlace completo del chat familiar. Termina con # y un código.', netErr: 'Sin conexión. Inténtalo de nuevo.', saved: 'Guardado en este celular. Se enviará cuando vuelva la conexión.', badVote: 'No se pudo guardar ese voto.', vote: 'Votar', rank: 'Resultados', no: 'No', yes: 'Sí', sup: 'Me encanta', undo: 'Deshacer', details: 'Todos los detalles', photo: 'Otra foto', drive: 'min en carro', of: 'de', doneT: '¡Listo!', doneP: 'Todavía puedes cambiar tus votos en los resultados.', see: 'Ver resultados', rankT: 'Lo que le gusta a la familia', voters: 'Ya votaron', nobody: 'Todavía no hay votos. ¡Empieza tú!', all: 'Les gusta a todos los que votaron', love: 'Me encanta', like: 'Sí', dis: 'No', hours: 'Horarios', price: 'Precio', rate: 'Los valores en euros son aproximados, a unas 24,5 CZK por euro (29 dic 2026).', dur: 'Tiempo necesario', effort: 'Esfuerzo', high: 'Lo mejor', tip: 'Consejo', map: 'Abrir en Google Maps', site: 'Sitio oficial', close: 'Cerrar', upd: 'Revisado el 29 dic 2026. Los horarios pueden cambiar: consulta el sitio oficial antes de salir. El tiempo en carro es una estimación sin tráfico.', yourVote: 'Tu voto', stale: 'No se pudieron actualizar los resultados.', st: { open: 'Abierto', outdoor: 'Siempre abierto, al aire libre', partial: 'Solo por fuera', closed: 'Cerrado', unconfirmed: 'Horario sin confirmar' }, days: ['Mié 30 dic', 'Jue 31 dic', 'Vie 1 ene', 'Sáb 2 ene', 'Dom 3 ene'], modified: 'recortada' },
  pt: { plan: 'Plano', planT: 'Nosso plano', planP: 'Uma sugestão com base nos votos e ideias de vocês. Os horários são aproximados.', planNone: 'Ainda não há plano.', planBy: 'Ideia:', planOpt: 'opcional', planPark: 'Onde estacionar', planMapT: 'Mapa deste dia', planMap: 'Mapa', planInfo: 'Mais informações', planOld: 'Sem conexão. Esta é a última versão salva.', idea: 'Enviar uma ideia', ideaP: 'Falta algum passeio ou algo que esta página deveria fazer? Conte para a gente.', ideaK: { trip: 'Ideia de passeio', page: 'Função da página' }, ideaL: 'Sua ideia', ideaS: 'Enviar ideia', ideaPriv: 'Só quem organiza a viagem vê, junto com o seu nome.', ideaOk: 'Obrigado! Sua ideia foi enviada.', ideaNone: 'Escreva sua ideia primeiro.', ideaMax: 'Você já enviou 20 ideias, que é o limite.', howT: 'Deslize para votar', howUndo: 'Desfazer o último voto', howPic: 'Toque na foto para ver outra', howTxt: 'Toque no texto para ver os detalhes', howOk: 'Entendi', catLabel: 'Categoria', catAll: 'Tudo', cats: { sights: 'Lugares', nature: 'Natureza', culture: 'Cultura', active: 'Ativo', relax: 'Relax', food: 'Comer e beber', party: 'Festas' }, catDone: 'Nada mais por aqui', catDoneP: 'Você já votou em tudo nesta categoria.', catMore: 'Ver o resto', sym: 'foto ilustrativa', wk: ['aberto', 'fechado', 'não confirmado'], title: 'Aonde vamos?', helloT: 'Vamos escolher os passeios', hello: 'Deslize para a direita o que você gosta e para a esquerda o que não gosta. Depois veja no que a família combina. Não precisa de conta.', name: 'Seu primeiro nome', start: 'Começar', privacy: 'Seu nome e seus votos ficam visíveis para todos que têm este link.', needName: 'Digite seu nome.', noCode: 'Este link está incompleto', noCodeP: 'Abra o link completo do grupo da família. Ele termina com # e um código.', netErr: 'Sem conexão. Tente de novo.', saved: 'Salvo neste celular. Será enviado quando a conexão voltar.', badVote: 'Não foi possível salvar esse voto.', vote: 'Votar', rank: 'Resultados', no: 'Não', yes: 'Sim', sup: 'Adorei', undo: 'Desfazer', details: 'Todos os detalhes', photo: 'Outra foto', drive: 'min de carro', of: 'de', doneT: 'Pronto!', doneP: 'Você ainda pode mudar seus votos nos resultados.', see: 'Ver resultados', rankT: 'O que a família curte', voters: 'Já votaram', nobody: 'Ainda não há votos. Comece você!', all: 'Todos que votaram gostaram', love: 'Adorei', like: 'Sim', dis: 'Não', hours: 'Horários', price: 'Preço', rate: 'Os valores em euros são aproximados, a cerca de 24,5 CZK por euro (29 dez 2026).', dur: 'Tempo necessário', effort: 'Esforço', high: 'Destaques', tip: 'Dica', map: 'Abrir no Google Maps', site: 'Site oficial', close: 'Fechar', upd: 'Verificado em 29 dez 2026. Os horários podem mudar: confira o site oficial antes de sair. O tempo de carro é uma estimativa sem trânsito.', yourVote: 'Seu voto', stale: 'Não foi possível atualizar os resultados.', st: { open: 'Aberto', outdoor: 'Sempre aberto, ao ar livre', partial: 'Só por fora', closed: 'Fechado', unconfirmed: 'Horário não confirmado' }, days: ['Qua 30 dez', 'Qui 31 dez', 'Sex 1 jan', 'Sáb 2 jan', 'Dom 3 jan'], modified: 'cortada' },
};
const IC = { plan: 'M6 5h12a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zM4 10h16M8 3v4M16 3v4', idea: 'M9 18h6M10 21h4M8.500 14.500a6 6 0 1 1 7 0c-.6.500-1 1.200-1 2h-5c0-.8-.4-1.500-1-2z', arrow: 'M5 12h14M13 6l6 6-6 6', pic: 'M4 7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2zM4 16l5-5 4 4 2-2 5 5M15.500 9h0', vote: 'M8 4h9a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM3 7v10', rank: 'M5 20v-7h4v7M10 20V5h4v15M15 20v-10h4v10', info: 'M12 11v6M12 7h0M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z' };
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
let cat = 'all', tab = 'vote', results = null, stale = false, flushing = false, busy = false;
const t = k => T[lang][k];
const save = () => store.set(SK, me);
const shown = () => P.filter(p => cat === 'all' || p.cat === cat);
const catList = () => ['all', ...Object.keys(t('cats')).filter(c => P.some(p => p.cat === c))];
// 0 open, 1 closed, 2 not confirmed; read from the English hours so every language agrees
const dayState = v => /^(closed|no event)\b/i.test(v.trim()) ? 1 : /^not confirmed/i.test(v.trim()) ? 2 : 0;
const DAYS = ['dec30', 'dec31', 'jan1', 'jan2', 'jan3'];
const week = p => `<ul class="week">${DAYS.map((k, i) => { const s = dayState(p.en.hours[k]), [a, b] = t('days')[i].split(' '); return `<li class="${['o', 'c', 'u'][s]}" aria-label="${t('days')[i]}: ${t('wk')[s]}">${a} ${b}</li>`; }).join('')}</ul>`;
const hue = n => [...n].reduce((a, c) => (a * 31 + c.codePointAt(0)) % 360, 7);
const avatar = n => `<span class="av"><i style="background:hsl(${hue(n)} 45% 36%)">${esc([...n][0].toUpperCase())}</i>${esc(n)}</span>`;
// Adds a rounded euro amount after every koruna amount. Rate: Czech National Bank, 29 Dec 2026.
const CZK_PER_EUR = 24.545;
const eur = n => { const v = n / CZK_PER_EUR; return v < 10 ? v.toFixed(1).concat('0').replace('.', lang === 'en' ? '.' : ',') : String(Math.round(v)); };
const euro = s => s.replace(/(\d[\d.,]*)(?:( ?[-–\/] ?)(\d[\d.,]*))? CZK/g, (m, a, sep, b) => { const e = v => eur(+v.replace(/[.,]/g, '')); return a === '0' ? m : `${m} ≈\u00a0€${e(a)}${b ? sep.replace('-', '–') + e(b) : ''}`; });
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
  document.documentElement.lang = ({ es: 'es-CO', pt: 'pt-BR' })[lang] || lang;
  document.title = $('#title').textContent = t('title');
  $('#lang').value = lang;
  const ok = code && me.name, other = tab === 'vote' ? 'rank' : 'vote', planOn = tab === 'plan';
  $('#title').hidden = $('#cat').hidden = $('#tab').hidden = false; $(ok && !planOn ? '#title' : '#cat').hidden = true; if (!ok) $('#tab').hidden = true;
  $('#cat').innerHTML = catList().map(c => `<option value="${c}">${c === 'all' ? t('catAll') : t('cats')[c]}</option>`).join(''); $('#cat').value = cat; $('#cat').setAttribute('aria-label', t('catLabel'));
  $('#tab').innerHTML = icon(other) + t(other);
  $('#plan').hidden = !ok || planOn; $('#plan').innerHTML = icon('plan') + t('plan');
  $('#idea').hidden = !ok; $('#idea').innerHTML = icon('idea'); $('#idea').setAttribute('aria-label', t('idea')); $('#idea').title = t('idea');
  document.body.classList.toggle('deckon', !!ok && tab === 'vote');
  document.body.classList.toggle('scene', !ok || (tab === 'vote' && P.every(p => p.id in me.votes)));
  if (!code) $('#main').innerHTML = `<div class="panel"><h2>${t('noCode')}</h2><p>${t('noCodeP')}</p></div>`;
  else if (!me.name) renderJoin(); else if (tab === 'vote') renderDeck(); else if (planOn) renderPlan(); else renderRank();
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
const cardHtml = (p, cls, no = '') => { const x = p[lang]; return `<article class="card ${cls}" data-id="${p.id}"><div class="pic"><img src="${p.images[0].src}" alt="${esc(p.images[0].alt)}" draggable="false"></div>${p.images[1] ? `<div class="dots"><i class="on"></i><i></i></div>` : ''}<span class="no">${no}</span><span class="sy"${p.images[0].sym ? '' : ' hidden'}>${t('sym')}</span><div class="stamp yes">${t('yes')}</div><div class="stamp no">${t('no')}</div><div class="stamp sup">${t('sup')}</div><div class="stamp undo">${t('undo')}</div><div class="txt"><div class="hd"><h2>${esc(x.name)}</h2><button class="more" aria-label="${t('details')}">${icon('info')}</button></div><div class="facts"><span>${drive(p)} ${t('drive')}</span>${status(p)}</div><p class="sum">${esc(x.summary)}</p>${week(p)}</div></article>`; };
// Shown on the first card until it is dismissed or the first swipe is made.
const howHtml = () => `<div class="how" role="group" aria-label="${t('howT')}"><h2>${t('howT')}</h2><div class="ways">${[['sup', 'sup'], ['no', 'no'], ['yes', 'yes'], ['undo', 'howUndo']].map(([k, l]) => `<div class="${k}"><i>${icon('arrow')}</i>${t(l)}</div>`).join('')}</div><p>${icon('pic')}${t('howPic')}</p><p>${icon('info')}${t('howTxt')}</p><button class="go">${t('howOk')}</button></div>`;
function renderDeck() {
  const all = shown(), left = all.filter(p => !(p.id in me.votes)), n = all.length - left.length, rest = P.some(p => !(p.id in me.votes));
  if (!left.length && rest) {
    $('#main').innerHTML = `<div class="panel" style="margin:auto"><h2>${t('catDone')}</h2><p>${t('catDoneP')}</p><button class="go" id="rest">${t('catMore')}</button></div>`;
    $('#rest').onclick = () => { cat = 'all'; render(); }; return;
  }
  if (!left.length) {
    $('#main').innerHTML = `<div class="panel"><h2>${t('doneT')}</h2><p>${t('doneP')}</p><button class="go" id="see">${t('see')}</button><button class="go alt" id="un">${t('undo')}</button></div>`;
    $('#see').onclick = () => go('rank'); $('#un').onclick = undo; $('#un').hidden = !me.order.length; return;
  }
  $('#main').innerHTML = `<div class="bar"><i style="width:${n / all.length * 100}%"></i></div><div class="deck">${left[1] ? cardHtml(left[1], 'next') : ''}${cardHtml(left[0], 'top', `${n + 1} / ${all.length}`)}</div>`;
  const nx = $('.card.next'); if (nx) { nx.inert = true; nx.setAttribute('aria-hidden', 'true'); }
  const c = $('.card.top'), p = left[0]; let pic = 0;
  c.querySelector('.more').onclick = () => openSheet(p);
  const swap = () => { if (!p.images[1]) return; pic ^= 1; const i = c.querySelector('img'); i.src = p.images[pic].src; i.alt = p.images[pic].alt; c.querySelector('.sy').hidden = !p.images[pic].sym; c.querySelectorAll('.dots i').forEach((d, k) => d.classList.toggle('on', k === pic)); };
  if (!me.how) {
    c.insertAdjacentHTML('beforeend', howHtml()); c.querySelector('.txt').inert = true;
    c.querySelector('.how .go').onclick = closeHow;
  }
  drag(c, el => !me.how ? closeHow() : el.closest('.txt') ? openSheet(p) : swap());
}
function closeHow() { me.how = 1; save(); $('.how')?.remove(); const x = $('.card.top .txt'); if (x) x.inert = false; }
// Right = yes, left = no, up = love it, down = take back the last vote.
function drag(c, tap) {
  let el, x0, y0, dx = 0, dy = 0, on = false;
  const FAR = 90, dir = () => Math.abs(dx) >= Math.abs(dy) ? (dx > 0 ? 'yes' : 'no') : dy < 0 ? 'sup' : me.order.length ? 'undo' : '';
  const stamps = () => { const d = dir(), o = Math.min(1, Math.max(Math.abs(dx), Math.abs(dy)) / FAR); ['yes', 'no', 'sup', 'undo'].forEach(k => { c.querySelector('.stamp.' + k).style.opacity = k === d ? o : 0; }); };
  c.onpointerdown = e => { if (busy || on || e.target.closest('button') || e.button) return; el = e.target; x0 = e.clientX; y0 = e.clientY; dx = dy = 0; on = true; c.classList.remove('back'); c.setPointerCapture(e.pointerId); };
  c.onpointermove = e => { if (!on) return; dx = e.clientX - x0; dy = e.clientY - y0; c.style.transform = `translate(${dx}px, ${dy > 0 ? dy / 3 : dy}px) rotate(${dx / 22}deg)`; stamps(); };
  const end = ok => {
    if (!on) return; on = false;
    const d = dir();
    if (ok && d && Math.max(Math.abs(dx), Math.abs(dy)) > FAR) return d === 'undo' ? undo() : decide(d);
    const still = Math.hypot(dx, dy) < 8; dx = dy = 0; c.classList.add('back'); c.style.transform = ''; stamps(); if (ok && still) tap(el);
  };
  c.onpointerup = () => end(true); c.onpointercancel = () => end(false);
}
function decide(a) {
  const c = $('.card.top'); if (!c || busy) return; busy = true; me.how = 1;
  c.querySelector('.stamp.' + a).style.opacity = 1; c.classList.remove('back'); c.classList.add('fly');
  c.style.transform = a === 'sup' ? 'translateY(-110%)' : `translateX(${a === 'yes' ? 130 : -130}%) rotate(${a === 'yes' ? 16 : -16}deg)`; c.style.opacity = 0;
  const id = c.dataset.id; me.order.push(id); setVote(id, { no: 0, yes: 1, sup: 2 }[a]);
  setTimeout(() => { busy = false; if (tab === 'vote') render(); }, 280);
}
function undo() { if (busy) return; const id = me.order.pop(); if (!id) return; me.how = 1; setVote(id, null); render(); }
function openSheet(p) {
  const x = p[lang], d = $('#sheet'), h = x.hours;
  d.innerHTML = `<div class="gal" tabindex="0">${p.images.map(i => `<figure><img src="${i.src}" alt="${esc(i.alt)}"><figcaption>${i.own ? '' : `<a href="${esc(i.link)}" target="_blank" rel="noopener">${esc(i.credit)}</a>, ${i.licenseUrl ? `<a href="${esc(i.licenseUrl)}" target="_blank" rel="noopener">${esc(i.license)}</a>` : esc(i.license)}, ${t('modified')}${i.sym ? `, ${t('sym')}` : ''}`}</figcaption></figure>`).join('')}</div><div class="d"><h2>${esc(x.name)}</h2><p class="small">${esc(p.czName)}</p><div class="facts"><span>${drive(p)} ${t('drive')}</span>${status(p)}</div><p>${esc(x.summary)}</p><h3>${t('high')}</h3><ul>${x.highlights.map(v => `<li>${esc(euro(v))}</li>`).join('')}</ul><h3>${t('hours')}</h3>${week(p)}<table>${DAYS.map((k, i) => `<tr><td>${t('days')[i]}</td><td>${esc(h[k])}</td></tr>`).join('')}</table><p class="small">${esc(euro(h.note))}</p>${['price', 'dur', 'effort', 'tip'].map(k => `<h3>${t(k)}</h3><p>${esc(euro(x[k === 'dur' ? 'duration' : k]))}</p>${k === 'price' && euro(x.price) !== x.price ? `<p class="small">${t('rate')}</p>` : ''}`).join('')}<div class="links"><a href="https://www.google.com/maps/dir/?api=1&destination=${p.lat},${p.lon}" target="_blank" rel="noopener">${t('map')}</a>${p.url ? `<a href="${esc(p.url)}" target="_blank" rel="noopener">${t('site')}</a>` : ''}</div><p class="small" style="margin-top:14px">${t('upd')}</p></div><div class="close"><button class="go" style="margin:0">${t('close')}</button></div>`;
  d.querySelector('.close button').onclick = () => d.close(); d.showModal(); d.scrollTop = 0;
}
// The draft stays until it is sent, so closing the form or losing signal never loses the text.
let draft = { id: uuid(), kind: 'trip', body: '' };
function openIdea() {
  const d = $('#sheet');
  d.innerHTML = `<form class="d idea" novalidate><h2>${t('idea')}</h2><p>${t('ideaP')}</p><div class="kinds" role="radiogroup" aria-label="${t('idea')}">${['trip', 'page'].map(k => `<label><input type="radio" name="kind" value="${k}"${draft.kind === k ? ' checked' : ''}><span>${t('ideaK')[k]}</span></label>`).join('')}</div><label for="ideaText">${t('ideaL')}</label><textarea id="ideaText" rows="5" maxlength="500">${esc(draft.body)}</textarea><p class="err" role="alert"></p><p class="small">${t('ideaPriv')}</p><button class="go">${t('ideaS')}</button><button type="button" class="go alt">${t('close')}</button></form>`;
  const f = d.querySelector('form'), x = $('#ideaText'), err = f.querySelector('.err'), b = f.querySelector('.go');
  x.oninput = () => { draft.body = x.value; err.textContent = ''; };
  f.onchange = () => { draft.kind = f.elements.kind.value; };
  f.querySelector('.alt').onclick = () => d.close();
  f.onsubmit = async e => {
    e.preventDefault(); if (b.disabled) return;
    if (!x.value.trim()) { err.textContent = t('ideaNone'); x.focus(); return; }
    const send = () => rpc('trip_idea', { p_code: code, p_token: me.token, p_id: draft.id, p_kind: draft.kind, p_body: draft.body });
    b.disabled = x.readOnly = true; err.textContent = '';
    try {
      try { await send(); }
      catch (y) { if (y.message !== 'unknown_voter') throw y; await rpc('trip_join', { p_code: code, p_token: me.token, p_name: me.name }); await send(); }
      draft = { id: uuid(), kind: 'trip', body: '' };
      if (f.isConnected) d.close(); toast(t('ideaOk'));
    } catch (y) {
      b.disabled = x.readOnly = false; err.textContent = t(y.message === 'too_many' ? 'ideaMax' : 'netErr');
      if (!d.open || !f.isConnected) toast(err.textContent);
    }
  };
  d.showModal(); d.scrollTop = 0;
}
$('#idea').onclick = () => { if (!busy) openIdea(); };
$('#sheet').onclick = e => { if (e.target === e.currentTarget) e.currentTarget.close(); };
function renderRank() {
  const people = (results || []).filter(v => Object.keys(v.votes).length);
  const rows = shown().map((p, i) => { const who = [[], [], []]; people.forEach(v => { if (p.id in v.votes) who[v.votes[p.id]].push(v.name); }); return { p, i, who, n: who[0].length + who[1].length + who[2].length, score: who[2].length * 2 + who[1].length - who[0].length }; }).sort((a, b) => b.score - a.score || b.who[2].length - a.who[2].length || a.i - b.i);
  const foc = document.activeElement?.dataset?.k;
  const top = rows.filter(r => r.score > 0).slice(0, 3);
  const row = r => { const m = people.length > 1 && r.n === people.length && !r.who[0].length; return `<li class="${m ? 'match' : ''}"><div class="tw"><img class="th" src="${r.p.images[0].src}" alt="" loading="lazy"></div><div class="b"><h3>${esc(r.p[lang].name)}</h3>${m ? `<p class="m">${t('all')}</p>` : ''}<p>${drive(r.p)} ${t('drive')} ${status(r.p)}</p>${r.n ? `<div class="tally" aria-hidden="true">${[[2, 'l'], [1, 'y'], [0, 'n']].map(([v, k]) => r.who[v].length ? `<i class="${k}" style="flex:${r.who[v].length}"></i>` : '').join('')}</div>` : ''}${[[2, 'love'], [1, 'like'], [0, 'dis']].map(([v, k]) => r.who[v].length ? `<p><b>${t(k)} (${r.who[v].length}):</b> ${esc(r.who[v].join(', '))}</p>` : '').join('')}<div class="mine" role="group" aria-label="${t('yourVote')}">${[[0, 'no'], [1, 'yes'], [2, 'sup']].map(([v, k]) => `<button data-k="${r.p.id}-${v}" data-id="${r.p.id}" data-v="${v}" aria-pressed="${me.votes[r.p.id] === v}">${t(k)}</button>`).join('')}<button data-k="${r.p.id}-i" data-id="${r.p.id}">${t('details')}</button></div></div></li>`; };
  $('#main').innerHTML = `<div class="rankhead"><h2>${t('rankT')}</h2>${people.length ? `<p class="people">${t('voters')}: ${people.map(v => avatar(v.name)).join('')}</p>` : `<p>${results ? t('nobody') : '…'}</p>`}${stale ? `<p role="status">${t('stale')}</p>` : ''}<button class="share" data-idea>${icon('idea')}${t('idea')}</button></div>${top.length === 3 ? `<ol class="pod">${top.map((r, i) => `<li><button data-open="${r.p.id}" data-k="pod-${i}"><img src="${r.p.images[0].src}" alt=""><b>${i + 1}</b><div><h3>${esc(r.p[lang].name)}</h3></div></button></li>`).join('')}</ol>` : ''}<ol class="rows">${rows.map(row).join('')}</ol>`;
  if (foc) $(`[data-k="${foc}"]`)?.focus({ preventScroll: true });
}
$('#main').addEventListener('click', e => {
  if (e.target.closest('[data-idea]')) return openIdea();
  const day = e.target.closest('[data-day]'); if (day) { planDay = day.dataset.day; renderPlan(); $(`[data-day="${planDay}"]`).focus({ preventScroll: true }); return; }
  const o = e.target.closest('[data-open]'); if (o) return openSheet(byId[o.dataset.open]);
  const b = e.target.closest('.mine button'); if (!b) return; const id = b.dataset.id;
  if (!('v' in b.dataset)) return openSheet(byId[id]);
  const v = +b.dataset.v; me.order = me.order.filter(x => x !== id); setVote(id, me.votes[id] === v ? null : v);
  document.querySelectorAll(`.mine [data-id="${id}"][data-v]`).forEach(x => x.setAttribute('aria-pressed', me.votes[id] === +x.dataset.v));
  setTimeout(refresh, 700);
});
// The plan says where the family is and when, so it lives in the database behind the group code, never in this repository.
const PK = SK + ':plan';
let plan = store.get(PK), planStale = false, planDay = null;
function renderPlan() {
  if (!plan) { $('#main').innerHTML = `<div class="rankhead"><h2>${t('planT')}</h2><p role="status">${planStale ? t('netErr') : plan === undefined ? t('planNone') : '…'}</p></div>`; return; }
  const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Prague' }).format(new Date());
  if (!plan.days.some(d => d.date === planDay)) planDay = (plan.days.find(d => d.date >= today) || plan.days.at(-1)).date;
  const d = plan.days.find(x => x.date === planDay), [head, wx, note] = d[lang];
  const label = x => t('days')[(Date.parse(x) - Date.parse('2026-12-30')) / 864e5] || x;
  const item = x => {
    const p = byId[x.c], card = p && !x.nc, [name, info] = x[lang], q = x.q || (card ? `${p.lat},${p.lon}` : '');
    return `<li><time>${esc(x.t)}</time><div class="pb">${p ? `<img src="${p.images[0].src}" alt="" loading="lazy">` : ''}<div class="pt"><h3>${esc(name)}</h3>${x.by || x.opt ? `<p class="tags">${x.by ? `<span class="by">${t('planBy')} ${esc(x.by)}</span>` : ''}${x.opt ? `<span>${t('planOpt')}</span>` : ''}</p>` : ''}${info ? `<p>${esc(euro(info))}</p>` : ''}<div class="mine">${card ? `<button data-open="${p.id}">${t('details')}</button>` : ''}${q ? `<a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}" target="_blank" rel="noopener" aria-label="${t('planMap')}: ${esc(name)}">${t('planMap')}</a>` : ''}${x.u ? `<a href="${esc(x.u)}" target="_blank" rel="noopener" aria-label="${t('planInfo')}: ${esc(name)}">${t('planInfo')}</a>` : ''}</div></div></div></li>`;
  };
  $('#main').innerHTML = `<div class="planv"><div class="rankhead"><h2>${t('planT')}</h2><p>${t('planP')}</p>${planStale ? `<p role="status">${t('planOld')}</p>` : ''}</div><div class="pdays" role="group" aria-label="${t('planT')}">${plan.days.map(x => `<button data-day="${x.date}" aria-pressed="${x.date === planDay}">${esc(label(x.date))}</button>`).join('')}</div><h2 class="ph">${esc(head)}</h2><p class="pw">${esc(wx)}</p>${note ? `<p class="pn">${esc(note)}</p>` : ''}${d.r ? planMap(d) : ''}${d.p ? planPark(d.p) : ''}<ol class="pl">${d.items.map(item).join('')}</ol></div>`;
}
// Google's own embed and route links: no key or account needed. Stops are searched by name, in plan order.
function planMap({ r, m }) {
  const e = encodeURIComponent, one = r.length < 2, last = r.at(-1);
  const src = `https://maps.google.com/maps?${one ? `q=${e(last)}` : `saddr=${e(r[0])}&daddr=${r.slice(1).map(e).join('+to:')}&dirflg=${m === 'walking' ? 'w' : 'd'}`}&hl=${lang}&output=embed`;
  const href = one ? `https://www.google.com/maps/search/?api=1&query=${e(last)}` : `https://www.google.com/maps/dir/?api=1&origin=${e(r[0])}&destination=${e(last)}&waypoints=${r.slice(1, -1).map(e).join('%7C')}&travelmode=${m}`;
  return `<div class="pm"><iframe src="${esc(src)}" title="${t('planMapT')}" loading="lazy" referrerpolicy="no-referrer"></iframe><a href="${esc(href)}" target="_blank" rel="noopener">${t('map')}</a></div>`;
}
const planPark = l => `<details class="pk"><summary>${t('planPark')}</summary><ul>${l.map(x => `<li><b>${esc(x.n)}</b><p>${esc(euro(x[lang]))}</p><div class="mine"><a href="https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(x.q)}&travelmode=driving" target="_blank" rel="noopener" aria-label="${t('planMap')}: ${esc(x.n)}">${t('planMap')}</a>${x.u ? `<a href="${esc(x.u)}" target="_blank" rel="noopener" aria-label="${t('planInfo')}: ${esc(x.n)}">${t('planInfo')}</a>` : ''}</div></li>`).join('')}</ul></details>`;
async function loadPlan() {
  if (!me.name || tab !== 'plan' || document.hidden) return;
  const was = JSON.stringify([plan, planStale]);
  try { plan = await rpc('trip_plan', { p_code: code }) || undefined; planStale = false; store.set(PK, plan || null); } catch { planStale = true; }
  if (tab === 'plan' && JSON.stringify([plan, planStale]) !== was) { const y = scrollY; renderPlan(); scrollTo(0, y); }
}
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
function go(x) { tab = x; last = ''; render(); scrollTo(0, 0); if (x === 'rank') refresh(); if (x === 'plan') loadPlan(); }
$('#plan').onclick = () => { if (!busy) go('plan'); };
$('#tab').onclick = () => { if (!busy) go(tab === 'vote' ? 'rank' : 'vote'); };
$('#cat').onchange = e => { cat = e.target.value; render(); };
$('#lang').onchange = e => { lang = e.target.value; store.set('tripvote:lang', lang); render(); };
addEventListener('keydown', e => { if (tab !== 'vote' || !me.name || $('#sheet').open || e.target.matches('input,select')) return; const a = { ArrowLeft: 'no', ArrowRight: 'yes', ArrowUp: 'sup' }[e.key]; if (a && $('.card.top')) { e.preventDefault(); decide(a); } else if (e.key === 'ArrowDown' && me.order.length) { e.preventDefault(); undo(); } });
addEventListener('hashchange', () => location.reload());
addEventListener('online', flush);
document.addEventListener('visibilitychange', () => { refresh(); loadPlan(); });
setInterval(refresh, 8000);
render(); flush();
