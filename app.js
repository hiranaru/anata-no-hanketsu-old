/* あなたの判決：画面と動き。データは cases.js、絵は art.js、設定は config.js */
if (window.CASE_DATA && window.CONFIG && window.ART && (document.documentElement.lang !== 'en' || window.CASE_EN)) {
/* 言語。ページの lang で決まる。日本語は index.html、英語は en/index.html */
const EN = document.documentElement.lang === 'en', L = (ja, en) => EN ? en : ja;
const NAME = L('あなたの判決', 'Your Verdict');
const D = window.CASE_DATA, C = window.CONFIG, A = window.ART, app = document.getElementById('app'), root = document.documentElement;
const KEY = 'anata-no-hanketsu:v1';
/* 検索と通読のファイルにも、このファイルと同じ版の番号を付ける */
const VER = ((document.currentScript || {}).src || '').split('?')[1] || '';

const esc = s => String(s ?? '不明').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
/* 英語の画面では、同じ番号の英語の文を重ねる。足りない項目は、画面で省くか「未確認」と出す */
const cases = D.cases.map(c => {
  const e = (EN && window.CASE_EN[c.id]) || null, all = e ? { ...c, ...e, facts: e.facts.map(text => ({ text })) } : c;
  return { ...all, group: c.charge || '', charge: EN && !e ? '' : all.charge || '', first: all.first || '', record: c.record ? { ...c.record, court: e ? e.court : c.record.court } : null };
}).filter(c => !EN || window.CASE_EN[c.id]);
/* 「約3億9000万円」のような数は、途中で折り返さない */
const txt = t => EN ? esc(t) : esc(t).replace(/約?\d[\d億万.]*(?:か月|メートル|キロ|トン|[^、。）」&<])/g, x => x.length < 13 ? `<span class="nb">${x}</span>` : x);
const byId = new Map(cases.map(c => [c.id, c]));
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- 記録 ---------- */
let canSave = true, S = { v: 1, cases: {} };
try {
  const raw = localStorage.getItem(KEY);
  if (raw) { const d = JSON.parse(raw); if (d && d.v === 1 && d.cases) S = d; }
  localStorage.setItem(KEY, JSON.stringify(S));
} catch (e) { canSave = false; }
for (const [id, r] of Object.entries(S.cases)) if (!r || !Array.isArray(r.a)) delete S.cases[id]; else if (r.a.length < 4 && r.a.some(k => !/^(acquittal|death|prison-\d+)$/.test(k) || +(k.split('-')[1] || 12) % 12)) delete S.cases[id];
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { canSave = false; } };
const rec = id => S.cases[id] || { a: [] };
const progress = id => rec(id).a.length;
const done = id => progress(id) >= 4;

const other = () => (EN ? '../' : 'en/') + (location.protocol === 'file:' ? 'index.html' : '');
const langLink = () => `<a class="lang" href="${other()}" lang="${L('en', 'ja')}">${L('English', '日本語')}</a>`;
/* 切り替えた言語は、この端末に残す。初めて来た人は、端末の言語が日本語でなければ英語の画面へ送る */
document.addEventListener('click', e => { const a = e.target.closest('a.lang'); if (!a) return; e.preventDefault(); S.lang = L('en', 'ja'); save(); if (LIB && reading()) try { sessionStorage.setItem(CARRY, JSON.stringify(LIB.carry())); } catch (_) {} location.href = other() + location.hash; });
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
const steps = L(['事件', '事情1', '事情2', '事情3', '判決'], ['Case', 'Detail 1', 'Detail 2', 'Detail 3', 'Ruling']);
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
const MEAN = L([['懲役', '刑務所に入る刑です。年数は、このゲームでの仮の判断で、その事件で実際に選べる刑の範囲とは違うことがあります。0年は、有罪だが刑務所に入ることを求めない、ゲーム上の仮の選択です。無罪や執行猶予を意味しません。2025年6月、懲役と禁錮が廃止され、拘禁刑が設けられました。'], ['死刑', '命を奪う刑です。その事件で、法律上選べるとは限りません。'], ['無罪', '罪にならない場合や、有罪と認めるだけの証明がない場合の判断です。'], ['執行猶予', '有罪ですが、刑の執行を一定の期間待つことです。取り消されずに期間が過ぎると、刑は執行されません。この期間は、刑の年数とは別のものです。選ぶ欄にはありませんが、実際の判決で出てきます。']],
  [['In prison', 'Serving a fixed number of years in prison. The number is your provisional choice in this game and may fall outside the range the law allows for the case. 0 years is a provisional choice in this game only: guilty, but without asking for time in prison. It does not mean not guilty or a suspended sentence. In June 2025, Japan abolished imprisonment with and without labor and created a single form of imprisonment.'], ['Death', 'The death penalty. The law may not allow it in the case you are reading.'], ['Not guilty', 'A judgment that no crime was committed, or that guilt was not proven.'], ['Suspended', 'Guilty, but the sentence is put on hold for a set period. If the suspension is not revoked in that time, the sentence is not carried out. That period is separate from the length of the sentence. You cannot choose it here, but it appears in real rulings.']]);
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
const req = c => c.request || L('未確認', 'Not confirmed');
const reqNote = c => { const again = c.sk === 'remand';
  if (!c.request) return L('求刑を確認できていません。', 'We have not confirmed what prosecutors asked for.');
  if (EN) return `What prosecutors asked for${again ? ' at the retrial' : c.sk === 'first' ? '' : ' in the first trial'}${c.news ? ' (from news reports)' : ''}`;
  return `${again ? 'やり直しの裁判で' : c.sk === 'first' ? '' : '一審で'}検察官が求めた刑${c.news ? '（報道などで確認）' : ''}`; };
const day = d => { const [y, m, n] = String(d || '').split('-').map(Number); if (!y || !m || !n) return ''; return EN ? `${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][m - 1]} ${n}, ${y}` : `${y}年${m}月${n}日`; };
const upper = t => t.charAt(0).toUpperCase() + t.slice(1);
/* 罪名を確認できていない事件では、事件の分野を出す */
const law = c => `${c.charge && c.chargeNote ? `<details class="plain gap8"><summary>${L('問われた罪：', 'Charged with: ')}${esc(c.charge)}</summary><div class="sub"><p>${esc(upper(c.chargeNote)) + L('。', '.')}</p></div></details>`
    : `<p class="sub gap8">${c.charge ? L('問われた罪：', 'Charged with: ') + esc(c.charge) : L('事件の分野：', 'Case category: ') + esc(c.category)}</p>`}
  <details class="plain"><summary>${L('懲役、死刑、無罪、執行猶予の意味', 'What these choices mean')}</summary><dl class="mean">${MEAN.map(([t, d]) => `<dt>${t}</dt><dd>${d}</dd>`).join('')}</dl></details>`;

/* 選ぶ欄。無罪、懲役◯年、死刑の3つを1行に並べる。どの事件でも同じ形にして、選択肢から重さが分からないようにする */
const MAX = C.MAX_YEARS, ASK = L('あなたなら、どう判断しますか。', 'What would you decide?');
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
/* 検索と通読への入口。始める前の注意と、表紙の2か所だけに置く */
const toRead = `<a class="toread" href="#library">${L('判決を検索して読む', 'Browse court rulings')}</a>`;
let shown = 8;
const home = () => {
  const mid = cases.find(c => progress(c.id) > 0 && !done(c.id)), to = mid || cases.find(c => !done(c.id)), last = to ? cases.indexOf(to) + 1 : 0, n = Math.max(shown, Math.min(cases.length, last + 3)), list = cases.slice(0, n), read = cases.filter(c => done(c.id)).length;
  show(`<div class="grow"><header class="hero"><h1 aria-label="${NAME}">${L(A.logo, A.logoEn)}</h1>${langLink()}${A.court}
      <div class="cta">${to ? `<a class="btn main" href="#case-${to.id}">${mid ? L('続きから読む', 'Continue') : cases.some(c => done(c.id)) ? L('次の事件を読む', 'Next case') : L('最初の事件を読む', 'Read the first case')}</a>` : `<a class="btn main" href="#records">${L('わたしの記録を見る', 'See my record')}</a>`}</div></header>
    <p class="how gap32">${L('見出しを読んで、あなたの判断を選びます。事情を3つ知ると、考えは変わるでしょうか。実際の判決と比べ、裁判所が何を重く見たのか考えてみてください。選択肢は全部の事件で同じで、法律上選べない刑も含みます。', 'Read the headline and make your choice. Will three more details change your mind? Compare your view with the ruling and consider what mattered to the court. The choices are the same for every case and include penalties the law may not allow.')}</p>${saveNote()}
    <p class="gap16">${toRead}</p>
    <section class="gap48" aria-labelledby="list"><h2 id="list">${L('事件の一覧', 'Cases')}</h2><p class="sub">${read ? L(`${cases.length}件のうち、${read}件を読みました。日本の裁判全体の傾向を表すものではありません。`, `You have read ${read} of ${cases.length} cases. They do not represent Japanese trials as a whole.`) : L(`${cases.length}件あります。日本の裁判全体の傾向を表すものではありません。`, `${cases.length} cases. They do not represent Japanese trials as a whole.`)}</p>
      <ul class="rows gap8">${list.map(c => { const r = rec(c.id);
        return `<li><a class="row" href="#case-${c.id}">${A.ex[c.id] || ''}<span class="body"><b>${txt(c.headline)}</b>${done(c.id) ? `<span class="dn"><span><i class="dot"></i>${L('あなたの判決 ', 'Your verdict: ')}${esc(label(r.a[3]))}</span><span><i class="dot real"></i>${L('実際の判決 ', 'Court ruling: ')}${esc(c.real)}</span></span>` : ''}</span>${A.next}</a></li>`; }).join('')}</ul></section>
    ${n < cases.length ? `<button type="button" class="wide gap24" id="more">${L('もっと見る', 'Show more')}</button>` : ''}
    <div class="two gap48"><a class="btn" href="#records">${L('わたしの記録', 'My record')}</a><a class="btn" href="#about">${L('このサイトについて', 'About this site')}</a></div></div>`);
  const more = document.getElementById('more');
  if (more) more.addEventListener('click', () => { keepY = scrollY; shown = n + 10; home(); app.querySelectorAll('.row')[n].focus({ preventScroll: true }); });
};

/* 始める前の注意。この端末で1回だけ出す。「プレイする」を押すまで、事件も一覧も出さない */
const gate = next => {
  show(`<div class="gate"><div>${langLink()}<div class="mark" role="img" aria-label="${NAME}">${L(A.logo, A.logoEn)}</div><h1>${L('始める前に', 'Before you start')}</h1>
    <p class="gap16">${L('実際の裁判を題材に、司法と被害の再発防止を考えます。起訴は有罪を意味しません。', 'Explore real cases from Japan and how to prevent harm. A charge is not a finding of guilt.')}</p>
    <p class="gap16">${L('子どもへの被害、死亡、虐待、性暴力など、つらい内容を含みます。被害を受けた方やご家族がいます。当事者を中傷したり、特定したりしないでください。', 'Some cases involve harm to children, death, abuse or sexual violence, and may be distressing. Please respect those harmed and their families. Do not target or try to identify anyone.')}</p>
    <p class="gap16">${L('読みたくないときは、ページを閉じてください。', 'If you prefer not to continue, please close this page.')}</p>
    <button type="button" class="gap32" id="ok">${L('「あなたの判決」をプレイする', 'Play “Your Verdict”')}</button><p class="gap8">${toRead}</p><p><a href="#about">${L('このサイトについて', 'About this site')}</a></p></div></div>`, L('始める前に', 'Before you start'));
  document.getElementById('ok').addEventListener('click', () => { S.ok = true; save(); next(); });
  /* 読む入口。記事への直リンクで来た人は、その記事へ進む。回答は作らない */
  app.querySelector('.toread').addEventListener('click', e => { e.preventDefault(); S.ok = true; save(); /^#(read-|library$)/.test(location.hash) ? next() : go('library'); });
};

const past = (c, n, body) => show(`${top(n, n ? `case-${c.id}-${n - 1}` : '')}<div class="grow">${body}
  <p class="gap24">${L('この時は、', 'At this point you chose: ')}<b class="min">${esc(label(rec(c.id).a[n]))}</b>${L('にしました。', '')}</p></div>
  <div class="bar"><a class="btn main" href="#case-${c.id}">${L('いまの画面へ進む', 'Go to where I was')}</a></div>`, c.title);

/* 見出し→事情1→事情2→事情3 と、読んだ順に下へ増えていく。新しい文だけを大きくする */
const play = (c, n) => {
  const told = [c.headline, ...c.facts.map(f => f.text)].slice(0, n + 1), now = told.pop();
  const body = `${told.length ? `<div class="told">${told.map(t => `<p>${txt(t)}</p>`).join('')}</div>` : A.ex[c.id] || ''}
    <h1 class="read big gap16">${n ? `<span class="sr">${steps[n]}${L('。', '. ')}</span>` : ''}${txt(now)}</h1>${n ? '' : `<p class="sub gap8">${c.year ? L(`${c.year}年に裁判所が判断した、実際の事件です。`, `A real case in Japan. The court ruled in ${c.year}.`) : L('日本で実際に起きた事件です。', 'This is a real case from Japan.')}</p>` + law(c)}`;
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

/* 裁判所名のあとに添える審級。最高裁は、裁判所名だけで分かる */
const inst = c => c.sk === 'supreme' || !c.stage ? '' : L(`（${esc(c.stage)}）`, ` (${esc(c.stage.charAt(0).toLowerCase() + c.stage.slice(1))})`);

/* 次の事件。終わりまで行ったら、読んでいない事件へ戻る */
const nextOf = c => { const i = cases.indexOf(c); return [...cases.slice(i + 1), ...cases.slice(0, i)].find(x => !done(x.id)); };
const shareText = (c, mine) => [L('日本の実際の裁判を、限られた情報から考えてみました。', 'I explored a real case from Japan using a short summary.'), ...(mine ? [L(`ゲーム内の仮の選択は「${label(rec(c.id).a[3])}」。実際の処罰を求めるものではありません。`, `My choice in the game was “${label(rec(c.id).a[3])}”. This is not a call for punishment.`)] : []), ASK,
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
  const { real, first } = c;
  const row = (t, v, note, big) => `<div${big ? ' class="b"' : ''}><dt>${t}</dt><dd>${v}${note ? `<span>${note}</span>` : ''}</dd></div>`;
  show(`${top(4)}<div class="grow"><h1 class="read gap8">${txt(c.headline)}</h1>
  <section id="open" class="pair gap24${/、|to|months|without/.test(label(mine) + real) ? ' long' : ''}" aria-label="${L('あなたの判決と実際の判決', 'Your verdict and the court ruling')}">
    <div><h2>${L('あなたの判決', 'Your verdict')}</h2><p class="pen">${pen(label(mine))}</p></div>
    <div class="real"><h2>${L('実際の判決', 'Court ruling')}</h2><p class="pen">${pen(real)}</p></div></section>
  ${split(mine).kind === 'prison' && split(mine).m > 360 ? `<p class="sub gap8 later">${c.lawRange ? L('選んだ年数は、ゲーム上の判断です。この事件で、当時の法律が定めていた刑は、下の「裁判の記録」にあります。', 'The number you chose is a judgment within the game. The penalties the law set for this case at the time are shown under “Court record” below.') : L('選んだ年数は、ゲーム上の判断です。当時の法律で選べる刑とは違うことがあります。', 'The number you chose is a judgment within the game. It may be outside the range the law allowed at the time.')}</p>` : ''}
  ${first ? `<p class="first gap16 later">${txt(first)}</p>` : ''}
  <dl class="record gap32 later" id="facts" tabindex="-1">${c.charge ? row(L('問われた罪', 'Charge'), ph(c.charge, '（'), '', 1) : row(L('事件の分野', 'Case category'), esc(c.category), '', 1)}${row(L('求刑', 'Request'), esc(req(c)), esc(reqNote(c)), 1)}${c.record ? row(L('事件番号', 'Case number'), `<span class="num" lang="ja">${c.record.number.split(/(?=第)/).map(x => `<span class="ph">${esc(x)}</span>`).join('')}</span>`, '', 1) : ''}</dl>
  <section class="gap48 later"><h2>${L('裁判所がそう判断した理由', 'Why the court ruled this way')}</h2>
    <p class="gap8">${txt(c.why)}</p></section>
  <section class="gap48"><h2 id="file">${L('裁判の記録', 'Court record')}</h2><dl class="record gap16">
    ${row(L('裁判所', 'Court'), c.record ? esc(c.record.court) + inst(c) : esc(c.stage))}${c.record && day(c.record.date) ? row(L('判決か決定の日', 'Date'), day(c.record.date)) : ''}${c.final ? row(L('そのあと', 'Afterward'), esc(c.final)) : ''}${c.lawRange ? row(L('当時の法律の刑', 'Law at the time'), esc(c.lawRange)) : ''}</dl>
    ${c.source ? `<a class="btn wide gap16" href="${esc(c.source)}" target="_blank" rel="noopener noreferrer">${L('裁判所の原文を読む（PDF）', 'Read the court ruling (PDF, Japanese)')}</a>` : ''}
    <p class="sub gap8">${L('裁判所の判決や決定をAIで要約しています。事情は一部を選び、プライバシーに配慮して情報を省いています。', 'This AI-assisted summary and translation covers selected facts from the court’s ruling. Some details are omitted for privacy.')}</p></section>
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
const groupOf = c => (GROUPS.find(([, re]) => re.test(c.group)) || [L('分類していない事件', 'Not classified')])[0];
const years = c => c.answer.months || 0;
const SORT = { read: [L('最近読んだ順', 'Recently read'), (a, b) => (rec(b.id).t1 || 0) - (rec(a.id).t1 || 0)], long: [L('刑期が長い順', 'Longest first'), (a, b) => years(b) - years(a)], short: [L('無罪から短い順', 'Shortest first'), (a, b) => years(a) - years(b)], date: [L('日付が新しい順', 'Newest ruling'), (a, b) => { const d = c => (c.record && c.record.date) || (c.year ? String(c.year) : ''); return d(b) < d(a) ? -1 : d(b) > d(a) ? 1 : 0; }] };
let view = { g: '', s: 'read' };
const records = () => {
  const cs = cases.filter(c => done(c.id)), gs = [...GROUPS.map(g => g[0]), L('分類していない事件', 'Not classified')].filter(g => cs.some(c => groupOf(c) === g));
  if (!gs.includes(view.g)) view.g = '';
  const list = () => cs.filter(c => !view.g || groupOf(c) === view.g).sort(SORT[view.s][1]).map(c => `<li><a class="row" href="#case-${c.id}"><span class="body"><b>${esc(c.title)}</b><span class="sub">${esc(c.charge || c.category)}</span><span class="sub">${esc(c.record ? c.record.court : c.stage)}${c.year ? L(`、${c.year}年`, `, ${c.year}`) : ''}</span><span class="tri"><span>${L('あなたの判決', 'Your verdict')}<b>${esc(label(rec(c.id).a[3]))}</b></span><span class="real">${L('実際の判決', 'Court ruling')}<b>${esc(c.real)}</b></span><span>${L('求刑', 'Request')}<b>${esc(req(c))}</b></span></span></span>${A.next}</a></li>`).join('');
  show(`${top()}<div class="grow"><h1>${L('わたしの記録', 'My record')}</h1>${saveNote()}
    ${cs.length ? `<p class="gap8">${L(`${cases.length}件のうち、${cs.length}件を読みました。`, `You have read ${cs.length} of ${cases.length} cases.`)}</p>${cs.length > 2 ? `<div class="two gap16"><label class="sel">${L('問われた罪', 'Type of charge')}<select id="g"><option value="">${L('すべて', 'All')}</option>${gs.map(g => `<option${g === view.g ? ' selected' : ''}>${g}</option>`).join('')}</select></label><label class="sel">${L('並べ方', 'Sort by')}<select id="s">${Object.entries(SORT).map(([k, [t]]) => `<option value="${k}"${k === view.s ? ' selected' : ''}>${t}</option>`).join('')}</select></label></div>` : ''}<ul class="rows gap16" id="recs">${list()}</ul>` : `<p class="gap16">${L('事件を1件読むと、ここに並びます。', 'Cases you have read will appear here.')}</p><a class="btn main gap24" href="#home">${L('事件を選ぶ', 'Choose a case')}</a>`}
    <section id="erase"></section></div>`, L('わたしの記録', 'My record'));
  for (const k of ['g', 's']) { const e = document.getElementById(k); if (e) e.addEventListener('change', () => { view[k] = e.value; document.getElementById('recs').innerHTML = list(); }); }
  const box = document.getElementById('erase');
  const ask = focus => { if (!Object.keys(S.cases).length) { box.innerHTML = ''; return; }
    box.innerHTML = `<p class="sub">${L('記録は、この端末に保存されます。運営者には自動で送られません。懲役0年は、ゲーム上の仮の選択で、無罪や執行猶予を意味しません。', 'Your record is saved on this device. It is not sent to us automatically. “0 years in prison” is a provisional choice in this game. It does not mean not guilty or a suspended sentence.')}</p><button type="button" class="text" id="del">${L('記録を全部消す', 'Delete my record')}</button>`; const b = document.getElementById('del'); if (focus) b.focus();
    b.addEventListener('click', () => { box.innerHTML = `<p>${L('記録を全部消しますか。消した記録は戻せません。', 'Delete everything? This cannot be undone.')}</p><div class="two gap8"><button type="button" id="no">${L('残しておく', 'Keep it')}</button><button type="button" id="yes">${L('全部消す', 'Delete all')}</button></div>`;
      document.getElementById('no').focus(); document.getElementById('no').addEventListener('click', () => ask(true));
      document.getElementById('yes').addEventListener('click', () => { S = { v: 1, cases: {}, ok: S.ok, lang: S.lang }; save(); records(); }); }); };
  ask(false);
};

const about = () => show(`${top()}<div class="grow"><h1>${L('このサイトについて', 'About this site')}</h1>
  <section class="gap32"><h2>${L('このゲームを作った理由', 'Why we made this game')}</h2><p class="gap8">${L('日本では、日々さまざまな事件が起こり、裁判所が判決を下しています。その判決を知ったとき、あなたはどう感じるでしょうか。', 'Every day in Japan, crimes and accidents happen, and courts hand down rulings. How do you feel when you hear about one?')}</p><p class="gap16">${L('重すぎる。軽すぎる。妥当だと思う。事件の背景を知ることで、その考えは変わるかもしれません。', 'Too harsh. Too lenient. About right. Knowing the background of a case may change your view.')}</p><p class="gap16">${L('「あなたの判決」は、実際に日本で起きた事件と裁判所の判決を通して、私たち一人ひとりが司法のあり方を考えるために制作しました。', 'We made “Your Verdict” so that each of us can think about how justice should work, through real cases in Japan and the courts’ rulings on them.')}</p><p class="gap16">${L('過去に起きた事件を知り、なぜその判決に至ったのかを考え、同じような被害を繰り返さないために何ができるのかを考える。この体験が、そのきっかけになることを願っています。', 'Learn about past cases, consider why the court ruled as it did, and ask what can be done to keep similar harm from happening again. We hope this game is a place to start.')}</p></section>
  <section class="gap32"><h2>${L('お願い', 'Please be considerate')}</h2><p class="gap8">${L('ここで扱う事件には、実際に被害を受けた方や、そのご家族がいます。当事者への誹謗中傷や、個人の特定を目的とした利用はお控えください。', 'Real people were harmed in these cases, and they have families. Please do not use this game to abuse the people involved or to try to identify them.')}</p><p class="gap16">${L('このゲームは、当事者を責めるためのものではありません。画面で選ぶ刑は、限られた情報での仮の判断で、実際の処罰を求めるものではありません。', 'This game is not meant to blame anyone involved. The sentence you choose is a provisional view based on limited information, not a call for actual punishment.')}</p></section>
  <section class="gap32"><h2>${L('情報の取扱い', 'About the information')}</h2><p class="gap8">${L('裁判所が公開した判決や決定から、判断の理由を考えられる事例を選び、AIを利用して要約し、英語にしています。求刑や、判決が確定したことは、報道などで確かめたものもあります。', 'We selected published Japanese court rulings to explore how courts reach decisions, and used AI to summarize them and translate them into English. Some details, such as what prosecutors asked for and whether a ruling became final, come from news reports and other sources.')}</p><p class="gap16">${L('判決の理解に必要な事情を選んで紹介しているため、実際の裁判で検討されたすべての事実を掲載しているわけではありません。短い要約だけで、実際の裁判と同じ判断ができるわけではありません。原文へのリンクがある事件では、裁判所の原文も読めます。', 'We chose the details needed to understand each ruling. These short summaries leave out much of the evidence considered in court, so they cannot put you in the same position as the judges. Where a case has a link, you can read the court’s original text (in Japanese).')}</p><p class="gap16">${L('紹介しているのは、画面に示した審級での判断です。そのあとの裁判で、結論が変わっている場合があります。', 'Each case shows the ruling at the court stage named on the page. A later ruling may have reached a different result.')}</p><p class="gap16">${L('事件関係者のプライバシーに配慮し、一部の情報を省き、年齢などを幅のある表現にしています。', 'To protect the privacy of those involved, we have left out some information and described ages and similar details in broad terms.')}</p><p class="gap16">${L('起訴された人が、有罪になるとは限りません。このゲームには、無罪になった事件もあります。', 'Being charged does not mean being guilty. Some cases in this game ended in acquittal.')}</p></section>
  <section class="gap32"><h2>${L('ご利用にあたって', 'Using this game')}</h2><p class="gap8">${L('ゲームをせずに、判決を検索して、事件の経緯と裁判所の判断を読むこともできます。読んだ事件は、ゲームの記録に入りません。', 'You can also search the rulings and read what happened and why the court decided as it did, without playing. Reading a case does not add it to your game record.')}</p><p class="gap16">${L('このゲームは、裁判所などの公的な機関とは関係ありません。法律の助言をするものでもありません。', 'This game is not connected with the courts or any other public body. It does not give legal advice.')}</p><p class="gap16">${L('判決のあとに、法律や刑の名前が変わっていることがあります。', 'Laws and the names of penalties may have changed since a ruling.')}</p><p class="gap16">${L('回答はこの端末に保存されます。運営者には自動で送られません。シェアの画面を開くと、表示された文が、Xなどの外部のサービスに渡ることがあります。', 'Your choices are saved on this device. They are not sent to us automatically. If you open a sharing option, the text shown may be passed to an outside service such as X.')}</p></section>
  <dl class="record gap48"><div><dt>${L('運営', 'Run by')}</dt><dd>${esc(C.OPERATOR)}</dd></div><div><dt>${L('連絡先', 'Contact')}</dt><dd><a class="doc" href="mailto:${esc(C.CONTACT)}">${esc(C.CONTACT)}</a></dd></div></dl></div>`, L('このサイトについて', 'About this site'));

/* ---------- 検索と通読 ----------
   文と処理は library*.js にあり、その画面を開いた時だけ読み込む。読み込めなくても、ゲームは動く */
let LIB = null, loading = null;
const CARRY = 'anata-no-hanketsu:library';
let carry = null; try { carry = JSON.parse(sessionStorage.getItem(CARRY)); sessionStorage.removeItem(CARRY); } catch (e) {}
const load = f => new Promise((ok, ng) => { const e = document.createElement('script'); e.src = (EN ? '../' : '') + f + (VER ? '?' + VER : ''); e.onload = ok; e.onerror = () => { e.remove(); ng(new Error(f)); }; document.head.append(e); });
const reading = () => at && (at.p === 'library' || at.p === 'read');
const wait = () => {
  show(`<p class="load">${L('読み込んでいます。', 'Loading.')}</p>`, L('判決を検索して読む', 'Browse court rulings'));
  loading = loading || Promise.all(['library-data.js', L('library-ja.js', 'library-en.js'), 'library.js'].map(load)).then(() => {
    LIB = window.LIBRARY({ EN, L, A, HELP, NAME, esc, txt, day, inst, show, langLink, cases, byId, carry, spot }); carry = null; });
  loading.then(() => { if (reading()) draw(at); }, () => { loading = null; if (!reading()) return;
    show(`${top()}<div class="grow"><h1 class="gap16">${L('検索の画面を読み込めませんでした', 'The search page could not be loaded')}</h1><p class="gap16">${L('電波のある所で、もう一度開いてください。ゲームは、このまま遊べます。', 'Please check your connection and try again. You can still play the game.')}</p></div><div class="bar"><button type="button" class="main" id="again">${L('もう一度開く', 'Try again')}</button></div>`);
    document.getElementById('again').addEventListener('click', wait); });
};

/* ---------- 画面の切り替え ---------- */
/* いま出している画面。動きの向きと、一覧へ戻った時の位置を決めるのに使う */
let at = null; const spot = {};
const where = () => {
  const h = location.hash.slice(1), m = h.match(/^case-([A-Za-z0-9]+)(?:-(\d))?$/), rd = h.match(/^read-([A-Za-z0-9]+)$/);
  if (h === 'about') return { p: 'about', d: 1 };
  if (!S.ok) return { p: 'gate', d: 0 };
  if (h === 'records') return { p: 'records', d: 1 };
  if (h === 'library') return { p: 'library', d: 1 };
  if (rd && byId.has(rd[1])) return { p: 'read', d: 2, id: rd[1] };
  if (/^read-/.test(h)) return { p: 'none', d: 1, lib: true };
  if (!m && /^case-/.test(h)) return { p: 'none', d: 1 };
  if (!m) return { p: 'home', d: 0 };
  const c = byId.get(m[1]); if (!c) return { p: 'none', d: 1 };
  const max = Math.min(4, progress(c.id)), n = m[2] === undefined ? max : Math.min(+m[2], max);
  if (+m[2] !== n) history.replaceState(null, '', `#case-${c.id}-${n}`);
  return { p: 'case', d: 2, c, n };
};
const draw = w => {
  if (w.p === 'case') return w.n < 4 ? play(w.c, w.n) : result(w.c);
  if (w.p === 'library' || w.p === 'read') return LIB ? (w.p === 'read' ? LIB.read(w.id) : LIB.list(w.back)) : wait();
  ({ about, records, home, gate: () => gate(route), none: () => show(`${top()}<div class="grow"><h1 class="gap16">${L('この事件は、いま公開していません', 'This case is not available right now')}</h1></div><div class="bar"><a class="btn main" href="${w.lib ? '#library' : '#home'}">${w.lib ? L('検索へ戻る', 'Back to search') : L('一覧へ戻る', 'Back to all cases')}</a></div>`) })[w.p]();
};
/* 同じ文や題字は、前の場所から次の場所へ動かす。名前が重なると動かないので、使い終わったら外す */
const name = pairs => { for (const [sel, v] of pairs) { const e = app.querySelector(sel); if (e) e.style.viewTransitionName = v; } };
const unname = () => app.querySelectorAll('[style*="view-transition-name"]').forEach(e => { e.style.viewTransitionName = ''; });
const route = () => {
  const from = at, to = where(); if (from && (from.p === 'home' || from.p === 'records' || from.p === 'library')) spot[from.p] = scrollY;
  at = to; to.back = !!from && from.p === 'read'; keepY = from && from.d > to.d && spot[to.p] || 0;
  const same = from && from.c && from.c === to.c, kind = !from ? 'first' : same && to.n === 4 ? 'open' : same && to.n > from.n ? 'read' : from.p === 'gate' && to.p === 'home' ? 'enter' : from.d > to.d || (same && to.n < from.n) ? 'back' : 'on';
  root.dataset.nav = kind;
  if ((to.p === 'library' || to.p === 'read') && !LIB) { unname(); return draw(to); }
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
