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
  const lin = (k, b) => `${k}x + ${b}`;
  GEN.sinkx = () => { const k = R(2, 9); return { q: `sin ${k}x`, ok: `${k} cos ${k}x`, wrong: [`cos ${k}x`, `${M}${k} cos ${k}x`, `${k} cos x`, `${M}cos ${k}x`], ex: `Снаружи sin → cos ${k}x (внутри не трогаем).<br>Внутри ${k}x → (${k}x)′ = ${k}.<br>Перемножаем: <b>${k} cos ${k}x</b>` }; };
  GEN.coskx = () => { const k = R(2, 9); return { q: `cos ${k}x`, ok: `${M}${k} sin ${k}x`, wrong: [`${M}sin ${k}x`, `${k} sin ${k}x`, `${M}${k} cos ${k}x`, `sin ${k}x`], ex: `Снаружи cos → −sin ${k}x («ко-» → минус).<br>Внутри (${k}x)′ = ${k}.<br>Перемножаем: <b>−${k} sin ${k}x</b>` }; };
  GEN.expkx = () => { const k = R(2, 9); return { q: `e<sup>${k}x</sup>`, ok: `${k}e<sup>${k}x</sup>`, wrong: [`e<sup>${k}x</sup>`, `${k}x·e<sup>${k}x−1</sup>`, `${k}e<sup>x</sup>`, `e<sup>${k}</sup>`], ex: `Снаружи eˣ не меняется: e<sup>${k}x</sup>.<br>Внутри (${k}x)′ = ${k}.<br>Перемножаем: <b>${k}e<sup>${k}x</sup></b>` }; };
  GEN.lnkx = () => { const k = R(2, 9), b = R(1, 9); return { q: `ln(${lin(k, b)})`, ok: F(k, lin(k, b)), wrong: [F(1, lin(k, b)), F(k, 'x'), F(1, k + 'x'), neg(F(k, lin(k, b)))], ex: `Снаружи ln → 1/(то, что внутри): ${F(1, lin(k, b))}.<br>Внутри (${lin(k, b)})′ = ${k}.<br>Перемножаем: <b>${F(k, lin(k, b))}</b>` }; };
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

  const LEVELS = [
    { id: 1, ico: '📋', name: 'Таблица', sub: '17 главных формул', keys: TABLE.flatMap((_, i) => ['t' + i, 'r' + i]) },
    { id: 2, ico: '🔢', name: 'Числа, степени, корни', sub: '5x³, 3/x², 4√x', keys: ['pow', 'pow', 'inv', 'sqrt', 'sqrt', 'root'] },
    { id: 3, ico: '➕', name: 'Суммы', sub: 'x³ + sin x − 5', keys: ['sum2', 'sumc', 'sum3'] },
    { id: 4, ico: '🧅', name: 'Луковица', sub: 'sin 3x, (2x+1)⁵, √(5x+2)', keys: ['sinkx', 'coskx', 'expkx', 'lnkx', 'powkx', 'sqkx', 'sin2', 'cos2', 'tgkx', 'expx2', 'sinx2'] },
    { id: 5, ico: '✖️', name: 'Произведение и дробь', sub: 'x·sin x, eˣ/x', keys: PRODS.map((_, i) => 'pr' + i).concat(QUOTS.map((_, i) => 'qu' + i)) },
  ];

  // ---------- Дорожки: учим по одной формуле ----------
  const T = i => ({ t: TABLE[i].q + ' <small>→</small> ' + TABLE[i].ok, card: `<div class="big2 m">(${TABLE[i].q})′ = ${TABLE[i].ok}</div><div class="cardex">${TABLE[i].ex}</div>`, keys: ['t' + i, 'r' + i], alt: true });
  const REV = (name, idx) => ({ t: '🔁 Повтор: ' + name, review: true, card: `<div class="cardex">Повторяем только этот блок:</div>` + idx.map(i => `<div class="m rowf">(${TABLE[i].q})′ = ${TABLE[i].ok}</div>`).join(''), keys: idx.flatMap(i => ['t' + i, 'r' + i]) });
  const C = (t, formula, ex, keys) => ({ t, card: `<div class="big2 m">${formula}</div><div class="cardex">${ex}</div>`, keys });
  const BLOCKS = [[0, 1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12], [13, 14, 15, 16]];
  const BN = ['числа и степени', 'e и логарифмы', 'тригонометрия', 'арки'];
  const PATHS = {
    1: BLOCKS.flatMap((b, k) => b.map(T).concat([REV(BN[k], b)])),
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
    5: [
      C('Произведение', '(u·v)′ = u′·v + u·v′', 'Первую меняем, вторую оставляем + первую оставляем, вторую меняем.<br>Пример: <span class="m">(x·sin x)′ = sin x + x cos x</span>', PRODS.map((_, i) => 'pr' + i)),
      C('Дробь', `(u/v)′ = ${F('u′v − uv′', 'v<sup>2</sup>')}`, 'Начинаем с u′ (верх), посередине минус, внизу квадрат знаменателя.', QUOTS.map((_, i) => 'qu' + i)),
      { t: '🔁 Повтор уровня', review: true, card: '<div class="cardex">Произведения и дроби вперемешку.</div>', keys: PRODS.map((_, i) => 'pr' + i).concat(QUOTS.map((_, i) => 'qu' + i)) },
    ],
  };

  // Собрать вопрос: 4 разных варианта, правильный среди них
  function make(key) {
    const g = GEN[key]();
    const seen = new Set([g.ok]); const opts = [];
    for (const w of g.wrong) { if (!seen.has(w)) { seen.add(w); opts.push(w); } if (opts.length === 3) break; }
    opts.push(g.ok);
    opts.sort(() => Math.random() - .5);
    return { key, q: g.q, ok: g.ok, opts, ex: g.ex, ask: g.ask, pre: g.pre };
  }

  root.DERIV = { GEN, LEVELS, TABLE, PATHS, make, F, S };
})(typeof window !== 'undefined' ? window : globalThis);
