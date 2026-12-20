// Генераторы заданий для тренажёра «Производные».
// Каждый генератор возвращает {key, q, ok, wrong:[...], ex} — всё в виде HTML.
(function (root) {
  const M = '−';
  const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const F = (n, d) => `<span class="fr"><span>${n}</span><span>${d}</span></span>`;
  const S = x => `<span class="rt">√<span>${x}</span></span>`;
  const pw = (n, v = 'x') => n === 0 ? '1' : n === 1 ? v : `${v}<sup>${n < 0 ? M + (-n) : n}</sup>`;
  const cf = (c, b) => c === 1 ? b : c === -1 ? M + b : (c < 0 ? M + (-c) : c) + b;
  const neg = h => M + h;
  const join = ts => {
    let o = '';
    ts.filter(Boolean).forEach((t, i) => {
      o += i === 0 ? (t.s < 0 ? M : '') + t.b : (t.s < 0 ? ' − ' : ' + ') + t.b;
    });
    return o || '0';
  };

  // ---------- Уровень 1: таблица ----------
  const X2 = 'x<sup>2</sup>';
  const TABLE = [
    { q: 'C <small>(число)</small>', ok: '0', w: ['C', '1', 'x'], ex: 'Число не меняется → скорость 0. Производная любого числа = 0.' },
    { q: 'x', ok: '1', w: ['0', 'x', '2x'], ex: 'x′ = 1. Прямая y = x растёт ровно на 1 за шаг.' },
    { q: 'x<sup>n</sup>', ok: 'n·x<sup>n−1</sup>', w: ['x<sup>n−1</sup>', 'n·x<sup>n</sup>', 'n·x<sup>n+1</sup>'], ex: 'Степень — вперёд, у степени — минус один.' },
    { q: S('x'), ok: F(1, '2' + S('x')), w: [F(1, S('x')), F(2, S('x')), F(1, '2x')], ex: 'Корень уходит вниз, перед ним ставится 2: (√x)′ = 1/(2√x).' },
    { q: F(1, 'x'), ok: neg(F(1, X2)), w: [F(1, X2), 'ln x', neg(F(1, 'x'))], ex: '1/x = x<sup>−1</sup>. Степень −1 вперёд: −1·x<sup>−2</sup> = −1/x².' },
    { q: 'e<sup>x</sup>', ok: 'e<sup>x</sup>', w: ['x·e<sup>x−1</sup>', 'e', 'e<sup>x</sup>·ln x'], ex: 'eˣ — «бессмертная»: производная равна самой себе.' },
    { q: 'a<sup>x</sup>', ok: 'a<sup>x</sup>·ln a', w: ['x·a<sup>x−1</sup>', 'a<sup>x</sup>', F('a<sup>x</sup>', 'ln a')], ex: 'Как eˣ, только «платит налог» ln a (умножается на ln a).' },
    { q: 'ln x', ok: F(1, 'x'), w: [neg(F(1, X2)), 'x', F(1, 'ln x')], ex: '(ln x)′ = 1/x. Просто запомнить.' },
    { q: 'log<sub>a</sub>x', ok: F(1, 'x·ln a'), w: [F(1, 'x'), F('ln a', 'x'), 'x·ln a'], ex: 'Как ln x, только «налог» ln a уходит в знаменатель: 1/(x·ln a).' },
    { q: 'sin x', ok: 'cos x', w: [neg('cos x'), neg('sin x'), 'sin x'], ex: 'Синус → косинус. Минуса нет: sin начинается не на «ко-».' },
    { q: 'cos x', ok: neg('sin x'), w: ['sin x', neg('cos x'), 'cos x'], ex: 'Косинус → минус синус. Начинается на «ко-» → минус!' },
    { q: 'tg x', ok: F(1, 'cos<sup>2</sup>x'), w: [neg(F(1, 'cos<sup>2</sup>x')), F(1, 'sin<sup>2</sup>x'), 'ctg x'], ex: '(tg x)′ = 1/cos²x. Без минуса: tg не на «ко-».' },
    { q: 'ctg x', ok: neg(F(1, 'sin<sup>2</sup>x')), w: [F(1, 'sin<sup>2</sup>x'), neg(F(1, 'cos<sup>2</sup>x')), neg('tg x')], ex: '«Ко-» → минус. И внизу sin² (у tg было cos², а тут наоборот).' },
    { q: 'arcsin x', ok: F(1, S('1 − ' + X2)), w: [neg(F(1, S('1 − ' + X2))), F(1, '1 + ' + X2), F(1, S('1 + ' + X2))], ex: 'У синусов — корень и (1 − x²). Без минуса.' },
    { q: 'arccos x', ok: neg(F(1, S('1 − ' + X2))), w: [F(1, S('1 − ' + X2)), neg(F(1, '1 + ' + X2)), neg(F(1, S('1 + ' + X2)))], ex: 'Как arcsin, но «ко-» → минус.' },
    { q: 'arctg x', ok: F(1, '1 + ' + X2), w: [neg(F(1, '1 + ' + X2)), F(1, S('1 − ' + X2)), F(1, '1 − ' + X2)], ex: 'У тангенсов корня нет, внутри плюс: 1/(1 + x²).' },
    { q: 'arcctg x', ok: neg(F(1, '1 + ' + X2)), w: [F(1, '1 + ' + X2), neg(F(1, S('1 − ' + X2))), neg(F(1, '1 − ' + X2))], ex: 'Как arctg, но «ко-» → минус.' },
  ];

  const GEN = {};
  TABLE.forEach((t, i) => { GEN['t' + i] = () => ({ q: t.q, ok: t.ok, wrong: t.w, ex: t.ex }); });
  // Обратный вопрос: «чья это производная?»
  TABLE.forEach((t, i) => {
    GEN['r' + i] = () => {
      const blk = BLOCKS.find(b => b.includes(i)) || [];
      const near = blk.filter(j => j !== i).sort(() => Math.random() - .5);
      const far = TABLE.map((_, j) => j).filter(j => j !== i && !blk.includes(j)).sort(() => Math.random() - .5);
      return { ask: 'Чья это производная?', pre: '(?)′ = ', q: t.ok, ok: t.q, wrong: near.concat(far).map(j => TABLE[j].q), ex: `(${t.q})′ = ${t.ok}.<br>${t.ex}` };
    };
  });

  // Примеры к каждой формуле таблицы (с конкретными числами)
  const S1X = S('1 − ' + X2), P1X = '1 + ' + X2;
  const mul = (a, tab, res) => `Число ${a} просто ждёт и умножается.<br>(${tab})′ = ${res.tab} → ответ: <b>${res.ans}</b>`;
  const EXS = [
    () => { const c = pick(['' + R(2, 99), M + R(2, 20), 'π', S('2'), 'e<sup>2</sup>', 'ln 5', 'sin 1', F(1, 3)]); return { q: c, ok: '0', wrong: [c === '1' ? '2' : '1', 'x', c + 'x', '1'], ex: `${c} — это просто число (не зависит от x). Производная любого числа = 0.` }; },
    () => { const a = R(2, 15); return { q: a + 'x', ok: '' + a, wrong: ['x', '1', a + 'x', '0'], ex: `x′ = 1, число ${a} умножается: ${a}·1 = <b>${a}</b>` }; },
    () => { const n = R(2, 12); return { q: pw(n), ok: cf(n, pw(n - 1)), wrong: [cf(n, pw(n)), pw(n - 1), cf(n, pw(n + 1)), cf(n - 1 === 1 ? n + 1 : n - 1, pw(n - 1))], ex: `Степень ${n} — вперёд, у степени ${n} − 1 = ${n - 1}.<br>Ответ: <b>${cf(n, pw(n - 1))}</b>` }; },
    () => GEN.sqrt(),
    () => { const a = R(2, 9); const ok = neg(F(a, X2)); return { q: F(a, 'x'), ok, wrong: [F(a, X2), neg(F(a, 'x')), neg(F(1, a + X2)), a + ' ln x'], ex: `${F(a, 'x')} = ${a}·${F(1, 'x')}. ${mul(a, F(1, 'x'), { tab: neg(F(1, X2)), ans: ok })}` }; },
    () => { const a = R(2, 9); return { q: a + 'e<sup>x</sup>', ok: a + 'e<sup>x</sup>', wrong: ['e<sup>x</sup>', a + 'x·e<sup>x−1</sup>', '' + a, a + 'x·e<sup>x</sup>'], ex: mul(a, 'e<sup>x</sup>', { tab: 'e<sup>x</sup>', ans: a + 'e<sup>x</sup>' }) }; },
    () => { const b = R(2, 10); return { q: b + '<sup>x</sup>', ok: `${b}<sup>x</sup>·ln ${b}`, wrong: [`x·${b}<sup>x−1</sup>`, `${b}<sup>x</sup>`, F(`${b}<sup>x</sup>`, 'ln ' + b), `${b}<sup>x</sup>·ln x`], ex: `Это aˣ, где a = ${b}. (aˣ)′ = aˣ·ln a → <b>${b}<sup>x</sup>·ln ${b}</b><br>⚠️ Не путай с xⁿ: тут x наверху, в степени!` }; },
    () => { const a = R(2, 9); return { q: a + ' ln x', ok: F(a, 'x'), wrong: [F(1, a + 'x'), neg(F(a, X2)), F(a, 'ln x'), '' + a], ex: mul(a, 'ln x', { tab: F(1, 'x'), ans: F(a, 'x') }) }; },
    () => { const b = R(2, 10); return { q: 'log<sub>' + b + '</sub>x', ok: F(1, 'x·ln ' + b), wrong: [F(1, 'x'), F('ln ' + b, 'x'), 'x·ln ' + b, F(1, b + 'x')], ex: `Это logₐx, где a = ${b}. (logₐx)′ = 1/(x·ln a) → <b>${F(1, 'x·ln ' + b)}</b>` }; },
    () => { const a = R(2, 9); return { q: a + ' sin x', ok: a + ' cos x', wrong: [M + a + ' cos x', 'cos x', a + ' sin x', M + a + ' sin x'], ex: mul(a, 'sin x', { tab: 'cos x', ans: a + ' cos x' }) }; },
    () => { const a = R(2, 9); return { q: a + ' cos x', ok: M + a + ' sin x', wrong: [a + ' sin x', M + 'sin x', M + a + ' cos x', a + ' cos x'], ex: mul(a, 'cos x', { tab: M + 'sin x', ans: M + a + ' sin x' }) + '<br>«Ко-» → минус!' }; },
    () => { const a = R(2, 9); return { q: a + ' tg x', ok: F(a, 'cos<sup>2</sup>x'), wrong: [neg(F(a, 'cos<sup>2</sup>x')), F(a, 'sin<sup>2</sup>x'), F(1, a + 'cos<sup>2</sup>x')], ex: mul(a, 'tg x', { tab: F(1, 'cos<sup>2</sup>x'), ans: F(a, 'cos<sup>2</sup>x') }) + '<br>Число идёт наверх.' }; },
    () => { const a = R(2, 9); return { q: a + ' ctg x', ok: neg(F(a, 'sin<sup>2</sup>x')), wrong: [F(a, 'sin<sup>2</sup>x'), neg(F(a, 'cos<sup>2</sup>x')), neg(F(1, a + 'sin<sup>2</sup>x'))], ex: mul(a, 'ctg x', { tab: neg(F(1, 'sin<sup>2</sup>x')), ans: neg(F(a, 'sin<sup>2</sup>x')) }) + '<br>«Ко-» → минус, число наверх.' }; },
    () => { const a = R(2, 9); return { q: a + ' arcsin x', ok: F(a, S1X), wrong: [neg(F(a, S1X)), F(a, P1X), F(1, a + S1X)], ex: mul(a, 'arcsin x', { tab: F(1, S1X), ans: F(a, S1X) }) }; },
    () => { const a = R(2, 9); return { q: a + ' arccos x', ok: neg(F(a, S1X)), wrong: [F(a, S1X), neg(F(a, P1X)), neg(F(1, a + S1X))], ex: mul(a, 'arccos x', { tab: neg(F(1, S1X)), ans: neg(F(a, S1X)) }) + '<br>«Ко-» → минус.' }; },
    () => { const a = R(2, 9); return { q: a + ' arctg x', ok: F(a, P1X), wrong: [neg(F(a, P1X)), F(a, S1X), F(1, a + '(' + P1X + ')')], ex: mul(a, 'arctg x', { tab: F(1, P1X), ans: F(a, P1X) }) }; },
    () => { const a = R(2, 9); return { q: a + ' arcctg x', ok: neg(F(a, P1X)), wrong: [F(a, P1X), neg(F(a, S1X)), neg(F(1, a + '(' + P1X + ')'))], ex: mul(a, 'arcctg x', { tab: neg(F(1, P1X)), ans: neg(F(a, P1X)) }) + '<br>«Ко-» → минус.' }; },
  ];
  EXS.forEach((g, i) => { GEN['e' + i] = () => Object.assign({ ask: '✏️ Пример — найди производную' }, g()); });

  // ---------- Уровень 2: числа, степени, корни ----------
  GEN.pow = () => {
    const a = R(1, 9), n = R(2, 9);
    return {
      q: cf(a, pw(n)), ok: cf(a * n, pw(n - 1)),
      wrong: [cf(a * n, pw(n)), cf(a, pw(n - 1)), cf(a * n, pw(n + 1)), cf(n, pw(n - 1)), cf(a + n, pw(n - 1))],
      ex: `Степень <b>${n}</b> — вперёд${a > 1 ? ` и умножаем на число: ${a}·${n} = <b>${a * n}</b>` : ''}.<br>У степени минус один: ${n} − 1 = <b>${n - 1}</b>.<br>Ответ: ${cf(a * n, pw(n - 1))}`
    };
  };
  GEN.inv = () => {
    const a = R(1, 6), n = R(1, 4);
    const ok = neg(F(a * n, pw(n + 1)));
    return {
      q: F(a, pw(n)), ok,
      wrong: [F(a * n, pw(n + 1)), n > 1 ? neg(F(a * n, pw(n - 1))) : neg(F(a, 'x')), neg(F(a, (n > 1 ? n : 2) + pw(n + 1))), F(a, pw(n + 1)), neg(F(a * n, pw(n)))],
      ex: `Дробь → степень с минусом: ${F(a, pw(n))} = ${cf(a, pw(-n))}.<br>Степень −${n} вперёд: ${a}·(−${n}) = <b>−${a * n}</b>.<br>У степени минус один: −${n} − 1 = −${n + 1} → обратно под дробь.<br>Ответ: ${ok}`
    };
  };
  GEN.sqrt = () => {
    const a = R(1, 9);
    const ok = a % 2 === 0 ? F(a / 2, S('x')) : F(a, '2' + S('x'));
    return {
      q: cf(a, S('x')), ok,
      wrong: [F(1, (2 * a) + S('x')), F(a, S('x')), F(2 * a, S('x')), F(a, '2x'), F(a + 2, S('x'))],
      ex: `(√x)′ = ${F(1, '2' + S('x'))}.<br>Число <b>${a}</b> идёт <b>наверх</b> дроби: ${F(a, '2' + S('x'))}${a % 2 === 0 ? `<br>Сокращаем ${a} и 2: ${ok}` : ''}`
    };
  };
  GEN.root = () => {
    const k = pick([3, 4]);
    return {
      q: `<sup class="ri">${k}</sup>${S('x')}`, ok: F(1, k + `<sup class="ri">${k}</sup>` + S(pw(k - 1))),
      wrong: [F(1, '2' + `<sup class="ri">${k}</sup>` + S('x')), F(1, k + `<sup class="ri">${k}</sup>` + S('x')), F(k, `<sup class="ri">${k}</sup>` + S(pw(k - 1)))],
      ex: `Корень ${k}-й степени = x<sup>1/${k}</sup>.<br>1/${k} вперёд, у степени: 1/${k} − 1 = −${k - 1}/${k}.<br>x<sup>−${k - 1}/${k}</sup> = 1/<sup class="ri">${k}</sup>√x<sup>${k - 1}</sup>. Число внизу = маленькая цифра над корнем.`
    };
  };

  // ---------- Уровень 3: суммы ----------
  const TERMS = {
    pow: () => { const a = R(2, 7), n = R(2, 5); return { f: { s: 1, b: cf(a, pw(n)) }, d: { s: 1, b: cf(a * n, pw(n - 1)) }, w: { s: 1, b: cf(a * n, pw(n)) }, h: 'степень вперёд, минус один' }; },
    lin: () => { const a = R(2, 9); return { f: { s: 1, b: a + 'x' }, d: { s: 1, b: '' + a }, w: { s: 1, b: a + 'x' }, h: 'x′ = 1, остаётся число' }; },
    sin: () => ({ f: { s: 1, b: 'sin x' }, d: { s: 1, b: 'cos x' }, w: { s: -1, b: 'cos x' }, h: 'по таблице' }),
    cos: () => ({ f: { s: 1, b: 'cos x' }, d: { s: -1, b: 'sin x' }, w: { s: 1, b: 'sin x' }, h: '«ко-» → минус' }),
    exp: () => ({ f: { s: 1, b: 'e<sup>x</sup>' }, d: { s: 1, b: 'e<sup>x</sup>' }, w: { s: 1, b: 'x·e<sup>x−1</sup>' }, h: 'eˣ не меняется' }),
    ln: () => ({ f: { s: 1, b: 'ln x' }, d: { s: 1, b: F(1, 'x') }, w: { s: -1, b: F(1, X2) }, h: 'по таблице' }),
    sq: () => ({ f: { s: 1, b: S('x') }, d: { s: 1, b: F(1, '2' + S('x')) }, w: { s: 1, b: F(1, S('x')) }, h: 'корень вниз, перед ним 2' }),
    c: () => { const c = R(2, 9); return { f: { s: 1, b: '' + c }, d: null, w: { s: 1, b: '' + c }, h: 'число → 0, исчезает' }; },
    tg: () => ({ f: { s: 1, b: 'tg x' }, d: { s: 1, b: F(1, 'cos<sup>2</sup>x') }, w: { s: 1, b: F(1, 'sin<sup>2</sup>x') }, h: 'по таблице' }),
    inv: () => ({ f: { s: 1, b: F(1, 'x') }, d: { s: -1, b: F(1, X2) }, w: { s: 1, b: F(1, X2) }, h: 'x<sup>−1</sup> → −x<sup>−2</sup>' }),
  };
  GEN.sum2 = () => GEN.sum(2);
  GEN.sum3 = () => GEN.sum(3);
  GEN.sumc = () => GEN.sum(2, 'c');
  GEN.sum = (cnt = 3, must) => {
    let kinds = Object.keys(TERMS).filter(k => k !== must).sort(() => Math.random() - .5).slice(0, must ? cnt - 1 : cnt);
    if (must) kinds.push(must);
    kinds.sort((a, b) => (a === 'c') - (b === 'c')); // число — в конец
    const ts = kinds.map((k, i) => {
      const t = TERMS[k](); const sg = i === 0 ? 1 : pick([1, -1]);
      t.f.s *= sg; if (t.d) t.d.s *= sg; t.w.s *= sg; return t;
    });
    const ok = join(ts.map(t => t.d));
    const wrong = ts.map((_, j) => join(ts.map((t, i) => i === j ? t.w : t.d)));
    ts.forEach((t, fi) => { if (t.d) wrong.push(join(ts.map((u, i) => i === fi ? { s: -u.d.s, b: u.d.b } : u.d))); });
    wrong.push(join(ts.map(t => t.w)));
    const ex = 'Каждое слагаемое — отдельно:<br>' + ts.map(t =>
      `(${t.f.b})′ = ${t.d ? (t.d.s * t.f.s < 0 ? M : '') + t.d.b : '0'} <span class="h">— ${t.h}</span>`).join('<br>') +
      '<br>Знаки + и − между ними сохраняем.';
    return { q: join(ts.map(t => t.f)), ok, wrong, ex };
  };

  // ---------- Уровень 4: «луковица» ----------
  const lin = (k, b) => `${k === 1 ? '' : k}x + ${b}`;
  GEN.sinkx = () => { const k = R(2, 9); return { q: `sin ${k}x`, ok: `${k} cos ${k}x`, wrong: [`cos ${k}x`, `${M}${k} cos ${k}x`, `${k} cos x`, `${M}cos ${k}x`], ex: `Снаружи sin → cos ${k}x (внутри не трогаем).<br>Внутри ${k}x → (${k}x)′ = ${k}.<br>Перемножаем: <b>${k} cos ${k}x</b>` }; };
  GEN.coskx = () => { const k = R(2, 9); return { q: `cos ${k}x`, ok: `${M}${k} sin ${k}x`, wrong: [`${M}sin ${k}x`, `${k} sin ${k}x`, `${M}${k} cos ${k}x`, `sin ${k}x`], ex: `Снаружи cos → −sin ${k}x («ко-» → минус).<br>Внутри (${k}x)′ = ${k}.<br>Перемножаем: <b>−${k} sin ${k}x</b>` }; };
  GEN.expkx = () => { const k = R(2, 9); return { q: `e<sup>${k}x</sup>`, ok: `${k}e<sup>${k}x</sup>`, wrong: [`e<sup>${k}x</sup>`, `${k}x·e<sup>${k}x−1</sup>`, `${k}e<sup>x</sup>`, `e<sup>${k}</sup>`], ex: `Снаружи eˣ не меняется: e<sup>${k}x</sup>.<br>Внутри (${k}x)′ = ${k}.<br>Перемножаем: <b>${k}e<sup>${k}x</sup></b>` }; };
  GEN.lnkx = () => { const k = R(2, 9), b = R(1, 9), g = ((a, c) => { while (c) [a, c] = [c, a % c]; return a; })(k, b);
    const alt = g > 1 ? F(k / g, lin(k / g, b / g)) : null;
    return { alt, q: `ln(${lin(k, b)})`, ok: F(k, lin(k, b)), wrong: [F(1, lin(k, b)), F(k, 'x'), F(1, k + 'x'), neg(F(k, lin(k, b)))], ex: `Снаружи ln → 1/(то, что внутри): ${F(1, lin(k, b))}.<br>Внутри (${lin(k, b)})′ = ${k}.<br>Перемножаем: <b>${F(k, lin(k, b))}</b>` + (alt ? `<br>Сокращаем на ${g} (снизу выносим ${g} за скобку): <b>${alt}</b>` : '') }; };
  GEN.powkx = () => {
    const k = R(2, 5), b = R(1, 9), n = R(2, 6), in_ = `(${lin(k, b)})`;
    const P = m => m === 1 ? in_ : `${in_}<sup>${m}</sup>`;
    return { q: P(n), ok: `${n * k}${P(n - 1)}`, wrong: [`${n}${P(n - 1)}`, `${n * k}${P(n)}`, `${k}${P(n - 1)}`, `${n * k}${P(n + 1)}`], ex: `Снаружи степень: ${n}·${P(n - 1)} (скобку не трогаем).<br>Внутри (${lin(k, b)})′ = ${k}.<br>Перемножаем: ${n}·${k} = <b>${n * k}</b> → ${n * k}${P(n - 1)}` };
  };
  GEN.sqkx = () => {
    const k = R(2, 9), b = R(1, 9), in_ = lin(k, b);
    const ok = k % 2 === 0 ? F(k / 2, S(in_)) : F(k, '2' + S(in_));
    return { q: S(in_), ok, wrong: [F(1, '2' + S(in_)), F(1, (2 * k) + S(in_)), k % 2 === 0 ? F(k, S(in_)) : F(k, S(in_)), F(k, '2' + S('x'))], ex: `Снаружи корень → ${F(1, '2' + S(in_))}.<br>Внутри (${in_})′ = ${k} → идёт наверх.<br>${F(k, '2' + S(in_))}${k % 2 === 0 ? ` = ${ok} (сократили на 2)` : ''}` };
  };
  GEN.sin2 = () => ({ q: 'sin<sup>2</sup>x', ok: '2 sin x·cos x', wrong: ['2 sin x', 'cos<sup>2</sup>x', '2 cos x', `${M}2 sin x·cos x`], ex: 'sin²x = (sin x)². Снаружи квадрат: 2·sin x.<br>Внутри (sin x)′ = cos x.<br>Перемножаем: <b>2 sin x·cos x</b> (это ещё и = sin 2x).' });
  GEN.cos2 = () => ({ q: 'cos<sup>2</sup>x', ok: `${M}2 cos x·sin x`, wrong: ['2 cos x·sin x', `${M}2 sin x`, 'sin<sup>2</sup>x', '2 cos x'], ex: 'cos²x = (cos x)². Снаружи квадрат: 2·cos x.<br>Внутри (cos x)′ = −sin x.<br>Перемножаем: <b>−2 cos x·sin x</b>' });
  GEN.tgkx = () => { const k = R(2, 9); return { q: `tg ${k}x`, ok: F(k, `cos<sup>2</sup>${k}x`), wrong: [F(1, `cos<sup>2</sup>${k}x`), neg(F(k, `cos<sup>2</sup>${k}x`)), F(k, `sin<sup>2</sup>${k}x`), F(k, 'cos<sup>2</sup>x')], ex: `Снаружи tg → ${F(1, `cos<sup>2</sup>${k}x`)}.<br>Внутри (${k}x)′ = ${k} → наверх.<br>Ответ: <b>${F(k, `cos<sup>2</sup>${k}x`)}</b>` }; };
  GEN.expx2 = () => ({ q: 'e<sup>x²</sup>', ok: '2x·e<sup>x²</sup>', wrong: ['e<sup>x²</sup>', 'x²·e<sup>x²−1</sup>', '2e<sup>x²</sup>', 'e<sup>2x</sup>'], ex: 'Снаружи eˣ не меняется: e<sup>x²</sup>.<br>Внутри (x²)′ = 2x.<br>Перемножаем: <b>2x·e<sup>x²</sup></b>' });
  GEN.sinx2 = () => ({ q: 'sin(x<sup>2</sup>)', ok: '2x·cos(x<sup>2</sup>)', wrong: ['cos(x<sup>2</sup>)', 'cos 2x', `${M}2x·cos(x<sup>2</sup>)`, '2x·sin(x<sup>2</sup>)'], ex: 'Снаружи sin → cos(x²).<br>Внутри (x²)′ = 2x.<br>Перемножаем: <b>2x·cos(x²)</b>' });

  // ---------- Уровень 5: произведение и дробь ----------
  const PRODS = [
    { q: 'x·sin x', u: 'x', v: 'sin x', du: '1', dv: 'cos x', ok: 'sin x + x·cos x', w: ['cos x', 'sin x − x·cos x', 'x·cos x'] },
    { q: 'x·cos x', u: 'x', v: 'cos x', du: '1', dv: '−sin x', ok: 'cos x − x·sin x', w: [`${M}sin x`, 'cos x + x·sin x', `${M}x·sin x`] },
    { q: 'x·e<sup>x</sup>', u: 'x', v: 'eˣ', du: '1', dv: 'eˣ', ok: 'e<sup>x</sup> + x·e<sup>x</sup>', w: ['e<sup>x</sup>', 'x·e<sup>x</sup>', '1 + e<sup>x</sup>'] },
    { q: 'x·ln x', u: 'x', v: 'ln x', du: '1', dv: '1/x', ok: 'ln x + 1', w: [F(1, 'x'), 'ln x + x', 'ln x'] },
    { q: 'x<sup>2</sup>·ln x', u: 'x²', v: 'ln x', du: '2x', dv: '1/x', ok: '2x·ln x + x', w: ['2', '2x·ln x + 1', '2x·ln x'] },
    { q: 'x<sup>2</sup>·sin x', u: 'x²', v: 'sin x', du: '2x', dv: 'cos x', ok: '2x·sin x + x<sup>2</sup>·cos x', w: ['2x·cos x', '2x·sin x − x<sup>2</sup>·cos x', 'x<sup>2</sup>·cos x'] },
    { q: 'x·arctg x', u: 'x', v: 'arctg x', du: '1', dv: '1/(1+x²)', ok: 'arctg x + ' + F('x', '1 + ' + X2), w: [F(1, '1 + ' + X2), 'arctg x − ' + F('x', '1 + ' + X2), F('x', '1 + ' + X2)] },
    { q: 'e<sup>x</sup>·sin x', u: 'eˣ', v: 'sin x', du: 'eˣ', dv: 'cos x', ok: 'e<sup>x</sup>sin x + e<sup>x</sup>cos x', w: ['e<sup>x</sup>cos x', 'e<sup>x</sup>sin x − e<sup>x</sup>cos x', 'e<sup>x</sup> + cos x'] },
  ];
  const QUOTS = [
    { q: F('sin x', 'x'), u: 'sin x', v: 'x', du: 'cos x', dv: '1', ok: F('x·cos x − sin x', X2), w: ['cos x', F('sin x − x·cos x', X2), F('x·cos x + sin x', X2)] },
    { q: F('e<sup>x</sup>', 'x'), u: 'eˣ', v: 'x', du: 'eˣ', dv: '1', ok: F('x·e<sup>x</sup> − e<sup>x</sup>', X2), w: ['e<sup>x</sup>', F('e<sup>x</sup> − x·e<sup>x</sup>', X2), F('e<sup>x</sup>', X2)] },
    { q: F('x', 'x + 1'), u: 'x', v: 'x + 1', du: '1', dv: '1', ok: F(1, '(x + 1)<sup>2</sup>'), w: ['1', neg(F(1, '(x + 1)<sup>2</sup>')), F('2x + 1', '(x + 1)<sup>2</sup>')] },
    { q: F('ln x', 'x'), u: 'ln x', v: 'x', du: '1/x', dv: '1', ok: F('1 − ln x', X2), w: [F(1, 'x'), F('ln x − 1', X2), F(1, X2)] },
    { q: F('x<sup>2</sup>', 'x − 1'), u: 'x²', v: 'x − 1', du: '2x', dv: '1', ok: F('x<sup>2</sup> − 2x', '(x − 1)<sup>2</sup>'), w: ['2x', F('3x<sup>2</sup> − 2x', '(x − 1)<sup>2</sup>'), F('2x', '(x − 1)<sup>2</sup>')] },
  ];
  PRODS.forEach((p, i) => { GEN['pr' + i] = () => ({ q: p.q, ok: p.ok, wrong: p.w, ex: `Произведение: (u·v)′ = u′·v + u·v′<br>u = ${p.u}, u′ = ${p.du}<br>v = ${p.v}, v′ = ${p.dv}<br>${p.du}·${p.v} + ${p.u}·${p.dv} → <b>${p.ok}</b>` }); });
  QUOTS.forEach((p, i) => { GEN['qu' + i] = () => ({ q: p.q, ok: p.ok, wrong: p.w, ex: `Дробь: (u/v)′ = (u′·v − u·v′) / v²<br>u = ${p.u}, u′ = ${p.du}<br>v = ${p.v}, v′ = ${p.dv}<br>(${p.du}·(${p.v}) − ${p.u}·${p.dv}) / (${p.v})² → <b>${p.ok}</b>` }); });

  // ---------- Уровень 6: как в контрольной ----------
  const MX = root.MX;
  const KR = [ // варианты с фото (4 полоски по 3 функции)
    'arcsin^2(x - sqrt(2x - 1/x))', 'ln(x - 1)/(1 - x)', 'cos x*arctg(1 + 1/x)',
    'arctg(x + ln(2x - sqrt(x + x^2)))', 'cos^2(2 + 3x)/(1 - 2x + x^2)', 'e^(-x^2)*sin(x^3)',
    '2^(1/x)*ln(x + sqrt(x)*ln x)', 'arctg^2(x^3 - e^(-x))', 'x*sin(3 - 2x)/(1 - x + x^2)',
    'arctg(1/x^2 - sqrt(x - sqrt(2x + x^2)))', 'ln^2(3 - 2x)/(1 - x + x^2)', 'e^(1 - x^2)*sin(x^3)',
    'ctg^3(x*sqrt(3x + sqrt(x)))', 'ln(10x^3)/(1 - x^2)', 'arccos(1 - x^2)*sin x', // фото 19.12
  ];
  const lin6 = () => pick([`x - ${R(1, 4)}`, `${R(3, 7)} - ${R(2, 3)}x`, `${R(2, 5)}x + ${R(1, 6)}`, `${R(2, 5)} + ${R(2, 4)}x`]);
  const den = () => pick(['1 - x + x^2', `1 - ${R(2, 3)}x + x^2`, `x^2 + ${R(1, 5)}`, `${R(2, 4)} - x`, '1 - x', `x^2 - ${R(2, 3)}x + ${R(3, 6)}`]);
  const trig = () => pick(['sin', 'cos']);
  const GX = {
    g1: () => pick([ // квадрат снаружи
      () => `arcsin^2(${pick(['x - sqrt(2x - 1/x)', `sqrt(x)/${R(2, 4)}`, `(x^2 - 1)/(x^2 + ${R(1, 4)})`, `x/${R(2, 5)}`])})`,
      () => `arctg^2(${pick([`x^3 - e^(-x)`, `x^${R(2, 4)} - e^(-${R(2, 3)}x)`, `${R(2, 4)}x + ln x`, 'sqrt(x) - 1/x^2', `x - sqrt(${R(2, 4)}x + x^2)`])})`,
      () => `ln^2(${pick([`${R(3, 7)} - 2x`, `x^2 + ${R(1, 5)}`, `${R(2, 4)}x + sqrt(x)`, `${R(2, 5)}x - 1`])})`,
      () => `${pick(['cos', 'sin', 'tg'])}^2(${R(1, 4)} + ${R(2, 5)}x)`,
      () => `sqrt(${pick(['arctg', 'ln'])}(${R(2, 5)}x + ${R(1, 3)}))`,
    ])(),
    g2: () => pick([ // дробь
      () => `ln(${lin6()})/(${den()})`,
      () => `ln^2(${R(3, 6)} - 2x)/(${den()})`,
      () => `cos^2(${R(1, 4)} + ${R(2, 4)}x)/(${den()})`,
      () => `x*${trig()}(${R(2, 5)} - ${R(2, 3)}x)/(${den()})`,
      () => `e^(${R(2, 3)}x)/(${den()})`,
      () => `arctg(${R(2, 4)}x)/(${pick(['x^2 + 1', 'sqrt(x)', '1 - x'])})`,
    ])(),
    g3: () => pick([ // произведение
      () => `${trig()} x*arctg(${R(1, 3)} + ${R(1, 3)}/x)`,
      () => `e^(${pick(['-x^2', `${R(1, 3)} - x^2`, `-${R(2, 3)}x`])})*${trig()}(x^${R(2, 3)})`,
      () => `${R(2, 5)}^(1/x)*ln(x + sqrt(x)*ln x)`,
      () => `${R(2, 3)}^(${R(1, 3)}/x)*ln(x^2 + ${R(1, 4)})`,
      () => `x^${R(2, 3)}*arcsin(x/${R(2, 4)})`,
      () => `sqrt(x)*arctg(${R(2, 4)}x)`,
      () => `${trig()} ${R(2, 4)}x*ln(x^2 + ${R(1, 3)})`,
    ])(),
    g4: () => pick([ // много слоёв
      () => `arctg(x + ln(${R(2, 3)}x - sqrt(x + x^2)))`,
      () => `ln(x + sqrt(x^2 + ${R(1, 5)}))`,
      () => `sqrt(x + sqrt(x + ${R(1, 4)}))`,
      () => `tg(ln(x^2 + ${R(1, 4)}))`,
      () => `arctg(sqrt(${R(2, 4)}x + 1) - ln x)`,
      () => `ln(arctg(${R(2, 4)}x))`,
      () => `e^(sin(${R(2, 3)}x))*cos(x^2)`,
      () => `arcsin(1/x - x/${R(3, 5)})`,
    ])(),
  };
  const mk6 = txt => { const f = MX.parse(txt); return { q: MX.H(f), fx: txt, ok: MX.H(MX.deriv(f)), ex: 'Решение по кусочкам (сначала середины, потом целиком):' + MX.steps(f) }; };
  KR.forEach((t, i) => { GEN['k' + i] = () => Object.assign({ ask: '📝 Из контрольной — найди производную' }, mk6(t)); });
  Object.keys(GX).forEach(k => { GEN[k] = () => mk6(GX[k]()); });
  const K6 = KR.map((_, i) => 'k' + i);

  // ---------- Уровень «Луковица: мои ошибки» (19.12 — примеры, где пользователь ошибался) ----------
  const trap = (txt, t) => { const f = MX.parse(txt); return { q: MX.H(f), fx: txt, ok: MX.H(MX.deriv(f)), ex: `<div class="cardex">⚠️ ${t}</div>Решение по кусочкам:` + MX.steps(f) }; };
  const MY = {
    mPair: () => { const k = R(2, 7), fn = pick(['sin', 'cos']); return pick([
      () => trap(`${fn}(${k}x)`, `${fn} ${k}x — число ${k}x стоит <b>внутри</b> ${fn}. Это НЕ ${fn}<sup>${k}</sup>x!<br>(${fn} u)′ = ${fn === 'sin' ? 'cos u' : '−sin u'}, u′ = ${k}.`),
      () => trap(`${fn}^${k}(x)`, `${fn}<sup>${k}</sup>x = (${fn} x)<sup>${k}</sup> — <b>степень снаружи</b>. Это НЕ ${fn} ${k}x!<br>Степень вперёд, у степени минус один, × (${fn} x)′.`),
    ])(); },
    mLn: () => { const b = R(1, 5), k = R(2, 6), u = pick(['tg x', 'sin x', 'cos x', `x^2 + ${b}`, `${k}x^3`, `e^x + ${b}`, 'ctg x']);
      const pu = MX.parse(u), hu = MX.H(pu), hd = MX.H(MX.deriv(pu));
      return trap(`ln(${u})`, `(ln u)′ = u′/u. Внизу — <b>вся середина u</b>, а не x!<br>
        середина: u = ${hu}<br>множитель: u′ = ${hd}<br>ответ: y′ = ${F(hd, hu)} (потом можно сократить)<br>
        Раньше ошибался так: (ln(tg x))′ = 1/x·cos²x ❌ → надо 1/tg x · 1/cos²x.`); },
    mSq: () => { const b = R(1, 6), u = pick(['tg x', 'sin x', 'cos x', `x^2 + ${b}`, 'ln x', `e^x + ${b}`]);
      const pu = MX.parse(u), hu = MX.H(pu), hd = MX.H(MX.deriv(pu));
      return trap(`sqrt(${u})`, `(√u)′ = u′/(2√u). Под корнем остаётся <b>та же середина</b>, ничего не меняем!<br>
        середина: u = ${hu}<br>множитель: u′ = ${hd}<br>ответ: y′ = ${F(hd, '2√(' + hu + ')')}<br>
        Корень — <b>только над серединой u</b>. Всё, что пришло из u′, стоит рядом с корнем, а не под ним.<br>
        Раньше ошибался так: под корень попадал cos x или cos²x ❌`); },
    mTrig: () => { const k = R(2, 5), n = R(2, 4); return trap(`${pick(['cos', 'cos', 'sin', 'tg'])}^${n}(${k}x)`,
      `Три слоя: степень → функция → ${k}x. Середина <b>${k}x везде остаётся ${k}x</b> (не x!).<br>(cos u)′ = <b>−</b>sin u — минус не теряем.<br>Раньше ошибался так: (cos³2x)′ = −3cos²x·2cos x ❌`); },
    mExp: () => { const k = R(2, 5); return trap(pick(['e^(x^2)', `e^(${k}x^2)`, 'e^(-x^2)', 'e^(sin x)', 'e^(cos x)', 'e^(x^3)', `e^(sqrt(x))`]),
      'Показатель у e <b>переписываем без изменений</b>, потом × его производная.<br>Раньше ошибался так: (e<sup>x²</sup>)′ = 2x·e<sup>2x</sup> ❌ → надо 2x·e<sup>x²</sup>.'); },
    mPow: () => { const k = R(2, 5), b = R(1, 7), n = R(3, 6), u = pick([`${k}x + ${b}`, `x^3 + ${b}`, `x^2 - ${k}x`, `${b} - ${k}x`]);
      const pu = MX.parse(u), hu = MX.H(pu), hd = MX.H(MX.deriv(pu));
      return trap(`(${u})^${n}`, `Степень ${n} вперёд, у скобки <b>${n} − 1 = ${n - 1}</b>, внутри скобки <b>ничего не меняем</b>, потом × производная скобки.<br>
        середина: u = ${hu}<br>множитель: u′ = ${hd}<br>ответ: y′ = ${n} · (${hu})<sup>${n - 1}</sup> · (${hd})<br>
        Вперёд выходит <b>только степень ${n}</b> — числа из скобки вперёд не выносим. У u′ икс от kx пропадает, а знак минус остаётся.<br>
        Раньше ошибался так: (…)⁵ → 10(…), x³ внутри → x², (7 − 4x)⁶ → 35(…)⁵·4x ❌`); },
    mInv: () => { const a = R(2, 6), k = R(2, 4), b = R(1, 5), n = R(2, 3);
      const [c, u, m] = pick([[a, 'x', n], [1, `x^2 + ${b}`, 1], [a, `${k}x + ${b}`, n]]);
      const pu = MX.parse(u), hu = MX.H(pu), hd = MX.H(MX.deriv(pu)), hb = u === 'x' ? 'x' : `(${hu})`;
      return trap(m === 1 ? `${c}/(${u})` : `${c}/${u === 'x' ? 'x' : '(' + u + ')'}^${m}`,
      `Дробь → степень с минусом: a/uⁿ = a·u<sup>−n</sup>. Число a <b>не теряем</b>: a·(−n).<br>
        переписали: y = ${c}·${hb}<sup>−${m}</sup><br>середина: u = ${hu}, множитель: u′ = ${hd}<br>
        степень: −${m} вперёд, у скобки −${m} − 1 = <b>−${m + 1}</b> (внизу степень <b>растёт</b>: ${m} → ${m + 1})<br>
        ответ: y′ = ${c}·(−${m})·${hb}<sup>−${m + 1}</sup>·(${hd})<br>
        Раньше ошибался так: (1/x²)′ = −1/x³ (терял число 2); 4/(4x+4)³ → −16x/(4x+4)² (степень уменьшил, икс оставил) ❌`); },
  };
  Object.keys(MY).forEach(k => { GEN[k] = () => Object.assign({ ask: '⚠️ Ловушка — найди производную' }, MY[k]()); });
  const MYK = Object.keys(MY);

  // ---------- Уровень 7: разбор по шагам (тренажёр сам режет пример на кусочки) ----------
  const G7 = {
    a: () => `${pick(['ctg', 'tg', 'sin', 'cos', 'arctg'])}^${R(2, 3)}(${pick([`x*sqrt(${R(2, 5)}x + sqrt(x))`, `x*sqrt(${R(2, 5)}x + 1)`, `${R(2, 5)}x + sqrt(x)`, `x^2 + ${R(2, 5)}x`, `sqrt(x)*${R(2, 4)}x`])})`,
    b: () => pick([`ln(${R(2, 12)}x^${R(2, 4)})/(1 - x^2)`, `ln(${R(2, 9)}x^${R(2, 3)})/(x^2 + ${R(1, 5)})`, `ln(${R(2, 5)}x + ${R(1, 4)})/(1 - x^2)`,
      `sin(${R(2, 5)}x)/(1 - x^2)`, `e^(${R(2, 4)}x)/(x^2 + ${R(1, 5)})`, `ln(x^2 + ${R(1, 5)})/(${R(2, 5)} - x)`]),
    c: () => pick(['arccos(1 - x^2)*sin x', `arccos(${R(2, 4)}x)*sin x`, 'arcsin(1 - x^2)*cos x', `arctg(1 - x^2)*sin(${R(2, 4)}x)`,
      'arccos(x^2)*ln x', `arcsin(x/${R(2, 4)})*e^x`, `arctg(${R(2, 4)}x)*cos x`]),
  };
  const PHOTO = KR.slice(-3);
  const TYPE_POOL = [ // пары «похоже, но снаружи другое»
    'ctg^3(x)', 'ctg(x^3)', 'sin^2(3x)', 'sin(x^2)', 'sin(x)*ln(x)', 'sin(x*ln x)', 'ln(x)/x', 'ln(x/(x + 1))',
    'sqrt(x^2 + 1)', 'sqrt(x)*cos x', 'e^(x^2)', 'e^x*x^2', '(x^2 + 1)^5', 'x^2 + sin x', 'arccos(1 - x^2)*sin x',
    'arccos((1 - x^2)*sin x)', 'ln(10x^3)/(1 - x^2)', 'ln(10x^3/(1 - x^2))', 'ctg^3(x*sqrt(3x + sqrt(x)))', 'x*sqrt(3x + sqrt(x))',
    'tg(x)^2 + 1', 'arctg(sqrt(x))', 'cos x/(x^2 + 1)', 'e^(sin x)',
  ];
  Object.keys(G7).forEach(k => { GEN['g7' + k] = () => mk6(G7[k]()); });
  // Список функций для разбора: src — массив, 'type' (что снаружи?) или буквы генераторов 'abc'
  function guideList(gd) {
    if (gd.src === 'type') return TYPE_POOL.slice().sort(() => Math.random() - .5).slice(0, gd.n);
    if (Array.isArray(gd.src)) return gd.src.slice(0, gd.n);
    const out = []; for (let i = 0; i < gd.n; i++) out.push(G7[gd.src[i % gd.src.length]]()); return out;
  }

  const LEVELS = [
    { id: 1, ico: '📋', name: 'Таблица', sub: '17 формул: сначала формула, потом примеры', keys: TABLE.flatMap((_, i) => ['t' + i, 'r' + i, 'e' + i]) },
    { id: 2, ico: '🔢', name: 'Числа, степени, корни', sub: '5x³, 3/x², 4√x', keys: ['pow', 'pow', 'inv', 'sqrt', 'sqrt', 'root'] },
    { id: 3, ico: '➕', name: 'Суммы', sub: 'x³ + sin x − 5', keys: ['sum2', 'sumc', 'sum3'] },
    { id: 4, ico: '🧅', name: 'Луковица', sub: 'sin 3x, (2x+1)⁵, √(5x+2)', keys: ['sinkx', 'coskx', 'expkx', 'lnkx', 'powkx', 'sqkx', 'sin2', 'cos2', 'tgkx', 'expx2', 'sinx2'] },
    { id: 8, num: '4+', ico: '⚠️', name: 'Луковица: мои ошибки', sub: 'sin 5x / sin⁵x, ln(tg x), √(tg x), cos³(2x), e^(x²)', keys: MYK },
    { id: 5, ico: '✖️', name: 'Произведение и дробь', sub: 'x·sin x, eˣ/x', keys: PRODS.map((_, i) => 'pr' + i).concat(QUOTS.map((_, i) => 'qu' + i)) },
    { id: 6, ico: '🧩', name: 'Как в контрольной', sub: 'arcsin²(…), ln(x−1)/(1−x), eˣ·sin x³', keys: K6.concat(['g1', 'g2', 'g3', 'g4']) },
    { id: 7, ico: '🪜', name: 'Разбор по шагам', sub: 'ctg³(x√(3x+√x)), ln(10x³)/(1−x²), arccos(1−x²)·sin x', keys: ['g7a', 'g7b', 'g7c'].concat(K6.slice(-3)) },
  ];

  // ---------- Дорожки: учим по одной формуле ----------
  const EX0 = EXS.map(g => g());
  const T = i => {
    const t = TABLE[i], e2 = EXS[i]();
    return [
      { t: t.q + ' <small>→</small> ' + t.ok, card: `<div class="big2 m">(${t.q})′ = ${t.ok}</div><div class="cardex">${t.ex}</div>`, keys: ['t' + i, 'r' + i], seq: ['t' + i, 'r' + i, 't' + i, 'r' + i, 't' + i], note: '5 заданий на саму формулу' },
      { t: '✏️ Примеры: (' + EX0[i].q + ')′', ex: true, card: `<div class="hint">Формула, которую ты только что выучил:</div><div class="big2 m">(${t.q})′ = ${t.ok}</div><div class="hint">Теперь применяем её к примерам:</div><div class="ex1 m">(${EX0[i].q})′ = ${EX0[i].ok}${e2.q !== EX0[i].q ? `<br>(${e2.q})′ = ${e2.ok}` : ''}</div>`, keys: ['e' + i], seq: ['e' + i, 'e' + i, 'e' + i, 'e' + i, 'e' + i], note: '5 примеров на эту формулу' },
    ];
  };
  const REV = (name, idx) => ({ t: '🔁 Повтор: ' + name, review: true, card: `<div class="cardex">Повторяем только этот блок:</div>` + idx.map(i => `<div class="m rowf">(${TABLE[i].q})′ = ${TABLE[i].ok}</div>`).join(''), keys: idx.flatMap(i => ['e' + i, 'r' + i, 'e' + i]) });
  const C = (t, formula, ex, keys) => ({ t, card: `<div class="big2 m">${formula}</div><div class="cardex">${ex}</div>`, keys });
  const BLOCKS = [[0, 1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12], [13, 14, 15, 16]];
  const BN = ['числа и степени', 'e и логарифмы', 'тригонометрия', 'арки'];
  const PATHS = {
    1: BLOCKS.flatMap((b, k) => b.flatMap(T).concat([REV(BN[k], b)])),
    2: [
      C('Число перед степенью', '(a·x<sup>n</sup>)′ = a·n·x<sup>n−1</sup>', 'Степень вперёд и умножаем на число, у степени минус один.<br>Пример: <span class="m">(5x<sup>3</sup>)′ = 15x<sup>2</sup></span>', ['pow']),
      C('Икс в знаменателе', `${F('a', 'x<sup>n</sup>')} → −${F('a·n', 'x<sup>n+1</sup>')}`, `Дробь = степень с минусом. Не теряй число впереди!<br>Пример: <span class="m">(${F(3, X2)})′ = −${F(6, 'x<sup>3</sup>')}</span>`, ['inv']),
      C('Число перед корнем', `(a√x)′ = ${F('a', '2' + S('x'))}`, `Число идёт <b>наверх</b>, двойка остаётся внизу. Если можно — сокращаем.<br>Пример: <span class="m">(4√x)′ = ${F(4, '2' + S('x'))} = ${F(2, S('x'))}</span>`, ['sqrt']),
      C('Корни 3-й и 4-й степени', `(<sup class="ri">3</sup>${S('x')})′ = ${F(1, '3<sup class="ri">3</sup>' + S(X2))}`, 'Внизу — цифра корня, под корнем степень на 1 меньше.', ['root']),
      { t: '🔁 Повтор уровня', review: true, card: '<div class="cardex">Всё вперемешку, но только из этого уровня.</div>', keys: ['pow', 'inv', 'sqrt', 'root'] },
    ],
    3: [
      C('Два слагаемых', '(u + v)′ = u′ + v′', 'Каждое — отдельно, знаки сохраняем.<br>Пример: <span class="m">(x<sup>3</sup> − sin x)′ = 3x<sup>2</sup> − cos x</span>', ['sum2']),
      C('Число в конце исчезает', '(… + 5)′ = … + 0', 'Отдельное число → 0, его просто не пишем.<br>Пример: <span class="m">(x<sup>2</sup> + 7)′ = 2x</span>', ['sumc']),
      C('Три слагаемых', '(u + v − w)′ = u′ + v′ − w′', 'Так же, только длиннее. Следи за минусом у cos!', ['sum3']),
    ],
    4: [
      C('sin kx', '(sin 3x)′ = 3 cos 3x', 'Снаружи sin → cos (середину не трогаем), × производная середины (3x)′ = 3.', ['sinkx']),
      C('cos kx', '(cos 3x)′ = −3 sin 3x', 'cos → −sin, × (3x)′ = 3. Минус не теряем!', ['coskx']),
      C('e в степени kx', '(e<sup>3x</sup>)′ = 3e<sup>3x</sup>', 'eˣ не меняется, × производная степени.', ['expkx', 'expx2']),
      C('ln(kx + b)', `(ln(2x + 1))′ = ${F(2, '2x + 1')}`, 'ln → 1/(середина), производная середины — наверх.', ['lnkx']),
      { t: '🔁 Повтор: sin, cos, e, ln', review: true, card: '<div class="cardex">Только 4 прошлых типа вперемешку.</div>', keys: ['sinkx', 'coskx', 'expkx', 'lnkx'] },
      C('Скобка в степени', '((2x + 1)<sup>5</sup>)′ = 10(2x + 1)<sup>4</sup>', 'Степень вперёд, у степени минус 1, скобку не трогаем, × (2x + 1)′ = 2.', ['powkx']),
      C('Корень из скобки', `(${S('5x + 2')})′ = ${F(5, '2' + S('5x + 2'))}`, 'Корень → 1/(2√…), производная середины — наверх.', ['sqkx']),
      C('sin²x и cos²x', '(sin<sup>2</sup>x)′ = 2 sin x·cos x', 'sin²x = (sin x)². Снаружи квадрат → 2 sin x, × (sin x)′ = cos x.', ['sin2', 'cos2']),
      C('tg kx и sin(x²)', `(tg 3x)′ = ${F(3, 'cos<sup>2</sup>3x')}`, 'Тот же приём: снаружи по таблице, × производная середины.', ['tgkx', 'sinx2']),
      { t: '🔁 Повтор уровня', review: true, card: '<div class="cardex">Все луковицы вперемешку.</div>', keys: ['sinkx', 'coskx', 'expkx', 'lnkx', 'powkx', 'sqkx', 'sin2', 'cos2', 'tgkx', 'expx2', 'sinx2'] },
    ],
    8: [
      C('sin 5x или sin⁵x?', '(sin 5x)′ = 5 cos 5x &nbsp;|&nbsp; (sin<sup>5</sup>x)′ = 5 sin<sup>4</sup>x·cos x', 'Сначала спроси: <b>что снаружи?</b><br>sin 5x — снаружи sin, внутри 5x.<br>sin⁵x = (sin x)⁵ — снаружи степень.', ['mPair']),
      C('ln(…): внизу вся середина', `(ln u)′ = ${F('u′', 'u')}`, `Пример: <span class="m">(ln(tg x))′ = ${F(1, 'tg x')}·${F(1, 'cos<sup>2</sup>x')}</span><br>Внизу tg x, а не x. И cos²x — в знаменателе.`, ['mLn']),
      C('√(…): под корнем та же середина', `(${S('u')})′ = ${F('u′', '2' + S('u'))}`, `Пример: <span class="m">(${S('tg x')})′ = ${F(1, '2' + S('tg x') + '·cos<sup>2</sup>x')}</span>`, ['mSq']),
      C('cos³(2x): минус и середина', '(cos<sup>3</sup>2x)′ = 3cos<sup>2</sup>2x·(−sin 2x)·2', 'Три слоя: степень → cos → 2x. Каждый слой — множитель.<br>2x остаётся 2x везде, у cos — минус.<br>Ответ: <span class="m">−6 cos<sup>2</sup>2x·sin 2x</span>', ['mTrig']),
      { t: '🔁 Повтор: sin, ln, √, cos³', review: true, card: '<div class="cardex">4 прошлые ловушки вперемешку.</div>', keys: ['mPair', 'mLn', 'mSq', 'mTrig'] },
      C('e в степени: показатель не трогаем', '(e<sup>x²</sup>)′ = 2x·e<sup>x²</sup>', 'Наверху остаётся <b>то же самое</b> (x², а не 2x), потом × производная показателя.', ['mExp']),
      C('Скобка в степени', '((2x + 1)<sup>5</sup>)′ = 5(2x + 1)<sup>4</sup>·2', 'Пиши 3 строчки, не считай в уме:<br>середина: u = 2x + 1<br>множитель: u′ = 2<br>ответ: 5u⁴·u′ = 10(2x + 1)⁴', ['mPow']),
      C('Число в дроби не теряем', `(${F(1, X2)})′ = (x<sup>−2</sup>)′ = −2x<sup>−3</sup> = −${F(2, 'x<sup>3</sup>')}`, 'Дробь → степень с минусом, степень (вместе с минусом) — вперёд.', ['mInv']),
      { t: '🎯 Все мои ошибки вперемешку', review: true, card: '<div class="cardex">Все ловушки вперемешку. Перед каждым примером: что снаружи? что внутри? середину переписываю без изменений.</div>', keys: MYK },
    ],
    5: [
      C('Произведение', '(u·v)′ = u′·v + u·v′', 'Первую меняем, вторую оставляем + первую оставляем, вторую меняем.<br>Пример: <span class="m">(x·sin x)′ = sin x + x cos x</span>', PRODS.map((_, i) => 'pr' + i)),
      C('Дробь', `(u/v)′ = ${F('u′v − uv′', 'v<sup>2</sup>')}`, 'Начинаем с u′ (верх), посередине минус, внизу квадрат знаменателя.', QUOTS.map((_, i) => 'qu' + i)),
      { t: '🔁 Повтор уровня', review: true, card: '<div class="cardex">Произведения и дроби вперемешку.</div>', keys: PRODS.map((_, i) => 'pr' + i).concat(QUOTS.map((_, i) => 'qu' + i)) },
    ],
    6: [
      C('Квадрат снаружи: arcsin², ln²', '(f<sup>2</sup>(u))′ = 2f(u)·f′(u)·u′', `Три слоя: квадрат → функция → середина. Каждый слой даёт множитель.<br>Пример: <span class="m">(ln<sup>2</sup>(3 − 2x))′ = 2 ln(3 − 2x)·${F(1, '3 − 2x')}·(−2)</span>`, ['g1']),
      C('Дробь с ln, cos² и многочленом', `(u/v)′ = ${F('u′v − uv′', 'v<sup>2</sup>')}`, 'Сначала отдельно u′ и v′ (там своя луковица), потом подставляем в формулу дроби.', ['g2']),
      C('Произведение с луковицей', '(u·v)′ = u′v + uv′', `Пример: <span class="m">(e<sup>−x<sup>2</sup></sup>·sin x<sup>3</sup>)′ = −2x e<sup>−x<sup>2</sup></sup>·sin x<sup>3</sup> + e<sup>−x<sup>2</sup></sup>·3x<sup>2</sup>cos x<sup>3</sup></span>`, ['g3']),
      C('Много слоёв', '(f(g(h)))′ = f′·g′·h′', 'arctg(x + ln(2x − √…)) — снимаем по одному слою снаружи внутрь и всё перемножаем.', ['g4']),
      { t: '📝 Варианты из контрольной', review: true, card: '<div class="cardex">Функции с твоих фото — вперемешку.</div>', keys: K6 },
    ],
    7: [
      { t: '🔎 Что сделано последним?', guide: { src: 'type', n: 8, type: true }, note: '8 быстрых вопросов «что снаружи»',
        card: `<div class="cardex">Любой длинный пример решается одним вопросом, который задаём снова и снова:<br><b>«Какое действие сделано ПОСЛЕДНИМ?»</b><br><br>
        Представь, что считаешь на калькуляторе. Какую кнопку нажмёшь в самом конце — то и снаружи:</div>
        <div class="ex1 m">ctg<sup>3</sup>(x) → в конце возводим в куб → <b>степень</b><br>ctg(x<sup>3</sup>) → в конце берём ctg → <b>функция</b><br>sin x·ln x → в конце умножаем → <b>произведение</b><br>${F('ln x', 'x')} → в конце делим → <b>дробь</b></div>` },
      { t: 'Степень снаружи: ctg³(…)', guide: { src: 'a', n: 2 }, note: '2 примера по шагам',
        card: `<div class="cardex">ctg<sup>3</sup>(…) — это (ctg(…))<sup>3</sup>. Снимаем слои снаружи внутрь:</div>
        <div class="ex1">1) куб: (u<sup>3</sup>)′ = 3u<sup>2</sup><br>2) ctg: (ctg u)′ = −${F(1, 'sin<sup>2</sup>u')}<br>3) середина — её производная<br>→ всё <b>перемножаем</b></div>
        <div class="cardex">Тренажёр будет спрашивать по одному шагу. Ошибся — покажет, как надо, и пойдём дальше.</div>` },
      { t: 'Дробь: ln(…)/(…)', guide: { src: 'b', n: 2 }, note: '2 примера по шагам',
        card: `<div class="big2 m">(u/v)′ = ${F('u′·v − u·v′', 'v<sup>2</sup>')}</div><div class="cardex">u — верх, v — низ. Сначала находим u′ и v′ <b>отдельно</b> (там может быть своя луковица), потом подставляем.<br>
        Пример: u = ln(10x<sup>3</sup>) → u′ = ${F(1, '10x<sup>3</sup>')}·30x<sup>2</sup> = ${F(3, 'x')}</div>` },
      { t: 'Произведение: arccos(…)·sin x', guide: { src: 'c', n: 2 }, note: '2 примера по шагам',
        card: `<div class="big2 m">(u·v)′ = u′·v + u·v′</div><div class="cardex">u = arccos(1 − x<sup>2</sup>) — это луковица: (arccos u)′ = −${F(1, S('1 − u<sup>2</sup>'))}, × (1 − x<sup>2</sup>)′ = −2x.<br>v = sin x → v′ = cos x.</div>` },
      { t: '📝 Твои 3 примера с фото', guide: { src: PHOTO, n: 3 }, note: '3 примера с листочка — по шагам', card: '<div class="cardex">Те самые три примера с твоего листочка. Решаем по шагам.</div>' },
      { t: '🎲 Похожие вперемешку', review: true, guide: { src: 'abc', n: 3 }, note: '3 новых примера по шагам', card: '<div class="cardex">Новые примеры того же вида. Каждый раз — другие числа.</div>' },
      { t: '🏁 Сам целиком (без разбора)', review: true, card: '<div class="cardex">Теперь — весь ответ сразу, как в контрольной. Застрял — жми 💡 Подсказка.</div>', keys: ['g7a', 'g7b', 'g7c'].concat(K6.slice(-3)) },
    ],
  };

  // Собрать вопрос: ответ вводится сам, проверяется по значениям (любая верная запись засчитывается)
  function make(key) {
    const g = GEN[key]();
    const rev = !!g.pre;
    const qt = g.fx || MX.h2t(g.q), ot = MX.h2t(g.ok);
    const chk = rev ? { mode: 'rev', d: MX.parse(qt) } : { mode: 'fwd', f: MX.parse(qt) };
    const letters = ['a', 'n', 'C'].filter(l => new RegExp(l === 'C' ? '[Cc](?![a-z])' : `(^|[^a-z])${l}(?![a-z])`).test(qt + ' ' + ot));
    return { key, q: g.q, ok: g.ok, alt: g.alt, ex: g.ex, ask: g.ask || (rev ? '' : ''), pre: g.pre, rev, chk, letters };
  }
  const check = (q, text) => MX.check(q.chk, text);

  root.DERIV = { GEN, LEVELS, TABLE, PATHS, make, check, F, S, KR, GX, guideList };
})(typeof window !== 'undefined' ? window : globalThis);
