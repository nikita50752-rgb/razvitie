// Разбор длинного примера по шагам: тренажёр сам режет функцию на кусочки
// и спрашивает по одному маленькому шагу («что снаружи?», «чему равна (ctg u)′?», «(3x + √x)′ = ?»).
(function (root) {
  const MX = root.MX, H = MX.H, hasX = MX.hasX;
  const M = '−';
  const F = (n, d) => `<span class="fr"><span>${n}</span><span>${d}</span></span>`;
  const SQ = x => `<span class="rt">√<span>${x}</span></span>`;
  const N = v => ({ t: 'num', v });
  const U2 = 'u<sup>2</sup>';
  const NAMES = { sin: 'sin', cos: 'cos', tg: 'tg', ctg: 'ctg', ln: 'ln', arcsin: 'arcsin', arccos: 'arccos', arctg: 'arctg', arcctg: 'arcctg', sqrt: '√' };

  const simple = n => n.t === 'var' || (n.t === 'pow' && n.b.t === 'var' && !hasX(n.e)) || (n.t === 'fn' && n.a.t === 'var') ||
    (n.t === 'mul' && n.a.length === 2 && !hasX(n.a[0]) && simple(n.a[1])) || (n.t === 'div' && !hasX(n.n) && simple(n.d));
  // «листик» — кусок, который уже можно взять по таблице сразу
  const leaf = n => !hasX(n) || simple(n) || (n.t === 'add' && n.a.every(t => !hasX(t.e) || simple(t.e)));
  const D = n => MX.deriv(n);
  const W = n => n.t === 'add' ? '(' + H(n) + ')' : H(n);                 // в скобки, если там сумма
  const WD = n => W(D(n));
  const shuffle = a => a.map(x => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map(p => p[1]);

  const KINDS = {
    pow: 'Степень: (…)ⁿ',
    prod: 'Произведение: u · v',
    quot: 'Дробь: u / v',
    fn: 'Функция от середины: sin(…), ln(…), √(…), eᵘ',
    sum: 'Сумма: u ± v',
  };
  function kind(n) {
    if (n.t === 'add') return 'sum';
    if (n.t === 'mul') return n.a.filter(hasX).length > 1 ? 'prod' : 'const';
    if (n.t === 'div') return hasX(n.n) && hasX(n.d) ? 'quot' : hasX(n.n) ? 'cdiv' : 'quot1';
    if (n.t === 'pow') return !hasX(n.e) ? 'pow' : !hasX(n.b) ? 'fn' : 'other';
    if (n.t === 'fn') return 'fn';
    return 'other';
  }
  const fname = n => n.t === 'fn' ? NAMES[n.f] || n.f : n.t === 'pow' && n.b.t === 'num' ? (n.b.name === 'e' ? 'e<sup>…</sup>' : H(n.b) + '<sup>…</sup>') : '';
  function why(n, k) {
    if (k === 'pow') {
      const e = H(n.e);
      if (n.b.t === 'fn' && n.b.f !== 'sqrt') { const f = fname(n.b); return `${f}<sup>${e}</sup>(…) — это (${f}(…))<sup>${e}</sup>: сначала считают ${f}, а потом возводят в степень ${e}. Последнее действие — <b>степень</b>.`; }
      return `Весь кусок возводится в степень ${e} — это делается последним. Значит снаружи <b>степень</b>.`;
    }
    if (k === 'prod') return 'Куски соединены знаком «·», и это последнее действие — <b>произведение</b>.';
    if (k === 'quot' || k === 'quot1') return 'Всё записано одной большой дробью — последнее действие <b>деление</b>.';
    if (k === 'fn') return `Снаружи стоит ${fname(n)}, а всё остальное сидит у него внутри. Это <b>функция от середины</b> (луковица).`;
    if (k === 'sum') return 'Между кусками стоят плюс или минус, и это последнее действие — <b>сумма</b>.';
    return '';
  }
  function kindStep(n, k) {
    const right = k === 'quot1' ? 'quot' : k;
    const others = shuffle(Object.keys(KINDS).filter(x => x !== right)).slice(0, 3);
    const keys = shuffle([right].concat(others));
    return { k: 'choice', ask: 'Что здесь сделано <b>последним</b>? (самое внешнее действие)', q: H(n), opts: keys.map(x => KINDS[x]), right: keys.indexOf(right), why: why(n, k), plain: true };
  }

  // Варианты для «чему равна производная внешнего слоя»
  const pw = k => k === 1 ? 'u' : `u<sup>${k}</sup>`;
  const OUT = {
    sin: ['cos u', M + 'cos u', M + 'sin u', 'sin u'],
    cos: [M + 'sin u', 'sin u', 'cos u', M + 'cos u'],
    tg: [F(1, 'cos<sup>2</sup>u'), M + F(1, 'cos<sup>2</sup>u'), F(1, 'sin<sup>2</sup>u'), 'ctg u'],
    ctg: [M + F(1, 'sin<sup>2</sup>u'), F(1, 'sin<sup>2</sup>u'), M + F(1, 'cos<sup>2</sup>u'), 'tg u'],
    ln: [F(1, 'u'), 'ln u', 'e<sup>u</sup>', M + F(1, U2)],
    sqrt: [F(1, '2' + SQ('u')), F(1, SQ('u')), '2' + SQ('u'), F(SQ('u'), '2')],
    arcsin: [F(1, SQ('1 − ' + U2)), M + F(1, SQ('1 − ' + U2)), F(1, '1 + ' + U2), F(1, SQ('1 + ' + U2))],
    arccos: [M + F(1, SQ('1 − ' + U2)), F(1, SQ('1 − ' + U2)), M + F(1, '1 + ' + U2), F(1, '1 + ' + U2)],
    arctg: [F(1, '1 + ' + U2), M + F(1, '1 + ' + U2), F(1, SQ('1 − ' + U2)), F(1, 'cos<sup>2</sup>u')],
    arcctg: [M + F(1, '1 + ' + U2), F(1, '1 + ' + U2), M + F(1, SQ('1 − ' + U2)), F(1, SQ('1 − ' + U2))],
  };
  function outerStep(n) { // n — степень или функция; вернёт шаг-вопрос или null
    let lab, opts, tip;
    if (n.t === 'pow' && n.e.t === 'num' && Number.isInteger(n.e.v) && n.e.v >= 2) {
      const k = n.e.v; lab = pw(k); opts = [`${k}${pw(k - 1)}`, pw(k - 1), `${k}${pw(k)}`, `${k - 1}${pw(k)}`];
      tip = 'Степень вперёд, у степени минус один. Что внутри (u) — не трогаем.';
    } else if (n.t === 'pow' && n.b.t === 'num' && n.b.name === 'e') {
      lab = 'e<sup>u</sup>'; opts = ['e<sup>u</sup>', 'u·e<sup>u−1</sup>', 'e<sup>u</sup>·ln u', F('e<sup>u</sup>', 'u')]; tip = 'eᵘ не меняется!';
    } else if (n.t === 'pow' && n.b.t === 'num') {
      const a = H(n.b); lab = `${a}<sup>u</sup>`; opts = [`${a}<sup>u</sup>·ln ${a}`, `u·${a}<sup>u−1</sup>`, `${a}<sup>u</sup>`, F(`${a}<sup>u</sup>`, 'ln ' + a)]; tip = `aᵘ → aᵘ·ln a («налог» ln ${a}).`;
    } else if (n.t === 'fn' && OUT[n.f]) {
      lab = n.f === 'sqrt' ? SQ('u') : NAMES[n.f] + ' u'; opts = OUT[n.f]; tip = 'Это обычная строчка таблицы, только вместо x стоит u.';
    } else return null;
    const order = shuffle([0, 1, 2, 3]);
    return { k: 'choice', ask: `Снаружи ${lab.replace(/u/g, '(…)')}. Пусть всё, что внутри, — это <b>u</b>.<br>Чему равна производная внешнего слоя?`, q: `(${lab})′ = ?`, lab, uform: opts[0], opts: order.map(i => opts[i]), right: order.indexOf(0), why: tip + ' Потом обязательно <b>× u′</b> (производная середины).' };
  }
  // f′(середина) для настоящей середины
  function outerH(n) {
    if (n.t === 'pow' && !hasX(n.e)) return H(MX.S({ t: 'mul', a: [n.e, { t: 'pow', b: n.b, e: { t: 'add', a: [{ s: 1, e: n.e }, { s: -1, e: N(1) }] } }] }));
    if (n.t === 'pow' && n.b.name === 'e') return H(n);
    if (n.t === 'pow') return H(n) + '·ln ' + H(n.b);
    return H(MX.S(MX.outer(n.f, n.a, n.b)));
  }
  const inner = n => n.t === 'pow' ? (hasX(n.e) ? n.e : n.b) : n.a;

  // Простой кусочек: какое правило таблицы к каждому слагаемому (подсказка) и решение
  const X = { t: 'var', n: 'x' };
  function rule(e) {
    if (!hasX(e)) return 'число → 0';
    if (e.t === 'var') return 'x′ = 1';
    if (e.t === 'mul' && e.a.length === 2 && e.a[1].t === 'var') return `(${H(e.a[0])}x)′ = ${H(e.a[0])} — икс пропадает, остаётся число`;
    if (e.t === 'mul') { const c = e.a.filter(x => !hasX(x)), r = e.a.find(hasX); return `число ${H(c.length > 1 ? { t: 'mul', a: c } : c[0])} впереди просто умножается; ` + rule(r); }
    if (e.t === 'pow' && e.b.t === 'var') return '(x<sup>n</sup>)′ = n·x<sup>n−1</sup> — степень вперёд, у степени минус 1';
    if (e.t === 'div' && !hasX(e.n)) return `${F('k', 'x<sup>n</sup>')} = k·x<sup>−n</sup> → степень вперёд, у степени минус 1`;
    if (e.t === 'fn') return `по таблице: (${e.f === 'sqrt' ? SQ('x') : NAMES[e.f] + ' x'})′ = ${H(D({ t: 'fn', f: e.f, a: X }))}`;
    return '';
  }
  function leafInfo(n) {
    const ts = n.t === 'add' ? n.a : [{ s: 1, e: n }];
    const hint = ts.map(t => `<div class="ln m">${H(t.e)}: <span class="h">${rule(t.e)}</span></div>`).join('') + (ts.length > 1 ? '<div class="h">Каждое слагаемое — отдельно, знаки сохраняем.</div>' : '');
    const ex = ts.map(t => `<div class="ln m">(${H(t.e)})′ = ${H(D(t.e))} <span class="h">— ${rule(t.e)}</span></div>`).join('') +
      (ts.length > 1 ? `<div class="ln m">Вместе: ${H(D(n))}</div>` : '');
    return { hint, ex };
  }

  function build(txt, typeOnly) {
    const f = MX.parse(txt), st = [];
    if (typeOnly) { const k = kind(f); st.push(kindStep(f, k)); return { f, q: H(f), steps: st, typeOnly: true }; }
    const len = h => h.replace(/<[^>]+>/g, '').length;
    // в «Собираем» длинную производную кусочка не переписываем — ссылаемся на строчку выше
    const RD = c => { const d = D(c); return len(H(d)) <= 24 || leaf(c) ? W(d) : `(${H(c)})′`; };
    // ответ «как в тетради»: всё перемножено, без упрощения
    const hasOp = h => / [+−] /.test(h.replace(/<span class="fr">.*?<\/span><\/span>/g, '#')) || h.startsWith(M);
    const P = h => hasOp(h) ? '(' + h + ')' : h;
    const one1 = (d, rest) => d === '1' ? rest : `${P(d)}·${rest}`;
    function cf(n) { const a = cf0(n), b = H(D(n)); return len(b) < 0.75 * len(a) ? b : a; }
    function cf0(n) {
      if (!hasX(n)) return '0';
      if (n.t === 'var') return '1';
      if (leaf(n)) return H(D(n));
      const k = kind(n);
      if (k === 'const') { const c = n.a.filter(x => !hasX(x)); return H(c.length > 1 ? { t: 'mul', a: c } : c[0]) + '·' + P(cf(n.a.find(hasX))); }
      if (k === 'cdiv') return F(cf(n.n), H(n.d));
      if (k === 'pow' || k === 'fn') return outerH(n) + '·' + P(cf(inner(n)));
      if (k === 'prod') {
        const xs = n.a.filter(hasX), cs = n.a.filter(x => !hasX(x));
        const u = cs.length ? { t: 'mul', a: cs.concat([xs[0]]) } : xs[0], rest = xs.slice(1), v = rest.length > 1 ? { t: 'mul', a: rest } : rest[0];
        return `${one1(cf(u), W(v))} + ${cf(v) === '1' ? W(u) : W(u) + '·' + P(cf(v))}`;
      }
      if (k === 'quot') return F(`${P(cf(n.n))}·${W(n.d)} − ${W(n.n)}·${P(cf(n.d))}`, `(${H(n.d)})<sup>2</sup>`);
      if (k === 'quot1') return M + F(`${W(n.n)}·${P(cf(n.d))}`, `(${H(n.d)})<sup>2</sup>`);
      if (k === 'sum') return n.a.filter(t => hasX(t.e)).map((t, i) => (t.s < 0 ? (i ? ' − ' : M) : i ? ' + ' : '') + P(cf(t.e))).join('');
      return H(D(n));
    }
    const note = (n0, html, title) => {
      const m0 = html.match(/^<div class="ln m">\((.*)\)′ = (.*)<\/div>$/);
      if (m0 && !/ = /.test(m0[2])) { const sh = H(D(n0)); if (sh !== m0[2] && len(sh) < 0.8 * len(m0[2])) html = html.replace(/<\/div>$/, ` = ${sh}</div>`); }
      st.push({ k: 'info', title: title || '🧩 Собираем', html, nb: html });
    };

    function rec(n) {
      if (!hasX(n) || n.t === 'var') return; // число или просто x — без вопроса
      if (leaf(n)) {
        const li = leafInfo(n);
        st.push({ k: 'input', q: H(n), f: n, ok: H(D(n)), ex: li.ex, hint: li.hint });
        return;
      }
      const k = kind(n);
      if (k === 'const') {
        const c = n.a.filter(x => !hasX(x)), xs = n.a.find(hasX), cH = H(c.length > 1 ? { t: 'mul', a: c } : c[0]);
        st.push({ k: 'info', title: '🔢 Число впереди', html: `<div class="ln m">${H(n)}</div>Число ${cH} просто ждёт и умножается: (${cH}·u)′ = ${cH}·u′. Берём производную от <span class="m">${H(xs)}</span>.` });
        rec(xs);
        note(n, `<div class="ln m">(${H(n)})′ = ${cH}·${RD(xs)}${H(D(n)) !== cH + '·' + RD(xs) ? ' = ' + H(D(n)) : ''}</div>`);
        return;
      }
      if (k === 'cdiv') {
        st.push({ k: 'info', title: '➗ Делим на число', html: `<div class="ln m">${H(n)}</div>Внизу просто число ${H(n.d)} — оно ждёт. Берём производную верха.` });
        rec(n.n);
        note(n, `<div class="ln m">(${H(n)})′ = ${F(H(D(n.n)), H(n.d))}</div>`);
        return;
      }
      if (k === 'other') { note(n, `<div class="ln m">(${H(n)})′ = ${H(D(n))}</div>`, '📖 Готовая производная'); return; }
      st.push(kindStep(n, k));
      if (k === 'pow' || k === 'fn') {
        const os = outerStep(n), u = inner(n);
        if (os) st.push(os);
        st.push({ k: 'info', title: '🧅 Луковица', html: (os ? `Внешний слой: <span class="m">(${os.lab})′ = ${os.uform}·u′</span><br>` : '') +
          `где u = <span class="m">${H(u)}</span><br>Подставляем u:<div class="ln m">(${H(n)})′ = ${outerH(n)}·u′</div>${leaf(u) ? 'Осталось найти u′ — это уже простой кусок.' : 'u — тоже не простой кусок. Разберём его так же: «что сделано последним?»'}` });
        rec(u);
        const r = `${outerH(n)}·${RD(u)}`;
        note(n, `<div class="ln m">(${H(n)})′ = ${r}</div>`);
        return;
      }
      if (k === 'prod') {
        const xs = n.a.filter(hasX), cs = n.a.filter(x => !hasX(x));
        const u = cs.length ? { t: 'mul', a: cs.concat([xs[0]]) } : xs[0], rest = xs.slice(1), v = rest.length > 1 ? { t: 'mul', a: rest } : rest[0];
        st.push({ k: 'info', title: '✖️ Произведение', html: `<div class="ln m">(u·v)′ = u′·v + u·v′</div>u = <span class="m">${H(u)}</span>${u.t === 'var' ? ' → u′ = 1' : ''}<br>v = <span class="m">${H(v)}</span>${v.t === 'var' ? ' → v′ = 1' : ''}<br>Сначала найдём u′ и v′ — каждую отдельно.` });
        rec(u); rec(v);
        note(n, `<div class="ln m">(${H(n)})′ = ${one1(RD(u), W(v))} + ${RD(v) === '1' ? W(u) : W(u) + '·' + RD(v)}</div>`);
        return;
      }
      if (k === 'quot') {
        st.push({ k: 'info', title: '➗ Дробь', html: `<div class="ln m">(u/v)′ = ${F('u′·v − u·v′', 'v<sup>2</sup>')}</div>u (верх) = <span class="m">${H(n.n)}</span><br>v (низ) = <span class="m">${H(n.d)}</span><br>Сначала найдём u′ и v′ — каждую отдельно.` });
        rec(n.n); rec(n.d);
        note(n, `<div class="ln m">(${H(n)})′ = ${F(`${RD(n.n)}·${W(n.d)} − ${W(n.n)}·${RD(n.d)}`, `(${H(n.d)})<sup>2</sup>`)}</div>`);
        return;
      }
      if (k === 'quot1') {
        st.push({ k: 'info', title: '➗ Число делим на кусок', html: `<div class="ln m">(${F('k', 'v')})′ = ${M}${F('k·v′', 'v<sup>2</sup>')}</div>k = ${H(n.n)}, v = <span class="m">${H(n.d)}</span>. Найдём v′.` });
        rec(n.d);
        note(n, `<div class="ln m">(${H(n)})′ = ${M}${F(`${W(n.n)}·${RD(n.d)}`, `(${H(n.d)})<sup>2</sup>`)}</div>`);
        return;
      }
      if (k === 'sum') {
        st.push({ k: 'info', title: '➕ Сумма', html: 'Каждое слагаемое — отдельно, знаки сохраняем.' });
        n.a.forEach(t => rec(t.e));
        note(n, `<div class="ln m">(${H(n)})′ = ${n.a.filter(t => hasX(t.e)).map((t, i) => (t.s < 0 ? (i ? ' − ' : M) : i ? ' + ' : '') + RD(t.e)).join('')}</div>`);
      }
    }
    rec(f);
    for (let i = st.length - 1; i > 0; i--) // подряд идущие «Собираем» — одним экраном
      if (st[i].k === 'info' && st[i].nb && st[i - 1].k === 'info' && st[i - 1].nb) { st[i - 1].html += st[i].html; st[i - 1].nb += st[i].nb; st.splice(i, 1); }
    st.forEach(s => { if (s.nb && s.html.split('class="ln').length > 2) s.title = '🧩 Собираем снизу вверх'; });
    const full = cf0(f), short = H(D(f));
    st.push({ k: 'final', html: `<div class="hint">Записываем всё вместе (так и пишут в тетради):</div><div class="ln m">y′ = ${full}</div>` +
      (short !== full && len(short) < 0.8 * len(full) ? `<div class="hint">Если упростить:</div><div class="ln m">y′ = ${short}</div>` : '') });
    return { f, q: H(f), steps: st };
  }

  root.GUIDE = { build, leaf, kind };
})(typeof window !== 'undefined' ? window : globalThis);
