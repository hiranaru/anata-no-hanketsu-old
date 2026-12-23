/* あなたの判決：画面と動き。データは cases.js、絵は art.js、設定は config.js */
{
/* 言語。ページの lang で決まる。日本語は index.html、英語は en/index.html */
const EN = document.documentElement.lang === 'en', L = (ja, en) => EN ? en : ja;
const NAME = L('あなたの判決', 'Your Verdict');
const D = window.CASE_DATA, C = window.CONFIG, A = window.ART, app = document.getElementById('app');
const KEY = 'anata-no-hanketsu:v1';


const esc = s => String(s ?? '不明').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const cases = D.cases.filter(c => C.SHOW_UNCHECKED || (c.checks.human && c.checks.finality)).map(c => {
  const [real, first] = c.answer.display.replace(/）$/, '').split('（'), e = EN && window.CASE_EN[c.id];
  const ja = { ...c, group: c.charge, real, first: first ? first + '。' : '' };
  return e ? { ...ja, ...e, facts: e.facts.map(text => ({ text })), real: e.display, first: e.note ? e.note + '.' : '', record: { ...c.record, court: e.court }, source: { ...c.source, known: e.known, wikiEn: e.wiki }, prosecutorRequest: e.request } : ja;
});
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
const actualKey = c => c.answer.kind + (c.answer.months ? '-' + c.answer.months : '');
const term = m => EN ? [m >= 12 && `${Math.floor(m / 12)} year${m >= 24 ? 's' : ''}`, m % 12 && `${m % 12} month${m % 12 > 1 ? 's' : ''}`].filter(Boolean).join(' ')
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
let focusNext = false;
const show = (html, title) => {
  app.innerHTML = html;
  document.title = title ? title + L('｜', ' | ') + NAME : NAME;
  window.scrollTo(0, 0);
  const h = app.querySelector('h1');
  if (h) { h.tabIndex = -1; if (focusNext) h.focus({ preventScroll: true }); }
  focusNext = true;
};
/* 刑の言葉の説明 */
const MEAN = L([['懲役', '刑務所に入る刑です。2025年6月から、名前が「拘禁刑」に変わりました。'], ['死刑', '命を奪う刑です。'], ['無罪', '罪になりません。証拠が足りず、罪を犯したと言い切れない時も、無罪になります。']],
  [['In prison', 'Serving a fixed number of years in prison. In Japan the longest fixed term is 30 years.'], ['Death', 'The death penalty. Japan still has it.'], ['Not guilty', 'No crime. This also applies when there is not enough evidence to be sure.']]);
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
const MAX = 30, ASK = L('あなたなら、懲役何年にしますか。', 'How many years would you give?');
const board = start => {
  let k = start || null;
  return {
    get value() { return k; },
    html: `<p class="ask" id="ask" aria-live="polite">${ASK}</p>
      <div class="pick" role="group" aria-label="${L('無罪、懲役の年数、死刑から選ぶ', 'Choose not guilty, a number of years, or death')}"><button type="button" data-k="acquittal">${KIND.acquittal}</button>
      <label class="yr">${L('懲役', '')}<input id="yr" type="text" inputmode="numeric" pattern="[0-9]*" maxlength="3" autocomplete="off" enterkeyhint="done" aria-label="${L('懲役の年数', 'Years in prison')}" aria-describedby="ask">${L('年', 'years')}</label>
      <button type="button" data-k="death">${L('死刑', 'Death')}</button></div>`,
    bind(root, onChange, onEnter) {
      const yr = root.querySelector('#yr'), ask = root.querySelector('#ask');
      if (k && split(k).m) yr.value = split(k).m / 12;
      const paint = () => {
        const wrong = !k && yr.value !== '';
        ask.textContent = wrong ? L(`1から${MAX}までの数字を入れてください。懲役は、最長で${MAX}年です。`, `Enter a number from 1 to ${MAX}. In Japan, ${MAX} years is the longest fixed term.`) : ASK; ask.classList.toggle('wrong', wrong);
        yr.setAttribute('aria-invalid', wrong ? 'true' : 'false');
        yr.parentElement.classList.toggle('on', !!k && split(k).kind === 'prison');
        root.querySelectorAll('[data-k]').forEach(b => b.setAttribute('aria-pressed', k === b.dataset.k ? 'true' : 'false'));
        onChange(k);
      };
      const read = () => { const t = yr.value.normalize('NFKC').replace(/\D/g, ''); if (t !== yr.value) yr.value = t;
        const n = +t; k = t && n >= 1 && n <= MAX ? `prison-${n * 12}` : null; paint(); };
      yr.addEventListener('input', e => { if (!e.isComposing) read(); }); yr.addEventListener('compositionend', read);
      yr.addEventListener('focus', () => yr.select());
      yr.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); onEnter(); } });
      root.querySelectorAll('[data-k]').forEach(b => b.addEventListener('click', () => { k = b.dataset.k; yr.value = ''; paint(); }));
      paint();
    }
  };
};
/* スマホで数字のキーボードが出た時、選ぶ欄をキーボードの上へ上げる */
const lift = () => { const d = app.querySelector('.dock'), v = window.visualViewport; if (!d || !v) return;
  const up = v.scale > 1.01 ? 0 : Math.max(0, Math.round(innerHeight - v.height - v.offsetTop)); d.style.transform = up > 60 ? `translateY(-${up}px)` : ''; };
/* 選ぶ欄が画面の半分を超える時は、決めるボタンだけを下に付ける */
const fitDock = () => { const d = app.querySelector('.dock'); if (!d) return; d.classList.remove('tall'); if (d.offsetHeight > innerHeight * .56) d.classList.add('tall'); };

const started = {};
const answer = (c, k) => {
  const r = S.cases[c.id] || (S.cases[c.id] = { a: [], h: 1, t0: started[c.id] || Date.now() });
  r.a.push(k); if (r.a.length === 4) { r.t1 = Date.now(); fresh = c.id; } save(); go(`case-${c.id}-${r.a.length}`);
};
let fresh = null;

/* ---------- 画面 ---------- */
let shown = 8;
const home = () => {
  const mid = cases.find(c => progress(c.id) > 0 && !done(c.id)), to = mid || cases.find(c => !done(c.id)), last = to ? cases.indexOf(to) + 1 : 0, n = Math.max(shown, Math.min(cases.length, last + 3)), list = cases.slice(0, n);
  show(`<div class="grow"><header class="hero"><h1 aria-label="${NAME}">${L(A.logo, A.logoEn)}</h1>${langLink()}${A.court}
      <div class="cta">${to ? `<a class="btn main" href="#case-${to.id}">${mid ? L('続きから読む', 'Continue') : cases.some(c => done(c.id)) ? L('次の事件を読む', 'Next case') : L('最初の事件を読む', 'Read the first case')}</a>` : `<a class="btn main" href="#records">${L('わたしの記録を見る', 'See my record')}</a>`}</div></header>
    <p class="how gap32">${L('まず、事件の見出しだけを読んで、自分なら懲役何年にするかを決めます。次に、くわしい事情を3つ読みます。考えが変わったら、年数を変えます。最後に、実際の判決と見比べます。', 'First, read only the headline and decide how many years in prison you would give. Then read three more facts. If you change your mind, change the number. Finally, compare it with the real sentence.')}</p>
    <p class="how gap16">${L(`${cases.length}件とも、日本の裁判所で判決が出た実際の事件です。どの事件も、最後に判決文を読めます。`, `All ${cases.length} are real cases decided by courts in Japan. Each one links to the official judgment (in Japanese).`)}</p>
    ${to ? '' : `<p class="how gap16">${L(`${cases.length}件を全部読みました。`, `You have read all ${cases.length} cases.`)}</p>`}${saveNote()}
    <section class="gap48" aria-labelledby="list"><h2 id="list">${L('事件の一覧', 'Cases')}</h2>
      <ul class="rows gap8">${list.map(c => { const r = rec(c.id);
        return `<li><a class="row" href="#case-${c.id}">${A.ex[c.id] || ''}<span class="body">${c.source.show ? `<span class="sub">${esc(c.source.known)}</span>` : ''}<b>${esc(c.headline)}</b>${done(c.id) ? `<span class="dn"><span><i class="dot"></i>${L('あなたの判決 ', 'Your verdict: ')}${esc(label(r.a[3]))}</span><span><i class="dot real"></i>${L('実際の判決 ', 'Real sentence: ')}${esc(c.real)}</span></span>` : ''}</span>${A.next}</a></li>`; }).join('')}</ul></section>
    ${n < cases.length ? `<button type="button" class="wide gap24" id="more">${L('もっと見る', 'Show more')}</button>` : ''}
    <div class="two gap48"><a class="btn" href="#records">${L('わたしの記録', 'My record')}</a><a class="btn" href="#about">${L('このサイトについて', 'About this site')}</a></div></div>`);
  const more = document.getElementById('more');
  if (more) more.addEventListener('click', () => { const y = scrollY; shown = n + 10; home(); scrollTo(0, y); app.querySelectorAll('.row')[n].focus({ preventScroll: true }); });
};

/* 始める前の注意。この端末で1回だけ出す。「プレイする」を押すまで、事件も一覧も出さない */
const gate = next => {
  show(`<div class="gate"><div>${langLink()}<div role="img" aria-label="${NAME}">${L(A.logo, A.logoEn)}</div><h1>${L('始める前に', 'Before you start')}</h1>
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
  const body = `${told.length ? `<div class="told">${told.map(t => `<p>${esc(t)}</p>`).join('')}</div>` : A.ex[c.id] || ''}
    <h1 class="read big gap16">${n ? `<span class="sr">${steps[n]}${L('。', '. ')}</span>` : ''}${esc(now)}</h1>${n ? '' : `<p class="sub gap8">${L(`${c.year}年に判決が出た、実際の事件です。${c.source.show ? `「${esc(c.source.known)}」と呼ばれています。` : ''}`, `A real case in Japan, decided in ${c.year}.${c.source.show ? ` Known as ${esc(c.source.known)}.` : ''}`)}</p>` + law(c)}`;
  if (progress(c.id) > n) return past(c, n, body);
  if (!n) started[c.id] = started[c.id] || Date.now();
  const before = n ? rec(c.id).a[n - 1] : null, b = board(before);
  show(`${top(n, n ? `case-${c.id}-${n - 1}` : '')}<div class="grow">${body}</div>
    <div class="dock">${b.html}<div class="act"><button type="button" class="main" id="go"></button></div></div>`, c.title);
  const dock = app.querySelector('.dock'), btn = document.getElementById('go');
  const send = () => b.value ? answer(c, b.value) : document.getElementById('yr').focus();
  b.bind(dock, v => { const end = n === 3; btn.setAttribute('aria-disabled', v ? 'false' : 'true');
    const to = L(end ? '判決を見る' : '次の事情を読む', end ? 'see the ruling' : 'read on');
    btn.innerHTML = !v ? L('決める', 'Decide') : !n ? L(`${label(v)}にする`, v === 'acquittal' ? 'Find not guilty' : `Give ${say(v)}`) : v === before ? L(`変えずに${to}`, `Keep it and ${to}`) : L(`<span class="ph">${label(v)}に変えて、</span> <span class="ph">${to}</span>`, `<span>Change to ${say(v)} and ${to}</span>`); }, send);
  btn.addEventListener('click', send);
  fitDock(); reach();
};
const reach = () => { const h = app.querySelector('h1.big'), d = app.querySelector('.dock'); if (!h || !d || d.classList.contains('tall')) return;
  const b = h.getBoundingClientRect(), over = b.bottom + 12 - d.getBoundingClientRect().top; if (over > 0) window.scrollBy(0, Math.min(over, b.top - 8)); };

/* マスの列。1マスが1年 */
const squares = (k, cls) => { const { kind, m } = split(k); if (!m) return '';
  return `<div class="sq ${cls}" aria-hidden="true">${Array.from({ length: Math.ceil(m / 12) }, (_, i) => `<i class="${(kind === 'suspended' ? 'yu ' : '') + ((i + 1) * 12 > m ? 'half' : '')}"></i>`).join('')}</div>`; };

/* 実際の判決のマスを1年ずつ埋めてから、刑の名前を出す */
const reveal = () => {
  const box = document.getElementById('open'), sq = [...box.querySelectorAll('.sq.real i')];
  if (calm() || !sq.length || !sq[0].animate) return;
  box.classList.add('wait');
  const gap = Math.min(160, 1500 / sq.length);
  sq.forEach((e, i) => e.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 80, delay: 300 + i * gap, fill: 'backwards' }));
  setTimeout(() => box.classList.remove('wait'), 300 + sq.length * gap + 200);
};

const INST = { '一審': 'first trial', '二審': 'appeal', '最高裁が差し戻したあとの二審': 'appeal, after the Supreme Court sent it back', 'やり直しの二審': 'appeal, heard again' };

/* 次の事件。終わりまで行ったら、読んでいない事件へ戻る */
const nextOf = c => { const i = cases.indexOf(c); return [...cases.slice(i + 1), ...cases.slice(0, i)].find(x => !done(x.id)); };
const shareText = (c, mine) => [c.headline, ...(mine ? [L(`私なら、${label(rec(c.id).a[3])}。`, `I’d give ${say(rec(c.id).a[3])}${split(rec(c.id).a[3]).m ? ' in prison' : ''}.`.replace('give not guilty', 'say not guilty'))] : []), ASK,
  ...(C.SITE_URL ? [C.SITE_URL.replace(/#.*$/, '') + L('', 'en/') + '#case-' + c.id] : [])].join('\n');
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
  show(`${top(4)}<div class="grow"><h1 class="read gap8">${esc(c.headline)}</h1>
  <section id="open" class="pair gap24${/、|to|months/.test(label(mine) + real) ? ' long' : ''}" aria-label="${L('あなたの判決と実際の判決', 'Your verdict and the real sentence')}">
    <div><h2>${L('あなたの判決', 'Your verdict')}</h2><p class="pen">${pen(label(mine))}</p>${squares(mine, '')}</div>
    <div class="real"><h2>${L('実際の判決', 'Real sentence')}</h2><p class="pen">${pen(real)}</p>${squares(actualKey(c), 'real')}</div></section>
  ${split(mine).m || c.answer.months ? `<p class="sub gap8">${L('1マスが1年です。', 'One square is one year.')}</p>` : ''}
  ${first ? `<p class="first gap16">${esc(first)}</p>` : ''}
  <dl class="record gap32" id="facts" tabindex="-1">${row(L('罪名', 'Charge'), ph(c.charge, '（'), '', 1)}${row(L('求刑', 'Request'), esc(req(c)), esc(reqNote(c)), 1)}${row(L('事件番号', 'Case number'), `<span class="ph" lang="ja">${esc(c.record.number)}</span>`, '', 1)}</dl>
  <section class="gap48"><h2>${L('裁判所がこの刑にした理由', 'Why the court chose this sentence')}</h2>
    <p class="gap8">${esc(c.why)}</p>
    ${c.after ? `<h3 class="gap24">${esc(c.afterTitle)}</h3><p class="gap8">${esc(c.after)}</p>` : ''}</section>
  <section class="gap48"><h2 id="file">${L('裁判の記録', 'Court record')}</h2><dl class="record gap16">
    ${src.known ? row(L('呼び名', 'Known as'), esc(src.known[0].toUpperCase() + src.known.slice(1))) : ''}${row(L('裁判所', 'Court'), esc(c.record.court) + (c.instance === '最高裁' ? '' : L(`（${esc(c.instance)}）`, ` (${INST[c.instance]})`)))}${row(L('判決の日', 'Date'), day(c.record.date))}${c.final ? row(L('そのあと', 'Afterward'), esc(c.final)) : ''}${row(L('法律で決められた刑', 'Range set by law'), esc(c.lawRange))}</dl>
    <a class="btn wide gap16" href="${esc(src.url)}" target="_blank" rel="noopener noreferrer">${L('判決文を読む（裁判所のサイト、PDF）', 'Read the judgment (court website, PDF, in Japanese)')}</a>
    ${src.wiki ? `<a class="btn wide gap8" href="https://${EN && src.wikiEn ? 'en' : 'ja'}.wikipedia.org/wiki/${encodeURIComponent((EN && src.wikiEn) || src.wiki)}" target="_blank" rel="noopener noreferrer">${L('Wikipediaで読む', src.wikiEn ? 'Read on Wikipedia' : 'Read on Wikipedia (in Japanese)')}</a>` : ''}
    <p class="sub gap8">${L('開けない時は、<a href="https://www.courts.go.jp/hanrei/search1/index.html" target="_blank" rel="noopener noreferrer">裁判所の裁判例検索</a>で、事件番号から探せます。', 'If the link does not open, you can search by case number on the <a href="https://www.courts.go.jp/hanrei/search1/index.html" target="_blank" rel="noopener noreferrer">court website</a> (in Japanese).')}</p>
    <p class="sub gap8">${c.checks.human && c.checks.finality ? L(`${esc(c.checks.human)}に、人が判決文と照合しました。`, `Checked against the judgment by a person on ${esc(c.checks.human)}.`) : L(`このページの文は、判決文をもとにAIが短くまとめたものです。間違いを見つけた時は、<a href="mailto:${esc(C.CONTACT)}">メールでお知らせください</a>。`, `The text on this page is an AI summary and translation of the judgment. If you find a mistake, please <a href="mailto:${esc(C.CONTACT)}">email us</a>.`)}</p></section>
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
    ${cs.length ? `<p class="gap8">${L(`${cases.length}件のうち、${cs.length}件を読みました。`, `You have read ${cs.length} of ${cases.length} cases.`)}</p>${cs.length > 2 ? `<div class="two gap16"><label class="sel">${L('罪の種類', 'Type of crime')}<select id="g"><option value="">${L('すべて', 'All')}</option>${gs.map(g => `<option${g === view.g ? ' selected' : ''}>${g}</option>`).join('')}</select></label><label class="sel">${L('並べ方', 'Sort by')}<select id="s">${Object.entries(SORT).map(([k, [t]]) => `<option value="${k}"${k === view.s ? ' selected' : ''}>${t}</option>`).join('')}</select></label></div>` : ''}<ul class="rows gap16" id="recs">${list()}</ul>` : `<p class="gap16">${L('事件を1件読むと、ここに並びます。', 'Cases you have read will appear here.')}</p>`}
    ${C.TEST_MODE ? `<section class="gap48"><h2>テストの記録</h2><textarea id="log" class="gap8" readonly aria-label="テストの記録"></textarea><button type="button" id="log-copy" class="gap8">テストの記録をコピー</button><p id="log-msg" class="sub" aria-live="polite"></p></section>` : ''}
    <section id="erase"></section></div>`, L('わたしの記録', 'My record'));
  for (const k of ['g', 's']) { const e = document.getElementById(k); if (e) e.addEventListener('change', () => { view[k] = e.value; document.getElementById('recs').innerHTML = list(); }); }
  if (C.TEST_MODE) { const area = document.getElementById('log'), t = v => v ? new Date(v).toLocaleString('ja-JP') : '-';
    area.value = Object.entries(S.cases).sort((x, y) => (x[1].t0 || 0) - (y[1].t0 || 0)).map(([id, r]) => [id, byId[id] ? byId[id].title : '', '開始 ' + t(r.t0), '終了 ' + t(r.t1), r.a.map(label).join(' → ')].join('｜')).join('\n') || '記録はありません。';
    document.getElementById('log-copy').addEventListener('click', () => copy(area, document.getElementById('log-msg'))); }
  const box = document.getElementById('erase');
  const ask = focus => { if (!Object.keys(S.cases).length) { box.innerHTML = ''; return; }
    box.innerHTML = `<button type="button" class="text" id="del">${L('記録を全部消す', 'Delete my record')}</button>`; const b = document.getElementById('del'); if (focus) b.focus();
    b.addEventListener('click', () => { box.innerHTML = `<p>${L('記録を全部消しますか。消した記録は戻せません。', 'Delete everything? This cannot be undone.')}</p><div class="two gap8"><button type="button" id="no">${L('残しておく', 'Keep it')}</button><button type="button" id="yes">${L('全部消す', 'Delete all')}</button></div>`;
      document.getElementById('no').focus(); document.getElementById('no').addEventListener('click', () => ask(true));
      document.getElementById('yes').addEventListener('click', () => { S = { v: 1, cases: {}, ok: S.ok, lang: S.lang }; save(); records(); }); }); };
  ask(false);
};

const aboutJa = () => show(`${top()}<div class="grow"><h1>このサイトについて</h1>${C.SHOW_UNCHECKED ? '<p class="gap16">事件の文は、判決文をもとにAIが短くまとめたものです。間違いがあるかもしれません。見つけた時は、下の連絡先へお知らせください。</p>' : ''}
  ${[['内容について', '日本で実際に起きた事件や事故を扱います。凄惨な内容、ショックを受ける内容、精神的につらい内容を含みます。人が殺害された事件、子どもが虐待された事件、性暴力の事件もあります。'],
     ['事件の選び方', 'すべて、日本の裁判所で判決が出た実際の刑事事件です。判決文がインターネットで公開されていて、だれでも読める事件だけを選びました。人の名前は伏せています。</p><p class="gap8">刑務所に入る懲役の判決が出た事件だけを100件載せています。実際の裁判では、執行猶予や罰金、無罪になることもあります。懲役と一緒に罰金を命じられた事件も含みます。'],
     ['刑はどう決まるか', '罪ごとに、選べる刑の範囲が法律で決められています。裁判所は、まず、したことの重さを見ます。どんなやり方で、どんな結果になり、なぜしたのかです。次に、反省しているか、弁償したか、前科があるかなどを考えに入れます。似た事件の刑とも比べます。検察官が求める刑（求刑）は意見なので、裁判所はそれより軽くも、重くもできます。'],
     ['読む時の注意', '見出しと事情は、判決の一部を短く言い換えたものです。裁判所は、ここに書かれていない証拠や事情も見て判断しています。法律の助言ではありません。'],
     ['記録の扱い', '記録は、この端末の中だけに残ります。運営者には送られません。「わたしの記録」から消せます。'],
     ['運営者', esc(C.OPERATOR || '準備中')], ['誤りの報告と、削除の依頼', C.CONTACT ? `<a class="doc" href="mailto:${esc(C.CONTACT)}">${esc(C.CONTACT)}</a>` : '準備中'],
     ['訂正の履歴', '2026年12月24日：新しく55件を加え、100件にしました。英語の画面を作りました。</p><p class="gap8">2026年12月23日：懲役の事件だけに絞り、35件を外しました。新しく23件を加えました。</p><p class="gap8">2026年12月23日：「長男を殺害した父」と「次男を殺害した父」で、判決文のリンクが切れていたため直しました。17件の求刑を加えました。「老人ホームの殺人」の、法律で決められた刑を直しました。</p><p class="gap8">2026年12月23日：二審の判決が見つかったため、「78歳の知人の死亡」の判決を懲役4年から無罪に直しました。判決文を読めない2件（自転車の死亡事故、コンビニ店長の殺害）を外し、別の2件に入れ替えました。'],
     ['書体', 'Zen Old Mincho、BIZ UDPGothic（どちらも SIL Open Font License 1.1）']].map(([h, t]) => `<h2 class="gap32">${h}</h2><p class="gap8">${t}</p>`).join('')}</div>`, 'このサイトについて');
const aboutEn = () => show(`${top()}<div class="grow"><h1>About this site</h1><p class="gap16">The case texts were summarized from the court judgments and translated by AI. They may contain mistakes. If you find one, please contact us at the address below.</p>
  ${[['Content warning', 'This site covers real crimes and accidents in Japan. Some of it is gruesome, shocking or emotionally painful. It includes killings, child abuse and sexual violence.'],
     ['How the cases were chosen', 'All are real criminal cases decided by courts in Japan. Every judgment is published online and can be read by anyone (in Japanese). Names are not shown.</p><p class="gap8">Only cases that ended in a prison term are included. In real trials, some people receive a suspended sentence, a fine or a not-guilty verdict.'],
     ['How sentences are decided in Japan', 'The law sets a range for each crime. The court first looks at how serious the act was: how it was done, what it led to and why. Then it considers remorse, compensation, past convictions and so on, and compares similar cases. Prosecutors say what sentence they want (the “request”), but the court is free to go lower or higher.</p><p class="gap8">The longest fixed term is 30 years. Above that are life imprisonment and the death penalty, which Japan still has. For serious crimes, six members of the public decide the verdict and the sentence together with three judges.'],
     ['Please keep in mind', 'The headlines and facts are short versions of parts of a judgment. The court also looked at evidence and circumstances not written here. This is not legal advice.'],
     ['Your record', 'Your record stays on this device only. It is not sent to us. You can delete it from “My record”.'],
     ['Run by', 'SBH Inc. (株式会社SBH), Japan'], ['Report a mistake or request removal', `<a class="doc" href="mailto:${esc(C.CONTACT)}">${esc(C.CONTACT)}</a>`],
     ['Fonts', 'Zen Old Mincho and BIZ UDPGothic (SIL Open Font License 1.1)']].map(([h, t]) => `<h2 class="gap32">${h}</h2><p class="gap8">${t}</p>`).join('')}</div>`, 'About this site');
const about = () => L(aboutJa, aboutEn)();

/* ---------- 画面の切り替え ---------- */
const route = () => {
  const h = location.hash.slice(1), m = h.match(/^case-(\d+)(?:-(\d))?$/);
  if (h === 'about') return about();
  if (!S.ok) return gate(route);
  if (h === 'records') return records();
  if (!m) return home();
  const c = byId[m[1]];
  if (!c) return show(`${top()}<div class="grow"><h1 class="gap16">${L('この事件は、いま公開していません', 'This case is not available right now')}</h1></div><div class="bar"><a class="btn main" href="#home">${L('一覧へ戻る', 'Back to all cases')}</a></div>`);
  const p = Math.min(4, progress(c.id)), n = m[2] === undefined ? p : +m[2];
  if (m[2] === undefined || n > p) return location.replace(`#case-${c.id}-${p}`);
  if (n < 4) play(c, n); else result(c);
};
window.addEventListener('hashchange', route);
let timer; const refit = () => { clearTimeout(timer); timer = setTimeout(fitDock, 100); };
window.addEventListener('resize', refit);
if (window.visualViewport) for (const e of ['resize', 'scroll']) visualViewport.addEventListener(e, lift);
if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { refit(); setTimeout(reach, 120); });
if (away) location.replace(other() + location.hash); else route();
}
