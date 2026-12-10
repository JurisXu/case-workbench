/* ===== 第八稿 · 片头幕布：隆安红上流动扭索纹，问候逐字升起，金色电流划过后幕布推起，印章飞入导航 ===== */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const root = document.documentElement;
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  let lite = false; try { lite = localStorage.getItem('ui_fx8') === 'lite'; } catch (e) {}
  root.classList.toggle('fx-lite', lite);
  let seen = false; try { seen = sessionStorage.getItem('ui_lid8') === '1'; } catch (e) {}
  const play = window.__uiPlayIntro = (force) => {
    if (calm || (lite && !force)) return false;
    window.__uiIntroPending = true;
    const hour = Number(new Intl.DateTimeFormat('en-GB', { hour: '2-digit', hour12: false, timeZone: 'Asia/Shanghai' }).format(new Date()));
    const hi = (hour < 6 ? '夜深了' : hour < 11 ? '早上好' : hour < 14 ? '中午好' : hour < 18 ? '下午好' : '晚上好') + '，徐律师';
    const n = Number($('#navTodayCount')?.textContent) || 0, cd = $('#recentHearings .hearing-item .countdown')?.textContent.trim();
    const line = (n ? `今天有 <b>${n}</b> 件事` : '今天没有安排') + (cd === '今天' ? '，今天就有开庭。' : cd ? `，最近的开庭在 <b>${parseInt(cd, 10)}</b> 天后。` : '，近期没有开庭。');
    const now = new Date(), parts = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Shanghai', year: 'numeric', month: '2-digit', day: '2-digit', weekday: 'short' }).formatToParts(now).reduce((o, p) => (o[p.type] = p.value, o), {});
    const lid = document.createElement('div'); lid.id = 'lid8'; lid.setAttribute('role', 'dialog'); lid.setAttribute('aria-label', '今日简报，点击进入工作台');
    lid.innerHTML = `<canvas aria-hidden="true"></canvas><div class="lid8-mark">SW</div><div class="lid8-in"><div class="lid8-eye">SUPER WORKSPACE · 隆安律师事务所</div><div class="lid8-hi">${[...hi].map((ch, k) => `<span class="ch8"><i style="--k:${k}">${ch}</i></span>`).join('')}</div><div class="lid8-line">${line}</div><div class="lid8-date"><span>${parts.year}.${parts.month}.${parts.day}</span><span>${parts.weekday.toUpperCase()}</span><span>点击或滚动进入</span></div></div><div class="lid8-scroll"><i></i>SCROLL</div>`;
    document.body.append(lid);
    requestAnimationFrame(() => requestAnimationFrame(() => lid.classList.add('go')));

    /* 扭索纹：几束正弦线彼此错相，交织成绳；右侧一枚外摆线花饰；一道金色电流沿绳跑过 */
    const cv = $('canvas', lid), c = cv.getContext('2d'); let W = 0, H = 0, D = 1;
    const size = () => { D = Math.min(2, devicePixelRatio || 1); W = innerWidth; H = innerHeight; cv.width = W * D; cv.height = H * D; };
    size(); addEventListener('resize', size);
    const t0 = performance.now(); let raf = 0, mx = .5, my = .5;
    lid.addEventListener('pointermove', e => { mx = e.clientX / W; my = e.clientY / H; });
    const bandY = (x, y0, amp, k, o, ph) => { const u = x / W, env = .55 + .45 * Math.sin(u * Math.PI * 1.4 + ph * .6); return y0 + amp * env * Math.sin(x * k + o + ph) + amp * .18 * Math.sin(x * k * 2.7 - o * 2 - ph * 1.3); };
    const draw = now => {
      const t = (now - t0) / 1000, ph = t * .35 + (mx - .5) * .8;
      c.setTransform(D, 0, 0, D, 0, 0); c.clearRect(0, 0, W, H); c.lineWidth = .8;
      const y0 = H * (.78 + (my - .5) * .04), amp = Math.min(70, H * .07), k = 6.283 / Math.max(500, W * .55), N = 7;
      const grow = Math.min(1, t / 1.6), xMax = W * (1 - Math.pow(1 - grow, 3));
      for (let i = 0; i < N; i++) { const o = i / N * 6.283; c.strokeStyle = `rgba(255,255,255,${.07 + .05 * (i % 2)})`; c.beginPath(); for (let x = 0; x <= xMax; x += 6) { const y = bandY(x, y0, amp, k, o, ph); x ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); }
      /* 外摆线花饰 */
      const R = Math.min(W, H) * .34, cx = W * .84, cy = H * .3, a = R * .78, b = R * .22, d = R * .3; c.strokeStyle = 'rgba(255,255,255,.06)'; c.beginPath();
      for (let i = 0, M = 1100; i <= M * grow; i++) { const tt = i / M * 6.283 * 11; const x = cx + (a + b) * Math.cos(tt + ph * .2) - d * Math.cos((a + b) / b * tt + ph), y = cy + (a + b) * Math.sin(tt + ph * .2) - d * Math.sin((a + b) / b * tt + ph); i ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke();
      /* 金色电流：1.3 秒起沿第一束跑过 */
      const ct = (t - 1.3) / 1.4;
      if (ct > 0 && ct < 1.2) {
        const head = W * (ct < .5 ? 4 * ct * ct * ct : 1 - Math.pow(-2 * ct + 2, 3) / 2) * 1.1, tail = head - W * .22;
        const g = c.createLinearGradient(tail, 0, head, 0); g.addColorStop(0, 'rgba(230,199,131,0)'); g.addColorStop(.8, 'rgba(230,199,131,.85)'); g.addColorStop(1, 'rgba(255,248,230,1)');
        c.strokeStyle = g; c.lineWidth = 1.8; c.shadowColor = 'rgba(255,220,150,.9)'; c.shadowBlur = 10; c.beginPath();
        for (let x = Math.max(0, tail); x <= Math.min(W, head); x += 4) { const y = bandY(x, y0, amp, k, 0, ph); x === Math.max(0, tail) ? c.moveTo(x, y) : c.lineTo(x, y); } c.stroke(); c.shadowBlur = 0;
      }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);

    /* 推起幕布；红色印章飞进导航栏 */
    let gone = false;
    const lift = () => {
      if (gone) return; gone = true; try { sessionStorage.setItem('ui_lid8', '1'); } catch (e) {}
      const target = $('.brand-mark'), tr = target?.getBoundingClientRect();
      if (tr && tr.width) {
        const s0 = 64, fly = document.createElement('div'); fly.className = 'fly8'; fly.textContent = 'SW';
        const mk = lid.querySelector('.lid8-mark'), mr = mk.getBoundingClientRect(), x0 = mr.left, y0 = mr.top; mk.style.visibility = 'hidden';
        Object.assign(fly.style, { width: s0 + 'px', height: s0 + 'px', fontSize: '28px', transform: `translate(${x0}px,${y0}px)` });
        document.body.append(fly); fly.getBoundingClientRect();
        fly.style.transition = 'transform 1.15s cubic-bezier(.76,0,.24,1), background-color .6s ease .3s, color .6s ease .3s';
        fly.style.transform = `translate(${tr.left}px,${tr.top}px) scale(${tr.width / s0})`; fly.style.background = '#821C20'; fly.style.color = '#fff';
        fly.addEventListener('transitionend', () => fly.remove(), { once: true }); setTimeout(() => fly.remove(), 1600);
      }
      lid.classList.add('up');
      setTimeout(() => { window.__uiIntroPending = false; dispatchEvent(new Event('ui:intro-done')); }, 520);
      setTimeout(() => { cancelAnimationFrame(raf); lid.remove(); }, 1250);
      removeEventListener('wheel', lift); removeEventListener('keydown', onKey); removeEventListener('touchmove', lift);
    };
    const onKey = e => { if (!e.ctrlKey && !e.metaKey) lift(); };
    lid.addEventListener('click', lift);
    addEventListener('wheel', lift, { passive: true }); addEventListener('keydown', onKey); addEventListener('touchmove', lift, { passive: true });
    setTimeout(lift, 4200);
    return true;
  };
  if (!seen) play();
})();

/* ===== 第六稿交互层 2026-12-10：尽量少，只读不写业务数据 ===== */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement, calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const THEME_KEY = window.__UI_THEME_KEY__ || 'ui_dev_case_workbench_cloud_theme_v1';

  /* 版面：最近开庭移到右栏最上，时间归时间，待办归待办 */
  const hearCard = $('#recentHearings')?.closest('.card'), calStack = $('.calendar-stack');
  if (hearCard && calStack) calStack.prepend(hearCard);
  const fragCard = $('.fragments-card'), taskStack = $('.dashboard-grid>.stack:last-child'); if (fragCard && taskStack) taskStack.append(fragCard);

  /* 打开页面时浮现一次 */
  [$('.page-head'), $('#alertBar'), $('#kpiGrid'), ...$$('.dashboard-grid>.stack:last-child .card'), ...$$('.calendar-stack .card')].forEach((el, i) => el && el.style.setProperty('--i', Math.min(i, 6)));
  if (!calm) { root.classList.add('boot'); if (window.__uiIntroPending) addEventListener('ui:intro-done', () => setTimeout(() => root.classList.remove('boot'), 1600), { once: true }); else setTimeout(() => root.classList.remove('boot'), 1400); }

  const topbar = $('.topbar'), onScroll = () => topbar.classList.toggle('is-scrolled', scrollY > 8); addEventListener('scroll', onScroll, { passive: true }); onScroll();
  const more = $('.mobile-tools'); if (more) document.addEventListener('click', e => { if (more.open && (!more.contains(e.target) || e.target.closest('.mobile-tool-list button'))) more.open = false; });

  /* 主题：一道幕布自下而上推过 */
  addEventListener('click', e => {
    const btn = e.target.closest?.('[data-action="toggle-theme"]'); if (!btn || calm || !document.startViewTransition) return;
    e.stopPropagation(); e.preventDefault();
    document.startViewTransition(() => { const dark = root.dataset.theme !== 'dark'; root.dataset.theme = dark ? 'dark' : 'light'; try { localStorage.setItem(THEME_KEY, dark ? 'dark' : 'light'); } catch (err) {} })
      .ready.then(() => root.animate({ clipPath: ['inset(100% 0 0 0)', 'inset(0 0 0 0)'] }, { duration: 1000, easing: 'cubic-bezier(.76,0,.24,1)', pseudoElement: '::view-transition-new(root)' }));
    const menu = btn.closest('details'); if (menu) menu.open = false;
  }, true);

  /* 指标：标出为零和需要警惕的数字 */
  const kpis = () => $$('#kpiGrid .kpi').forEach(k => { const n = Number($('.value', k).textContent) || 0; k.classList.toggle('is-zero', n === 0); });

  /* 最近开庭：三天内标红 */
  const soon = () => $$('#recentHearings .hearing-item').forEach(h => { const t = $('.countdown', h)?.textContent.trim() || '', n = t === '今天' ? 0 : parseInt(t, 10); h.classList.toggle('soon', Number.isFinite(n) && n <= 3); });

  /* 一句话说清今天 */
  const brief = document.createElement('p'); brief.className = 'ui-brief'; $('#todayText').after(brief);
  const updateBrief = () => {
    const n = Number($('#navTodayCount').textContent) || 0, cd = $('#recentHearings .hearing-item .countdown')?.textContent.trim();
    const html = (n ? `今天有 <b>${n}</b> 件事` : '今天没有安排') + (cd === '今天' ? '，今天有开庭。' : cd ? `，最近的开庭在 <b>${parseInt(cd, 10)}</b> 天后。` : '，近期没有开庭。');
    if (brief.innerHTML !== html) brief.innerHTML = html;
  };

  /* 列表变动时条目平滑移位，让人看清东西去了哪里 */
  const KEYED = '[data-task-id],[data-fragment-id],tr[data-case-id]'; let snap = null;
  const keyOf = el => el.dataset.taskId ? 't' + el.dataset.taskId + '@' + (el.parentElement?.id || '') : el.dataset.fragmentId ? 'f' + el.dataset.fragmentId : 'c' + el.dataset.caseId;
  const play = () => { if (!snap) return; const before = snap; snap = null; $$(KEYED).forEach(el => { const b = el.getBoundingClientRect(); if (!b.width || b.bottom < 0 || b.top > innerHeight) return; const a = before.get(keyOf(el)); if (a) { const dx = a.left - b.left, dy = a.top - b.top; if (Math.abs(dx) + Math.abs(dy) < 2) return; el.animate([{ transform: `translate(${dx}px,${dy}px)` }, { transform: 'none' }], { duration: 300, easing: 'cubic-bezier(.2,.7,.2,1)' }); } else if (before.size) el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 220 }); }); };
  const take = () => { if (calm) return; snap = new Map(); $$(KEYED).forEach(el => { const r = el.getBoundingClientRect(); if (r.width) snap.set(keyOf(el), r); }); requestAnimationFrame(() => requestAnimationFrame(play)); };
  addEventListener('click', e => { if (e.target.closest?.('[data-action]')) take(); }, true);
  addEventListener('change', e => { if (e.target.closest?.('[data-action], select.control')) take(); }, true);
  addEventListener('submit', take, true);
  ['#caseSearch', '#globalSearch'].forEach(s => $(s)?.addEventListener('input', take, true));

  /* ---------- 水滴：点击处荡开涟漪 ---------- */
  const ink = () => getComputedStyle(root).getPropertyValue('--ink').trim() || '#171A19';
  const fx = (() => {
    if (true) return { drop() {} };
    const cv = document.createElement('canvas'); cv.id = 'fxWater'; cv.setAttribute('aria-hidden', 'true'); document.body.append(cv);
    const c = cv.getContext('2d'); let rings = [], raf = 0, D = 1;
    const size = () => { D = Math.min(devicePixelRatio || 1, 2); cv.width = innerWidth * D; cv.height = innerHeight * D; c.setTransform(D, 0, 0, D, 0, 0); }; size(); addEventListener('resize', size);
    const loop = now => { c.clearRect(0, 0, innerWidth, innerHeight); const col = ink(); c.strokeStyle = col; rings = rings.filter(r => { const k = (now - r.t) / r.d; if (k < 0) return true; if (k >= 1) return false; const e = 1 - Math.pow(1 - k, 3); c.globalAlpha = (1 - k) * r.a; c.lineWidth = 1.2 * (1 - k) + .4; c.beginPath(); c.ellipse(r.x, r.y, r.R * e, r.R * e * r.ky, 0, 0, 6.283); c.stroke(); return true; }); c.globalAlpha = 1; raf = rings.length ? requestAnimationFrame(loop) : 0; };
    return { drop(x, y, R = 44, n = 2, ky = 1) { const t = performance.now(); for (let i = 0; i < n; i++) rings.push({ x, y, R: R * (1 - i * .28), t: t + i * 130, d: 750 + i * 120, a: .5 - i * .12, ky }); if (!raf) raf = requestAnimationFrame(loop); } };
  })();
  addEventListener('pointerdown', e => {
    const el = e.target.closest?.('.btn,.nav-btn,.cal-day:not(.blank),.task-check,.kpi,tr[data-case-id],.detail-tab'); if (!el) return;
    fx.drop(e.clientX, e.clientY, el.matches('.task-check') ? 30 : el.matches('tr,.kpi') ? 60 : 42, el.matches('.task-check,.cal-day') ? 3 : 2);
  }, { passive: true });

  /* ---------- 水面：指标带上方的线，会被鼠标拨动，慢慢归于平静 ---------- */
  const surface = (() => {
    const host = null; if (calm || !host) { root.classList.add('no-water'); return { poke() {} }; }
    const cv = document.createElement('canvas'); cv.id = 'waterLine'; cv.setAttribute('aria-hidden', 'true');
    const c = cv.getContext('2d'), H = 60, STEP = 7; let W = 0, N = 0, y = [], v = [], raf = 0, D = 1;
    const mount = () => { if (cv.parentElement !== host) host.append(cv); };
    const size = () => { mount(); W = host.clientWidth; D = Math.min(devicePixelRatio || 1, 2); cv.width = W * D; cv.height = H * D; c.setTransform(D, 0, 0, D, 0, 0); N = Math.max(8, Math.round(W / STEP)); y = new Array(N + 1).fill(0); v = new Array(N + 1).fill(0); draw(); };
    const draw = () => { c.clearRect(0, 0, W, H); c.strokeStyle = getComputedStyle(root).getPropertyValue('--rule').trim() || ink(); c.lineWidth = 1; c.beginPath(); c.moveTo(0, H / 2 + y[0]); for (let i = 1; i <= N; i++) { const x0 = (i - 1) / N * W, x1 = i / N * W, xm = (x0 + x1) / 2; c.quadraticCurveTo(x0, H / 2 + y[i - 1], xm, H / 2 + (y[i - 1] + y[i]) / 2); } c.lineTo(W, H / 2 + y[N]); c.stroke(); };
    const step = () => {
      let energy = 0;
      for (let s = 0; s < 2; s++) { for (let i = 1; i < N; i++) { const a = .28 * (y[i - 1] + y[i + 1] - 2 * y[i]) - .012 * y[i]; v[i] = (v[i] + a) * .985; } for (let i = 1; i < N; i++) { y[i] += v[i]; energy += Math.abs(y[i]) + Math.abs(v[i]); } }
      draw(); if (energy / N > .02) raf = requestAnimationFrame(step); else { y.fill(0); v.fill(0); draw(); raf = 0; }
    };
    const poke = (x, force, width = 5) => { if (!N) return; const idx = Math.round(x / W * N); for (let i = -width * 2; i <= width * 2; i++) { const j = idx + i; if (j > 0 && j < N) v[j] += force * Math.exp(-(i * i) / (width * width)); } if (!raf) raf = requestAnimationFrame(step); };
    size(); addEventListener('resize', size);
    new MutationObserver(mount).observe(host, { childList: true });
    let ly = null, lt = 0;
    addEventListener('pointermove', e => { const r = cv.getBoundingClientRect(), cy = r.top + H / 2, now = performance.now(); if (e.clientX < r.left || e.clientX > r.right) { ly = null; return; }
      if (ly !== null && (ly - cy) * (e.clientY - cy) <= 0 && now - lt < 200) { const vy = (e.clientY - ly) / Math.max(8, now - lt); poke(e.clientX - r.left, Math.max(-3.2, Math.min(3.2, vy * 4.5)), 6); fx.drop(e.clientX, cy, 26, 2, .32); }
      ly = e.clientY; lt = now; }, { passive: true });
    return { poke(xRatio, f) { poke(W * xRatio, f, 7); const r = cv.getBoundingClientRect(); fx.drop(r.left + W * xRatio, r.top + H / 2, 34, 3, .32); } };
  })();

  /* ---------- 侧栏的墨滴 ---------- */
  const sidebar = $('.sidebar'), dropEl = document.createElement('span'); dropEl.className = 'nav-drop';  let dropTop = -1;
  const moveDrop = () => { const a = $('.nav-btn.active', sidebar); if (!a) return; const top = a.offsetTop + a.offsetHeight / 2; dropEl.style.transform = `translateY(${top}px)`; if (dropTop >= 0 && top !== dropTop && !calm) { dropEl.classList.remove('fall'); void dropEl.offsetWidth; dropEl.classList.add('fall'); } dropTop = top; };
  new MutationObserver(moveDrop).observe(sidebar, { attributes: true, attributeFilter: ['class'], subtree: true }); addEventListener('resize', moveDrop); moveDrop();

  /* ---------- 勾选：只给刚点的那一条播放墨滴 ---------- */
  let justId = null;
  addEventListener('click', e => { const cb = e.target.closest?.('.task-check'); if (cb) { justId = cb.dataset.id; setTimeout(() => justId = null, 400); } }, true);
  const markJust = () => { if (!justId || calm) return; $$(`.task-item[data-task-id="${CSS.escape(justId)}"]`).forEach(el => el.classList.add('just')); };
  ['#firstPriorityTasks', '#todayTasks'].forEach(s => { const el = $(s); if (el) new MutationObserver(markJust).observe(el, { childList: true }); });

  /* ---------- 日历翻月：顺着方向流过去 ---------- */
  let calDir = '';
  addEventListener('click', e => { const a = e.target.closest?.('[data-action]')?.dataset.action; if (a === 'next-month' || a === 'this-month') calDir = 'flow-next'; else if (a === 'prev-month') calDir = 'flow-prev'; }, true);
  let monthLabel = $('#calendarMonth').textContent;
  new MutationObserver(() => { const now = $('#calendarMonth').textContent; if (now === monthLabel) return; monthLabel = now; if (calm || !calDir) return; const g = $('#calendarGrid'); g.classList.remove('flow-next', 'flow-prev'); void g.offsetWidth; g.classList.add(calDir); calDir = ''; }).observe($('#calendarMonth'), { childList: true, characterData: true, subtree: true });

  /* ---------- 入场：行依次落定，随后一滴水落在水面上 ---------- */
  ['#firstPriorityTasks', '#todayTasks', '#recentHearings', '#selectedEvents', '#fragmentList', '#kpiGrid'].forEach(s => $$(s + '>*').forEach((el, i) => { el.style.setProperty('--r', i); const v = el.querySelector?.('.value'); if (v) v.style.setProperty('--r', i); }));
  

  /* 指标变化时，水面轻轻动一下；数字流动到新值 */
  const lastKpi = new Map();
  const flowKpis = () => $$('#kpiGrid .kpi').forEach((k, idx) => {
    const el = $('.value', k), key = k.dataset.filter, to = Number(el.textContent) || 0, has = lastKpi.has(key), from = has ? lastKpi.get(key) : to; lastKpi.set(key, to);
    if (calm || from === to) return; surface.poke((idx + .12) / 5, to > from ? 2.2 : -2.2);
    const t0 = performance.now(), dur = 800; el.textContent = from;
    (function stepN(t) { const p = Math.min(1, Math.max(0, (t - t0) / dur)); el.textContent = Math.round(from + (to - from) * (1 - Math.pow(1 - p, 4))); if (p < 1) requestAnimationFrame(stepN); })(t0);
  });

  const sync = () => { flowKpis(); kpis(); soon(); updateBrief(); };
  new MutationObserver(sync).observe($('#kpiGrid'), { childList: true });
  new MutationObserver(() => { soon(); updateBrief(); }).observe($('#recentHearings'), { childList: true });
  sync();
})();

/* ===== 第八稿 · 事项用字区分：庭 封 限 见 办（不只靠颜色），日历格子里同类合并计数 ===== */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const TYPES = [['c43d3d', 'hearing', '庭', '开庭'], ['a56e12', 'seal', '封', '续封'], ['94600d', 'seal', '封', '续封'], ['356fae', 'deadline', '限', '期限'], ['7658b8', 'meeting', '见', '会见'], ['287a56', 'task', '办', '待办'], ['8495aa', 'other', '事', '其他']];
  const ORDER = ['hearing', 'seal', 'deadline', 'meeting', 'task', 'other'];
  const typeOf = el => { const s = (el.getAttribute('style') || '').toLowerCase(); const t = TYPES.find(x => s.includes(x[0])); return t ? t[1] : 'other'; };
  const CH = { hearing: '庭', seal: '封', deadline: '限', meeting: '见', task: '办', other: '事' };
  const NM = { hearing: '开庭', seal: '续封', deadline: '期限', meeting: '会见', task: '待办', other: '其他' };
  window.__cal8 = { CH, NM };
  const grid = $('#calendarGrid'); if (!grid) return;
  const paint = () => {
    $$('.cal-day', grid).forEach(day => {
      const box = $('.cal-events', day); if (!box || box.dataset.cal8) return;
      const count = {}; $$('.cal-event-dot', box).forEach(d => { const t = typeOf(d); count[t] = (count[t] || 0) + 1; });
      box.dataset.cal8 = '1';
      const keys = ORDER.filter(k => count[k]);
      box.insertAdjacentHTML('beforeend', keys.slice(0, 3).map(k => `<b class="cal8 t-${k}" title="${NM[k]} ${count[k]} 件">${CH[k]}${count[k] > 1 ? `<sub>${count[k]}</sub>` : ''}</b>`).join('') + (keys.length > 3 ? `<b class="cal8 more">+${keys.slice(3).reduce((s, k) => s + count[k], 0)}</b>` : ''));
      const lbl = day.getAttribute('aria-label') || ''; if (keys.length) day.setAttribute('aria-label', lbl.replace(/，\d+项事项$/, '') + '，' + keys.map(k => `${NM[k]}${count[k]}件`).join('、'));
    });
  };
  new MutationObserver(paint).observe(grid, { childList: true });
  paint();
  /* 图例：同样用字 */
  const legend = $('.calendar-head .legend');
  if (legend) legend.innerHTML = ['hearing', 'seal', 'deadline', 'meeting', 'task'].map(k => `<span><b class="cal8 t-${k}" aria-hidden="true">${CH[k]}</b>${NM[k]}</span>`).join('');
})();

/* ===== 第八稿 · 三维时间河 =====
   一条扭索纹编成的绳沿时间轴伸向远处（近大远小）；绳粗 = 事情密度，扎堆处绳会鼓起、翻搅。
   地面是渐隐在雾里的坐标晶格；今天是深红原点。电流从原点出发，沿绳流向某个开庭或期限，再沿立柱爬上标签；
   走过的线由白金 → 琥珀 → 深红，再冷却回石墨灰。镜头缓慢摆动，跟随鼠标，随滚动俯仰。只读业务数据。 */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const root = document.documentElement, calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const isLite = () => calm || root.classList.contains('fx-lite');
  const STORE_KEY = window.__UI_STORE_KEY__ || 'ui_dev_case_workbench_cloud_local_cache_v1';
  const kpiGrid = $('#kpiGrid'); if (!kpiGrid) return;

  /* ---------- 结构 ---------- */
  const sec = document.createElement('section'); sec.className = 'ui-river'; sec.setAttribute('aria-labelledby', 'riverTitle');
  sec.innerHTML = '<div class="eyebrow8">TIME RIVER · 未来三十天</div><div class="river-head"><h2 id="riverTitle">时间河</h2><span class="hint">越近越粗，绳越鼓事越密；电流流向即将到来的节点。点任意一天看当天安排</span><span class="river-state" role="status"></span></div><div class="river-legend" aria-hidden="true"><span><b class="cal8 t-hearing">庭</b>开庭</span><span><b class="cal8 t-seal">封</b>续封</span><span><b class="cal8 t-deadline">限</b>期限</span><span><b class="cal8 t-meeting">见</b>会见</span><span><i class="leg-cross"></i>待办</span></div><div class="river-stage"><canvas aria-hidden="true"></canvas><div class="river-tip" hidden></div></div><div class="river-day" aria-live="polite"><div class="river-day-in"></div></div><p class="sr-only" id="riverSr"></p>';
  kpiGrid.before(sec);
  const stage = $('.river-stage', sec), cv = $('canvas', sec), tip = $('.river-tip', sec), stateEl = $('.river-state', sec), srEl = $('#riverSr', sec), dayBox = $('.river-day', sec), dayIn = $('.river-day-in', sec);
  const c = cv.getContext('2d');

  /* ---------- 数据 ---------- */
  const NAMES = { hearing: '开庭', seal: '续封／查封', deadline: '期限', task: '待办', meeting: '会见', other: '事项' };
  const WEIGHT = { hearing: 9, seal: 7, deadline: 6, meeting: 4, task: 3, other: 3 };
  const SPAN = 30, K = 4, LOGT = Math.log(1 + SPAN / K);
  const uOf = d => Math.log(1 + Math.max(0, d) / K) / LOGT;
  const dOf = u => K * (Math.exp(Math.max(0, Math.min(1, u)) * LOGT) - 1);
  const todayStr = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Shanghai' }).format(new Date());
  const diff = (a, b) => Math.round((Date.parse(b + 'T00:00:00Z') - Date.parse(a + 'T00:00:00Z')) / 864e5);
  const addDays = (s, n) => { const d = new Date(s + 'T00:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
  const WK = '日一二三四五六';
  const label = ds => { const d = new Date(ds + 'T00:00:00Z'); return `${d.getUTCMonth() + 1}月${d.getUTCDate()}日 周${WK[d.getUTCDay()]}`; };
  const esc = v => String(v).replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
  let items = [], overdue = [], T0 = todayStr(), demoBusy = false;
  const load = () => {
    let data = null; try { data = JSON.parse(localStorage.getItem(STORE_KEY) || 'null'); } catch (e) {}
    items = []; overdue = []; T0 = todayStr(); if (!data) return;
    const caseName = id => (data.cases || []).find(x => x.id === id)?.name || '';
    const push = (id, type, date, time, title, caseId) => { const n = diff(T0, date), it = { id, type: NAMES[type] ? type : 'other', date, time: time || '', title: String(title || ''), caseName: caseName(caseId), n }; if (n < 0) overdue.push(it); else if (n <= SPAN) items.push(it); };
    (data.events || []).forEach(e => !e.done && e.date && push(e.id, e.type, e.date, e.time, e.title, e.caseId));
    (data.tasks || []).forEach(t => !(t.done || t.status === 'completed') && t.dueDate && push(t.id, 'task', t.dueDate, '', t.title, t.caseId));
    if (demoBusy) [[1, 'hearing', '09:00', '开庭（演示）'], [1, 'deadline', '17:00', '上诉期届满（演示）'], [2, 'hearing', '14:30', '开庭（演示）'], [2, 'task', '', '庭前准备（演示）'], [3, 'seal', '09:00', '续封（演示）'], [3, 'deadline', '17:00', '举证期限（演示）'], [3, 'task', '', '会见（演示）']].forEach(([n, type, time, title], k) => items.push({ id: 'demo' + k, type, date: addDays(T0, n), time, title, caseName: '演示数据，不会保存', n }));
    items.sort((a, b) => a.n - b.n || WEIGHT[b.type] - WEIGHT[a.type]);
    items.forEach(it => { it.u = uOf(it.n); });
  };

  /* ---------- 颜色 ---------- */
  let C = {};
  const css = n => getComputedStyle(root).getPropertyValue(n).trim();
  const rgb = hex => { const h = hex.replace('#', ''); const n = parseInt(h.length === 3 ? [...h].map(x => x + x).join('') : h.slice(0, 6), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; };
  const mix = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
  let HEAT = [];
  const readColors = () => {
    C = { ink: css('--ink'), ink2: css('--ink-2'), muted: css('--muted'), line: css('--line'), bg: css('--bg'), accent: css('--accent'), gold: css('--gold'), amber: css('--amber'), hearing: css('--c-hearing'), seal: css('--c-seal'), deadline: css('--c-deadline'), task: css('--c-task'), meeting: css('--c-meeting'), other: css('--c-other'), fig: css('--fig') || 'Georgia,serif', serif: css('--serif') || 'serif', sans: getComputedStyle(document.body).fontFamily };
    const dark = root.dataset.theme === 'dark', g = rgb(C.ink), hot = [255, 246, 222], gold = rgb(C.gold), amb = rgb(C.amber), red = rgb(C.accent);
    /* 8 级热度：石墨灰 → 深红 → 琥珀 → 金 → 白金 */
    HEAT = [0, 1, 2, 3, 4, 5, 6, 7].map(i => { const t = i / 7; let col = t < .3 ? mix(g, red, t / .3) : t < .55 ? mix(red, amb, (t - .3) / .25) : t < .8 ? mix(amb, gold, (t - .55) / .25) : mix(gold, hot, (t - .8) / .2); const a = i === 0 ? (dark ? .38 : .34) : .5 + t * .5; return `rgba(${col[0]},${col[1]},${col[2]},${a})`; });
  };

  /* ---------- 三维：世界坐标与相机 ---------- */
  const L = 1000, SAMPLES = 220;
  let W = 0, H = 0, D = 1, F = 900;
  const cam = { yaw: -.36, pitch: .3, dist: 980, cx: 0, cy: 0, yaw0: -.36 };
  const baseYaw = () => W < 640 ? -.14 : -.36;
  let mxS = 0, myS = 0, mxT = 0, myT = 0, scrollP = 0;
  const xw = u => -L / 2 + u * L;
  const P = (x, y, z) => {
    const cy_ = Math.cos(cam.yaw), sy_ = Math.sin(cam.yaw), cp = Math.cos(cam.pitch), sp = Math.sin(cam.pitch);
    let X = x * cy_ + z * sy_, Z = -x * sy_ + z * cy_;
    let Y = y * cp - Z * sp; Z = y * sp + Z * cp;
    const s = F / (Z + cam.dist); return [cam.cx + X * s, cam.cy - Y * s, Z, s];
  };

  /* ---------- 绳的粗细：密度 + 指尖触碰 ---------- */
  let dens = new Float32Array(SAMPLES + 1), heatStatic = new Float32Array(SAMPLES + 1), trail = new Float32Array(SAMPLES + 1), pokes = [];
  const computeDensity = () => {
    dens.fill(0); heatStatic.fill(0);
    const add = (u, w, arr, sig) => { for (let i = 0; i <= SAMPLES; i++) { const du = (i / SAMPLES - u) / sig; if (du > -3 && du < 3) arr[i] += w * Math.exp(-du * du); } };
    items.forEach(it => { add(it.u, WEIGHT[it.type], dens, .035); if (it.type === 'hearing') add(it.u, .32, heatStatic, .03); });
    overdue.forEach(() => add(0, 4, dens, .03));
  };
  const radius = (i, t) => { let r = 9 + dens[i] * 2.3; for (const p of pokes) { const du = (i / SAMPLES - p.u) / .04, age = (t - p.t) / .9; if (age >= 0 && age < 3 && du > -3 && du < 3) r += p.s * Math.exp(-du * du) * Math.exp(-age); } return Math.min(70, r); };

  /* ---------- 电流 ---------- */
  let pulses = [], flashes = new Map(), nextPulse = 0;
  const eio = t => (t = Math.max(0, Math.min(1, t)), t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const spawn = t => {
    const pool = items.filter(it => it.type !== 'task'); if (!pool.length) return;
    let sum = 0; const ws = pool.map(it => (sum += WEIGHT[it.type] / (1 + it.n / 6)));
    const r = Math.random() * sum, it = pool[ws.findIndex(w => w >= r)] || pool[0];
    pulses.push({ it, t0: t, dur: .9 + it.u * 1.5, strand: Math.floor(Math.random() * 6), climbed: false });
  };

  /* ---------- 水势 ---------- */
  const updateState = () => {
    let m = 0; const u7 = uOf(7); for (let i = 0; i <= SAMPLES; i++) if (i / SAMPLES <= u7) m = Math.max(m, dens[i] + 2.2);
    const week = items.filter(i => i.n <= 7), hearings = week.filter(i => i.type === 'hearing').length;
    const level = m >= 19 ? 'storm' : m >= 9 ? 'rough' : 'calm';
    stateEl.className = 'river-state' + (level === 'calm' ? '' : ' ' + level);
    stateEl.innerHTML = `本周水势 <b>${level === 'storm' ? '风暴' : level === 'rough' ? '有浪' : '平稳'}</b>　${week.length} 件${hearings ? `，其中开庭 ${hearings} 场` : ''}${overdue.length ? `，另有 ${overdue.length} 件已超期` : ''}`;
    srEl.textContent = items.map(i => `${label(i.date)}${i.time ? ' ' + i.time : ''}，${NAMES[i.type]}：${i.title}`).join('；');
    return level;
  };
  let level = 'calm';

  /* ---------- 旗：开庭、续封、期限沿立柱升到标签层，避让成三层 ---------- */
  let flags = [];
  const layoutFlags = () => {
    flags = []; const rows = [-1e9, -1e9, -1e9]; c.font = `13.5px ${C.sans}`;
    items.filter(i => ['hearing', 'seal', 'deadline'].includes(i.type)).forEach(it => {
      const d = new Date(it.date + 'T00:00:00Z'), text = `${d.getUTCMonth() + 1}/${d.getUTCDate()} ${it.title.length > 7 ? it.title.slice(0, 7) + '…' : it.title}`;
      if (W < 640) { flags.push({ it, row: 0, text: '', mute: true }); return; }
      const r = [0, 1, 2].find(row => { const b = P(xw(it.u), 56 + row * 24, 0); return rows[row] < b[0] - 4; });
      if (r === undefined) { flags.push({ it, row: 0, text: '', mute: true }); return; }
      const b = P(xw(it.u), 56 + r * 24, 0), w = c.measureText(text).width + 22;
      if (b[0] + w > W - 4) { flags.push({ it, row: r, text: '', mute: true }); return; }
      rows[r] = b[0] + w; flags.push({ it, row: r, text });
    });
  };

  /* ---------- 绘制 ---------- */
  let hover = null, cursorU = null, reveal = 0, revealStart = null, lastFrame = 0, axisScreen = [], nodes = [];
  const draw = (t, dt) => {
    c.setTransform(D, 0, 0, D, 0, 0); c.clearRect(0, 0, W, H);
    const dark = root.dataset.theme === 'dark';
    mxS += (mxT - mxS) * .06; myS += (myT - myS) * .06;
    cam.yaw = cam.yaw0 + Math.sin(t * .11) * .045 + mxS * .1; cam.pitch = .24 + myS * .05 + scrollP * .1;
    const rv = reveal, uMax = eio(rv);

    /* 地面晶格：沿时间的纵线 + 沿纵深的横线，十字点阵，越远越淡 */
    const FY = -72, ZS = [-160, -120, -80, -40, 0, 40, 80, 120, 160], TICKS = W < 640 ? [0, 1, 2, 3, 7, 14, 30] : [0, 1, 2, 3, 4, 5, 6, 7, 10, 14, 21, 30];
    c.lineWidth = 1;
    ZS.forEach(z => { const a = P(xw(0), FY, z), b = P(xw(uMax), FY, z); const fog = Math.max(.04, .22 - Math.abs(z) / 1400 - (a[2] + 300) / 4000); c.strokeStyle = `rgba(${rgb(C.ink).join(',')},${fog * rv})`; c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); });
    TICKS.forEach(n => { const u = uOf(n); if (u > uMax + .001) return; const x = xw(u), a = P(x, FY, ZS[0]), b = P(x, FY, ZS[ZS.length - 1]); c.strokeStyle = `rgba(${rgb(C.ink).join(',')},${(n === 0 ? .35 : n === 7 ? .22 : .1) * rv})`; c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke();
      ZS.forEach(z => { const p = P(x, FY, z), s = 3 * p[3]; c.strokeStyle = `rgba(${rgb(C.ink).join(',')},${.25 * rv * Math.max(0, 1 - (p[2] + 400) / 1600)})`; c.beginPath(); c.moveTo(p[0] - s, p[1]); c.lineTo(p[0] + s, p[1]); c.moveTo(p[0], p[1] - s); c.lineTo(p[0], p[1] + s); c.stroke(); });
      const q = P(x, FY, ZS[ZS.length - 1] + 30), d = new Date(addDays(T0, n) + 'T00:00:00Z');
      c.textAlign = 'center'; c.fillStyle = n === 0 ? C.accent : C.muted; c.globalAlpha = rv; c.font = n === 0 ? `14px ${C.serif}` : `${Math.round(12 + q[3] * 2)}px ${C.fig}`;
      c.fillText(n === 0 ? '今天' : (d.getUTCDate() === 1 || n === 30 ? `${d.getUTCMonth() + 1}月${d.getUTCDate()}` : `${d.getUTCDate()}`), q[0], q[1] + 14); c.globalAlpha = 1;
    });

    /* 原点：深红立柱 */
    { const a = P(xw(0), FY, 0), b = P(xw(0), 96, 0); c.strokeStyle = C.accent; c.globalAlpha = .7 * rv; c.lineWidth = 1.2; c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); c.globalAlpha = 1;
      const o = P(xw(0), 0, 0); c.fillStyle = C.accent; c.beginPath(); c.arc(o[0], o[1], 4 * o[3] + 1.5, 0, 6.283); c.fill();
      c.strokeStyle = C.accent; c.globalAlpha = .35 + .25 * Math.sin(t * 2); c.beginPath(); c.arc(o[0], o[1], 10 + 4 * Math.sin(t * 2), 0, 6.283); c.stroke(); c.globalAlpha = 1; }

    /* 超期：落在原点之前的地面上 */
    overdue.forEach((it, k) => { const p = P(xw(0) - 50 - (k % 3) * 18, FY, 20 + Math.floor(k / 3) * 30), s = 4 * p[3] + 1.5; c.fillStyle = C.accent; c.globalAlpha = .55 + .3 * Math.sin(t * 1.5 + k); c.fillRect(p[0] - s, p[1] - s, s * 2, s * 2); c.globalAlpha = 1; nodes.push({ it, x: p[0], y: p[1], sunk: true }); });
    if (overdue.length && W >= 640) { const p = P(xw(0) - 70, FY, ZS[ZS.length - 1] + 30); c.fillStyle = C.accent; c.font = `13px ${C.sans}`; c.textAlign = 'center'; c.globalAlpha = rv; c.fillText('超期', p[0], p[1] + 14); c.globalAlpha = 1; }

    /* 电流推进与轨迹热度 */
    for (let i = 0; i <= SAMPLES; i++) trail[i] *= Math.exp(-dt / 1.5);
    const heads = [];
    pulses = pulses.filter(p => {
      const k = (t - p.t0) / p.dur, u = p.it.u * eio(k), i = Math.round(u * SAMPLES);
      for (let j = Math.max(0, i - 3); j <= i; j++) trail[j] = Math.max(trail[j], 1 - (i - j) * .08);
      heads.push({ u, strand: p.strand, storm: level === 'storm' });
      if (k >= 1 && !p.climbed) { p.climbed = true; flashes.set(p.it, t); }
      return k < 1.05;
    });

    /* 扭索纹绳：6 股螺旋，按热度分 8 级批量描线 */
    const ph = t * .55, kx = .027, STR = 6; axisScreen = [];
    const iMax = Math.floor(uMax * SAMPLES);
    for (let s = 0; s < STR; s++) {
      const o = s / STR * 6.283, paths = HEAT.map(() => new Path2D()); let prev = null, prevL = -1;
      for (let i = 0; i <= iMax; i++) {
        const u = i / SAMPLES, x = xw(u), r = radius(i, t), ang = x * kx + o + ph, wob = r * .18 * Math.sin(x * kx * 2.7 - o * 2 - ph * 1.3);
        const chop = r > 30 ? (r - 30) * .35 * Math.sin(x * .19 + t * 5 + s) : 0;
        const p = P(x, r * Math.sin(ang) + wob + chop, r * .85 * Math.cos(ang));
        if (s === 0) axisScreen.push([P(x, 0, 0), u]);
        const h = Math.min(1, trail[i] + heatStatic[i]); const lvl = h < .04 ? 0 : Math.min(7, 1 + Math.floor(h * 7));
        if (prev) { const path = paths[lvl]; if (prevL !== lvl) path.moveTo(prev[0], prev[1]); path.lineTo(p[0], p[1]); }
        prev = p; prevL = lvl;
      }
      paths.forEach((path, lvl) => { c.strokeStyle = HEAT[lvl]; c.lineWidth = lvl ? 1.15 + lvl * .12 : .8; if (dark && lvl > 3) { c.shadowColor = HEAT[lvl]; c.shadowBlur = 8; } c.stroke(path); c.shadowBlur = 0; });
    }
    /* 电流头：一颗白金色的亮点 */
    heads.forEach(hd => { const i = Math.round(hd.u * SAMPLES), x = xw(hd.u), r = radius(i, t), ang = x * kx + hd.strand / STR * 6.283 + ph; const p = P(x, r * Math.sin(ang), r * .85 * Math.cos(ang)); c.fillStyle = hd.storm ? C.accent : '#FFF6DE'; c.shadowColor = hd.storm ? C.accent : C.gold; c.shadowBlur = 14; c.beginPath(); c.arc(p[0], p[1], 2.6, 0, 6.283); c.fill(); c.shadowBlur = 0; });

    /* 节点、立柱与标签 */
    nodes = nodes.filter(n => n.sunk);
    const byDay = new Map();
    items.forEach(it => {
      if (it.u > uMax + .001) return;
      const k = byDay.get(it.n) || 0; byDay.set(it.n, k + 1);
      const p = P(xw(it.u), k * 26, 0), col = C[it.type] || C.other, on = hover && hover.it === it, s = (it.type === 'hearing' ? 5 : it.type === 'task' ? 3.4 : 4.2) * (.75 + p[3] * .45) * (on ? 1.35 : 1);
      if (it.type === 'task') { c.strokeStyle = col; c.lineWidth = 1.8; c.lineCap = 'round'; c.beginPath(); c.moveTo(p[0] - s, p[1]); c.lineTo(p[0] + s, p[1]); c.moveTo(p[0], p[1] - s); c.lineTo(p[0], p[1] + s); c.stroke(); }
      else {
        const bs = Math.max(18, Math.min(26, 15 + p[3] * 9)) * (on ? 1.12 : 1), ch = (window.__cal8?.CH || {})[it.type] || '事';
        const rr = bs * .32, x0 = p[0] - bs / 2, y0 = p[1] - bs / 2; c.beginPath(); c.roundRect ? c.roundRect(x0, y0, bs, bs, rr) : c.rect(x0, y0, bs, bs);
        if (it.type === 'hearing') { c.fillStyle = col; c.fill(); } else { c.fillStyle = C.bg; c.fill(); c.globalAlpha = .15; c.fillStyle = col; c.fill(); c.globalAlpha = 1; }
        c.fillStyle = it.type === 'hearing' ? '#fff' : col; c.font = `${Math.round(bs * .64)}px ${C.serif}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(ch, p[0], p[1] + 1); c.textBaseline = 'alphabetic';
      }
      const ft = flashes.get(it); if (ft !== undefined) { const a = (t - ft) / .9; if (a < 1) { c.strokeStyle = C.gold; c.globalAlpha = 1 - a; c.lineWidth = 1.5; c.beginPath(); c.arc(p[0], p[1], 6 + a * 22, 0, 6.283); c.stroke(); c.globalAlpha = 1; } else flashes.delete(it); }
      if (on) { c.strokeStyle = col; c.lineWidth = 1; c.beginPath(); c.arc(p[0], p[1], s + 7, 0, 6.283); c.stroke(); }
      nodes.push({ it, x: p[0], y: p[1] });
    });
    flags.forEach(f => {
      if (f.it.u > uMax + .001) return;
      const top = 56 + f.row * 24, x = xw(f.it.u), a = P(x, 8, 0), b = P(x, top, 0), col = C[f.it.type] || C.ink;
      const ft = flashes.get(f.it), lit = ft !== undefined ? Math.max(0, 1 - (t - ft) / 1.4) : 0, climb = ft !== undefined ? eio((t - ft) / .5) : 1;
      c.strokeStyle = col; c.globalAlpha = .4 + lit * .6; c.lineWidth = 1 + lit; c.lineCap = 'round'; c.setLineDash(lit ? [] : [.5, 4]); c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(a[0] + (b[0] - a[0]) * climb, a[1] + (b[1] - a[1]) * climb); c.stroke(); c.setLineDash([]);
      if (!f.mute) { c.beginPath(); c.moveTo(b[0], b[1]); c.lineTo(b[0] + 10, b[1]); c.stroke(); } c.globalAlpha = 1;
      if (f.mute) return;
      c.textAlign = 'left'; c.font = `13.5px ${C.sans}`; c.fillStyle = lit > .05 ? C.accent : (hover && hover.it === f.it ? C.ink : C.ink2); c.fillText(f.text, b[0] + 14, b[1] + 4);
    });

    /* 指针所在的那一天：一条从地面到绳的细线 */
    if (cursorU !== null && !hover) {
      const n = Math.round(dOf(cursorU)), u = uOf(n), x = xw(u), a = P(x, FY, 0), b = P(x, 60, 0), cnt = items.filter(i => i.n === n).length;
      c.strokeStyle = C.ink; c.globalAlpha = .4; c.lineWidth = 1; c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); c.globalAlpha = 1;
      const txt = `${label(addDays(T0, n))}${cnt ? ` · ${cnt} 件` : ''}`; c.font = `13px ${C.sans}`; const w = c.measureText(txt).width + 16, bx = Math.max(2, Math.min(W - w - 2, a[0] - w / 2)), by = Math.min(H - 26, a[1] + 8);
      c.fillStyle = C.ink; c.beginPath(); c.roundRect ? c.roundRect(bx, by, w, 24, 12) : c.rect(bx, by, w, 24); c.fill(); c.fillStyle = C.bg; c.textAlign = 'left'; c.fillText(txt, bx + 8, by + 16.5);
    }
  };

  /* ---------- 尺寸、循环、可见性 ---------- */
  const size = () => {
    W = stage.clientWidth; H = stage.clientHeight; if (!W) return; D = Math.min(devicePixelRatio || 1, 2);
    cv.width = W * D; cv.height = H * D; cam.dist = 1050;
    /* 自动取景：把晶格、绳和标签的外框投影出来，缩放并居中到画布里 */
    cam.yaw = baseYaw(); cam.pitch = .24; F = 1; cam.cx = 0; cam.cy = 0;
    let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
    const pts = []; [0, 1].forEach(u => [-160, 160, 190].forEach(z => pts.push([xw(u), -72, z]))); [0, .5, 1].forEach(u => pts.push([xw(u), 56 + 2 * 24 + 10, 0], [xw(u), 40, 0])); pts.push([xw(0) - 90, -72, 190]);
    pts.forEach(q => { const p = P(q[0], q[1], q[2]); x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); });
    F = Math.min(W * .94 / (x1 - x0), H * .9 / (y1 - y0)); cam.cx = W / 2 - F * (x0 + x1) / 2 + W * .02; cam.cy = H / 2 - F * (y0 + y1) / 2;
    readColors(); computeDensity(); layoutFlags(); level = updateState(); cam.yaw0 = baseYaw();
  };
  let raf = 0, visible = true;
  const active = () => visible && !document.hidden && $('#dashboardView')?.classList.contains('active');
  const frame = now => {
    raf = 0; if (!active()) return;
    const t = now / 1000, dt = lastFrame ? Math.min(.1, t - lastFrame) : .033;
    if (now - lastFrame * 1000 >= 31) {
      if (revealStart !== null) reveal = Math.min(1, (t - revealStart) / 2.2);
      if (!isLite() && reveal >= 1 && t >= nextPulse) { spawn(t); nextPulse = t + (level === 'storm' ? .8 : level === 'rough' ? 1.5 : 2.4) * (.7 + Math.random() * .6); }
      pokes = pokes.filter(p => t - p.t < 2.7); nodes = []; draw(t, dt); lastFrame = t;
    }
    if (!isLite() || reveal < 1) raf = requestAnimationFrame(frame);
  };
  const kick = () => { if (isLite()) { reveal = 1; nodes = []; draw(performance.now() / 1000, .03); return; } if (!raf && active()) raf = requestAnimationFrame(frame); };
  window.__river8kick = kick;
  new ResizeObserver(() => { load(); size(); kick(); }).observe(stage);
  if ('IntersectionObserver' in window) new IntersectionObserver(es => { visible = es[0].isIntersecting; if (visible && revealStart === null && !window.__uiIntroPending) revealStart = performance.now() / 1000; kick(); }, { threshold: .15 }).observe(stage);
  addEventListener('ui:intro-done', () => { if (revealStart === null) revealStart = performance.now() / 1000 + .35; kick(); });
  document.addEventListener('visibilitychange', kick);
  new MutationObserver(kick).observe($('#dashboardView'), { attributes: true, attributeFilter: ['class'] });
  new MutationObserver(() => { readColors(); kick(); }).observe(root, { attributes: true, attributeFilter: ['data-theme', 'class'] });
  new MutationObserver(() => { load(); size(); kick(); }).observe(kpiGrid, { childList: true });
  addEventListener('scroll', () => { const r = stage.getBoundingClientRect(); scrollP = Math.max(-1, Math.min(1, (r.top + r.height / 2 - innerHeight / 2) / innerHeight)); }, { passive: true });

  /* ---------- 交互 ---------- */
  let lastPX = null, lastPT = 0;
  stage.addEventListener('pointermove', e => {
    const r = stage.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top, now = performance.now() / 1000;
    mxT = (x / W - .5) * 2; myT = (y / H - .5) * 2;
    let best = null, bd = 18; nodes.forEach(p => { const d = Math.hypot(p.x - x, p.y - y); if (d < bd) { bd = d; best = p; } });
    hover = best;
    let nu = null, nd = 1e9; axisScreen.forEach(([p, u]) => { const d = Math.abs(p[0] - x); if (d < nd) { nd = d; nu = u; } }); cursorU = nu;
    if (!isLite() && lastPX !== null && nu !== null) { const sp = Math.abs(x - lastPX) / Math.max(.008, now - lastPT) / 1000; if (sp > .25) { pokes.push({ u: nu, s: Math.min(22, sp * 14), t: now }); if (pokes.length > 24) pokes.shift(); } }
    lastPX = x; lastPT = now;
    if (best) {
      const it = best.it, head = (it.title && it.title !== NAMES[it.type] ? it.title : it.caseName || it.title);
      tip.hidden = false; tip.style.left = Math.max(120, Math.min(W - 120, best.x)) + 'px'; tip.style.top = best.y + 'px';
      tip.innerHTML = `<b>${NAMES[it.type]} · ${esc(head)}</b><span>${label(it.date)}${it.time ? ' ' + it.time : ''}${it.caseName ? ' · ' + esc(it.caseName) : ''}</span><em>${it.n < 0 ? `已超期 ${-it.n} 天` : it.n === 0 ? '今天' : `${it.n} 天后`}，点击查看这一天</em>`;
    } else tip.hidden = true;
    stage.style.cursor = best ? 'pointer' : 'crosshair';
    if (isLite()) { nodes = []; draw(now, .03); }
  });
  stage.addEventListener('pointerleave', () => { hover = null; cursorU = null; lastPX = null; mxT = 0; myT = 0; tip.hidden = true; if (isLite()) { nodes = []; draw(performance.now() / 1000, .03); } });

  const selectDay = ds => {
    let tries = 0;
    const go = () => {
      const el = $(`#calendarGrid [data-date="${ds}"]`);
      if (el) { el.click(); const card = $('.daily-agenda-card'); if (card) { card.classList.remove('is-flash'); void card.offsetWidth; card.classList.add('is-flash'); } return; }
      if (tries++ > 3) return;
      const m = ($('#calendarMonth').textContent.match(/(\d+)\D+(\d+)/) || []).slice(1).map(Number), cur = m[0] * 12 + m[1], tgt = Number(ds.slice(0, 4)) * 12 + Number(ds.slice(5, 7));
      if (!m.length || cur === tgt) return; $(`[data-action="${tgt > cur ? 'next-month' : 'prev-month'}"]`)?.click(); go();
    };
    go();
  };
  let openDay = '';
  const closeDay = () => { openDay = ''; dayBox.classList.remove('open'); };
  const showDay = ds => {
    if (openDay === ds) { closeDay(); return; } openDay = ds;
    const list = items.filter(i => i.date === ds).sort((a, b) => (a.time || '99').localeCompare(b.time || '99')), n = diff(T0, ds);
    dayIn.innerHTML = `<div class="rd-head"><b>${label(ds)}</b><span>${n === 0 ? '今天' : n + ' 天后'} · ${list.length ? list.length + ' 件' : '没有安排'}</span><button type="button" class="rd-open">在日程中打开</button><button type="button" class="rd-close">收起</button></div>` +
      (list.length ? '<ul>' + list.map(i => `<li><b class="cal8 t-${i.type}" aria-hidden="true">${(window.__cal8?.CH || {})[i.type] || '事'}</b><em>${i.time || '全天'}</em><b>${esc(i.title)}</b><span>${NAMES[i.type]}${i.caseName ? ' · ' + esc(i.caseName) : ''}</span></li>`).join('') + '</ul>' : '<p>这一天没有安排。可以在日程里添加事项。</p>');
    dayBox.classList.add('open');
    $('.rd-close', dayIn).onclick = closeDay;
    $('.rd-open', dayIn).onclick = () => { selectDay(ds); $('.daily-agenda-card')?.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' }); };
    selectDay(ds);
  };
  stage.addEventListener('click', () => {
    const now = performance.now() / 1000;
    if (hover) { if (hover.sunk) $('#alertBar button')?.click(); else { showDay(hover.it.date); if (!isLite() && hover.it.type !== 'task') pulses.push({ it: hover.it, t0: now, dur: .5 + hover.it.u * .8, strand: 0, climbed: false }); } }
    else if (cursorU !== null) showDay(addDays(T0, Math.round(dOf(cursorU))));
    if (!isLite() && cursorU !== null) pokes.push({ u: cursorU, s: 26, t: now });
  });

  if (location.protocol === 'file:') {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'river-demo'; b.textContent = '预览：模拟忙碌的一周';
    b.onclick = () => { demoBusy = !demoBusy; b.textContent = demoBusy ? '恢复示例数据' : '预览：模拟忙碌的一周'; load(); size(); nextPulse = 0; kick(); };
    $('.river-head', sec).append(b);
  }
  if (!window.__uiIntroPending) revealStart = performance.now() / 1000 + .2;
  load(); size(); kick();
})();

/* ===== 第八稿 · 幕布与电流：区块进场、标题逐字升起、完成时电流跑过、主按钮磁吸、滚动进度、动效开关 ===== */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement, calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const isLite = () => calm || root.classList.contains('fx-lite');

  /* 页面标题上方的英文小标 */
  const head = $('#dashboardView .page-head > div');
  if (head && !$('.eyebrow8', head)) { const e = document.createElement('div'); e.className = 'eyebrow8'; e.textContent = 'WORKBENCH · 隆安 LONG AN'; head.prepend(e); }
  const caseHead = $('#casesView .page-head > div');
  if (caseHead && !$('.eyebrow8', caseHead)) { const e = document.createElement('div'); e.className = 'eyebrow8'; e.textContent = 'CASES · 案件记录'; caseHead.prepend(e); }

  /* 标题拆字：只拆标题自身的第一段文字，不动里面的计数 */
  const split = h => {
    const node = [...h.childNodes].find(n => n.nodeType === 3 && n.textContent.trim()); if (!node) return;
    const txt = node.textContent.trim(), frag = document.createElement('span'); frag.setAttribute('aria-label', txt);
    frag.innerHTML = [...txt].map((ch, k) => `<span class="ch8" aria-hidden="true"><i style="--k:${k}">${ch}</i></span>`).join('');
    h.replaceChild(frag, node);
  };
  $$('.dashboard-grid .card-head h2, .ui-river .river-head h2').forEach(split);

  /* 区块进场：线从左画出、标题逐字升起、内容浮上来 */
  const targets = [...$$('.dashboard-grid .card'), $('.ui-river')].filter(Boolean);
  const arm = () => {
    if (isLite()) { targets.forEach(t => t.classList.add('in')); return; }
    root.classList.add('reveal-armed');
    const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), { rootMargin: '0px 0px -10% 0px' });
    targets.forEach(t => io.observe(t));
  };
  if (window.__uiIntroPending) { targets.forEach(t => t.classList.remove('in')); root.classList.add('reveal-armed'); addEventListener('ui:intro-done', arm, { once: true }); } else arm();

  /* 完成一件事：一道电流沿这一行的底线跑过 */
  let justId = null;
  addEventListener('click', e => { const cb = e.target.closest?.('.task-check'); if (cb && cb.checked) { justId = cb.dataset.id; setTimeout(() => justId = null, 500); } }, true);
  const runCurrent = () => {
    if (!justId || isLite()) return;
    $$(`.task-item[data-task-id="${CSS.escape(justId)}"]`).forEach(row => { if ($('.current8', row)) return; const s = document.createElement('span'); s.className = 'current8'; row.append(s); s.addEventListener('animationend', () => s.remove()); });
  };
  ['#firstPriorityTasks', '#todayTasks'].forEach(s => { const el = $(s); if (el) new MutationObserver(runCurrent).observe(el, { childList: true }); });

  /* 主按钮磁吸 */
  if (matchMedia('(hover:hover) and (pointer:fine)').matches) {
    let cur = null;
    addEventListener('pointermove', e => {
      if (isLite()) return;
      const b = e.target.closest?.('.btn.primary');
      if (cur && cur !== b) { cur.style.transform = ''; cur = null; }
      if (!b) return; cur = b; b.classList.add('magnet');
      const r = b.getBoundingClientRect(), dx = (e.clientX - r.left - r.width / 2) / r.width, dy = (e.clientY - r.top - r.height / 2) / r.height;
      b.style.transform = `translate(${dx * 8}px,${dy * 6}px)`;
    }, { passive: true });
  }

  /* 滚动进度：导航栏底部一条隆安红细线 */
  const tb = $('.topbar');
  const onScroll = () => { const max = document.documentElement.scrollHeight - innerHeight; tb.style.setProperty('--sp', max > 0 ? (scrollY / max).toFixed(4) : 0); };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* 动效开关：完整 / 精简，重播片头；掉帧时自动切到精简 */
  const bar = document.createElement('div'); bar.className = 'fx8'; bar.innerHTML = '<button type="button" data-fx="mode"></button><button type="button" data-fx="intro">重播片头</button>'; document.body.append(bar);
  const paint = note => { $('[data-fx="mode"]', bar).textContent = '动效：' + (isLite() ? '精简' : '完整') + (note || ''); };
  const setLite = (v, note) => { root.classList.toggle('fx-lite', v); try { localStorage.setItem('ui_fx8', v ? 'lite' : 'full'); } catch (e) {} if (v) { targets.forEach(t => t.classList.add('in')); $$('.btn.primary').forEach(b => b.style.transform = ''); } paint(note); window.__river8kick?.(); };
  bar.addEventListener('click', e => { const b = e.target.closest('[data-fx]'); if (!b) return; if (b.dataset.fx === 'mode') setLite(!isLite()); else { try { sessionStorage.removeItem('ui_lid8'); } catch (err) {} window.__uiPlayIntro?.(true); } });
  paint();
  const watchFps = () => { if (isLite()) return; let n = 0, t0 = 0; const f = t => { if (!t0) t0 = t; n++; if (t - t0 < 2500) requestAnimationFrame(f); else if (n / 2.5 < 28 && !document.hidden) setLite(true, '（检测到掉帧，已自动切换）'); }; requestAnimationFrame(f); };
  if (window.__uiIntroPending) addEventListener('ui:intro-done', () => setTimeout(watchFps, 2600), { once: true }); else setTimeout(watchFps, 2600);
})();

/* ===== 业务收入：约定 · 已收 · 已开票三账核对 =====
   预览版：财务记录单独存放（STORE_KEY + '_finance_v1'），只读案件数据。正式版需并入工作台数据模型并随云端同步。 */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement, calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const isLite = () => calm || root.classList.contains('fx-lite');
  const STORE_KEY = window.__UI_STORE_KEY__ || 'ui_dev_case_workbench_cloud_local_cache_v1';
  const FIN_KEY = STORE_KEY + '_finance_v1';
  const esc = v => String(v ?? '').replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
  const uid = () => 'fin_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  const today = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Shanghai' }).format(new Date());
  const yuan = n => (Math.round(n) || 0).toLocaleString('zh-CN');
  const wan = n => (n / 10000).toFixed(2);
  const wanAx = n => String(+(n / 10000).toFixed(2));
  const TYPE = { litigation: '诉讼', nonlitigation: '非诉', other: '其他' };

  /* ---------- 数据 ---------- */
  const readCases = () => { try { return (JSON.parse(localStorage.getItem(STORE_KEY) || 'null')?.cases) || []; } catch (e) { return []; } };
  const readFin = () => { try { const d = JSON.parse(localStorage.getItem(FIN_KEY) || 'null'); return d && Array.isArray(d.entries) ? d : { version: 1, entries: [] }; } catch (e) { return { version: 1, entries: [] }; } };
  const writeFin = d => { d.updatedAt = new Date().toISOString(); try { localStorage.setItem(FIN_KEY, JSON.stringify(d)); return true; } catch (e) { return false; } };

  /* 预览专用：给示例案件配一套收款与开票记录 */
  if (location.protocol === 'file:' && !localStorage.getItem(FIN_KEY) && readCases().some(c => c.id === 'p1')) {
    const Y = today().slice(0, 4), E = [];
    const r = (caseId, m, d, amount, extra = {}) => E.push({ id: uid(), kind: 'receipt', caseId, date: `${Y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`, amount, method: '银行转账', confirmed: true, note: '', ...extra });
    const iv = (caseId, m, d, amount, no, extra = {}) => E.push({ id: uid(), kind: 'invoice', caseId, date: `${Y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`, amount, no, invType: '增值税专用发票', note: '', ...extra });
    for (let m = 1; m <= 6; m++) { r('p5', m, 10, 8000); iv('p5', m, 8, 8000, `0${m}1088${m}${m}`); }
    iv('p5', 7, 8, 8000, '0711088');
    r('p7', 2, 26, 40000); iv('p7', 2, 27, 40000, '0227341');
    r('p4', 7, 15, 25000); iv('p4', 7, 16, 25000, '0716552'); r('p4', 11, 6, 25000); iv('p4', 11, 7, 25000, '1107553');
    r('p3', 9, 3, 18000, { method: '银行转账' }); iv('p3', 9, 4, 18000, '0904610', { invType: '增值税普通发票' });
    r('p1', 10, 15, 34000); iv('p1', 10, 16, 34000, '1016720');
    r('p2', 11, 20, 60000, { confirmed: false, note: '客户称已付，待财务确认到账' });
    writeFin({ version: 1, entries: E });
  }

  /* ---------- 计算 ---------- */
  const compute = year => {
    const cases = readCases(), fin = readFin(), byCase = new Map();
    cases.forEach(c => byCase.set(c.id, { c, fee: Number(c.fee) || 0, recv: 0, inv: 0, recvY: 0, invY: 0, unconfirmed: 0, entries: [], legacy: 0 }));
    fin.entries.forEach(e => { const row = byCase.get(e.caseId); if (!row) return; row.entries.push(e); const a = Number(e.amount) || 0, inY = e.date?.slice(0, 4) === String(year);
      if (e.kind === 'receipt') { row.recv += a; if (inY) row.recvY += a; if (!e.confirmed) row.unconfirmed += a; } else { row.inv += a; if (inY) row.invY += a; } });
    /* 原系统里只有"已收金额"、没有分笔记录的案件：计入总额，但没有日期，不进月度图 */
    byCase.forEach(row => { const p = Number(row.c.paid) || 0; if (!row.entries.some(e => e.kind === 'receipt') && p > 0) { row.legacy = p; row.recv += p; } });
    const rows = [...byCase.values()], months = Array.from({ length: 12 }, () => ({ recv: 0, inv: 0 }));
    fin.entries.forEach(e => { if (e.date?.slice(0, 4) !== String(year) || !byCase.has(e.caseId)) return; const m = Number(e.date.slice(5, 7)) - 1; months[m][e.kind === 'receipt' ? 'recv' : 'inv'] += Number(e.amount) || 0; });
    const issues = [];
    rows.forEach(row => {
      const { c } = row, name = c.name;
      if (row.recv > row.inv + .5) issues.push({ row, kind: 'need-invoice', label: '收款未开票', amount: row.recv - row.inv, hint: '客户可能来要发票', act: 'invoice' });
      if (row.inv > row.recv + .5) issues.push({ row, kind: 'need-collect', label: '开票未回款', amount: row.inv - row.recv, hint: '已开票，款还没到', act: 'receipt' });
      if (row.fee > 0 && row.recv > row.fee + .5) issues.push({ row, kind: 'over', label: '收款超过约定', amount: row.recv - row.fee, hint: '核对是否有补充约定或代收款', act: null });
      if (c.status === 'archived' && row.fee > row.recv + .5) issues.push({ row, kind: 'closed-balance', label: '已结案仍有余款', amount: row.fee - row.recv, hint: '确认是否减免或继续催收', act: 'receipt' });
      if (row.unconfirmed > 0) issues.push({ row, kind: 'unconfirmed', label: '到账待确认', amount: row.unconfirmed, hint: '与所里财务核对到账', act: 'confirm' });
      if (row.legacy > 0) issues.push({ row, kind: 'legacy', label: '已收款缺少明细', amount: row.legacy, hint: '补登收款日期，才能计入月度统计', act: 'receipt' });
    });
    const active = rows.filter(r => r.c.status !== 'archived');
    return {
      rows, months, issues, legacyCount: rows.filter(r => r.legacy > 0).length,
      recvY: rows.reduce((s, r) => s + r.recvY, 0), invY: rows.reduce((s, r) => s + r.invY, 0),
      receivable: active.reduce((s, r) => s + Math.max(0, r.fee - r.recv), 0),
      toInvoice: rows.reduce((s, r) => s + Math.max(0, r.recv - r.inv), 0),
      toCollect: rows.reduce((s, r) => s + Math.max(0, r.inv - r.recv), 0),
      feeTotal: active.reduce((s, r) => s + r.fee, 0)
    };
  };

  /* ---------- 侧栏入口与视图 ---------- */
  const sideAfter = $('.sidebar [data-case-filter="archived"]');
  if (!sideAfter) return;
  sideAfter.insertAdjacentHTML('afterend', '<hr class="nav-sep"><div class="nav-group-title">财务</div><button class="nav-btn" data-view="finance">业务收入<span class="count" id="navFinCount" title="需要核对的事项">0</span></button>');
  const view = document.createElement('section'); view.className = 'view'; view.id = 'financeView'; view.setAttribute('aria-labelledby', 'finTitle');
  $('#casesView').after(view);
  let year = Number(today().slice(0, 4)), showArchived = false, openCase = null;

  /* ---------- 渲染 ---------- */
  const render = (animate) => {
    const d = compute(year), maxM = Math.max(1, ...d.months.map(m => Math.max(m.recv, m.inv)));
    const nice = (() => { const p = Math.pow(10, Math.floor(Math.log10(maxM))), n = maxM / p; return (n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10) * p; })();
    let cum = 0; const cumArr = d.months.map(m => (cum += m.recv)), cumMax = Math.max(1, cum);
    const nowM = String(year) === today().slice(0, 4) ? Number(today().slice(5, 7)) : 12;
    const W = Math.round(Math.min(1100, Math.max(340, (view.clientWidth || $('.main')?.clientWidth || 1000)))), H = W < 600 ? 220 : 260, PL = W < 600 ? 34 : 46, PR = W < 600 ? 30 : 54, PT = 16, PB = 32, cw = (W - PL - PR) / 12, bw = Math.min(26, cw * .3);
    const yv = v => PT + (H - PT - PB) * (1 - v / nice), yc = v => PT + (H - PT - PB) * (1 - v / cumMax);
    const cumPts = cumArr.slice(0, nowM).map((v, i) => `${(PL + cw * i + cw / 2).toFixed(1)},${yc(v).toFixed(1)}`).join(' ');
    const svg = `<svg class="fin-chart" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" role="img" aria-label="${year} 年每月收款与开票">
      ${[0, .25, .5, .75, 1].map(f => `<line x1="${PL}" x2="${W - PR}" y1="${yv(nice * f)}" y2="${yv(nice * f)}" class="g"/><text x="${PL - 8}" y="${yv(nice * f) + 4}" class="ax" text-anchor="end">${wanAx(nice * f)}</text>`).join('')}
      <text x="${W - PR + 8}" y="${PT + 4}" class="ax cum">${wanAx(cumMax)}</text>
      ${d.months.map((m, i) => { const x = PL + cw * i + cw / 2; return `<g class="mo${i + 1 > nowM ? ' future' : ''}" data-m="${i}" style="--k:${i}">
        <rect class="hit" x="${PL + cw * i + 2}" y="${PT - 6}" width="${cw - 4}" height="${H - PT - PB + 30}" rx="14"/>
        <rect class="b recv" x="${x - bw - 2}" y="${yv(m.recv)}" width="${bw}" height="${Math.max(0, H - PB - yv(m.recv))}" rx="${Math.min(6, bw / 2)}"/>
        <rect class="b inv" x="${x + 2}" y="${yv(m.inv)}" width="${bw}" height="${Math.max(0, H - PB - yv(m.inv))}" rx="${Math.min(6, bw / 2)}"/>
        <text x="${x}" y="${H - 10}" class="mx" text-anchor="middle">${W < 600 ? i + 1 : (i + 1) + '月'}</text></g>`; }).join('')}
      ${nowM > 1 ? `<polyline class="cumline" points="${cumPts}" pathLength="1"/>` : ''}
    </svg>`;
    const issueRank = { 'need-collect': 0, 'closed-balance': 1, 'need-invoice': 2, 'unconfirmed': 3, 'over': 4, 'legacy': 5 };
    const issues = d.issues.sort((a, b) => issueRank[a.kind] - issueRank[b.kind] || b.amount - a.amount);
    const rows = d.rows.filter(r => showArchived || r.c.status !== 'archived').sort((a, b) => (b.fee - b.recv) - (a.fee - a.recv) || b.fee - a.fee);
    const pct = r => r.fee > 0 ? Math.min(100, r.recv / r.fee * 100) : (r.recv > 0 ? 100 : 0);
    const flag = r => { const f = []; if (r.inv > r.recv + .5) f.push('<span class="fin-flag warn">开票未回款</span>'); if (r.recv > r.inv + .5) f.push('<span class="fin-flag">待开票</span>'); if (r.unconfirmed) f.push('<span class="fin-flag">到账待确认</span>'); if (!f.length && r.fee > 0 && r.recv >= r.fee - .5 && r.inv >= r.recv - .5) f.push('<span class="fin-flag ok">已结清</span>'); return f.join(''); };
    view.innerHTML = `
      <div class="page-head"><div><h1 id="finTitle">业务收入</h1><p>约定、已收、已开票三账核对。金额单位：元，图表与汇总以万元显示。</p></div>
        <div class="page-actions"><div class="fin-year"><button class="btn icon-only small" data-fin="prev-year" aria-label="上一年">‹</button><b>${year}</b><button class="btn icon-only small" data-fin="next-year" aria-label="下一年">›</button></div>
        <button class="btn" data-fin="export">导出明细</button><button class="btn" data-fin="new-invoice">登记开票</button><button class="btn primary" data-fin="new-receipt">登记收款</button></div></div>
      <div class="fin-sum">
        <div><span>${year} 年已收</span><b data-n="${d.recvY}">${wan(d.recvY)}</b><em>万元</em></div>
        <div><span>${year} 年已开票</span><b data-n="${d.invY}">${wan(d.invY)}</b><em>万元</em></div>
        <div><span>应收余额</span><b data-n="${d.receivable}">${wan(d.receivable)}</b><em>万元 · 在办案件约定 ${wan(d.feeTotal)} 万</em></div>
        <div class="${d.toCollect ? 'hot' : ''}"><span>开票未回款</span><b data-n="${d.toCollect}">${wan(d.toCollect)}</b><em>万元</em></div>
        <div class="${d.toInvoice ? 'warn' : ''}"><span>收款待开票</span><b data-n="${d.toInvoice}">${wan(d.toInvoice)}</b><em>万元</em></div>
      </div>
      <section class="fin-block fin-trend"><div class="card-head"><h2>每月走势</h2><span class="hint"><i class="lg recv"></i>收款　<i class="lg inv"></i>开票　<i class="lg cum"></i>累计收款（右轴）</span></div>
        <div class="fin-chart-wrap">${svg}<div class="fin-tip" hidden></div></div>
        ${d.legacyCount ? `<p class="fin-note">${d.legacyCount} 个案件的已收款没有分笔记录和日期，已计入应收余额，但没有进入月度图。在下方"需要核对"中补登即可。</p>` : ''}</section>
      <section class="fin-block"><div class="card-head"><h2>需要核对</h2><span class="hint">${issues.length ? issues.length + ' 项，按紧急程度排序' : '三账一致，没有需要处理的事项'}</span></div>
        ${issues.length ? `<ul class="fin-issues">${issues.map(it => `<li class="k-${it.kind}"><span class="fin-flag ${it.kind === 'need-collect' || it.kind === 'closed-balance' ? 'warn' : ''}">${it.label}</span><div class="fi-main"><b>${esc(it.row.c.name)}</b><small>${it.hint}</small></div><strong>${yuan(it.amount)}</strong>${it.act === 'invoice' ? `<button class="btn small" data-fin="new-invoice" data-case="${esc(it.row.c.id)}" data-amount="${Math.round(it.amount)}">登记开票</button>` : it.act === 'receipt' ? `<button class="btn small" data-fin="new-receipt" data-case="${esc(it.row.c.id)}" data-amount="${Math.round(it.amount)}">登记收款</button>` : it.act === 'confirm' ? `<button class="btn small" data-fin="open-case" data-case="${esc(it.row.c.id)}">去确认</button>` : '<span></span>'}</li>`).join('')}</ul>` : '<p class="empty">没有需要核对的事项。</p>'}</section>
      <section class="fin-block"><div class="card-head"><h2>逐案台账</h2><span class="hint">按未收余额排序，点一行展开收款与开票记录</span><label class="fin-arch"><input type="checkbox" data-fin="archived" ${showArchived ? 'checked' : ''}> 含已归档</label></div>
        <div class="fin-table" role="table">
          <div class="ft-row ft-head" role="row"><span>案件／项目</span><span>约定律师费</span><span>已收</span><span>已开票</span><span>未收余额</span><span>状态</span></div>
          ${rows.map(r => `<div class="ft-row${openCase === r.c.id ? ' open' : ''}" role="row" tabindex="0" data-fin-row="${esc(r.c.id)}">
            <span class="ft-name"><b>${esc(r.c.name)}</b><small>${TYPE[r.c.type] || '其他'}${r.c.status === 'archived' ? ' · 已归档' : ''}</small></span>
            <span class="num">${r.fee ? yuan(r.fee) : '<i>未约定</i>'}</span>
            <span class="num">${yuan(r.recv)}<i class="bar"><i style="width:${pct(r).toFixed(1)}%"></i></i></span>
            <span class="num">${yuan(r.inv)}</span>
            <span class="num ${r.fee - r.recv > .5 ? 'due' : ''}">${r.fee ? yuan(Math.max(0, r.fee - r.recv)) : '—'}</span>
            <span class="ft-flags">${flag(r)}</span></div>
            ${openCase === r.c.id ? `<div class="ft-detail">${r.entries.length || r.legacy ? `<ul>${r.legacy ? `<li><em>无日期</em><span class="fin-flag">已收（原系统金额）</span><b>${yuan(r.legacy)}</b><small>原系统只记录了已收总额，建议补登分笔</small><span></span></li>` : ''}${r.entries.sort((a, b) => b.date.localeCompare(a.date)).map(e => `<li><em>${e.date}</em><span class="fin-flag ${e.kind === 'invoice' ? 'inv' : ''}">${e.kind === 'receipt' ? '收款' : '开票'}</span><b>${yuan(e.amount)}</b><small>${e.kind === 'receipt' ? `${esc(e.method || '')}${e.confirmed ? ' · 已入所账户' : ' · <span class="due">到账待确认</span>'}` : `${esc(e.invType || '')}${e.no ? ' · No.' + esc(e.no) : ''}`}${e.note ? ' · ' + esc(e.note) : ''}</small><span class="ft-acts">${e.kind === 'receipt' && !e.confirmed ? `<button class="btn small" data-fin="confirm" data-id="${e.id}">确认到账</button>` : ''}<button class="btn small" data-fin="edit" data-id="${e.id}">编辑</button><button class="btn small danger" data-fin="del" data-id="${e.id}">删除</button></span></li>`).join('')}</ul>` : '<p class="empty">还没有收款或开票记录。</p>'}
              <div class="ft-detail-acts"><button class="btn small" data-fin="new-receipt" data-case="${esc(r.c.id)}">登记收款</button><button class="btn small" data-fin="new-invoice" data-case="${esc(r.c.id)}">登记开票</button></div></div>` : ''}`).join('')}
        </div></section>
      <p class="fin-foot">预览版的财务记录单独保存在本机浏览器，不会影响案件数据；合入正式版时将并入工作台并随云端同步。</p>`;
    $('#navFinCount').textContent = issues.length;
    if (animate && !isLite()) {
      view.classList.remove('fin-in'); void view.offsetWidth; view.classList.add('fin-in');
      $$('.fin-sum b', view).forEach(b => { const to = Number(b.dataset.n) || 0, t0 = performance.now(), dur = 1100; (function step(t) { const p = Math.min(1, Math.max(0, (t - t0) / dur)), e = 1 - Math.pow(1 - p, 4); b.textContent = wan(to * e); if (p < 1) requestAnimationFrame(step); })(t0); });
    } else view.classList.add('fin-in', 'fin-static');
    bindChart(d);
  };

  /* ---------- 图表悬停 ---------- */
  const bindChart = d => {
    const wrap = $('.fin-chart-wrap', view), tip = $('.fin-tip', view); if (!wrap) return;
    $$('g.mo', wrap).forEach(g => {
      g.addEventListener('pointerenter', () => { const i = Number(g.dataset.m), m = d.months[i], r = g.querySelector('.hit').getBoundingClientRect(), wr = wrap.getBoundingClientRect();
        let cum = 0; for (let k = 0; k <= i; k++) cum += d.months[k].recv;
        tip.hidden = false; tip.style.left = (r.left - wr.left + r.width / 2) + 'px'; tip.style.top = '8px';
        tip.innerHTML = `<b>${year} 年 ${i + 1} 月</b><span>收款 <em>${yuan(m.recv)}</em></span><span>开票 <em>${yuan(m.inv)}</em></span><span>累计收款 <em>${yuan(cum)}</em></span>`; g.classList.add('on'); });
      g.addEventListener('pointerleave', () => { tip.hidden = true; g.classList.remove('on'); });
    });
  };

  /* ---------- 登记 / 编辑 ---------- */
  const dlg = document.createElement('dialog'); dlg.id = 'fin8dlg'; document.body.append(dlg);
  const openForm = (kind, opts = {}) => {
    const cases = readCases(), e = opts.entry || {}, isR = kind === 'receipt';
    dlg.innerHTML = `<form method="dialog" class="fin-form"><div class="modal-head"><h2>${opts.entry ? '编辑' : '登记'}${isR ? '收款' : '开票'}</h2><button type="button" class="btn icon-only" data-close aria-label="关闭">×</button></div>
      <div class="modal-body"><div class="form-grid">
        <div class="field full"><label class="required" for="ff-case">案件／项目</label><select id="ff-case" required>${cases.map(c => `<option value="${esc(c.id)}" ${c.id === (e.caseId || opts.caseId) ? 'selected' : ''}>${esc(c.name)}${c.status === 'archived' ? '（已归档）' : ''}</option>`).join('')}</select></div>
        <div class="field"><label class="required" for="ff-date">${isR ? '收款日期' : '开票日期'}</label><input id="ff-date" type="date" required value="${esc(e.date || today())}"></div>
        <div class="field"><label class="required" for="ff-amount">金额（元）</label><input id="ff-amount" type="number" min="0.01" step="0.01" required inputmode="decimal" value="${esc(e.amount ?? opts.amount ?? '')}"></div>
        ${isR ? `<div class="field"><label for="ff-method">收款方式</label><select id="ff-method">${['银行转账', '支票', '现金', '其他'].map(m => `<option ${m === (e.method || '银行转账') ? 'selected' : ''}>${m}</option>`).join('')}</select></div>
        <div class="field"><label>到账确认</label><label class="ff-check"><input id="ff-confirmed" type="checkbox" ${e.confirmed !== false ? 'checked' : ''}> 已与所里财务确认入账</label></div>`
        : `<div class="field"><label for="ff-type">发票类型</label><select id="ff-type">${['增值税专用发票', '增值税普通发票', '电子发票'].map(m => `<option ${m === (e.invType || '增值税专用发票') ? 'selected' : ''}>${m}</option>`).join('')}</select></div>
        <div class="field"><label for="ff-no">发票号码</label><input id="ff-no" value="${esc(e.no || '')}" autocomplete="off"></div>`}
        <div class="field full"><label for="ff-note">备注</label><input id="ff-note" value="${esc(e.note || '')}" placeholder="${isR ? '如：第二期律师费' : '如：开票抬头、对应付款期次'}"></div>
      </div><p class="fin-err" role="alert" hidden></p></div>
      <div class="modal-foot"><button type="button" class="btn" data-close>取消</button><button type="submit" class="btn primary">保存${isR ? '收款' : '开票'}</button></div></form>`;
    dlg.showModal(); setTimeout(() => $('#ff-amount', dlg)?.focus(), 60);
    $$('[data-close]', dlg).forEach(b => b.onclick = () => dlg.close());
    $('form', dlg).onsubmit = ev => {
      ev.preventDefault();
      const amount = Number($('#ff-amount', dlg).value), date = $('#ff-date', dlg).value, caseId = $('#ff-case', dlg).value, err = $('.fin-err', dlg);
      if (!caseId || !date || !(amount > 0)) { err.hidden = false; err.textContent = '请填写案件、日期和大于 0 的金额。'; return; }
      const fin = readFin(), rec = opts.entry ? fin.entries.find(x => x.id === opts.entry.id) : { id: uid(), kind };
      Object.assign(rec, { caseId, date, amount, note: $('#ff-note', dlg).value.trim() },
        isR ? { method: $('#ff-method', dlg).value, confirmed: $('#ff-confirmed', dlg).checked } : { invType: $('#ff-type', dlg).value, no: $('#ff-no', dlg).value.trim() });
      if (!opts.entry) fin.entries.push(rec);
      if (!writeFin(fin)) { err.hidden = false; err.textContent = '保存失败：浏览器禁止了本地存储。'; return; }
      dlg.close(); openCase = caseId; render(false); toast(`${isR ? '收款' : '开票'}已保存：${yuan(amount)} 元`);
      const row = $(`[data-fin-row="${CSS.escape(caseId)}"]`, view); if (row && !isLite()) { row.classList.add('just-saved'); row.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
    };
  };
  const toast = msg => { const w = $('#toastWrap'); if (!w) return; const n = document.createElement('div'); n.className = 'toast'; n.textContent = msg; w.append(n); setTimeout(() => n.remove(), 2800); };

  /* ---------- 事件 ---------- */
  view.addEventListener('click', e => {
    const b = e.target.closest('[data-fin]');
    if (b) {
      e.stopPropagation(); const a = b.dataset.fin, fin = readFin(), entry = fin.entries.find(x => x.id === b.dataset.id);
      if (a === 'prev-year' || a === 'next-year') { year += a === 'prev-year' ? -1 : 1; render(true); }
      else if (a === 'new-receipt' || a === 'new-invoice') openForm(a === 'new-receipt' ? 'receipt' : 'invoice', { caseId: b.dataset.case || openCase, amount: b.dataset.amount });
      else if (a === 'edit' && entry) openForm(entry.kind, { entry });
      else if (a === 'del' && entry && confirm(`删除这笔${entry.kind === 'receipt' ? '收款' : '开票'}记录（${yuan(entry.amount)} 元，${entry.date}）？`)) { fin.entries = fin.entries.filter(x => x.id !== entry.id); writeFin(fin); render(false); toast('已删除'); }
      else if (a === 'confirm' && entry) { entry.confirmed = true; writeFin(fin); render(false); toast('已确认到账'); }
      else if (a === 'open-case') { openCase = b.dataset.case; render(false); $(`[data-fin-row="${CSS.escape(openCase)}"]`, view)?.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
      else if (a === 'export') exportCSV();
      return;
    }
    const row = e.target.closest('[data-fin-row]'); if (row) { openCase = openCase === row.dataset.finRow ? null : row.dataset.finRow; render(false); }
  });
  view.addEventListener('change', e => { if (e.target.matches('[data-fin="archived"]')) { showArchived = e.target.checked; render(false); } });
  view.addEventListener('keydown', e => { const row = e.target.closest('[data-fin-row]'); if (row && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); row.click(); } });
  const exportCSV = () => {
    const cases = new Map(readCases().map(c => [c.id, c])), fin = readFin(), q = v => `"${String(v ?? '').replace(/"/g, '""')}"`;
    const lines = [['日期', '类型', '案件／项目', '金额（元）', '方式／发票类型', '发票号码', '到账确认', '备注'].map(q).join(',')].concat(
      fin.entries.sort((a, b) => a.date.localeCompare(b.date)).map(e => [e.date, e.kind === 'receipt' ? '收款' : '开票', cases.get(e.caseId)?.name || '（案件已删除）', e.amount, e.kind === 'receipt' ? e.method : e.invType, e.no || '', e.kind === 'receipt' ? (e.confirmed ? '已确认' : '待确认') : '', e.note || ''].map(q).join(',')));
    const blob = new Blob(['﻿' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8' }), a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = `业务收入明细_${year}.csv`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };

  /* 进入页面时渲染；案件数据变化时刷新侧栏计数 */
  let wasActive = false;
  new MutationObserver(() => {
    const on = view.classList.contains('active'); if (on === wasActive) return; wasActive = on;
    if (on) { render(true); scrollTo(0, 0); }
  }).observe(view, { attributes: true, attributeFilter: ['class'] });
  const kpi = $('#kpiGrid'); if (kpi) new MutationObserver(() => { $('#navFinCount').textContent = compute(year).issues.length; if (view.classList.contains('active')) render(false); }).observe(kpi, { childList: true });
  $('#navFinCount').textContent = compute(year).issues.length;
})();

/* ===== 事项日历（第十一稿重做）：整月行程与待办。
   只读数据；点事项交给原系统的编辑窗口，添加时借用原系统的"添加日程 / 新增待办"。
   版面：没有格线；每一天是一块圆角；点某一天，当天的安排在旁边弹出来。 ===== */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement, calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const isLite = () => calm || root.classList.contains('fx-lite');
  const STORE_KEY = window.__UI_STORE_KEY__ || 'ui_dev_case_workbench_cloud_local_cache_v1';
  const esc = v => String(v ?? '').replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
  const pad = n => String(n).padStart(2, '0');
  const today = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Shanghai' }).format(new Date());
  const ic = n => `<svg class="icon" aria-hidden="true"><use href="#i-${n}"/></svg>`;
  const WK = '日一二三四五六', MONTHS = ['一', '二', '三', '四', '五', '六', '七', '八', '九', '十', '十一', '十二'];
  const CH = { hearing: '庭', seal: '封', deadline: '限', meeting: '见', task: '办', other: '事' };
  const NM = { hearing: '开庭', seal: '续封', deadline: '期限', meeting: '会见', task: '待办', other: '其他' };
  const ORDER = ['hearing', 'seal', 'deadline', 'meeting', 'task', 'other'];

  /* ---------- 数据 ---------- */
  const read = () => { try { return JSON.parse(localStorage.getItem(STORE_KEY) || 'null') || { cases: [], events: [], tasks: [] }; } catch (e) { return { cases: [], events: [], tasks: [] }; } };
  const collect = () => {
    const d = read(), caseName = id => (d.cases || []).find(c => c.id === id)?.name || '', map = new Map(), add = (date, it) => { if (!date) return; (map.get(date) || map.set(date, []).get(date)).push(it); };
    const nodes = t => { try { return globalThis.CaseSchedule ? globalThis.CaseSchedule.nodes(d, t) : (d.events || []).filter(e => e.type === t); } catch (e) { return (d.events || []).filter(x => x.type === t); } };
    ['hearing', 'seal'].forEach(t => nodes(t).forEach(e => add(e.date, { id: e.id, type: t, time: e.time || '', title: e.title || e.label || NM[t], caseName: e.caseName || caseName(e.caseId), done: !!e.done, action: e.fieldOnly ? '' : 'edit-event' })));
    (d.events || []).filter(e => !['hearing', 'seal'].includes(e.type)).forEach(e => add(e.date, { id: e.id, type: CH[e.type] ? e.type : 'other', time: e.time || '', title: e.title || '', caseName: caseName(e.caseId), done: !!e.done, action: 'edit-event' }));
    (d.tasks || []).forEach(t => add(t.dueDate, { id: t.id, type: 'task', time: '', title: t.title || '', caseName: caseName(t.caseId), done: !!(t.done || t.status === 'completed'), action: 'edit-task' }));
    map.forEach(list => list.sort((a, b) => (a.done ? 1 : 0) - (b.done ? 1 : 0) || (a.time ? 0 : 1) - (b.time ? 0 : 1) || a.time.localeCompare(b.time) || ORDER.indexOf(a.type) - ORDER.indexOf(b.type)));
    return map;
  };

  /* ---------- 侧栏入口与视图 ---------- */
  const dashBtn = $('.sidebar .nav-btn[data-view="dashboard"]'); if (!dashBtn) return;
  dashBtn.insertAdjacentHTML('afterend', `<button class="nav-btn" data-view="schedule">${ic('calendar')}事项日历<span class="count" id="navSchedCount" title="本月未完成事项">0</span></button>`);
  const view = document.createElement('section'); view.className = 'view'; view.id = 'scheduleView'; view.setAttribute('aria-labelledby', 'schedTitle');
  $('#dashboardView').after(view);
  const t0 = today(); let Y = Number(t0.slice(0, 4)), M = Number(t0.slice(5, 7)), sel = '', hidden = new Set(), dir = '', MAP = new Map();
  const ym = () => `${Y}-${pad(M)}`;
  const monthOpen = () => { const pre = today().slice(0, 7); let n = 0; collect().forEach((l, k) => { if (k.startsWith(pre)) n += l.filter(x => !x.done).length; }); return n; };
  const vis = list => (list || []).filter(it => !hidden.has(it.type));
  const dayLabel = s => { const d = new Date(s + 'T00:00:00Z'); return `${d.getUTCMonth() + 1}月${d.getUTCDate()}日 周${WK[d.getUTCDay()]}`; };
  const relLabel = s => { const n = Math.round((new Date(s + 'T00:00:00Z') - new Date(today() + 'T00:00:00Z')) / 864e5); return n === 0 ? '今天' : n === 1 ? '明天' : n === 2 ? '后天' : n === -1 ? '昨天' : n > 0 ? `${n} 天后` : `${-n} 天前`; };

  /* 一条事项。compact：月历格里的一行；否则是清单与当日面板里的完整一行 */
  const item = (it, s, compact) => {
    const T = today(), over = !it.done && s < T, tag = `<b class="cal8 t-${it.type}" aria-hidden="true">${CH[it.type]}</b>`;
    const main = it.type === 'hearing' || it.type === 'seal' ? (it.caseName || it.title) : it.title;
    const sub = it.type === 'hearing' || it.type === 'seal' ? (it.title !== NM[it.type] && it.title !== main ? it.title : NM[it.type]) : it.caseName;
    const attrs = it.action ? `data-action="${it.action}" data-id="${esc(it.id)}"` : 'disabled';
    const tip = esc(`${NM[it.type]}：${it.title}${it.caseName ? '（' + it.caseName + '）' : ''}${it.time ? ' ' + it.time : ''}`);
    if (compact) return `<button type="button" class="si${it.done ? ' done' : ''}${over ? ' over' : ''}" ${attrs} title="${tip}">${tag}<span>${it.time ? `<em>${it.time}</em>` : ''}${esc(main)}</span></button>`;
    return `<button type="button" class="sr${it.done ? ' done' : ''}${over ? ' over' : ''}" ${attrs} title="${tip}">${tag}<span class="sr-main"><b>${esc(main)}</b>${sub || it.time ? `<small>${it.time ? `<em>${it.time}</em>` : ''}${esc(sub || '')}</small>` : ''}</span>${over ? '<i class="sr-flag">超期</i>' : it.done ? '<i class="sr-flag ok">已完成</i>' : ''}</button>`;
  };

  /* ---------- 渲染 ---------- */
  const render = animate => {
    closePop(true);
    const map = MAP = collect(), T = today(), first = new Date(Date.UTC(Y, M - 1, 1)), lead = (first.getUTCDay() + 6) % 7, days = new Date(Date.UTC(Y, M, 0)).getUTCDate();
    const weeks = Math.ceil((lead + days) / 7), start = new Date(Date.UTC(Y, M - 1, 1 - lead));
    const ds = i => { const x = new Date(start); x.setUTCDate(start.getUTCDate() + i); return x.toISOString().slice(0, 10); };
    const inMonth = s => s.slice(0, 7) === ym();
    const all = []; for (let i = 1; i <= days; i++) { const s = `${ym()}-${pad(i)}`; (map.get(s) || []).forEach(it => all.push([s, it])); }
    const cnt = t => all.filter(([, it]) => it.type === t && !it.done).length;
    const shown = all.filter(([, it]) => !hidden.has(it.type)), open = all.filter(([, it]) => !it.done).length, done = all.length - open;
    let cells = '';
    for (let i = 0; i < weeks * 7; i++) {
      const k = i % 7, s = ds(i), list = vis(map.get(s)), n = Number(s.slice(8)), inm = inMonth(s);
      const cls = ['sd', inm ? '' : 'out', s === T ? 'today' : '', k >= 5 ? 'wkend' : '', s < T ? 'past' : '', list.length ? 'has' : ''].filter(Boolean).join(' ');
      const show = list.slice(0, 3), more = list.length - show.length;
      cells += `<div class="${cls}" role="gridcell" tabindex="${s === T || (!inMonth(T) && n === 1 && inm) ? 0 : -1}" data-sd="${s}" style="--c:${k};--w:${Math.floor(i / 7)}" aria-label="${dayLabel(s)}，${list.length ? list.length + ' 件事' : '没有安排'}">
        <div class="sd-h"><span class="sd-n">${n}</span>${n === 1 || i === 0 ? `<small>${Number(s.slice(5, 7))}月</small>` : ''}<button type="button" class="sd-add" data-sc-add="${s}" aria-label="在${dayLabel(s)}添加日程" title="添加日程">${ic('plus')}</button></div>
        <div class="sd-items">${show.map(it => item(it, s, true)).join('')}${more > 0 ? `<span class="sd-more" data-n="${more}">还有 ${more} 件</span>` : ''}</div></div>`;
    }
    const byDay = new Map(); shown.forEach(([s, it]) => (byDay.get(s) || byDay.set(s, []).get(s)).push(it));
    const agenda = [...byDay.entries()].map(([s, list]) => { const d = new Date(s + 'T00:00:00Z'); return `<li class="sa-day${s === T ? ' today' : ''}${s < T ? ' past' : ''}" data-sa="${s}"><button type="button" class="sa-date" data-sc-day="${s}" aria-label="${dayLabel(s)}"><b>${d.getUTCDate()}</b><span>周${WK[d.getUTCDay()]}</span></button><div class="sa-list">${s === T ? '<i class="sa-now">今天</i>' : ''}${list.map(it => item(it, s, false)).join('')}</div></li>`; }).join('');
    const thisMonth = inMonth(T);
    view.innerHTML = `
      <div class="page-head"><div><h1 id="schedTitle">事项日历</h1><p class="sc-sum">${open ? `${MONTHS[M - 1]}月还有 <b>${open}</b> 件事没做完` : `${MONTHS[M - 1]}月没有待处理的事`}${done ? `，已完成 ${done} 件` : ''}。</p></div>
        <div class="page-actions"><button class="btn" data-action="new-task">${ic('check-circle')}新增待办</button><button class="btn primary" data-sc-add="${thisMonth ? T : ym() + '-01'}">${ic('plus')}添加日程</button></div></div>
      <div class="sc-bar">
        <div class="sc-nav"><strong><i>${Y}</i> 年 <i>${M}</i> 月</strong><button class="btn icon-only" data-sc="prev" aria-label="上个月" title="上个月（←）">${ic('chevron-left')}</button><button class="btn icon-only" data-sc="next" aria-label="下个月" title="下个月（→）">${ic('chevron-right')}</button>${thisMonth ? '' : '<button class="btn small" data-sc="today" title="回到今天（T）">回到今天</button>'}</div>
        <div class="sc-filter" role="group" aria-label="按类型显示">${ORDER.slice(0, 5).map(t => `<button type="button" class="sc-chip${hidden.has(t) ? '' : ' on'}" data-sc-type="${t}" aria-pressed="${!hidden.has(t)}" title="${hidden.has(t) ? '显示' : '隐藏'}${NM[t]}"><b class="cal8 t-${t}" aria-hidden="true">${CH[t]}</b>${NM[t]}<i>${cnt(t)}</i></button>`).join('')}</div>
      </div>
      <div class="sc-layout">
        <div class="sc-cal"><div class="sc-head" role="row">${['一', '二', '三', '四', '五', '六', '日'].map((x, k) => `<span class="${k >= 5 ? 'wkend' : ''}">${x}</span>`).join('')}</div>
          <div class="sg${dir ? ' go-' + dir : ''}" role="grid" aria-label="${Y} 年 ${M} 月" style="--weeks:${weeks}">${cells}</div></div>
        <aside class="sc-agenda" aria-label="本月清单"><div class="sa-head"><h2>本月清单</h2><span>${shown.length} 件</span></div>${agenda ? `<ol class="sa">${agenda}</ol>` : '<p class="empty">这个月没有安排。点右上角"添加日程"记下第一件。</p>'}</aside>
      </div>
      <div class="sp" id="schedPop" role="dialog" aria-modal="false" aria-label="当天安排" hidden></div>`;
    $('#navSchedCount').textContent = monthOpen();
    if (animate && !isLite()) { view.classList.remove('sc-in'); void view.offsetWidth; view.classList.add('sc-in'); } else view.classList.remove('sc-in');
    dir = '';
    if (!animate) { const t = $('.sa-day.today', view) || $$('.sa-day', view).find(x => !x.classList.contains('past')); const box = $('.sa', view); if (t && box) box.scrollTop = Math.max(0, t.offsetTop - box.offsetTop - 8); }
  };

  /* ---------- 当日面板：贴着被点的那一天弹出来 ---------- */
  const pop = () => $('#schedPop', view);
  function closePop(silent) {
    const p = pop(); $$('.sd.sel', view).forEach(x => x.classList.remove('sel')); sel = '';
    if (!p || p.hidden) return; if (silent || isLite()) { p.hidden = true; p.classList.remove('open'); return; }
    p.classList.remove('open'); setTimeout(() => { if (!p.classList.contains('open')) p.hidden = true; }, 200);
  }
  const openPop = (s, focus) => {
    const p = pop(), cell = $(`.sd[data-sd="${s}"]`, view); if (!p || !cell) return;
    $$('.sd.sel', view).forEach(x => x.classList.remove('sel')); cell.classList.add('sel'); sel = s;
    const list = vis(MAP.get(s)), T = today();
    p.innerHTML = `<div class="sp-h"><div><b>${dayLabel(s)}</b><span>${relLabel(s)}${list.length ? ` · ${list.length} 件` : ''}</span></div><button type="button" class="btn icon-only small" data-sc="close" aria-label="关闭">${ic('x')}</button></div>
      <div class="sp-list">${list.length ? list.map(it => item(it, s, false)).join('') : `<p class="sp-empty">${s < T ? '这一天没有记录。' : '这一天还空着。'}</p>`}</div>
      <div class="sp-f"><button type="button" class="btn primary small" data-sc-add="${s}">${ic('plus')}添加日程</button><button type="button" class="btn small" data-sc-task="${s}">${ic('check-circle')}新增待办</button></div>`;
    p.hidden = false; p.classList.remove('open');
    const sheet = innerWidth <= 880; p.classList.toggle('sheet', sheet);
    if (!sheet) {
      const host = view.getBoundingClientRect(), c = cell.getBoundingClientRect(), pw = p.offsetWidth, ph = p.offsetHeight, gap = 10;
      const right = c.right + gap + pw <= Math.min(innerWidth - 12, host.right + 8), left = right ? c.right + gap : c.left - gap - pw;
      const top = Math.max(scrollY + 86 - (host.top + scrollY), Math.min(c.top - host.top - 6, (innerHeight - 16 - ph) - host.top));
      p.style.left = `${Math.max(0, left - host.left)}px`; p.style.top = `${top}px`;
      p.style.transformOrigin = `${right ? 'left' : 'right'} ${Math.max(20, Math.min(ph - 20, c.top - host.top - top + c.height / 2))}px`;
    } else { p.style.left = p.style.top = ''; p.style.transformOrigin = '50% 100%'; }
    void p.offsetWidth; p.classList.add('open');
    if (focus) p.querySelector('.sr:not([disabled]), [data-sc-add]')?.focus({ preventScroll: true });
    const a = $(`.sa-day[data-sa="${s}"]`, view), box = $('.sa', view);
    $$('.sa-day.sel', view).forEach(x => x.classList.remove('sel'));
    if (a && box) { a.classList.add('sel'); box.scrollTo({ top: Math.max(0, a.offsetTop - box.offsetTop - 8), behavior: isLite() ? 'auto' : 'smooth' }); }
  };
  /* 水滴：点在哪里，涟漪从哪里荡开 */
  const ripple = (cell, e) => {
    if (isLite()) return; const r = cell.getBoundingClientRect(), i = document.createElement('i'); i.className = 'sd-rip';
    i.style.left = `${(e.clientX || r.left + r.width / 2) - r.left}px`; i.style.top = `${(e.clientY || r.top + r.height / 2) - r.top}px`;
    cell.append(i); i.addEventListener('animationend', () => i.remove());
  };

  /* ---------- 借用原系统：选中某天（驱动原日历），再打开"添加日程" ---------- */
  const pickInApp = s => {
    let tries = 0;
    const go = () => { const el = $(`#calendarGrid [data-date="${s}"]`); if (el) { el.click(); return true; } if (tries++ > 14) return false;
      const m = ($('#calendarMonth').textContent.match(/(\d+)\D+(\d+)/) || []).slice(1).map(Number), cur = m[0] * 12 + m[1], tgt = Number(s.slice(0, 4)) * 12 + Number(s.slice(5, 7));
      if (!m.length || cur === tgt) return false; $(`[data-action="${tgt > cur ? 'next-month' : 'prev-month'}"]`)?.click(); return go(); };
    return go();
  };
  const go = n => { dir = n > 0 ? 'next' : 'prev'; M += n; if (M < 1) { M = 12; Y--; } if (M > 12) { M = 1; Y++; } render(false); };
  const goToday = () => { const T = today(); dir = T < ym() ? 'prev' : 'next'; Y = Number(T.slice(0, 4)); M = Number(T.slice(5, 7)); render(false); };

  view.addEventListener('click', e => {
    const add = e.target.closest('[data-sc-add]'); if (add) { e.stopPropagation(); const s = add.dataset.scAdd; closePop(true); pickInApp(s); $('[data-action="new-event"]')?.click(); return; }
    const tk = e.target.closest('[data-sc-task]'); if (tk) { e.stopPropagation(); const s = tk.dataset.scTask; closePop(true); $('[data-action="new-task"]')?.click(); setTimeout(() => { const f = $('#appDialog input[type="date"]'); if (f && !f.dataset.touched) { f.value = s; f.dispatchEvent(new Event('input', { bubbles: true })); f.dispatchEvent(new Event('change', { bubbles: true })); } }, 60); return; }
    const b = e.target.closest('[data-sc]'); if (b) { e.stopPropagation(); const k = b.dataset.sc; if (k === 'close') closePop(); else if (k === 'today') goToday(); else go(k === 'next' ? 1 : -1); return; }
    const chip = e.target.closest('[data-sc-type]'); if (chip) { e.stopPropagation(); const t = chip.dataset.scType; hidden.has(t) ? hidden.delete(t) : hidden.add(t); render(false); return; }
    const sa = e.target.closest('[data-sc-day]'); if (sa) { e.stopPropagation(); openPop(sa.dataset.scDay, true); return; }
    if (e.target.closest('.si,.sr')) return; /* 交给原系统打开编辑窗口 */
    const day = e.target.closest('.sd');
    if (day) { e.stopPropagation(); const s = day.dataset.sd; if (!s.startsWith(ym())) { go(s > ym() ? 1 : -1); requestAnimationFrame(() => openPop(s)); return; } if (sel === s) { closePop(); return; } ripple(day, e); openPop(s); return; }
    if (!e.target.closest('.sp')) closePop();
  });
  view.addEventListener('dblclick', e => { const day = e.target.closest('.sd'); if (day && !e.target.closest('.si,button')) { closePop(true); pickInApp(day.dataset.sd); $('[data-action="new-event"]')?.click(); } });
  /* 清单与月历互相指认 */
  view.addEventListener('pointerover', e => { const it = e.target.closest('.sa-day'); $$('.sd.link', view).forEach(x => x.classList.remove('link')); if (it) $(`.sd[data-sd="${it.dataset.sa}"]`, view)?.classList.add('link'); });
  view.addEventListener('pointerleave', () => $$('.sd.link', view).forEach(x => x.classList.remove('link')));
  view.addEventListener('keydown', e => { const day = e.target.closest?.('.sd'); if (day && e.target === day && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); openPop(day.dataset.sd, true); } });
  addEventListener('keydown', e => {
    if (!view.classList.contains('active') || e.ctrlKey || e.metaKey || e.altKey || document.querySelector('dialog[open]') || /input|textarea|select/i.test(document.activeElement?.tagName || '')) return;
    if (e.key === 'Escape' && sel) { e.preventDefault(); const s = sel; closePop(); $(`.sd[data-sd="${s}"]`, view)?.focus({ preventScroll: true }); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); } else if (e.key === 'ArrowRight') { e.preventDefault(); go(1); } else if (e.key === 't' || e.key === 'T') { e.preventDefault(); goToday(); }
  });
  addEventListener('resize', () => { if (sel) closePop(true); });

  /* 进入页面时渲染；数据变化时刷新 */
  let wasActive = false;
  new MutationObserver(() => { const on = view.classList.contains('active'); if (on === wasActive) return; wasActive = on; if (on) { render(true); scrollTo(0, 0); } }).observe(view, { attributes: true, attributeFilter: ['class'] });
  const kpi = $('#kpiGrid'); if (kpi) new MutationObserver(() => { if (view.classList.contains('active')) render(false); else $('#navSchedCount').textContent = monthOpen(); }).observe(kpi, { childList: true });
  $('#navSchedCount').textContent = monthOpen();
})();

/* ===== 第十一稿：图标、侧栏滑块、字体就绪 =====
   图标全部重画：24 格，1.6 线宽，圆头圆角，转角都带弧度。直接替换原页面的图标定义，原 HTML 不动。 */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const ICONS = {
    'scale': '<path d="M12 4.5v15M8.5 19.5h7M6 7.5h12"/><path d="M6 7.5 3.6 13a2.7 2.7 0 0 0 4.8 0L6 7.5ZM18 7.5 15.6 13a2.7 2.7 0 0 0 4.8 0L18 7.5Z"/>',
    'dashboard': '<rect x="3.5" y="3.5" width="7.2" height="9.2" rx="2.6"/><rect x="13.3" y="3.5" width="7.2" height="5.4" rx="2.4"/><rect x="13.3" y="11.3" width="7.2" height="9.2" rx="2.6"/><rect x="3.5" y="15.1" width="7.2" height="5.4" rx="2.4"/>',
    'brief': '<rect x="3.2" y="7.4" width="17.6" height="12.6" rx="3.6"/><path d="M8.6 7.4V6.2a2.6 2.6 0 0 1 2.6-2.6h1.6a2.6 2.6 0 0 1 2.6 2.6v1.2"/><path d="M3.6 12.2c2.6 1.4 5.4 2.1 8.4 2.1s5.8-.7 8.4-2.1"/>',
    'check': '<path d="m5.4 12.6 4.2 4.1 9-9.6"/>',
    'check-circle': '<circle cx="12" cy="12" r="8.6"/><path d="m8.4 12.3 2.5 2.5 4.7-5.1"/>',
    'calendar': '<rect x="3.4" y="5" width="17.2" height="15.6" rx="4.2"/><path d="M8 3.2v3.4M16 3.2v3.4M3.8 10.2h16.4"/><path d="M8 14.4h.01M12 14.4h.01M16 14.4h.01M8 17.4h.01M12 17.4h.01" stroke-width="2.2"/>',
    'sun': '<circle cx="12" cy="12" r="3.9"/><path d="M12 3.4v1.9M12 18.7v1.9M3.4 12h1.9M18.7 12h1.9M5.9 5.9l1.4 1.4M16.7 16.7l1.4 1.4M18.1 5.9l-1.4 1.4M7.3 16.7l-1.4 1.4"/>',
    'search': '<circle cx="11" cy="11" r="6.6"/><path d="m16 16 4.2 4.2"/>',
    'plus': '<path d="M12 5.6v12.8M5.6 12h12.8"/>',
    'download': '<path d="M12 4v11M7.6 10.8 12 15.2l4.4-4.4"/><path d="M5 19.6h14"/>',
    'upload': '<path d="M12 15.6V4.6M7.6 9 12 4.6 16.4 9"/><path d="M5 19.6h14"/>',
    'settings': '<path d="M4.6 7h6.2M15.2 7h4.2M4.6 12h2.2M11.2 12h8.2M4.6 17h7.2M16.2 17h3.2"/><circle cx="13" cy="7" r="2.2"/><circle cx="9" cy="12" r="2.2"/><circle cx="14" cy="17" r="2.2"/>',
    'moon': '<path d="M19.8 14.4A8.2 8.2 0 0 1 9.6 4.2a8.2 8.2 0 1 0 10.2 10.2Z"/>',
    'x': '<path d="m6.6 6.6 10.8 10.8M17.4 6.6 6.6 17.4"/>',
    'edit': '<path d="m4.6 19.4.9-4L15.9 5a2 2 0 0 1 2.8 0l.3.3a2 2 0 0 1 0 2.8L8.6 18.5l-4 .9Z"/><path d="m14.2 6.8 3 3"/>',
    'trash': '<path d="M4.6 7.2h14.8M9.4 7.2V5.6A1.6 1.6 0 0 1 11 4h2a1.6 1.6 0 0 1 1.6 1.6v1.6"/><path d="m6.4 7.2.8 10.9a2.1 2.1 0 0 0 2.1 1.9h5.4a2.1 2.1 0 0 0 2.1-1.9l.8-10.9"/><path d="M10.2 11.2v4.8M13.8 11.2v4.8"/>',
    'chevron-left': '<path d="M14.4 6.4 8.8 12l5.6 5.6"/>',
    'chevron-right': '<path d="M9.6 6.4 15.2 12l-5.6 5.6"/>',
    'arrow-up': '<path d="M12 18.4V5.8M6.8 11 12 5.8l5.2 5.2"/>',
    'arrow-down': '<path d="M12 5.6v12.6M6.8 13 12 18.2l5.2-5.2"/>',
    'clock': '<circle cx="12" cy="12" r="8.6"/><path d="M12 7.4V12l3 2"/>',
    'bell': '<path d="M6.4 10.2a5.6 5.6 0 0 1 11.2 0c0 4.9 2 5.9 2 7.1 0 .5-.4.9-.9.9H5.3c-.5 0-.9-.4-.9-.9 0-1.2 2-2.2 2-7.1Z"/><path d="M10 20.4c.5.6 1.2.9 2 .9s1.5-.3 2-.9"/>',
    'log': '<rect x="5" y="3.4" width="14" height="17.2" rx="3.6"/><path d="M9 8.4h6M9 12h6M9 15.6h3.4"/>',
    'doc': '<path d="M13.6 3.4H8.6A2.6 2.6 0 0 0 6 6v12a2.6 2.6 0 0 0 2.6 2.6h6.8A2.6 2.6 0 0 0 18 18V7.8l-4.4-4.4Z"/><path d="M13.6 3.6v2.6a1.6 1.6 0 0 0 1.6 1.6h2.6"/><path d="M9.4 12.4h5.2M9.4 16h3.2"/>',
    'print': '<path d="M7.4 8.2V5.6a2 2 0 0 1 2-2h5.2a2 2 0 0 1 2 2v2.6"/><path d="M7.4 17.2H6a2.6 2.6 0 0 1-2.6-2.6v-3.8A2.6 2.6 0 0 1 6 8.2h12a2.6 2.6 0 0 1 2.6 2.6v3.8a2.6 2.6 0 0 1-2.6 2.6h-1.4"/><rect x="7.4" y="13.6" width="9.2" height="7" rx="2"/>',
    'send': '<path d="M20.4 3.9 4 10.3c-.6.2-.6 1 0 1.3l6.2 2.4 2.4 6.2c.2.6 1.1.6 1.3 0l6.5-16.3Z"/><path d="m10.4 13.8 4-4"/>',
    'phone': '<rect x="6.4" y="2.6" width="11.2" height="18.8" rx="3.3"/><path d="M10.6 18.2h2.8"/>',
    'lock': '<rect x="5" y="10.4" width="14" height="10.2" rx="3.4"/><path d="M8.4 10.4V8a3.6 3.6 0 0 1 7.2 0v2.4"/><path d="M12 14.4v2.2"/>',
    'court': '<path d="m4 9.4 8-5 8 5"/><path d="M6.6 10.6v6M12 10.6v6M17.4 10.6v6"/><path d="M4.4 19.6h15.2"/>',
    'archive': '<rect x="3.4" y="4.4" width="17.2" height="5.2" rx="2.2"/><path d="M5.4 9.6v7.6a2.6 2.6 0 0 0 2.6 2.6h8a2.6 2.6 0 0 0 2.6-2.6V9.6"/><path d="M10 13.6h4"/>',
    'coin': '<circle cx="12" cy="12" r="8.6"/><path d="m9.2 8.6 2.8 3.6 2.8-3.6M12 12.2v4.6M9.4 12.8h5.2M9.6 15.2h4.8"/>',
    'list': '<path d="M9 7h10.4M9 12h10.4M9 17h10.4"/><path d="M4.8 7h.01M4.8 12h.01M4.8 17h.01" stroke-width="2.4"/>'
  };
  /* 1 替换原图标定义，并补上新图标 */
  const sprite = $('svg symbol')?.closest('svg');
  if (sprite) Object.entries(ICONS).forEach(([k, body]) => {
    let s = sprite.querySelector(`#i-${k}`);
    if (!s) { s = document.createElementNS('http://www.w3.org/2000/svg', 'symbol'); s.id = `i-${k}`; s.setAttribute('viewBox', '0 0 24 24'); sprite.append(s); }
    s.innerHTML = body;
  });
  const ic = n => `<svg class="icon" aria-hidden="true"><use href="#i-${n}"/></svg>`;

  /* 2 侧栏每一项都有图标 */
  const NAV = [['[data-case-filter="all"]', 'brief'], ['[data-case-filter="litigation"]', 'scale'], ['[data-case-filter="nonlitigation"]', 'doc'], ['[data-case-filter="seal"]', 'lock'], ['[data-case-filter="hearing"]', 'court'], ['[data-case-filter="archived"]', 'archive'],
    ['[data-view="finance"]', 'coin'], ['[data-view="schedule"]', 'calendar'], ['[data-action="show-tasks"]', 'check-circle'], ['[data-action="today-events"]', 'sun'], ['[data-action="open-reminders"]', 'bell']];
  const sidebar = $('.sidebar');
  const dressNav = () => NAV.forEach(([sel, name]) => { const b = $(`.sidebar .nav-btn${sel}`); if (!b) return; const u = b.querySelector('use'); if (u) { if (u.getAttribute('href') !== `#i-${name}`) u.setAttribute('href', `#i-${name}`); } else b.insertAdjacentHTML('afterbegin', ic(name)); });
  dressNav();

  /* 3 选中项下面那块浅底：换页时滑过去，带一点回弹 */
  if (sidebar) {
    const pill = document.createElement('span'); pill.className = 'nav-pill11'; pill.setAttribute('aria-hidden', 'true'); sidebar.prepend(pill);
    let last = null;
    const place = () => { const a = $('.nav-btn.active', sidebar); if (!a || getComputedStyle(pill).display === 'none') { pill.style.opacity = 0; return; } const y = a.offsetTop; if (last === null) pill.style.transition = 'none'; pill.style.opacity = 1; pill.style.transform = `translateY(${y}px)`; pill.style.height = `${a.offsetHeight}px`; if (last === null) { void pill.offsetWidth; pill.style.transition = ''; } last = y; };
    document.documentElement.classList.add('pill11-on'); place();
    new MutationObserver(m => { if (m.some(x => x.type === 'childList')) dressNav(); place(); }).observe(sidebar, { attributes: true, attributeFilter: ['class'], subtree: true, childList: true });
    addEventListener('resize', place); document.fonts?.ready.then(place);
  }

  /* 4 原页面里用字符当图标的地方，换成画出来的 */
  const GLYPH = { '↑': 'arrow-up', '↓': 'arrow-down', '‹': 'chevron-left', '›': 'chevron-right', '×': 'x', '＋': 'plus', '+': 'plus' };
  const swap = rootEl => $$('.task-move, .btn.icon-only, .fin-year .btn', rootEl).forEach(b => { if (b.children.length) return; const g = GLYPH[b.textContent.trim()]; if (g) b.innerHTML = ic(g); });
  swap(document);
  let queued = false;
  new MutationObserver(() => { if (queued) return; queued = true; requestAnimationFrame(() => { queued = false; swap(document); }); }).observe(document.body, { childList: true, subtree: true });

  /* 5 楷体载入后，让画布上的字也换过来 */
  document.fonts?.ready.then(() => { try { window.__river8kick && window.__river8kick(); } catch (e) {} dispatchEvent(new Event('resize')); });
})();
