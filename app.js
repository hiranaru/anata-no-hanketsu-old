/* あなたの判決：画面と動き。データは cases.js、絵は art.js、設定は config.js */
if (window.CASE_DATA && window.CONFIG && window.ART && (document.documentElement.lang !== 'en' || window.CASE_EN)) {
/* 言語。ページの lang で決まる。日本語は index.html、英語は en/index.html */
const EN = document.documentElement.lang === 'en', L = (ja, en) => EN ? en : ja;
const NAME = L('あなたの判決', 'Your Verdict');
const D = window.CASE_DATA, C = window.CONFIG, A = window.ART, app = document.getElementById('app'), root = document.documentElement;
const KEY = 'anata-no-hanketsu:v1';

const esc = s => String(s ?? '不明').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const cases = D.cases.map(c => {
  const [real, first] = c.answer.display.replace(/）$/, '').split('（'), e = EN && window.CASE_EN[c.id];
  const ja = { ...c, group: c.charge, real, first: first ? first + '。' : '' };
  return e ? { ...ja, ...e, facts: e.facts.map(text => ({ text })), real: e.display, first: e.note ? e.note + '.' : '', record: { ...c.record, court: e.court }, source: { ...c.source, known: e.known, wikiEn: e.wiki }, prosecutorRequest: e.request } : ja;
});
/* 「約3億9000万円」のような数は、途中で折り返さない */
const txt = t => EN ? esc(t) : esc(t).replace(/約?\d[\d億万.]*(?:か月|メートル|キロ|トン|[^、。）」&<])/g, x => x.length < 13 ? `<span class="nb">${x}</span>` : x);
const byId = Object.fromEntries(cases.map(c => [c.id, c]));
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- 記録 ---------- */
let canSave = true, S = { v: 1, cases: {} };
try {
  const raw = localStorage.getItem(KEY);
  if (raw) { const d = JSON.parse(raw); if (d && d.v === 1 && d.cases) S = d; }
  localStorage.setItem(KEY, JSON.stringify(S));
} catch (e) { canSave = false; }
for (const [id, r] of Object.entries(S.cases)) if (r.a.length < 4 && r.a.some(k => !/^(acquittal|death|prison-\d+)$/.test(k) || +(k.split('-')[1] || 12) % 12)) delete S.cases[id];
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { canSave = false; } };
const rec = id => S.cases[id] || { a: [] };
const progress = id => rec(id).a.length;
const done = id => progress(id) >= 4;

const other = () => (EN ? '../' : 'en/') + (location.protocol === 'file:' ? 'index.html' : '');
const langLink = () => `<a class="lang" href="${other()}" lang="${L('en', 'ja')}">${L('English', '日本語')}</a>`;
/* 切り替えた言語は、この端末に残す。初めて来た人は、端末の言語が日本語でなければ英語の画面へ送る */
document.addEventListener('click', e => { const a = e.target.closest('a.lang'); if (!a) return; e.preventDefault(); S.lang = L('en', 'ja'); save(); location.href = other() + location.hash; });
const away = !EN && (S.lang ? S.lang === 'en' : !/^ja/i.test(navigator.language || 'ja') && !/bot|crawl|spider|preview/i.test(navigator.userAgent));

/* ---------- 刑 ---------- */
const split = k => { const [kind, m] = k.split('-'); return { kind, m: m ? +m : null }; };
const term = m => !m ? L('0年', '0 years') : EN ? [m >= 12 && `${Math.floor(m / 12)} year${m >= 24 ? 's' : ''}`, m % 12 && `${m % 12} month${m % 12 > 1 ? 's' : ''}`].filter(Boolean).join(' ')
  : (m >= 12 ? Math.floor(m / 12) + '年' : '') + (m % 12 ? m % 12 + 'か月' : '');
const KIND = { acquittal: L('無罪', 'Not guilty'), life: L('無期懲役', 'Life in prison'), death: L('死刑', 'Death penalty') };
const label = k => { const { kind, m } = split(k);
  return kind === 'prison' ? L(`懲役${term(m)}`, `${term(m)} in prison`) : kind === 'suspended' ? L(`懲役${term(m)}、執行猶予付き`, `${term(m)}, suspended`) : KIND[kind]; };
/* 刑を言う文。ボタンとシェアで使う */
const say = k => { const { kind, m } = split(k); return L(label(k), kind === 'prison' ? term(m) : kind === 'death' ? 'the death penalty' : 'not guilty'); };
/* 「懲役3年、」と「執行猶予付き」、「3 years」と「in prison」の間でだけ折り返す */
const pen = t => EN ? t.split(/ (?=in prison)/).map(x => `<span class="ph">${esc(x)}</span>`).join(' ') : (t.match(/.+?(?:、|以上|$)/g) || [t]).map(x => `<span class="ph">${esc(x)}</span>`).join('');
/* ---------- 部品 ---------- */
const go = h => { if (location.hash === '#' + h) route(); else location.hash = h; };
const steps = L(['事件', '事情1', '事情2', '事情3', '判決'], ['Case', 'Fact 1', 'Fact 2', 'Fact 3', 'Ruling']);
const top = (n, back) => `<nav class="top" aria-label="${L('移動', 'Navigation')}"><a href="#home">${L('一覧へ', 'All cases')}</a>${n === undefined ? langLink() : `<span class="prog">${steps.map((_, i) => `<i class="${i < n ? 'on' : i === n ? 'at' : ''}"></i>`).join('')}<span>&nbsp;${steps[n]}</span></span>`}${back ? `<a href="#${back}">${L('前の画面', 'Back')}</a>` : ''}</nav>`;
const saveNote = () => canSave ? '' : `<p class="sub gap16">${L('この端末には記録を残せません。遊ぶことはできます。', 'Your record cannot be saved on this device, but you can still play.')}</p>`;
let focusNext = false, keepY = 0;
const show = (html, title) => {
  app.innerHTML = html;
  document.title = title ? title + L('｜', ' | ') + NAME : NAME;
  window.scrollTo(0, keepY); keepY = 0;
  const h = app.querySelector('h1');
  if (h) { h.tabIndex = -1; if (focusNext) h.focus({ preventScroll: true }); }
  focusNext = true;
};
/* 刑の言葉の説明 */
const MEAN = L([['懲役', '刑務所に入る刑です。0年は、有罪でも刑務所には入れない、という意味です。2025年6月から、名前が「拘禁刑」に変わりました。'], ['死刑', '命を奪う刑です。'], ['無罪', '罪になりません。証拠が足りず、罪を犯したと言い切れない時も、無罪になります。']],
  [['In prison', 'Serving a fixed number of years in prison. 0 years means guilty, but no time in prison.'], ['Death', 'The death penalty. Japan still has it.'], ['Not guilty', 'No crime. This also applies when there is not enough evidence to be sure.']]);
/* 判決画面の下に出す相談先 */
const HELP = L({
  care: '介護の相談先：お住まいの地域の地域包括支援センター',
  child: '子どもの虐待の相談先：児童相談所（電話 189）',
  sexual: '性犯罪や性暴力の相談先：ワンストップ支援センター（電話 #8891）',
  wish: 'つらい気持ちを話せる相談先：よりそいホットライン（電話 0120-279-338、24時間）'
}, {
  child: 'If you are worried about a child, contact the child protection service where you live. In Japan, call 189.',
  sexual: 'Support after sexual violence in Japan: call #8891. Elsewhere, please contact a support service in your area.',
  wish: 'If you are going through a hard time, please talk to someone. In Japan, call 0120-279-338. Elsewhere, you can find a helpline at findahelpline.com.'
});
/* 決めた文字の前でだけ折り返す */
const ph = (t, at) => { if (EN) return esc(t); const i = t.indexOf(at); return i < 1 ? esc(t) : `<span class="ph">${esc(t.slice(0, i))}</span><span class="ph">${esc(t.slice(i))}</span>`; };
/* 求刑。どの裁判で求めた刑かを添える */
const req = c => c.prosecutorRequest === '不明' ? '記載なし' : c.prosecutorRequest;
const reqNote = c => { const v = c.prosecutorRequest, again = c.instance.startsWith('やり直し');
  if (v === '不明' || v === 'Not stated') return L('検察官が求めた刑は、判決文に書かれていません。', 'The judgment does not say what prosecutors asked for.');
  if (EN) return `What prosecutors asked for${again ? ' at the retrial' : c.instance === '一審' ? '' : ' in the first trial'}${c.requestSource ? ' (from news reports)' : ''}`;
  return `${again ? 'やり直しの裁判で' : c.instance === '一審' ? '' : '一審で'}検察官が求めた刑${c.requestSource ? '（報道などで確認）' : ''}`; };
const day = d => { const [y, m, n] = d.split('-').map(Number); return EN ? `${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][m - 1]} ${n}, ${y}` : `${y}年${m}月${n}日`; };
const law = c => `<details class="plain gap8"><summary>${L('罪名：', 'Charge: ')}${esc(c.charge)}</summary><div class="sub"><p>${L(esc(c.chargeNote) + '。', esc(c.chargeNote[0].toUpperCase() + c.chargeNote.slice(1)) + '.')}</p></div></details>
  <details class="plain"><summary>${L('懲役、死刑、無罪の意味', 'What these penalties mean')}</summary><dl class="mean">${MEAN.map(([t, d]) => `<dt>${t}</dt><dd>${d}</dd>`).join('')}</dl></details>`;

/* 選ぶ欄。無罪、懲役◯年、死刑の3つを1行に並べる。どの事件でも同じ形にして、選択肢から重さが分からないようにする */
const MAX = C.MAX_YEARS, ASK = L('あなたなら、懲役何年にしますか。', 'How many years would you give?');
const MISS = L('年数か、無罪か、死刑を選んでください。', 'Choose years, not guilty or death.');
const buzz = ms => { if (!calm() && navigator.vibrate && navigator.userActivation && navigator.userActivation.hasBeenActive) navigator.vibrate(ms); };
const board = start => {
  let k = start || null, miss = false, redraw = () => {};
  return {
    get value() { return k; },
    miss() { miss = true; redraw(); document.getElementById('yr').focus({ preventScroll: true }); },
    html: `<p class="ask" id="ask" aria-live="polite">${ASK}</p>
      <div class="pick" role="group" aria-label="${L('無罪、懲役の年数、死刑から選ぶ', 'Choose not guilty, a number of years, or death')}"><button type="button" data-k="acquittal" aria-pressed="${start === 'acquittal'}">${KIND.acquittal}</button>
      <div class="yr${start && split(start).kind === 'prison' ? ' on' : ''}"><div class="drum" id="yr" role="spinbutton" tabindex="0" aria-label="${L('懲役の年数', 'Years in prison')}" aria-describedby="ask" aria-valuemin="0" aria-valuemax="${MAX}"><div class="reel" aria-hidden="true">${Array.from({ length: MAX + 1 }, (_, i) => `<i>${i}</i>`).join('')}</div></div>${EN ? '' : '<span class="l" aria-hidden="true">懲役</span>'}<span class="r" aria-hidden="true">${L('年', 'years')}</span></div>
      <button type="button" data-k="death" aria-pressed="${start === 'death'}">${L('死刑', 'Death')}</button></div>`,
    bind(box, onChange, onEnter) {
      const drum = box.querySelector('#yr'), ask = box.querySelector('#ask'), rows = [...drum.querySelectorAll('i')];
      let n = k && split(k).kind === 'prison' ? split(k).m / 12 : 0, frame = 0, hand = false, typed = '', typing;
      const H = () => rows[0].offsetHeight || 40, limit = v => Math.max(0, Math.min(MAX, v));
      /* 真ん中から離れた数字ほど、奥へ倒す */
      const bend = () => { const p = drum.scrollTop / H(), at = Math.round(p);
        for (let i = Math.max(0, at - 3); i <= Math.min(MAX, at + 3); i++) { const d = i - p, a = Math.min(1, Math.abs(d));
          rows[i].style.transform = `perspective(200px) rotateX(${(-d * 40).toFixed(1)}deg) scale(${(1 - .22 * a).toFixed(3)})`; rows[i].style.opacity = (1 - .5 * a).toFixed(2); } };
      const paint = () => {
        ask.textContent = miss ? MISS : ASK; ask.classList.toggle('wrong', miss);
        const on = !!k && split(k).kind === 'prison';
        drum.setAttribute('aria-valuenow', n); drum.setAttribute('aria-valuetext', on ? label(k) : L('まだ選んでいません', 'Not chosen yet'));
        drum.parentElement.classList.toggle('on', on);
        box.querySelectorAll('[data-k]').forEach(b => b.setAttribute('aria-pressed', k === b.dataset.k ? 'true' : 'false'));
        onChange(k);
      };
      redraw = paint;
      const take = v => { const was = n, old = k; n = limit(v); k = `prison-${n * 12}`; if (n !== was) buzz(3); if (n !== was || k !== old || miss) { miss = false; paint(); } };
      const stop = () => { if (frame) cancelAnimationFrame(frame); frame = 0; };
      const roll = (to, ms) => { stop(); const from = drum.scrollTop, end = to * H(), t0 = performance.now();
        if (calm() || !ms) { drum.style.scrollSnapType = 'none'; drum.scrollTop = end; drum.style.scrollSnapType = ''; return bend(); }
        drum.style.scrollSnapType = 'none';
        const tick = t => { const x = Math.min(1, Math.max(0, (t - t0) / ms)), e = 1 - Math.pow(1 - x, 4); drum.scrollTop = from + (end - from) * e; bend();
          if (x < 1) frame = requestAnimationFrame(tick); else { frame = 0; drum.style.scrollSnapType = ''; } };
        frame = requestAnimationFrame(tick); };
      const to = (v, ms = 220) => { hand = false; take(v); roll(n, ms); };
      drum.addEventListener('scroll', () => { bend(); if (hand && !frame) take(Math.round(drum.scrollTop / H())); }, { passive: true });
      /* 指で回す時は、端末のスクロールに任せる */
      drum.addEventListener('touchstart', () => { if (frame) { stop(); drum.style.scrollSnapType = ''; } hand = true; }, { passive: true });
      /* マウスは、つかんで回す。押しただけの時は、上の数字か下の数字へ1つ動く */
      let grab = null, moved = false;
      drum.addEventListener('pointerdown', e => { moved = false; if (e.pointerType !== 'mouse' || e.button) return; stop(); hand = false; grab = { y: e.clientY, s: drum.scrollTop, v: 0, t: e.timeStamp, l: e.clientY }; });
      drum.addEventListener('pointermove', e => { if (!grab) return; const d = grab.y - e.clientY; if (!moved && Math.abs(d) < 5) return;
        if (!moved) { moved = true; drum.setPointerCapture(e.pointerId); drum.style.scrollSnapType = 'none'; }
        const dt = Math.max(1, e.timeStamp - grab.t); grab.v = .6 * grab.v + .4 * (grab.l - e.clientY) / dt; grab.t = e.timeStamp; grab.l = e.clientY; drum.scrollTop = grab.s + d; take(Math.round(drum.scrollTop / H())); });
      const drop = e => { if (!grab) return; const v = e.timeStamp - grab.t > 80 ? 0 : Math.max(-4, Math.min(4, grab.v)); grab = null; if (moved) to(Math.round((drum.scrollTop + v * 260) / H()), 260 + Math.min(500, Math.abs(v) * 260)); };
      drum.addEventListener('pointerup', drop); drum.addEventListener('pointercancel', drop);
      drum.addEventListener('click', e => { if (moved) { moved = false; return; } const r = drum.getBoundingClientRect(), d = (e.clientY - r.top - r.height / 2) / H(); to(n + (Math.abs(d) < .5 ? 0 : Math.sign(d))); });
      let turn = 0; drum.addEventListener('wheel', e => { e.preventDefault(); const d = e.deltaMode ? e.deltaY * 40 : e.deltaY; if (Math.sign(d) !== Math.sign(turn)) turn = 0; turn += Math.max(-40, Math.min(40, d)); if (Math.abs(turn) >= 40) { to(n + Math.sign(turn), 160); turn = 0; } }, { passive: false });
      drum.addEventListener('keydown', e => { const step = { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1, PageUp: 10, PageDown: -10 }[e.key];
        if (e.ctrlKey || e.metaKey || e.altKey) return;
        if (step) to(n + step); else if (e.key === 'Home') to(0); else if (e.key === 'End') to(MAX); else if (e.key === 'Enter') onEnter();
        else if (/^\d$/.test(e.key)) { clearTimeout(typing); typed = +(typed + e.key) > MAX ? e.key : typed + e.key; typing = setTimeout(() => { typed = ''; }, 900); to(+typed); }
        else return; e.preventDefault(); });
      box.querySelectorAll('[data-k]').forEach(b => b.addEventListener('click', () => { hand = false; stop(); k = b.dataset.k; miss = false; buzz(6); roll(n, 0); paint(); }));
      paint();
      /* 最初の画面では、数字を一度回して、動かせることを見せる */
      if (!start && !calm()) { drum.style.scrollSnapType = 'none'; drum.scrollTop = 14 * H(); bend(); roll(0, 1100); } else roll(n, 0);
      new ResizeObserver(() => { if (!frame && !grab) { drum.scrollTop = n * H(); bend(); } }).observe(rows[0]);
    }
  };
};
/* 選ぶ欄が画面の半分を超える時は、決めるボタンだけを下に付ける */
const fitDock = () => { const d = app.querySelector('.dock'); if (!d) return; d.classList.remove('tall'); if (d.offsetHeight > innerHeight * .56) d.classList.add('tall'); };

const started = {};
const answer = (c, k) => {
  const r = S.cases[c.id] || (S.cases[c.id] = { a: [], h: 1, t0: started[c.id] || Date.now() });
  r.a.push(k); if (r.a.length === 4) { r.t1 = Date.now(); fresh = c.id; } save(); buzz(12); go(`case-${c.id}-${r.a.length}`);
};
let fresh = null;

/* ---------- 画面 ---------- */
let shown = 8;
const home = () => {
  const mid = cases.find(c => progress(c.id) > 0 && !done(c.id)), to = mid || cases.find(c => !done(c.id)), last = to ? cases.indexOf(to) + 1 : 0, n = Math.max(shown, Math.min(cases.length, last + 3)), list = cases.slice(0, n), read = cases.filter(c => done(c.id)).length;
  show(`<div class="grow"><header class="hero"><h1 aria-label="${NAME}">${L(A.logo, A.logoEn)}</h1>${langLink()}${A.court}
      <div class="cta">${to ? `<a class="btn main" href="#case-${to.id}">${mid ? L('続きから読む', 'Continue') : cases.some(c => done(c.id)) ? L('次の事件を読む', 'Next case') : L('最初の事件を読む', 'Read the first case')}</a>` : `<a class="btn main" href="#records">${L('わたしの記録を見る', 'See my record')}</a>`}</div></header>
    <p class="how gap32">${L('見出しだけを読んで、自分なら懲役何年にするかを決めます。くわしい事情を3つ読み、考えが変わったら年数を変えます。最後に、実際の判決と見比べます。', 'Read only the headline and decide how many years in prison you would give. Then read three more facts, and change the number if you change your mind. Finally, compare it with the real sentence.')}</p>${saveNote()}
    <section class="gap48" aria-labelledby="list"><h2 id="list">${L('事件の一覧', 'Cases')}</h2><p class="sub">${read ? L(`${cases.length}件のうち、${read}件を読みました。`, `You have read ${read} of ${cases.length} cases.`) : L(`${cases.length}件あります。`, `${cases.length} cases`)}</p>
      <ul class="rows gap8">${list.map(c => { const r = rec(c.id);
        return `<li><a class="row" href="#case-${c.id}">${A.ex[c.id] || ''}<span class="body">${c.source.show ? `<span class="sub">${esc(c.source.known)}</span>` : ''}<b>${txt(c.headline)}</b>${done(c.id) ? `<span class="dn"><span><i class="dot"></i>${L('あなたの判決 ', 'Your verdict: ')}${esc(label(r.a[3]))}</span><span><i class="dot real"></i>${L('実際の判決 ', 'Real sentence: ')}${esc(c.real)}</span></span>` : ''}</span>${A.next}</a></li>`; }).join('')}</ul></section>
    ${n < cases.length ? `<button type="button" class="wide gap24" id="more">${L('もっと見る', 'Show more')}</button>` : ''}
    <div class="two gap48"><a class="btn" href="#records">${L('わたしの記録', 'My record')}</a><a class="btn" href="#about">${L('このサイトについて', 'About this site')}</a></div></div>`);
  const more = document.getElementById('more');
  if (more) more.addEventListener('click', () => { keepY = scrollY; shown = n + 10; home(); app.querySelectorAll('.row')[n].focus({ preventScroll: true }); });
};

/* 始める前の注意。この端末で1回だけ出す。「プレイする」を押すまで、事件も一覧も出さない */
const gate = next => {
  show(`<div class="gate"><div>${langLink()}<div class="mark" role="img" aria-label="${NAME}">${L(A.logo, A.logoEn)}</div><h1>${L('始める前に', 'Before you start')}</h1>
    <p class="gap16">${L('このゲームは、日本で実際に起きた事件や事故を扱います。', 'This game is about real crimes and accidents that happened in Japan.')}</p>
    <p class="gap16">${L('凄惨な内容、ショックを受ける内容、精神的につらい内容を含みます。人が殺害された事件、子どもが虐待された事件、性暴力の事件もあります。', 'Some of it is gruesome, shocking or emotionally painful. It includes killings, child abuse and sexual violence.')}</p>
    <p class="gap16">${L('読みたくない時は、このままページを閉じてください。', 'If you would rather not read about these things, please close this page now.')}</p>
    <button type="button" class="gap32" id="ok">${L('「あなたの判決」をプレイする', 'Play “Your Verdict”')}</button><p class="gap8"><a href="#about">${L('このサイトについて', 'About this site')}</a></p></div></div>`, L('始める前に', 'Before you start'));
  document.getElementById('ok').addEventListener('click', () => { S.ok = true; save(); next(); });
};

const past = (c, n, body) => show(`${top(n, n ? `case-${c.id}-${n - 1}` : '')}<div class="grow">${body}
  <p class="gap24">${L('この時は、', 'At this point you chose: ')}<b class="min">${esc(label(rec(c.id).a[n]))}</b>${L('にしました。', '')}</p></div>
  <div class="bar"><a class="btn main" href="#case-${c.id}">${L('いまの画面へ進む', 'Go to where I was')}</a></div>`, c.title);

/* 見出し→事情1→事情2→事情3 と、読んだ順に下へ増えていく。新しい文だけを大きくする */
const play = (c, n) => {
  const told = [c.headline, ...c.facts.map(f => f.text)].slice(0, n + 1), now = told.pop();
  const body = `${told.length ? `<div class="told">${told.map(t => `<p>${txt(t)}</p>`).join('')}</div>` : A.ex[c.id] || ''}
    <h1 class="read big gap16">${n ? `<span class="sr">${steps[n]}${L('。', '. ')}</span>` : ''}${txt(now)}</h1>${n ? '' : `<p class="sub gap8">${L(`${c.year}年に判決が出た、実際の事件です。${c.source.show ? `「${esc(c.source.known)}」と呼ばれています。` : ''}`, `A real case in Japan, decided in ${c.year}.${c.source.show ? ` Known as ${esc(c.source.known)}.` : ''}`)}</p>` + law(c)}`;
  if (progress(c.id) > n) return past(c, n, body);
  if (!n) started[c.id] = started[c.id] || Date.now();
  const before = n ? rec(c.id).a[n - 1] : null, b = board(before);
  show(`${top(n, n ? `case-${c.id}-${n - 1}` : '')}<div class="grow">${body}</div>
    <div class="dock">${b.html}<div class="act"><button type="button" class="main" id="go"></button></div></div>`, c.title);
  const dock = app.querySelector('.dock'), btn = document.getElementById('go');
  const send = () => b.value ? answer(c, b.value) : b.miss();
  b.bind(dock, v => { const end = n === 3; btn.setAttribute('aria-disabled', v ? 'false' : 'true');
    const to = L(end ? '判決を見る' : '次の事情を読む', end ? 'see the ruling' : 'read on');
    btn.innerHTML = !v ? L('決める', 'Decide') : !n ? L(`${label(v)}にする`, v === 'acquittal' ? 'Find not guilty' : `Give ${say(v)}`) : v === before ? L(`変えずに${to}`, `Keep it and ${to}`) : L(`<span class="ph">${label(v)}に変えて、</span> <span class="ph">${to}</span>`, `<span><span class="ph">Change to ${say(v)}</span> <span class="ph">and ${to}</span></span>`); }, send);
  btn.addEventListener('click', send);
  fitDock(); reach();
};
const reach = () => { const h = app.querySelector('h1.big'), d = app.querySelector('.dock'); if (!h || !d || d.classList.contains('tall')) return;
  const b = h.getBoundingClientRect(), over = b.bottom + 12 - d.getBoundingClientRect().top; if (over > 0) window.scrollBy(0, Math.min(over, b.top - 8)); };

/* 実際の判決を、1文字ずつ出す。終わったら元の文に戻す。画面を押すと、すぐ全部出る */
const reveal = () => {
  const box = document.getElementById('open'), p = box.querySelector('.real .pen'); if (calm() || !p.animate) return;
  const plain = p.innerHTML, runs = []; let n = 0;
  p.querySelectorAll('.ph').forEach(w => { w.innerHTML = w.textContent.split(/( )/).map(t => t === ' ' ? ' ' : `<span class="w">${[...t].map(x => `<span class="c">${esc(x)}</span>`).join('')}</span>`).join(''); });
  const cs = [...p.querySelectorAll('.c')], gap = Math.max(70, Math.min(190, 1300 / cs.length)), wait = 900;
  for (const c of cs) runs.push(c.animate([{ opacity: 0, transform: 'scale(1.5)' }, { opacity: 1, transform: 'scale(1)' }], { duration: 240, delay: wait + n++ * gap, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' }));
  runs.push(box.querySelector('.real h2').animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, delay: wait - 350, fill: 'backwards' }));
  const end = wait + n * gap + 120;
  [...app.querySelectorAll('.later')].forEach((e, i) => runs.push(e.animate([{ opacity: 0, transform: 'translateY(12px)' }, { opacity: 1, transform: 'none' }], { duration: 420, delay: end + i * 90, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' })));
  box.classList.add('wait');
  const skip = () => runs.forEach(a => a.finish()); addEventListener('pointerdown', skip, { once: true });
  Promise.all(runs.slice(0, n).map(a => a.finished)).then(() => { buzz(16); box.classList.remove('wait'); p.innerHTML = plain; }, () => {});
  Promise.all(runs.map(a => a.finished)).then(() => removeEventListener('pointerdown', skip), () => {});
};

const INST = { '一審': 'first trial', '二審': 'appeal', '最高裁が差し戻したあとの二審': 'appeal, after the Supreme Court sent it back', 'やり直しの二審': 'appeal, heard again' };

/* 次の事件。終わりまで行ったら、読んでいない事件へ戻る */
const nextOf = c => { const i = cases.indexOf(c); return [...cases.slice(i + 1), ...cases.slice(0, i)].find(x => !done(x.id)); };
const shareText = (c, mine) => [c.headline, ...(mine ? [L(`私なら、${label(rec(c.id).a[3])}。`, `I’d give ${say(rec(c.id).a[3])}${split(rec(c.id).a[3]).kind === 'prison' ? ' in prison' : ''}.`.replace('give not guilty', 'say not guilty'))] : []), ASK,
  ...(location.protocol === 'file:' ? [] : [location.origin + location.pathname.replace(/index\.html$/, '') + '#case-' + c.id])].join('\n');
const copy = async (area, msg) => {
  try { await navigator.clipboard.writeText(area.value); msg.textContent = L('コピーしました。', 'Copied.'); }
  catch (e) { area.focus(); area.select(); let ok = false; try { ok = document.execCommand('copy'); } catch (_) {}
    msg.textContent = ok ? L('コピーしました。', 'Copied.') : L('コピーできませんでした。文を長押しして選んでください。', 'Could not copy. Press and hold the text to select it.'); }
};

/* 判決のすぐ下に続きがあると分かるように、「裁判の記録」が見えるまでは、下へ進むボタンを並べて出す */
const below = () => {
  const bar = app.querySelector('.bar'), file = document.getElementById('file'), facts = document.getElementById('facts');
  document.getElementById('down').addEventListener('click', () => { window.scrollTo({ top: scrollY + facts.getBoundingClientRect().top - 16, behavior: calm() ? 'auto' : 'smooth' }); facts.focus({ preventScroll: true }); seen(); });
  const seen = () => { bar.classList.remove('duo'); const d = document.getElementById('down'); if (d) d.remove(); removeEventListener('scroll', look); };
  const look = () => { if (!file.isConnected) return removeEventListener('scroll', look); if (file.getBoundingClientRect().bottom < bar.getBoundingClientRect().top) seen(); };
  addEventListener('scroll', look, { passive: true }); setTimeout(look, 50);
};

const result = c => {
  const r = rec(c.id), mine = r.a[3], nx = nextOf(c);
  const src = c.source, { real, first } = c;
  const row = (t, v, note, big) => `<div${big ? ' class="b"' : ''}><dt>${t}</dt><dd>${v}${note ? `<span>${note}</span>` : ''}</dd></div>`;
  show(`${top(4)}<div class="grow"><h1 class="read gap8">${txt(c.headline)}</h1>
  <section id="open" class="pair gap24${/、|to|months/.test(label(mine) + real) ? ' long' : ''}" aria-label="${L('あなたの判決と実際の判決', 'Your verdict and the real sentence')}">
    <div><h2>${L('あなたの判決', 'Your verdict')}</h2><p class="pen">${pen(label(mine))}</p></div>
    <div class="real"><h2>${L('実際の判決', 'Real sentence')}</h2><p class="pen">${pen(real)}</p></div></section>
  ${split(mine).kind === 'prison' && split(mine).m > 360 ? `<p class="sub gap8 later">${L('日本の法律では、懲役は最長で30年です。', 'In Japan, the longest fixed prison term is 30 years.')}</p>` : ''}
  ${first ? `<p class="first gap16 later">${txt(first)}</p>` : ''}
  <dl class="record gap32 later" id="facts" tabindex="-1">${row(L('罪名', 'Charge'), ph(c.charge, '（'), '', 1)}${row(L('求刑', 'Request'), esc(req(c)), esc(reqNote(c)), 1)}${row(L('事件番号', 'Case number'), `<span class="num" lang="ja">${c.record.number.split(/(?=第)/).map(x => `<span class="ph">${esc(x)}</span>`).join('')}</span>`, '', 1)}</dl>
  <section class="gap48 later"><h2>${L('裁判所がこの刑にした理由', 'Why the court chose this sentence')}</h2>
    <p class="gap8">${txt(c.why)}</p>
    ${c.after ? `<h3 class="gap24">${esc(c.afterTitle)}</h3><p class="gap8">${txt(c.after)}</p>` : ''}</section>
  <section class="gap48"><h2 id="file">${L('裁判の記録', 'Court record')}</h2><dl class="record gap16">
    ${src.known ? row(L('呼び名', 'Known as'), esc(src.known[0].toUpperCase() + src.known.slice(1))) : ''}${row(L('裁判所', 'Court'), esc(c.record.court) + (c.instance === '最高裁' ? '' : L(`（${esc(c.instance)}）`, ` (${INST[c.instance]})`)))}${row(L('判決の日', 'Date'), day(c.record.date))}${c.final ? row(L('そのあと', 'Afterward'), esc(c.final)) : ''}${row(L('法律で決められた刑', 'Range set by law'), esc(c.lawRange))}</dl>
    <a class="btn wide gap16" href="${esc(src.url)}" target="_blank" rel="noopener noreferrer">${L('判決文を読む（PDF）', 'Read the judgment (PDF, in Japanese)')}</a>
    ${src.wiki ? `<a class="btn wide gap8" href="https://${EN && src.wikiEn ? 'en' : 'ja'}.wikipedia.org/wiki/${encodeURIComponent((EN && src.wikiEn) || src.wiki)}" target="_blank" rel="noopener noreferrer">${L('Wikipediaで読む', src.wikiEn ? 'Read on Wikipedia' : 'Read on Wikipedia (in Japanese)')}</a>` : ''}
    <p class="sub gap8">${L('このページの文は、判決文をAIが要約したものです。', 'The text on this page is an AI summary and translation of the judgment.')}</p></section>
  <section class="folds">
    <details><summary>${L('この事件をシェア', 'Share this case')}</summary><div><label for="share-text">${L('シェアする文', 'Text to share')}</label><textarea id="share-text" class="gap8" readonly></textarea>
    <label class="check"><input type="checkbox" id="share-mine" checked>${L('自分の判決も入れる', 'Include my verdict')}</label><button type="button" id="share-go">${navigator.share ? L('シェアする', 'Share') : L('文をコピー', 'Copy text')}</button><a class="btn wide gap8" id="share-x" target="_blank" rel="noopener noreferrer">${L('Xに投稿する', 'Post on X')}</a><p id="share-msg" class="sub gap8" aria-live="polite"></p></div></details>
    ${HELP[c.help] ? `<p class="gap24">${HELP[c.help]}</p>` : ''}</section>
  </div>
  <div class="bar duo"><button type="button" class="main" id="down">${L('理由と記録を読む', 'Read why')}</button><a class="btn main" href="#${nx ? 'case-' + nx.id : 'records'}">${nx ? L('次の事件を読む', 'Next case') : L('わたしの記録を見る', 'See my record')}</a></div>`, c.title);
  below();
  if (fresh === c.id) { fresh = null; reveal(); }
  const area = document.getElementById('share-text'), box = document.getElementById('share-mine'), msg = document.getElementById('share-msg');
  const x = document.getElementById('share-x'), fill = () => { area.value = shareText(c, box.checked); link(); }, link = () => { x.href = 'https://x.com/intent/post?text=' + encodeURIComponent(area.value + (EN ? '' : '\n#あなたの判決')); }; fill(); box.addEventListener('change', fill);
  document.getElementById('share-go').addEventListener('click', async () => {
    if (navigator.share) { try { await navigator.share({ text: area.value }); return; } catch (e) { if (e.name === 'AbortError') return; } }
    copy(area, msg);
  });
};

/* 読んだ事件がたまっていく記録。罪の種類で絞り、並べ替えられる */
const GROUPS = [['性暴力', /強姦|性交|わいせつ/, 'Sexual violence'], ['車の運転', /運転/, 'Driving'], ['殺人、傷害', /殺人|致死|^傷害/, 'Killing and injury'], ['人質、監禁', /監禁|人質|拐取/, 'Hostages and confinement'], ['放火、爆発', /放火|爆発|激発/, 'Fire and explosions'], ['強盗', /強盗/, 'Robbery'], ['選挙、汚職', /選挙|収賄/, 'Elections and bribery'], ['嫌がらせ、妨害', /妨害|脅迫/, 'Harassment'], ['お金、情報、その他', /./, 'Money, data and other']].map(([t, re, e]) => [L(t, e), re]);
const groupOf = c => GROUPS.find(([, re]) => re.test(c.group))[0];
const years = c => c.answer.months || 0;
const SORT = { read: [L('最近読んだ順', 'Recently read'), (a, b) => (rec(b.id).t1 || 0) - (rec(a.id).t1 || 0)], long: [L('実際の懲役が長い順', 'Longest sentence'), (a, b) => years(b) - years(a)], short: [L('実際の懲役が短い順', 'Shortest sentence'), (a, b) => years(a) - years(b)], date: [L('判決の日が新しい順', 'Newest ruling'), (a, b) => a.record.date < b.record.date ? 1 : -1] };
let view = { g: '', s: 'read' };
const records = () => {
  const cs = cases.filter(c => done(c.id)), gs = GROUPS.map(g => g[0]).filter(g => cs.some(c => groupOf(c) === g));
  if (!gs.includes(view.g)) view.g = '';
  const list = () => cs.filter(c => !view.g || groupOf(c) === view.g).sort(SORT[view.s][1]).map(c => `<li><a class="row" href="#case-${c.id}"><span class="body"><b>${esc(c.title)}</b><span class="sub">${esc(c.charge)}</span><span class="sub">${esc(c.record.court)}${L('、', ', ')}${c.record.date.slice(0, 4)}${L('年', '')}</span><span class="tri"><span>${L('あなたの判決', 'Your verdict')}<b>${esc(label(rec(c.id).a[3]))}</b></span><span class="real">${L('実際の判決', 'Real sentence')}<b>${esc(c.real)}</b></span><span>${L('求刑', 'Request')}<b>${esc(req(c))}</b></span></span></span>${A.next}</a></li>`).join('');
  show(`${top()}<div class="grow"><h1>${L('わたしの記録', 'My record')}</h1>${saveNote()}
    ${cs.length ? `<p class="gap8">${L(`${cases.length}件のうち、${cs.length}件を読みました。`, `You have read ${cs.length} of ${cases.length} cases.`)}</p>${cs.length > 2 ? `<div class="two gap16"><label class="sel">${L('罪の種類', 'Type of crime')}<select id="g"><option value="">${L('すべて', 'All')}</option>${gs.map(g => `<option${g === view.g ? ' selected' : ''}>${g}</option>`).join('')}</select></label><label class="sel">${L('並べ方', 'Sort by')}<select id="s">${Object.entries(SORT).map(([k, [t]]) => `<option value="${k}"${k === view.s ? ' selected' : ''}>${t}</option>`).join('')}</select></label></div>` : ''}<ul class="rows gap16" id="recs">${list()}</ul>` : `<p class="gap16">${L('事件を1件読むと、ここに並びます。', 'Cases you have read will appear here.')}</p><a class="btn main gap24" href="#home">${L('事件を選ぶ', 'Choose a case')}</a>`}
    <section id="erase"></section></div>`, L('わたしの記録', 'My record'));
  for (const k of ['g', 's']) { const e = document.getElementById(k); if (e) e.addEventListener('change', () => { view[k] = e.value; document.getElementById('recs').innerHTML = list(); }); }
  const box = document.getElementById('erase');
  const ask = focus => { if (!Object.keys(S.cases).length) { box.innerHTML = ''; return; }
    box.innerHTML = `<p class="sub">${L('記録は、この端末の中だけに残ります。', 'Your record stays on this device only.')}</p><button type="button" class="text" id="del">${L('記録を全部消す', 'Delete my record')}</button>`; const b = document.getElementById('del'); if (focus) b.focus();
    b.addEventListener('click', () => { box.innerHTML = `<p>${L('記録を全部消しますか。消した記録は戻せません。', 'Delete everything? This cannot be undone.')}</p><div class="two gap8"><button type="button" id="no">${L('残しておく', 'Keep it')}</button><button type="button" id="yes">${L('全部消す', 'Delete all')}</button></div>`;
      document.getElementById('no').focus(); document.getElementById('no').addEventListener('click', () => ask(true));
      document.getElementById('yes').addEventListener('click', () => { S = { v: 1, cases: {}, ok: S.ok, lang: S.lang }; save(); records(); }); }); };
  ask(false);
};

const about = () => show(`${top()}<div class="grow"><h1>${L('このサイトについて', 'About this site')}</h1>
  <dl class="record gap24"><div><dt>${L('運営', 'Run by')}</dt><dd>${esc(C.OPERATOR)}</dd></div><div><dt>${L('連絡先', 'Contact')}</dt><dd><a class="doc" href="mailto:${esc(C.CONTACT)}">${esc(C.CONTACT)}</a></dd></div></dl></div>`, L('このサイトについて', 'About this site'));

/* ---------- 画面の切り替え ---------- */
/* いま出している画面。動きの向きと、一覧へ戻った時の位置を決めるのに使う */
let at = null; const spot = {};
const where = () => {
  const h = location.hash.slice(1), m = h.match(/^case-(\d+)(?:-(\d))?$/);
  if (h === 'about') return { p: 'about', d: 1 };
  if (!S.ok) return { p: 'gate', d: 0 };
  if (h === 'records') return { p: 'records', d: 1 };
  if (!m) return { p: 'home', d: 0 };
  const c = byId[m[1]]; if (!c) return { p: 'none', d: 1 };
  const max = Math.min(4, progress(c.id)), n = m[2] === undefined ? max : Math.min(+m[2], max);
  if (+m[2] !== n) history.replaceState(null, '', `#case-${c.id}-${n}`);
  return { p: 'case', d: 2, c, n };
};
const draw = w => {
  if (w.p === 'case') return w.n < 4 ? play(w.c, w.n) : result(w.c);
  ({ about, records, home, gate: () => gate(route), none: () => show(`${top()}<div class="grow"><h1 class="gap16">${L('この事件は、いま公開していません', 'This case is not available right now')}</h1></div><div class="bar"><a class="btn main" href="#home">${L('一覧へ戻る', 'Back to all cases')}</a></div>`) })[w.p]();
};
/* 同じ文や題字は、前の場所から次の場所へ動かす。名前が重なると動かないので、使い終わったら外す */
const name = pairs => { for (const [sel, v] of pairs) { const e = app.querySelector(sel); if (e) e.style.viewTransitionName = v; } };
const unname = () => app.querySelectorAll('[style*="view-transition-name"]').forEach(e => { e.style.viewTransitionName = ''; });
const route = () => {
  const from = at, to = where(); if (from && (from.p === 'home' || from.p === 'records')) spot[from.p] = scrollY;
  at = to; keepY = from && from.d > to.d && spot[to.p] || 0;
  const same = from && from.c && from.c === to.c, kind = !from ? 'first' : same && to.n === 4 ? 'open' : same && to.n > from.n ? 'read' : from.p === 'gate' && to.p === 'home' ? 'enter' : from.d > to.d || (same && to.n < from.n) ? 'back' : 'on';
  root.dataset.nav = kind;
  if (!from || calm() || document.hidden) return draw(to);
  if (!document.startViewTransition) { draw(to); if (app.animate) app.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 240 }); return; }
  unname();
  if (kind === 'read') name([['h1.big', 'text'], ['.dock', 'dock'], ['.top', 'top']]);
  if (kind === 'open') name([['.told p:first-child', 'text'], ['.top', 'top']]);
  if (kind === 'enter') name([['.logo', 'logo']]);
  const v = document.startViewTransition(() => { unname(); draw(to);
    if (kind === 'read') name([['.told p:last-child', 'text'], ['h1.big', 'fresh'], ['.dock', 'dock'], ['.top', 'top']]);
    if (kind === 'open') name([['h1.read', 'text'], ['.top', 'top']]);
    if (kind === 'enter') name([['.logo', 'logo']]); });
  v.finished.then(unname, unname); v.ready.catch(() => {}); v.updateCallbackDone.catch(() => {});
};
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
window.addEventListener('hashchange', route);
document.addEventListener('touchstart', () => {}, { passive: true }); /* iPhoneで、押している間の見た目を出すために要る */
let timer; const refit = () => { clearTimeout(timer); timer = setTimeout(fitDock, 100); };
window.addEventListener('resize', refit);
if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { refit(); setTimeout(reach, 120); });
if (away) location.replace(other() + location.hash); else route();
}
