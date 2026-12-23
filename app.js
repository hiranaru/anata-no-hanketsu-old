/* あなたの判決：画面と動き。データは cases.js、絵は art.js、設定は config.js */
{
const D = window.CASE_DATA, C = window.CONFIG, A = window.ART, app = document.getElementById('app');
const KEY = 'anata-no-hanketsu:v1';
const KIND = { acquittal:'無罪', fine:'罰金', suspended:'執行猶予付き', prison:'実刑', life:'無期懲役', death:'死刑' };

const esc = s => String(s ?? '不明').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const cases = D.cases.filter(c => C.SHOW_UNCHECKED || (c.checks.human && c.checks.finality));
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

/* ---------- 刑 ---------- */
const split = k => { const [kind, m] = k.split('-'); return { kind, m: m ? +m : null }; };
const actualKey = c => c.answer.kind + (c.answer.months ? '-' + c.answer.months : '');
const term = m => (m >= 12 ? Math.floor(m / 12) + '年' : '') + (m % 12 ? m % 12 + 'か月' : '');
const label = k => { const { kind, m } = split(k);
  return kind === 'prison' ? '懲役' + term(m) : kind === 'suspended' ? `懲役${term(m)}、執行猶予付き` : KIND[kind]; };
/* 「懲役3年、」と「執行猶予付き」の間でだけ折り返す */
const pen = t => (t.match(/.+?(?:、|以上|$)/g) || [t]).map(x => `<span class="ph">${esc(x)}</span>`).join('');
/* ---------- 部品 ---------- */
const go = h => { if (location.hash === '#' + h) route(); else location.hash = h; };
const steps = ['事件', '事情1', '事情2', '事情3', '判決'];
const top = (n, back) => `<nav class="top" aria-label="移動"><a href="#home">一覧へ</a>${n === undefined ? '' : `<span class="prog">${steps.map((_, i) => `<i class="${i < n ? 'on' : i === n ? 'at' : ''}"></i>`).join('')}<span>&nbsp;${steps[n]}</span></span>`}${back ? `<a href="#${back}">前の画面</a>` : ''}</nav>`;
const saveNote = () => canSave ? '' : '<p class="sub gap16">この端末には記録を残せません。遊ぶことはできます。</p>';
let focusNext = false;
const show = (html, title) => {
  app.innerHTML = html;
  document.title = title ? `${title}｜あなたの判決` : 'あなたの判決';
  window.scrollTo(0, 0);
  const h = app.querySelector('h1');
  if (h) { h.tabIndex = -1; if (focusNext) h.focus({ preventScroll: true }); }
  focusNext = true;
};
/* 刑の言葉の説明。刑を選ぶ画面と、判決画面で使う */
const MEAN = {
  prison: ['懲役', '刑務所に入る刑です。2025年6月から、名前が「拘禁刑」に変わりました。'],
  suspended: ['執行猶予', '有罪ですが、すぐには刑務所に入りません。決められた期間、新しい罪を犯さずに過ごせば、入らずに済みます。3年までの懲役に付けられます。'],
  life: ['無期懲役', '期間を決めずに、刑務所に入る刑です。10年たつと、仮に出ることを審査できるようになります。'],
  death: ['死刑', '命を奪う刑です。'],
  acquittal: ['無罪', '罪になりません。証拠が足りず、罪を犯したと言い切れない時も、無罪になります。']
};
/* 判決画面の下に出す相談先 */
const HELP = {
  care: '介護の相談先：お住まいの地域の地域包括支援センター',
  child: '子どもの虐待の相談先：児童相談所（電話 189）',
  sexual: '性犯罪や性暴力の相談先：ワンストップ支援センター（電話 #8891）',
  wish: 'つらい気持ちを話せる相談先：よりそいホットライン（電話 0120-279-338、24時間）'
};
const WORD = {
  suspended: c => `すぐには刑務所に入りません。${c.answer.probationYears}年間、新しい罪を犯さずに過ごせば、入らずに済みます。`,
  life: () => MEAN.life[1]
};
/* 無罪の理由の種類 */
const GROUND = {
  '正当防衛': '身を守るために、やむを得ずした行為は、罪になりません。',
  '心神喪失': '病気などのために、善悪を判断する力や、行動を抑える力が全くない時は、罪になりません。',
  '証拠が足りない': '有罪にするには、疑いが残らないほど確かな証拠が必要です。疑いが残る時は、無罪になります。',
  '罪に当たらない': 'したことが、法律で罰すると決められた行為に当たらない時は、罪になりません。'
};
/* 決めた文字の前でだけ折り返す */
const ph = (t, at) => { const i = t.indexOf(at); return i < 1 ? esc(t) : `<span class="ph">${esc(t.slice(0, i))}</span><span class="ph">${esc(t.slice(i))}</span>`; };
/* 求刑。どの裁判で求めた刑かを添える */
const req = c => c.prosecutorRequest === '不明' ? '記載なし' : c.prosecutorRequest;
const reqNote = c => { const v = c.prosecutorRequest, again = c.instance.startsWith('やり直し');
  if (v === '不明') return '検察官が求めた刑は、判決文に書かれていません。';
  if (v === '求刑なし') return 'やり直しの裁判で、検察官は刑を求めませんでした。';
  return `${again ? 'やり直しの裁判で' : c.instance === '一審' ? '' : '一審で'}検察官が求めた刑${c.requestSource ? '（報道などで確認）' : ''}`; };
const day = d => { const [y, m, n] = d.split('-').map(Number); return `${y}年${m}月${n}日`; };
const law = c => `<details class="plain gap8"><summary>罪名：${esc(c.charge)}</summary><div class="sub"><p>${esc(c.chargeNote)}。</p></div></details>
  <details class="plain"><summary>懲役、死刑、無罪の意味</summary><dl class="mean">${Object.entries(MEAN).filter(([k]) => /^(prison|acquittal|death)$/.test(k)).map(([, [t, d]]) => `<dt>${t}</dt><dd>${d}</dd>`).join('')}</dl></details>`;

/* 選ぶ欄。無罪、懲役◯年、死刑の3つを1行に並べる。どの事件でも同じ形にして、選択肢から重さが分からないようにする */
const MAX = 30, ASK = 'あなたなら、懲役何年にしますか。';
const board = start => {
  let k = start || null;
  return {
    get value() { return k; },
    html: `<p class="ask" id="ask" aria-live="polite">${ASK}</p>
      <div class="pick" role="group" aria-label="無罪、懲役の年数、死刑から選ぶ"><button type="button" data-k="acquittal">無罪</button>
      <label class="yr">懲役<input id="yr" type="text" inputmode="numeric" pattern="[0-9]*" maxlength="3" autocomplete="off" enterkeyhint="done" aria-label="懲役の年数" aria-describedby="ask">年</label>
      <button type="button" data-k="death">死刑</button></div>`,
    bind(root, onChange, onEnter) {
      const yr = root.querySelector('#yr'), ask = root.querySelector('#ask');
      if (k && split(k).m) yr.value = split(k).m / 12;
      const paint = () => {
        const wrong = !k && yr.value !== '';
        ask.textContent = wrong ? `1から${MAX}までの数字を入れてください。懲役は、最長で${MAX}年です。` : ASK; ask.classList.toggle('wrong', wrong);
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
const main = t => t.replace(/（.*$/, '');
const home = () => {
  const mid = cases.find(c => progress(c.id) > 0 && !done(c.id)), to = mid || cases.find(c => !done(c.id)), last = to ? cases.indexOf(to) + 1 : 0, n = Math.max(shown, Math.min(cases.length, last + 3)), list = cases.slice(0, n);
  show(`<div class="grow"><header class="hero"><h1 aria-label="あなたの判決">${A.logo}</h1>${A.court}
      <div class="cta">${to ? `<a class="btn main" href="#case-${to.id}">${mid ? '続きから読む' : cases.some(c => done(c.id)) ? '次の事件を読む' : '最初の事件を読む'}</a>` : '<a class="btn main" href="#records">わたしの記録を見る</a>'}</div></header>
    <p class="how gap32">まず、事件の見出しだけを読んで、自分なら懲役何年にするかを決めます。次に、くわしい事情を3つ読みます。考えが変わったら、年数を変えます。最後に、実際の判決と見比べます。</p>
    <p class="how gap16">${cases.length}件とも、日本の裁判所で判決が出た実際の事件です。どの事件も、最後に判決文を読めます。</p>
    ${to ? '' : `<p class="how gap16">${cases.length}件を全部読みました。</p>`}${saveNote()}
    <section class="gap48" aria-labelledby="list"><h2 id="list">事件の一覧</h2>
      <ul class="rows gap8">${list.map(c => { const r = rec(c.id);
        return `<li><a class="row" href="#case-${c.id}">${A.ex[c.id] || ''}<span class="body">${c.source.show ? `<span class="sub">${esc(c.source.known)}</span>` : ''}<b>${esc(c.headline)}</b>${done(c.id) ? `<span class="dn"><span><i class="dot"></i>あなたの判決 ${esc(label(r.a[3]))}</span><span><i class="dot real"></i>実際の判決 ${esc(main(c.answer.display))}</span></span>` : ''}</span>${A.next}</a></li>`; }).join('')}</ul></section>
    ${n < cases.length ? `<button type="button" class="wide gap24" id="more">もっと見る</button>` : ''}
    <div class="two gap48"><a class="btn" href="#records">わたしの記録</a><a class="btn" href="#about">このサイトについて</a></div></div>`);
  const more = document.getElementById('more');
  if (more) more.addEventListener('click', () => { const y = scrollY; shown = n + 10; home(); scrollTo(0, y); app.querySelectorAll('.row')[n].focus({ preventScroll: true }); });
};

/* 始める前の注意。この端末で1回だけ出す。「プレイする」を押すまで、事件も一覧も出さない */
const gate = next => {
  show(`<div class="gate"><div>${A.logo}<h1>始める前に</h1>
    <p class="gap16">このゲームは、日本で実際に起きた事件や事故を扱います。</p>
    <p class="gap16">凄惨な内容、ショックを受ける内容、精神的につらい内容を含みます。人が殺害された事件、子どもが虐待された事件、性暴力の事件もあります。</p>
    <p class="gap16">読みたくない時は、このままページを閉じてください。</p>
    <button type="button" class="gap32" id="ok">「あなたの判決」をプレイする</button><p class="gap8"><a href="#about">このサイトについて</a></p></div></div>`, '始める前に');
  document.getElementById('ok').addEventListener('click', () => { S.ok = true; save(); next(); });
};

const past = (c, n, body) => show(`${top(n, n ? `case-${c.id}-${n - 1}` : '')}<div class="grow">${body}
  <p class="gap24">この時は、<b class="min">${esc(label(rec(c.id).a[n]))}</b>にしました。</p></div>
  <div class="bar"><a class="btn main" href="#case-${c.id}">いまの画面へ進む</a></div>`, c.title);

/* 見出し→事情1→事情2→事情3 と、読んだ順に下へ増えていく。新しい文だけを大きくする */
const play = (c, n) => {
  const told = [c.headline, ...c.facts.map(f => f.text)].slice(0, n + 1), now = told.pop();
  const body = `${told.length ? `<div class="told">${told.map(t => `<p>${esc(t)}</p>`).join('')}</div>` : A.ex[c.id] || ''}
    <h1 class="read big gap16">${n ? `<span class="sr">事情${n}。</span>` : ''}${esc(now)}</h1>${n ? '' : `<p class="sub gap8">${c.year}年に判決が出た、実際の事件です。${c.source.show ? `「${esc(c.source.known)}」と呼ばれています。` : ''}</p>` + law(c)}`;
  if (progress(c.id) > n) return past(c, n, body);
  if (!n) started[c.id] = started[c.id] || Date.now();
  const before = n ? rec(c.id).a[n - 1] : null, b = board(before);
  show(`${top(n, n ? `case-${c.id}-${n - 1}` : '')}<div class="grow">${body}</div>
    <div class="dock">${b.html}<div class="act"><button type="button" class="main" id="go"></button></div></div>`, c.title);
  const dock = app.querySelector('.dock'), btn = document.getElementById('go');
  const send = () => b.value ? answer(c, b.value) : document.getElementById('yr').focus();
  b.bind(dock, v => { const to = n === 3 ? '判決を見る' : '次の事情を読む'; btn.setAttribute('aria-disabled', v ? 'false' : 'true');
    btn.innerHTML = !v ? '決める' : !n ? `${label(v)}にする` : v === before ? `変えずに${to}` : `<span class="ph">${label(v)}に変えて、</span><span class="ph">${to}</span>`; }, send);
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

/* 次の事件。終わりまで行ったら、読んでいない事件へ戻る */
const nextOf = c => { const i = cases.indexOf(c); return [...cases.slice(i + 1), ...cases.slice(0, i)].find(x => !done(x.id)); };
const shareText = (c, mine) => [c.headline, ...(mine ? [`私なら、${label(rec(c.id).a[3])}。`] : []), ASK,
  ...(C.SITE_URL ? [C.SITE_URL.replace(/#.*$/, '') + '#case-' + c.id] : [])].join('\n');
const copy = async (area, msg) => {
  try { await navigator.clipboard.writeText(area.value); msg.textContent = 'コピーしました。'; }
  catch (e) { area.focus(); area.select(); let ok = false; try { ok = document.execCommand('copy'); } catch (_) {}
    msg.textContent = ok ? 'コピーしました。' : 'コピーできませんでした。文を長押しして選んでください。'; }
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
  const src = c.source, umin = src.host === 'umin', [real, first] = c.answer.display.replace('）', '').split('（');
  const row = (t, v, note, big) => `<div${big ? ' class="b"' : ''}><dt>${t}</dt><dd>${v}${note ? `<span>${note}</span>` : ''}</dd></div>`;
  show(`${top(4)}<div class="grow"><h1 class="read gap8">${esc(c.headline)}</h1>
  <section id="open" class="pair gap24${/、/.test(label(mine) + real) ? ' long' : ''}" aria-label="あなたの判決と実際の判決">
    <div><h2>あなたの判決</h2><p class="pen">${pen(label(mine))}</p>${squares(mine, '')}</div>
    <div class="real"><h2>実際の判決</h2><p class="pen">${pen(real)}</p>${squares(actualKey(c), 'real')}</div></section>
  ${split(mine).m || c.answer.months ? '<p class="sub gap8">1マスが1年です。</p>' : ''}
  ${first ? `<p class="first gap16">${esc(first)}。</p>` : ''}${WORD[c.answer.kind] ? `<p class="sub gap16">${WORD[c.answer.kind](c)}</p>` : ''}
  <dl class="record gap32" id="facts" tabindex="-1">${row('罪名', ph(c.charge, '（'), '', 1)}${row('求刑', esc(req(c)), esc(reqNote(c)), 1)}${row('事件番号', ph(c.record.number, '第'), '', 1)}</dl>
  <section class="gap48"><h2>${c.ground ? `<span class="ph">裁判所が無罪にした理由：</span><span class="ph">${esc(c.ground)}</span>` : '裁判所がこの刑にした理由'}</h2>
    <p class="gap8">${esc(c.why)}</p>${c.ground && !c.after ? `<p class="gap16">${GROUND[c.ground]}</p>` : ''}
    ${c.after ? `<h3 class="gap24">${esc(c.afterTitle || '心神喪失とは')}</h3><p class="gap8">${esc(c.after)}</p>` : ''}</section>
  <section class="gap48"><h2 id="file">裁判の記録</h2><dl class="record gap16">
    ${src.known ? row('呼び名', esc(src.known)) : ''}${row('裁判所', esc(c.record.court) + (c.record.court === '最高裁判所' ? '' : `（${esc(c.instance.replace('（再審）', ''))}）`))}${row('判決の日', day(c.record.date))}${c.final ? row('そのあと', esc(c.final)) : ''}${row('法律で決められた刑', esc(c.lawRange))}</dl>
    <a class="btn wide gap16" href="${esc(src.url)}" target="_blank" rel="noopener noreferrer">判決文を読む（${umin ? '大学病院のネットワークUMIN' : '裁判所のサイト'}、PDF）</a>
    ${src.wiki ? `<a class="btn wide gap8" href="https://ja.wikipedia.org/wiki/${encodeURIComponent(src.wiki)}" target="_blank" rel="noopener noreferrer">Wikipediaで読む</a>` : ''}
    ${umin ? '' : '<p class="sub gap8">開けない時は、<a href="https://www.courts.go.jp/hanrei/search1/index.html" target="_blank" rel="noopener noreferrer">裁判所の裁判例検索</a>で、事件番号から探せます。</p>'}
    ${c.checks.human && c.checks.finality ? `<p class="sub gap8">${esc(c.checks.human)}に、人が判決文と照合しました。</p>` : `<p class="sub gap8">このページの文は、判決文をもとにAIが短くまとめたものです。間違いを見つけた時は、<a href="mailto:${esc(C.CONTACT)}">メールでお知らせください</a>。</p>`}</section>
  <section class="folds">
    <details><summary>この事件をシェア</summary><div><label for="share-text">シェアする文</label><textarea id="share-text" class="gap8" readonly></textarea>
    <label class="check"><input type="checkbox" id="share-mine" checked>自分の判決も入れる</label><button type="button" id="share-go">${navigator.share ? 'シェアする' : '文をコピー'}</button><p id="share-msg" class="sub gap8" aria-live="polite"></p></div></details>
    ${HELP[c.help] ? `<p class="gap24">${HELP[c.help]}</p>` : ''}</section>
  </div>
  <div class="bar duo"><button type="button" class="main" id="down">理由と記録を読む</button><a class="btn main" href="#${nx ? 'case-' + nx.id : 'records'}">${nx ? '次の事件を読む' : 'わたしの記録を見る'}</a></div>`, c.title);
  below();
  if (fresh === c.id) { fresh = null; reveal(); }
  const area = document.getElementById('share-text'), box = document.getElementById('share-mine'), msg = document.getElementById('share-msg');
  const fill = () => { area.value = shareText(c, box.checked); }; fill(); box.addEventListener('change', fill);
  document.getElementById('share-go').addEventListener('click', async () => {
    if (navigator.share) { try { await navigator.share({ text: area.value }); return; } catch (e) { if (e.name === 'AbortError') return; } }
    copy(area, msg);
  });
};

/* 読んだ事件がたまっていく記録。罪の種類で絞り、並べ替えられる */
const GROUPS = [['性暴力', /強姦|性交|わいせつ/], ['車の運転', /運転/], ['殺人、傷害', /殺人|致死|^傷害/], ['監禁', /監禁/], ['放火', /放火/], ['お金、情報', /./]];
const groupOf = c => GROUPS.find(([, re]) => re.test(c.charge))[0];
const years = c => c.answer.months || 0;
const SORT = { read: ['最近読んだ順', (a, b) => (rec(b.id).t1 || 0) - (rec(a.id).t1 || 0)], long: ['実際の懲役が長い順', (a, b) => years(b) - years(a)], short: ['実際の懲役が短い順', (a, b) => years(a) - years(b)], date: ['判決の日が新しい順', (a, b) => a.record.date < b.record.date ? 1 : -1] };
let view = { g: '', s: 'read' };
const records = () => {
  const cs = cases.filter(c => done(c.id)), gs = GROUPS.map(g => g[0]).filter(g => cs.some(c => groupOf(c) === g));
  if (!gs.includes(view.g)) view.g = '';
  const list = () => cs.filter(c => !view.g || groupOf(c) === view.g).sort(SORT[view.s][1]).map(c => `<li><a class="row" href="#case-${c.id}"><span class="body"><b>${esc(c.title)}</b><span class="sub">${esc(c.charge)}</span><span class="sub">${esc(c.record.court)}、${c.record.date.slice(0, 4)}年</span><span class="tri"><span>あなたの判決<b>${esc(label(rec(c.id).a[3]))}</b></span><span class="real">実際の判決<b>${esc(main(c.answer.display))}</b></span><span>求刑<b>${esc(req(c))}</b></span></span></span>${A.next}</a></li>`).join('');
  show(`${top()}<div class="grow"><h1>わたしの記録</h1>${saveNote()}
    ${cs.length ? `<p class="gap8">${cases.length}件のうち、${cs.length}件を読みました。</p>${cs.length > 2 ? `<div class="two gap16"><label class="sel">罪の種類<select id="g"><option value="">すべて</option>${gs.map(g => `<option${g === view.g ? ' selected' : ''}>${g}</option>`).join('')}</select></label><label class="sel">並べ方<select id="s">${Object.entries(SORT).map(([k, [t]]) => `<option value="${k}"${k === view.s ? ' selected' : ''}>${t}</option>`).join('')}</select></label></div>` : ''}<ul class="rows gap16" id="recs">${list()}</ul>` : '<p class="gap16">事件を1件読むと、ここに並びます。</p>'}
    ${C.TEST_MODE ? `<section class="gap48"><h2>テストの記録</h2><textarea id="log" class="gap8" readonly aria-label="テストの記録"></textarea><button type="button" id="log-copy" class="gap8">テストの記録をコピー</button><p id="log-msg" class="sub" aria-live="polite"></p></section>` : ''}
    <section id="erase"></section></div>`, 'わたしの記録');
  for (const k of ['g', 's']) { const e = document.getElementById(k); if (e) e.addEventListener('change', () => { view[k] = e.value; document.getElementById('recs').innerHTML = list(); }); }
  if (C.TEST_MODE) { const area = document.getElementById('log'), t = v => v ? new Date(v).toLocaleString('ja-JP') : '-';
    area.value = Object.entries(S.cases).sort((x, y) => (x[1].t0 || 0) - (y[1].t0 || 0)).map(([id, r]) => [id, byId[id] ? byId[id].title : '', '開始 ' + t(r.t0), '終了 ' + t(r.t1), r.a.map(label).join(' → ')].join('｜')).join('\n') || '記録はありません。';
    document.getElementById('log-copy').addEventListener('click', () => copy(area, document.getElementById('log-msg'))); }
  const box = document.getElementById('erase');
  const ask = focus => { if (!Object.keys(S.cases).length) { box.innerHTML = ''; return; }
    box.innerHTML = '<button type="button" class="text" id="del">記録を全部消す</button>'; const b = document.getElementById('del'); if (focus) b.focus();
    b.addEventListener('click', () => { box.innerHTML = '<p>記録を全部消しますか。消した記録は戻せません。</p><div class="two gap8"><button type="button" id="no">残しておく</button><button type="button" id="yes">全部消す</button></div>';
      document.getElementById('no').focus(); document.getElementById('no').addEventListener('click', () => ask(true));
      document.getElementById('yes').addEventListener('click', () => { S = { v: 1, cases: {}, ok: S.ok }; save(); records(); }); }); };
  ask(false);
};

const about = () => show(`${top()}<div class="grow"><h1>このサイトについて</h1>${C.SHOW_UNCHECKED ? '<p class="gap16">事件の文は、判決文をもとにAIが短くまとめたものです。間違いがあるかもしれません。見つけた時は、下の連絡先へお知らせください。</p>' : ''}
  ${[['内容について', '日本で実際に起きた事件や事故を扱います。凄惨な内容、ショックを受ける内容、精神的につらい内容を含みます。人が殺害された事件、子どもが虐待された事件、性暴力の事件もあります。'],
     ['事件の選び方', 'すべて、日本の裁判所で判決が出た実際の刑事事件です。判決文がインターネットで公開されていて、だれでも読める事件だけを選びました。人の名前は伏せています。</p><p class="gap8">刑務所に入る懲役の判決が出た事件だけを載せています。実際の裁判では、執行猶予や罰金、無罪になることもあります。懲役と一緒に罰金を命じられた事件も含みます。'],
     ['刑はどう決まるか', '罪ごとに、選べる刑の範囲が法律で決められています。裁判所は、まず、したことの重さを見ます。どんなやり方で、どんな結果になり、なぜしたのかです。次に、反省しているか、弁償したか、前科があるかなどを考えに入れます。似た事件の刑とも比べます。検察官が求める刑（求刑）は意見なので、裁判所はそれより軽くも、重くもできます。'],
     ['読む時の注意', '見出しと事情は、判決の一部を短く言い換えたものです。裁判所は、ここに書かれていない証拠や事情も見て判断しています。法律の助言ではありません。'],
     ['記録の扱い', '記録は、この端末の中だけに残ります。運営者には送られません。「わたしの記録」から消せます。'],
     ['運営者', esc(C.OPERATOR || '準備中')], ['誤りの報告と、削除の依頼', C.CONTACT ? `<a class="doc" href="mailto:${esc(C.CONTACT)}">${esc(C.CONTACT)}</a>` : '準備中'],
     ['訂正の履歴', '2026年12月23日：懲役の事件だけに絞り、35件を外しました。新しく23件を加えました。</p><p class="gap8">2026年12月23日：「長男を殺害した父」と「次男を殺害した父」で、判決文のリンクが切れていたため直しました。17件の求刑を加えました。「老人ホームの殺人」の、法律で決められた刑を直しました。</p><p class="gap8">2026年12月23日：二審の判決が見つかったため、「78歳の知人の死亡」の判決を懲役4年から無罪に直しました。判決文を読めない2件（自転車の死亡事故、コンビニ店長の殺害）を外し、別の2件に入れ替えました。'],
     ['書体', 'Zen Old Mincho、BIZ UDPGothic（どちらも SIL Open Font License 1.1）']].map(([h, t]) => `<h2 class="gap32">${h}</h2><p class="gap8">${t}</p>`).join('')}</div>`, 'このサイトについて');

/* ---------- 画面の切り替え ---------- */
const route = () => {
  const h = location.hash.slice(1), m = h.match(/^case-(\d+)(?:-(\d))?$/);
  if (h === 'about') return about();
  if (!S.ok) return gate(route);
  if (h === 'records') return records();
  if (!m) return home();
  const c = byId[m[1]];
  if (!c) return show(`${top()}<div class="grow"><h1 class="gap16">この事件は、いま公開していません</h1></div><div class="bar"><a class="btn main" href="#home">一覧へ戻る</a></div>`);
  const p = Math.min(4, progress(c.id)), n = m[2] === undefined ? p : +m[2];
  if (m[2] === undefined || n > p) return location.replace(`#case-${c.id}-${p}`);
  if (n < 4) play(c, n); else result(c);
};
window.addEventListener('hashchange', route);
let timer; const refit = () => { clearTimeout(timer); timer = setTimeout(fitDock, 100); };
window.addEventListener('resize', refit);
if (window.visualViewport) for (const e of ['resize', 'scroll']) visualViewport.addEventListener(e, lift);
if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { refit(); setTimeout(reach, 120); });
route();
}
