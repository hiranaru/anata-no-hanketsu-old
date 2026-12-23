/* あなたの判決：画面と動き。データは cases.js、絵は art.js、設定は config.js */
{
const D = window.CASE_DATA, C = window.CONFIG, A = window.ART, app = document.getElementById('app');
const KEY = 'anata-no-hanketsu:v1';
const KIND = { acquittal:'無罪', fine:'罰金', suspended:'執行猶予付き', prison:'実刑', life:'無期懲役', death:'死刑' };

const esc = s => String(s ?? '不明').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const cases = D.cases.filter(c => C.SHOW_UNCHECKED || (c.checks.human && c.checks.finality));
const byId = Object.fromEntries(cases.map(c => [c.id, c]));
const files = D.files.map(f => ({ ...f, open: f.caseIds.filter(id => byId[id]) })).filter(f => f.open.length);
const fileOf = c => files.find(f => f.id === c.fileId);
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- 記録 ---------- */
let canSave = true, S = { v: 1, cases: {}, notice: {} };
try {
  const raw = localStorage.getItem(KEY);
  if (raw) { const d = JSON.parse(raw); if (d && d.v === 1 && d.cases) S = { notice: {}, ...d }; }
  localStorage.setItem(KEY, JSON.stringify(S));
} catch (e) { canSave = false; }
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
  fine: ['罰金', '国にお金を払う刑です。'],
  acquittal: ['無罪', '罪になりません。証拠が足りず、罪を犯したと言い切れない時も、無罪になります。']
};
const TIP = { suspended: 'すぐには刑務所に入らない（3年まで）', life: '期間を決めずに刑務所に入る', fine: 'お金を払う', acquittal: '罪にならない', prison: '刑務所に入る' };
/* 判決画面の下に出す相談先 */
const HELP = {
  care: '介護の相談先：お住まいの地域の地域包括支援センター',
  child: '子どもの虐待の相談先：児童相談所（電話 189）',
  sexual: '性犯罪や性暴力の相談先：ワンストップ支援センター（電話 #8891）',
  hard: '性犯罪や性暴力の相談先：ワンストップ支援センター（電話 #8891）'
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
const law = c => `<details class="plain gap8"><summary>罪名：${esc(c.charge)}</summary><div class="sub"><p>${esc(c.chargeNote)}。</p><p class="gap8">法律で決められた刑：${esc(c.lawRange)}。</p></div></details>
  <details class="plain"><summary>刑の言葉の意味</summary><dl class="mean">${Object.entries(MEAN).filter(([k]) => k === 'prison' || k === 'acquittal' || c.ruler[k]).map(([, [t, d]]) => `<dt>${t}</dt><dd>${d}</dd>`).join('')}</dl></details>`;

/* 量刑のマス。1マスが1年。押した所までが刑になる */
const board = (c, start) => {
  const r = c.ruler, max = Math.round(r.prisonMax / 12), min = Math.ceil(r.prisonMin / 12);
  let cur = start ? split(start) : null;
  const cells = Array.from({ length: max }, (_, i) => i + 1);
  return {
    get value() { return cur ? cur.kind + (cur.m ? '-' + cur.m : '') : null; },
    html: `<div class="now"><b id="now" aria-live="polite"></b><span id="tip"></span></div>
      <div class="cells" role="group" aria-label="懲役の年数。1マスが1年">${cells.map(n => `<button type="button" class="cell" data-n="${n}" aria-label="${n}年"${n < min ? ' disabled' : ''}>${n}</button>`).join('')}</div>
      <div class="kinds" role="group" aria-label="ほかの刑">${[['acquittal', '無罪', 1], ['fine', '罰金', r.fine], ['suspended', '執行猶予', r.suspended], ['life', '無期', r.life], ['death', '死刑', r.death]].filter(x => x[2]).map(([k, t]) => `<button type="button" data-k="${k}">${t}</button>`).join('')}</div>`,
    bind(root, onChange) {
      const now = root.querySelector('#now'), tip = root.querySelector('#tip');
      const paint = () => {
        const m = cur && cur.m, yu = cur && cur.kind === 'suspended';
        now.className = cur ? '' : 'none';
        now.textContent = cur ? label(this.value) : '刑を決めてください';
        tip.textContent = !cur ? '1マス＝1年' : m && !yu && m <= 36 && m > 12 ? 'もう一度押すと半年単位' : TIP[cur.kind] || '';
        root.querySelectorAll('.cell').forEach(b => { const n = +b.dataset.n, on = m && n * 12 <= m, h = m && !on && (n - 1) * 12 < m;
          b.className = 'cell' + (on || h ? (yu ? ' yu' : '') + (h ? ' half' : on && !yu ? ' on' : '') : '');
          b.setAttribute('aria-pressed', m && Math.ceil(m / 12) === n ? 'true' : 'false'); });
        root.querySelectorAll('[data-k]').forEach(b => b.setAttribute('aria-pressed', cur && cur.kind === b.dataset.k ? 'true' : 'false'));
        onChange(this.value);
      };
      root.addEventListener('click', e => {
        const b = e.target.closest('[data-n],[data-k]'); if (!b || b.disabled) return;
        if (b.dataset.n) { const n = +b.dataset.n, full = n * 12, yu = cur && cur.kind === 'suspended' && n <= 3;
          const again = cur && cur.m === full && n > 1 && n <= 3 && n > min;
          cur = { kind: yu ? 'suspended' : 'prison', m: again ? full - 6 : full }; }
        else { const k = b.dataset.k;
          if (k !== 'suspended') cur = { kind: k, m: null };
          else if (cur && cur.kind === 'suspended') cur = { kind: 'prison', m: Math.max(cur.m, r.prisonMin) };
          else cur = { kind: 'suspended', m: cur && cur.m && cur.m <= 36 ? cur.m : 36 }; }
        paint();
      });
      paint();
    }
  };
};
/* マスの欄が画面の半分を超える時は、決めるボタンだけを下に付ける */
const fitDock = () => { const d = app.querySelector('.dock'); if (!d) return; d.classList.remove('tall'); if (d.offsetHeight > innerHeight * .56) d.classList.add('tall'); };

const started = {};
const answer = (c, k) => {
  const r = S.cases[c.id] || (S.cases[c.id] = { a: [], h: 1, t0: started[c.id] || Date.now() });
  r.a.push(k); if (r.a.length === 4) { r.t1 = Date.now(); fresh = c.id; } save(); go(`case-${c.id}-${r.a.length}`);
};
let fresh = null;

/* ---------- 画面 ---------- */
let allFiles = false;
const home = () => {
  const mid = cases.find(c => progress(c.id) > 0 && !done(c.id)), first = files.flatMap(f => f.open).find(id => !done(id));
  const to = mid || byId[first], upto = Math.max(2, files.findIndex(f => f.open.some(id => !done(id))) + 1), list = allFiles ? files : files.slice(0, upto);
  show(`<div class="grow"><header class="hero"><h1 aria-label="あなたの判決">${A.logo}</h1>${A.court}
      <div class="cta">${to ? `<a class="btn main" href="#case-${to.id}">${mid ? '続きから読む' : done(files[0].open[0]) ? '次の事件を読む' : '最初の事件を読む'}</a>` : '<a class="btn main" href="#records">わたしの記録を見る</a>'}</div></header>
    <p class="how gap32">まず、事件の見出しだけを読んで、刑を決めます。次に、くわしい事情を3つ読みます。考えが変わったら、刑を変えます。最後に、実際の判決と見比べます。</p>
    <p class="how gap16">${cases.length}件とも、日本の裁判所で判決が出た実際の事件です。どの事件も、最後に判決文を読めます。</p>
    ${saveNote()}
    <div class="gap48">${list.map(f => `<section aria-labelledby="f-${f.id}"><h2 id="f-${f.id}">${esc(f.title)}</h2>
      <ul class="rows gap8">${f.open.map(id => { const c = byId[id], r = rec(id);
        return `<li><a class="row" href="#case-${id}">${A.ex[id] || ''}<span class="body">${f.famous || c.source.show ? `<span class="sub">${esc(c.source.listName || c.source.known)}</span>` : ''}<b>${esc(c.headline)}</b>${done(id) ? `<span class="dn"><span><i class="dot"></i>あなた ${esc(label(r.a[3]))}</span><span><i class="dot real"></i>実際の判決 ${esc(c.answer.display)}</span></span>` : ''}</span>${A.next}</a></li>`; }).join('')}
      ${f.open.length === 3 && f.open.every(done) ? `<li><a class="row" href="#file-${f.id}"><span class="body"><b>3件の判決を並べて読む</b></span>${A.next}</a></li>` : ''}</ul></section>`).join('')}</div>
    ${list.length < files.length ? '<button type="button" class="wide gap24" id="more">もっと見る</button>' : ''}
    <div class="two gap48"><a class="btn" href="#records">わたしの記録</a><a class="btn" href="#about">このサイトについて</a></div></div>`);
  const more = document.getElementById('more');
  if (more) more.addEventListener('click', () => { const y = scrollY; allFiles = true; home(); scrollTo(0, y); app.querySelectorAll('.rows')[upto].querySelector('a').focus({ preventScroll: true }); });
};

/* 読む前の注意。内容の重さに合わせて、種類ごとに1回だけ出す */
const WARN = {
  death: '人が亡くなった実際の事件',
  child: '幼い子どもや小学生が亡くなった実際の事件',
  sexual: '性暴力の実際の事件',
  youth: '10代の少年が起こした、つらい内容を含む実際の事件',
  hard: '家庭の中の、つらい内容を含む実際の事件'
};
const kindOf = c => c.care || (fileOf(c).death ? 'death' : '');
const notice = (kind, next) => {
  show(`${top()}<div class="grow"><h1 class="gap16">読む前に</h1><p class="read gap16">ここから先は、${WARN[kind]}を扱います。読みたくない時は、一覧へ戻って、ほかの事件を選んでください。</p></div>
    <div class="bar"><button type="button" class="main" id="ok">読む</button></div>`, '読む前に');
  document.getElementById('ok').addEventListener('click', () => { S.notice[kind] = true; save(); next(); });
};

const past = (c, n, body) => show(`${top(n, n ? `case-${c.id}-${n - 1}` : '')}<div class="grow">${body}
  <p class="gap24">この時に決めた刑：<b class="min">${esc(label(rec(c.id).a[n]))}</b></p></div>
  <div class="bar"><a class="btn main" href="#case-${c.id}">いまの画面へ進む</a></div>`, c.title);

/* 見出し→事情1→事情2→事情3 と、読んだ順に下へ増えていく。新しい文だけを大きくする */
const play = (c, n) => {
  const told = [c.headline, ...c.facts.map(f => f.text)].slice(0, n + 1), now = told.pop();
  const body = `${told.length ? `<div class="told">${told.map(t => `<p>${esc(t)}</p>`).join('')}</div>` : A.ex[c.id] || ''}
    <h1 class="read big gap16">${n ? `<span class="sr">事情${n}。</span>` : ''}${esc(now)}</h1>${n ? '' : `<p class="sub gap8">${c.year}年に判決が出た、実際の事件です。${fileOf(c).famous || c.source.show ? (c.source.listName ? '' : `「${esc(c.source.known)}」と呼ばれています。`) : ''}</p>` + law(c)}`;
  if (progress(c.id) > n) return past(c, n, body);
  if (!n) started[c.id] = started[c.id] || Date.now();
  const before = n ? rec(c.id).a[n - 1] : null, b = board(c, before);
  show(`${top(n, n ? `case-${c.id}-${n - 1}` : '')}<div class="grow">${body}</div>
    <div class="dock">${b.html}<div class="act"><button type="button" class="main" id="go"></button></div></div>`, c.title);
  const dock = app.querySelector('.dock'), btn = document.getElementById('go');
  b.bind(dock, v => { btn.setAttribute('aria-disabled', v ? 'false' : 'true');
    btn.textContent = !n ? 'この刑に決める' : (v === before ? '刑を変えずに' : '刑を変えて') + (n === 3 ? '判決を見る' : '次の事情を読む'); });
  btn.addEventListener('click', () => b.value ? answer(c, b.value) : dock.querySelector('.cell:not(:disabled)').focus());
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

const nextOf = c => { const o = fileOf(c).open, i = o.indexOf(c.id); const id = [...o.slice(i + 1), ...o.slice(0, i)].find(x => !done(x)); return id ? byId[id] : null; };
const shareText = (c, mine) => [c.headline, ...(mine ? [`私の刑は、${label(rec(c.id).a[3])}。`] : []), 'あなたなら、どんな刑にしますか。',
  ...(C.SITE_URL ? [C.SITE_URL.replace(/#.*$/, '') + '#case-' + c.id] : [])].join('\n');
const copy = async (area, msg) => {
  try { await navigator.clipboard.writeText(area.value); msg.textContent = 'コピーしました。'; }
  catch (e) { area.focus(); area.select(); let ok = false; try { ok = document.execCommand('copy'); } catch (_) {}
    msg.textContent = ok ? 'コピーしました。' : 'コピーできませんでした。文を長押しして選んでください。'; }
};

const result = c => {
  const r = rec(c.id), mine = r.a[3], f = fileOf(c), nx = nextOf(c), all = f.open.length === 3 && f.open.every(done);
  const src = c.source, umin = src.host === 'umin', [real, first] = c.answer.display.replace('）', '').split('（');
  const row = (t, v, note, big) => `<div${big ? ' class="b"' : ''}><dt>${t}</dt><dd>${v}${note ? `<span>${note}</span>` : ''}</dd></div>`;
  show(`${top(4)}<div class="grow"><h1 class="read gap8">${esc(c.headline)}</h1>
  <section id="open" class="pair gap24${/、/.test(label(mine) + real) ? ' long' : ''}" aria-label="あなたの刑と実際の判決">
    <div><h2>あなたの刑</h2><p class="pen">${pen(label(mine))}</p>${squares(mine, '')}</div>
    <div class="real"><h2>実際の判決</h2><p class="pen">${pen(real)}</p>${squares(actualKey(c), 'real')}</div></section>
  ${first ? `<p class="first gap16">${esc(first)}。</p>` : ''}${WORD[c.answer.kind] ? `<p class="sub gap16">${WORD[c.answer.kind](c)}</p>` : ''}
  <dl class="record gap32">${row('罪名', ph(c.charge, '（'), '', 1)}${row('求刑', esc(req(c)), esc(reqNote(c)), 1)}${row('事件番号', ph(c.record.number, '第'), '', 1)}</dl>
  <section class="gap48"><h2>${c.ground ? `<span class="ph">裁判所が無罪にした理由：</span><span class="ph">${esc(c.ground)}</span>` : '裁判所がこの刑にした理由'}</h2>
    <p class="gap8">${esc(c.why)}</p>${c.ground && !c.after ? `<p class="gap16">${GROUND[c.ground]}</p>` : ''}
    ${c.after ? `<h3 class="gap24">${esc(c.afterTitle || '心神喪失とは')}</h3><p class="gap8">${esc(c.after)}</p>` : ''}</section>
  <section class="gap48"><h2>裁判の記録</h2><dl class="record gap16">
    ${src.known ? row('呼び名', esc(src.known)) : ''}${row('裁判所', esc(c.record.court) + (c.record.court === '最高裁判所' ? '' : `（${esc(c.instance.replace('（再審）', ''))}）`))}${row('判決の日', day(c.record.date))}${row('法律で決められた刑', esc(c.lawRange))}</dl>
    <a class="btn wide gap16" href="${esc(src.url)}" target="_blank" rel="noopener noreferrer">判決文を読む（${umin ? '大学病院のネットワークUMIN' : '裁判所のサイト'}、PDF）</a>
    ${umin ? '' : '<p class="sub gap8">開けない時は、<a href="https://www.courts.go.jp/hanrei/search1/index.html" target="_blank" rel="noopener noreferrer">裁判所の裁判例検索</a>で、事件番号から探せます。</p>'}
    ${c.checks.human && c.checks.finality ? `<p class="sub gap8">${esc(c.checks.human)}に、人が判決文と照合しました。</p>` : '<p class="sub gap8">このページの内容は、人による照合前です。誤りがある可能性があります。</p>'}</section>
  <section class="folds">
    <details><summary>この事件をシェア</summary><div><label for="share-text">シェアする文</label><textarea id="share-text" class="gap8" readonly></textarea>
    <label class="check"><input type="checkbox" id="share-mine" checked>自分の刑も入れる</label><button type="button" id="share-go">${navigator.share ? 'シェアする' : '文をコピー'}</button><p id="share-msg" class="sub gap8" aria-live="polite"></p></div></details>
    ${HELP[c.care || c.fileId] ? `<p class="gap24">${HELP[c.care || c.fileId]}</p>` : ''}</section>
  </div>
  <div class="bar"><a class="btn main" href="#${nx ? 'case-' + nx.id : all ? 'file-' + f.id : 'home'}">${nx ? '次の事件を読む' : all ? '3件の判決を並べて読む' : '一覧へ戻る'}</a></div>`, c.title);
  if (fresh === c.id) { fresh = null; reveal(); }
  const area = document.getElementById('share-text'), box = document.getElementById('share-mine'), msg = document.getElementById('share-msg');
  const fill = () => { area.value = shareText(c, box.checked); }; fill(); box.addEventListener('change', fill);
  document.getElementById('share-go').addEventListener('click', async () => {
    if (navigator.share) { try { await navigator.share({ text: area.value }); return; } catch (e) { if (e.name === 'AbortError') return; } }
    copy(area, msg);
  });
};

const compare = f => {
  if (!(f.open.length === 3 && f.open.every(done))) return go('home');
  const cs = f.open.map(id => byId[id]), next = files.find(g => g.id !== f.id && g.open.some(id => !done(id)));
  const block = (t, v) => `<section><h2>${esc(t)}</h2><dl class="cmp gap8">${cs.map((c, i) => `<dt>${esc(c.title)}</dt><dd>${esc(v[i])}</dd>`).join('')}</dl></section>`;
  show(`${top()}<div class="grow"><h1 class="gap8">${esc(f.title)}</h1>
    <section class="gap24"><h2>実際の判決</h2>${cs.map(c => `<p class="who gap16">${esc(c.title)}<b>${esc(c.answer.display)}</b></p>${squares(actualKey(c), 'real')}`).join('')}</section>
    ${block('あなたの刑', cs.map(c => label(rec(c.id).a[3])))}${block('求刑（検察官が求めた刑）', cs.map(req))}${f.compare.map(r => block(r.label, r.values)).join('')}
    <p class="gap48">裁判所が、この3件を比べて判断したわけではありません。</p><p class="gap8">ここで一区切りです。</p></div>
    <div class="bar"><a class="btn main" href="#${next ? 'case-' + next.open.find(id => !done(id)) : 'records'}">${next ? '次の3件を読む' : 'わたしの記録を見る'}</a></div>`, f.title);
};

const records = () => {
  const cs = files.flatMap(f => f.open).filter(done).map(id => byId[id]);
  show(`${top()}<div class="grow"><h1>わたしの記録</h1>${saveNote()}
    ${cs.length ? `<ul class="rows gap16">${cs.map(c => { const a = rec(c.id).a; return `<li><a class="row" href="#case-${c.id}"><span class="body"><b>${esc(c.title)}</b><span class="tri"><span>あなたの刑<b>${esc(label(a[3]))}</b></span><span class="real">実際の判決<b>${esc(c.answer.display)}</b></span></span></span>${A.next}</a></li>`; }).join('')}</ul>` : '<p class="gap16">事件を1件読むと、ここに並びます。</p>'}
    ${C.TEST_MODE ? `<section class="gap48"><h2>テストの記録</h2><textarea id="log" class="gap8" readonly aria-label="テストの記録"></textarea><button type="button" id="log-copy" class="gap8">テストの記録をコピー</button><p id="log-msg" class="sub" aria-live="polite"></p></section>` : ''}
    <section id="erase"></section></div>`, 'わたしの記録');
  if (C.TEST_MODE) { const area = document.getElementById('log'), t = v => v ? new Date(v).toLocaleString('ja-JP') : '-';
    area.value = Object.entries(S.cases).sort((x, y) => (x[1].t0 || 0) - (y[1].t0 || 0)).map(([id, r]) => [id, byId[id] ? byId[id].title : '', '開始 ' + t(r.t0), '終了 ' + t(r.t1), r.a.map(label).join(' → ')].join('｜')).join('\n') || '記録はありません。';
    document.getElementById('log-copy').addEventListener('click', () => copy(area, document.getElementById('log-msg'))); }
  const box = document.getElementById('erase');
  const ask = focus => { if (!Object.keys(S.cases).length) { box.innerHTML = ''; return; }
    box.innerHTML = '<button type="button" class="text" id="del">記録を全部消す</button>'; const b = document.getElementById('del'); if (focus) b.focus();
    b.addEventListener('click', () => { box.innerHTML = '<p>記録を全部消しますか。消した記録は戻せません。</p><div class="two gap8"><button type="button" id="no">残しておく</button><button type="button" id="yes">全部消す</button></div>';
      document.getElementById('no').focus(); document.getElementById('no').addEventListener('click', () => ask(true));
      document.getElementById('yes').addEventListener('click', () => { S = { v: 1, cases: {}, notice: {} }; save(); records(); }); }); };
  ask(false);
};

const about = () => show(`${top()}<div class="grow"><h1>このサイトについて</h1>${C.SHOW_UNCHECKED ? '<p class="gap16"><b>これは試作です。</b>事件の内容は照合前で、誤りがある可能性があります。</p>' : ''}
  ${[['事件の選び方', 'すべて、日本の裁判所で判決が出た実際の刑事事件です。判決文がインターネットで公開されていて、だれでも読める事件だけを選びました。人の名前は伏せています。</p><p class="gap8">無罪になった事件や、裁判所によって結論が変わった事件を、多めに選んでいます。実際の裁判で無罪になる人は、ごくわずかです。2020年に裁判が確定した22万1057人のうち、無罪は76人でした（令和3年版 犯罪白書。書類だけで決まる罰金も含みます）。'],
     ['刑はどう決まるか', '罪ごとに、選べる刑の範囲が法律で決められています。裁判所は、まず、したことの重さを見ます。どんなやり方で、どんな結果になり、なぜしたのかです。次に、反省しているか、弁償したか、前科があるかなどを考えに入れます。似た事件の刑とも比べます。検察官が求める刑（求刑）は意見なので、裁判所はそれより軽くも、重くもできます。'],
     ['読む時の注意', '見出しと事情は、判決の一部を短く言い換えたものです。裁判所は、ここに書かれていない証拠や事情も見て判断しています。法律の助言ではありません。'],
     ['記録の扱い', '記録は、この端末の中だけに残ります。運営者には送られません。「わたしの記録」から消せます。'],
     ['運営者', esc(C.OPERATOR || '準備中')], ['誤りの報告と、削除の依頼', C.CONTACT ? `<a class="doc" href="mailto:${esc(C.CONTACT)}">${esc(C.CONTACT)}</a>` : '準備中'],
     ['訂正の履歴', '2026年12月23日：「長男を殺害した父」と「次男を殺害した父」で、判決文のリンクが切れていたため直しました。17件の求刑を加えました。「老人ホームの殺人」の、法律で決められた刑を直しました。</p><p class="gap8">2026年12月23日：二審の判決が見つかったため、「78歳の知人の死亡」の判決を懲役4年から無罪に直しました。判決文を読めない2件（自転車の死亡事故、コンビニ店長の殺害）を外し、別の2件に入れ替えました。'],
     ['書体', 'Zen Old Mincho、BIZ UDPGothic（どちらも SIL Open Font License 1.1）']].map(([h, t]) => `<h2 class="gap32">${h}</h2><p class="gap8">${t}</p>`).join('')}</div>`, 'このサイトについて');

/* ---------- 画面の切り替え ---------- */
const route = () => {
  const h = location.hash.slice(1), m = h.match(/^case-(\d+)(?:-(\d))?$/), fm = h.match(/^file-(\w+)$/);
  if (h === 'records') return records();
  if (h === 'about') return about();
  if (fm) { const f = files.find(x => x.id === fm[1]); return f ? compare(f) : home(); }
  if (!m) return home();
  const c = byId[m[1]];
  if (!c) return show(`${top()}<div class="grow"><h1 class="gap16">この事件は、いま公開していません</h1></div><div class="bar"><a class="btn main" href="#home">一覧へ戻る</a></div>`);
  const kind = kindOf(c);
  if (kind && !S.notice[kind]) return notice(kind, route);
  const p = Math.min(4, progress(c.id)), n = m[2] === undefined ? p : +m[2];
  if (m[2] === undefined || n > p) return location.replace(`#case-${c.id}-${p}`);
  if (n < 4) play(c, n); else result(c);
};
window.addEventListener('hashchange', route);
let timer; const refit = () => { clearTimeout(timer); timer = setTimeout(fitDock, 100); };
window.addEventListener('resize', refit);
if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { refit(); setTimeout(reach, 120); });
route();
}
