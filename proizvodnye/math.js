// Математический движок тренажёра: разбор записи, вычисление, проверка ответа,
// производная «по шагам» и красивая отрисовка формул в HTML.
(function (root) {
  const M = '−';
  const F = (n, d) => `<span class="fr"><span>${n}</span><span>${d}</span></span>`;
  const SQ = x => `<span class="rt">√<span>${x}</span></span>`;

  // ---------- конструкторы ----------
  const N = (v, name) => name ? { t: 'num', v, name } : { t: 'num', v };
  const X = { t: 'var', n: 'x' };
  const add = (...ts) => ({ t: 'add', a: ts.map(t => t.s ? t : { s: 1, e: t }) });
  const neg = e => ({ t: 'add', a: [{ s: -1, e }] });
  const sub = (a, b) => ({ t: 'add', a: [{ s: 1, e: a }, { s: -1, e: b }] });
  const mul = (...a) => ({ t: 'mul', a });
  const div = (n, d) => ({ t: 'div', n, d });
  const pow = (b, e) => ({ t: 'pow', b, e });
  const fn = (f, a, b) => b ? { t: 'fn', f, a, b } : { t: 'fn', f, a };
  const isNeg = n => n.t === 'add' && n.a.length === 1 && n.a[0].s < 0;
  const isE = n => n.t === 'num' && n.name === 'e';
  const hasX = n => !n ? false : n.t === 'var' ? n.n === 'x' : n.t === 'num' ? false :
    n.t === 'add' ? n.a.some(t => hasX(t.e)) : n.t === 'mul' ? n.a.some(hasX) :
    n.t === 'div' ? hasX(n.n) || hasX(n.d) : n.t === 'pow' ? hasX(n.b) || hasX(n.e) : hasX(n.a) || hasX(n.b);

  // ---------- разбор записи ----------
  const FN = ['arcsin', 'arccos', 'arcctg', 'arctg', 'arctan', 'arccot', 'sqrt', 'sin', 'cos', 'ctg', 'cot', 'tg', 'tan', 'ln', 'lg', 'log', 'exp'];
  const ALIAS = { arctan: 'arctg', arccot: 'arcctg', tan: 'tg', cot: 'ctg' };
  const SUP = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁻': '-', 'ⁿ': 'n', 'ˣ': 'x' };
  const err = msg => ({ msg });
  function lex(s) {
    s = s.replace(/[−–—]/g, '-').replace(/[·×∙⋅]/g, '*').replace(/÷|:/g, '/').replace(/,/g, '.')
      .replace(/[\[{]/g, '(').replace(/[\]}]/g, ')').replace(/π/g, 'pi')
      .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻ⁿˣ]+/g, m => '^(' + [...m].map(c => SUP[c]).join('') + ')');
    const T = []; let i = 0;
    while (i < s.length) {
      const c = s[i];
      if (/\s/.test(c)) { i++; continue; }
      if (/[0-9.]/.test(c)) {
        let j = i; while (j < s.length && /[0-9.]/.test(s[j])) j++;
        const v = parseFloat(s.slice(i, j)); if (isNaN(v)) throw err('непонятное число');
        T.push({ k: 'num', v }); i = j; continue;
      }
      if (/[a-zA-Z]/.test(c)) {
        const rest = s.slice(i).toLowerCase();
        const f = FN.find(n => rest.startsWith(n));
        if (f) { T.push({ k: 'fn', v: ALIAS[f] || f }); i += f.length; continue; }
        if (rest.startsWith('pi')) { T.push({ k: 'num', v: Math.PI, name: 'π' }); i += 2; continue; }
        if (c === 'e') { T.push({ k: 'num', v: Math.E, name: 'e' }); i++; continue; }
        if ('xanC'.includes(c) || c === 'c') { T.push({ k: 'var', v: c === 'C' ? 'c' : c }); i++; continue; }
        throw err(`непонятная буква «${c}»`);
      }
      if ('+-*/^()_'.includes(c)) { T.push({ k: c }); i++; continue; }
      if (c === '□') { T.push({ k: 'var', v: '□' }); i++; continue; }
      if (c === '√') { T.push({ k: 'fn', v: 'sqrt' }); i++; continue; }
      if (c === '∛' || c === '∜') { T.push({ k: 'fn', v: c === '∛' ? 'root3' : 'root4' }); i++; continue; }
      throw err(`непонятный знак «${c}»`);
    }
    return T;
  }
  function parse(str) {
    const T = lex(str); let p = 0;
    if (!T.length) throw err('пусто');
    const pk = () => T[p] || {};
    const eat = k => { if (pk().k === k) { p++; return true; } return false; };
    const startsAtom = t => ['num', 'var', 'fn', '('].includes(t.k);
    function expr() {
      const a = []; let s = 1;
      if (eat('-')) s = -1; else eat('+');
      a.push({ s, e: term() });
      while (pk().k === '+' || pk().k === '-') { const k = T[p++].k; a.push({ s: k === '-' ? -1 : 1, e: term() }); }
      return a.length === 1 && a[0].s === 1 ? a[0].e : { t: 'add', a };
    }
    function term() {
      let cur = factor();
      for (;;) {
        if (eat('*')) cur = mulOf(cur, factor());
        else if (eat('/')) cur = div(cur, factor());
        else if (startsAtom(pk())) cur = mulOf(cur, factor());
        else return cur;
      }
    }
    const mulOf = (a, b) => a.t === 'mul' ? { t: 'mul', a: a.a.concat([b]) } : mul(a, b);
    function factor() {
      if (eat('-')) return neg(factor());
      if (eat('+')) return factor();
      return power();
    }
    function power() {
      const b = atom();
      if (eat('^')) return pow(b, eat('-') ? neg(power()) : power());
      return b;
    }
    function chain() { // аргумент функции без скобок: sin 3x, ln x
      let a = power();
      while (['num', 'var', '('].includes(pk().k)) a = mulOf(a, power());
      return a;
    }
    function atom() {
      const t = pk();
      if (t.k === 'num') { p++; return N(t.v, t.name); }
      if (t.k === 'var') { p++; return { t: 'var', n: t.v }; }
      if (eat('(')) {
        if (pk().k === ')') throw err('пустые скобки');
        const e = expr(); if (!eat(')') && p < T.length) throw err('не хватает «)»'); return e;
      }
      if (t.k === 'fn') {
        p++; let f = t.v, pw = null, base = null;
        if (eat('^')) pw = eat('-') ? neg(atom()) : atom();
        if (f === 'log' && eat('_')) base = atom();
        if (p >= T.length) throw err(`после ${f === 'sqrt' ? '√' : f === 'root3' ? '∛' : f === 'root4' ? '∜' : f} нужно, от чего`);
        let a;
        if (eat('(')) { if (pk().k === ')') throw err('пустые скобки'); a = expr(); if (!eat(')') && p < T.length) throw err('не хватает «)»'); }
        else a = chain();
        let node = f === 'root3' || f === 'root4' ? pow(a, div(N(1), N(f === 'root3' ? 3 : 4))) : f === 'exp' ? pow(N(Math.E, 'e'), a) : f === 'lg' ? fn('log', a, N(10)) : f === 'log' ? (base ? fn('log', a, base) : fn('ln', a)) : fn(f, a);
        return pw ? pow(node, pw) : node;
      }
      if (t.k === ')') throw err('лишняя «)»');
      if (!t.k) throw err('не дописано');
      throw err(`не ожидал «${t.k === '*' ? '·' : t.k === '-' ? '−' : t.k}»`);
    }
    const r = expr();
    if (p < T.length) throw err(pk().k === ')' ? 'лишняя «)»' : 'что-то лишнее в конце');
    return r;
  }

  // ---------- вычисление ----------
  const FV = {
    sin: Math.sin, cos: Math.cos, tg: Math.tan, ctg: a => 1 / Math.tan(a),
    arcsin: Math.asin, arccos: Math.acos, arctg: Math.atan, arcctg: a => Math.PI / 2 - Math.atan(a),
    ln: a => a > 0 ? Math.log(a) : NaN, sqrt: a => a >= 0 ? Math.sqrt(a) : NaN,
    log: (a, b) => a > 0 && b > 0 && b !== 1 ? Math.log(a) / Math.log(b) : NaN,
  };
  function ev(n, x, env) {
    switch (n.t) {
      case 'num': return n.v;
      case 'var': return n.n === 'x' ? x : env[n.n];
      case 'add': { let s = 0; for (const t of n.a) s += t.s * ev(t.e, x, env); return s; }
      case 'mul': { let s = 1; for (const f of n.a) s *= ev(f, x, env); return s; }
      case 'div': return ev(n.n, x, env) / ev(n.d, x, env);
      case 'pow': { const b = ev(n.b, x, env), e = ev(n.e, x, env); return b < 0 && !Number.isInteger(e) ? NaN : Math.pow(b, e); }
      case 'fn': return FV[n.f](ev(n.a, x, env), n.b ? ev(n.b, x, env) : 0);
    }
    return NaN;
  }
  // Комплексные числа [re, im] — для функций, у которых нет «настоящих» точек (например √ из отрицательного)
  const C = {
    add: (a, b) => [a[0] + b[0], a[1] + b[1]], mul: (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]],
    div: (a, b) => { const q = b[0] * b[0] + b[1] * b[1]; return [(a[0] * b[0] + a[1] * b[1]) / q, (a[1] * b[0] - a[0] * b[1]) / q]; },
    ln: a => [Math.log(Math.hypot(a[0], a[1])), Math.atan2(a[1], a[0])],
    exp: a => { const r = Math.exp(a[0]); return [r * Math.cos(a[1]), r * Math.sin(a[1])]; },
  };
  C.pow = (b, e) => {
    if (e[1] === 0 && Number.isInteger(e[0]) && Math.abs(e[0]) <= 12) { let r = [1, 0]; for (let i = 0; i < Math.abs(e[0]); i++) r = C.mul(r, b); return e[0] < 0 ? C.div([1, 0], r) : r; }
    if (b[0] === 0 && b[1] === 0) return [0, 0];
    return C.exp(C.mul(e, C.ln(b)));
  };
  C.sqrt = a => C.pow(a, [0.5, 0]);
  C.sin = a => [Math.sin(a[0]) * Math.cosh(a[1]), Math.cos(a[0]) * Math.sinh(a[1])];
  C.cos = a => [Math.cos(a[0]) * Math.cosh(a[1]), -Math.sin(a[0]) * Math.sinh(a[1])];
  const I = [0, 1], ONEc = [1, 0], HPI = [Math.PI / 2, 0];
  C.asin = z => C.mul([0, -1], C.ln(C.add(C.mul(I, z), C.sqrt(C.add(ONEc, C.mul([-1, 0], C.mul(z, z)))))));
  C.atan = z => C.mul([0, 0.5], C.add(C.ln(C.add(ONEc, C.mul([0, -1], z))), C.mul([-1, 0], C.ln(C.add(ONEc, C.mul(I, z))))));
  const FC = {
    sin: C.sin, cos: C.cos, tg: a => C.div(C.sin(a), C.cos(a)), ctg: a => C.div(C.cos(a), C.sin(a)),
    arcsin: C.asin, arccos: a => C.add(HPI, C.mul([-1, 0], C.asin(a))), arctg: C.atan, arcctg: a => C.add(HPI, C.mul([-1, 0], C.atan(a))),
    ln: C.ln, sqrt: C.sqrt, log: (a, b) => C.div(C.ln(a), C.ln(b)),
  };
  function evc(n, x, env) {
    switch (n.t) {
      case 'num': return [n.v, 0];
      case 'var': return [n.n === 'x' ? x : env[n.n], 0];
      case 'add': { let s = [0, 0]; for (const t of n.a) s = C.add(s, C.mul([t.s, 0], evc(t.e, x, env))); return s; }
      case 'mul': { let s = [1, 0]; for (const f of n.a) s = C.mul(s, evc(f, x, env)); return s; }
      case 'div': return C.div(evc(n.n, x, env), evc(n.d, x, env));
      case 'pow': return C.pow(evc(n.b, x, env), evc(n.e, x, env));
      case 'fn': return FC[n.f](evc(n.a, x, env), n.b ? evc(n.b, x, env) : null);
    }
    return [NaN, NaN];
  }
  // Числовая производная (5 точек); null — если в этой точке ей нельзя верить (рядом разрыв)
  function ndg(f, x) {
    const D5 = h => { const a = f(x - 2 * h), b = f(x - h), c = f(x + h), d = f(x + 2 * h);
      return [(a[0] - 8 * b[0] + 8 * c[0] - d[0]) / (12 * h), (a[1] - 8 * b[1] + 8 * c[1] - d[1]) / (12 * h)]; };
    const h = 1e-3 * Math.max(1, Math.abs(x)), r1 = D5(h), r2 = D5(h / 2);
    if (!isFinite(r1[0]) || !isFinite(r1[1]) || !isFinite(r2[0]) || !isFinite(r2[1])) return null;
    if (Math.hypot(r1[0] - r2[0], r1[1] - r2[1]) > 1e-6 * (1 + Math.hypot(r2[0], r2[1]))) return null;
    return r2;
  }
  const realF = (n, env) => t => { const v = ev(n, t, env); return [v, 0]; };
  const nd = (n, x, env) => { const r = ndg(realF(n, env), x); return r ? r[0] : NaN; };
  const XS = [0.13, 0.29, 0.41, 0.58, 0.73, 0.88, 1.17, 1.43, 1.79, 2.31, 2.83, 3.4, 4.7, 5.9, -0.21, -0.38, -0.52, -0.77, -1.3, -1.7, -2.2, -2.7, -3.6, -4.9, -6.3];
  const ENVS = [{ a: 2.37, n: 3.21, c: 4.13 }, { a: 1.61, n: 2.47, c: 7.9 }];
  // c = {mode:'fwd', f} — нужна производная f;  c = {mode:'rev', d} — нужна функция с производной d
  function compare(c, u, cx) {
    const F = (n, env) => cx ? t => evc(n, t, env) : realF(n, env);
    const st = { good: 0, bad: 0, nan: 0, negs: 0, ratio: null, same: true };
    for (const env of ENVS) for (const x0 of XS) {
      const x = x0 * (1 + 0.003 * Math.sin(17 * x0));
      const r = c.mode === 'rev' ? F(c.d, env)(x) : ndg(F(c.f, env), x);
      if (!r || !isFinite(r[0]) || !isFinite(r[1]) || Math.hypot(r[0], r[1]) > 1e5) continue;
      const v = c.mode === 'rev' ? ndg(F(u, env), x) : F(u, env)(x);
      if (!v || !isFinite(v[0]) || !isFinite(v[1])) { st.nan++; continue; }
      const R = Math.hypot(r[0], r[1]), tol = 1e-5 * (1 + R);
      if (Math.hypot(v[0] - r[0], v[1] - r[1]) <= tol) { st.good++; continue; }
      st.bad++;
      if (Math.hypot(v[0] + r[0], v[1] + r[1]) <= tol) st.negs++;
      if (!cx && R > 1e-6) { const q = v[0] / r[0]; if (st.ratio === null) st.ratio = q; else if (Math.abs(q - st.ratio) > 1e-4 * (1 + Math.abs(st.ratio))) st.same = false; } else st.same = false;
    }
    return st;
  }
  function check(c, text) {
    let u; try { u = parse(text); } catch (e) { return { err: e.msg || 'не понял запись' }; }
    let st = compare(c, u, false);
    if (st.good + st.bad < 4) st = compare(c, u, true); // у функции нет «настоящих» точек — считаем формально
    const ok = st.bad === 0 && st.good >= 3 && st.good >= st.nan;
    return { ok, hint: ok ? '' : st.bad && st.negs === st.bad ? 'sign' : st.bad && st.same && st.ratio !== null && Math.abs(st.ratio) > 1e-9 ? 'factor' : '', u };
  }

  // ---------- упрощение ----------
  const gcd = (a, b) => b ? gcd(b, a % b) : a;
  const one = n => n.t === 'num' && !n.name && n.v === 1;
  const zero = n => n.t === 'num' && !n.name && n.v === 0;
  function coef(n) { // n = c · rest
    if (n.t === 'num' && !n.name) return [n.v, null];
    if (isNeg(n)) { const [c, r] = coef(n.a[0].e); return [-c, r]; }
    if (n.t === 'mul' && n.a[0].t === 'num' && !n.a[0].name) return [n.a[0].v, n.a.length === 2 ? n.a[1] : mul(...n.a.slice(1))];
    return [1, n];
  }
  function scale(k, r) { // k > 0
    if (!r) return N(k);
    if (k === 1) return r;
    if (r.t === 'num' && !r.name) return N(k * r.v);
    if (r.t === 'div') return Sdiv(scale(k, r.n), r.d);
    if (r.t === 'mul') return mul(N(k), ...r.a);
    return mul(N(k), r);
  }
  function S(n) {
    switch (n.t) {
      case 'num': case 'var': return n;
      case 'fn': return n.b ? fn(n.f, S(n.a), S(n.b)) : fn(n.f, S(n.a));
      case 'add': return Sadd(n.a.map(t => ({ s: t.s, e: S(t.e) })));
      case 'mul': return Smul(n.a.map(S));
      case 'div': return Sdiv(S(n.n), S(n.d));
      case 'pow': return Spow(S(n.b), S(n.e));
    }
    return n;
  }
  function Sadd(ts) {
    const out = []; let k = 0, kpos = -1;
    const push = (s, e) => {
      if (e.t === 'add') { e.a.forEach(t => push(s * t.s, t.e)); return; }
      if (e.t === 'num' && !e.name) { if (kpos < 0) { kpos = out.length; out.push(null); } k += s * e.v; return; }
      out.push({ s, e });
    };
    ts.forEach(t => push(t.s, t.e));
    if (kpos >= 0) { if (Math.abs(k) > 1e-12) out[kpos] = { s: k < 0 ? -1 : 1, e: N(Math.abs(k)) }; else out.splice(kpos, 1); }
    if (!out.length) return N(0);
    if (out.length === 1 && out[0].s === 1) return out[0].e;
    return { t: 'add', a: out };
  }
  function Smul(fs0) {
    let c = 1; const fs = [], ds = [];
    const push = f => {
      if (f.t === 'num' && !f.name) { c *= f.v; return; }
      if (f.t === 'mul') { f.a.forEach(push); return; }
      if (isNeg(f)) { c = -c; push(f.a[0].e); return; }
      if (f.t === 'div') { push(f.n); ds.push(f.d); return; }
      fs.push(f);
    };
    fs0.forEach(push);
    if (c === 0) return N(0);
    const rk = f => (f.t === 'var' && f.n === 'x') || (f.t === 'pow' && f.b.t === 'var' && f.b.n === 'x') ? 0 : 1;
    fs.sort((a, b) => rk(a) - rk(b));
    let r = fs.length === 0 ? null : fs.length === 1 ? fs[0] : mul(...fs);
    if (ds.length) r = Sdiv(r || N(1), ds.length === 1 ? ds[0] : Smul(ds));
    const res = scale(Math.abs(c), r);
    return c < 0 ? neg(res) : res;
  }
  function Sdiv(n, d) {
    if (zero(n)) return N(0);
    if (one(d)) return n;
    if (isNeg(n)) return negS(Sdiv(n.a[0].e, d));
    if (isNeg(d)) return negS(Sdiv(n, d.a[0].e));
    if (d.t === 'num' && !d.name && d.v < 0) return negS(Sdiv(n, N(-d.v)));
    if (n.t === 'div') return Sdiv(n.n, Smul([n.d, d]));
    if (d.t === 'div') return Sdiv(Smul([n, d.d]), d.n);
    let [cn, rn] = coef(n), [cd, rd] = coef(d);
    if (Number.isInteger(cn) && Number.isInteger(cd) && cd !== 0) {
      const g = gcd(Math.abs(cn), Math.abs(cd)) || 1; cn /= g; cd /= g;
      if (cd < 0) { cd = -cd; cn = -cn; }
      let nn = cn < 0 ? neg(scale(-cn, rn)) : scale(cn, rn), dd = scale(cd, rd);
      if (isNeg(nn)) return negS(Sdiv(nn.a[0].e, dd));
      const cc = cancelND(nn, dd); if (cc) { nn = cc[0]; dd = cc[1]; }
      if (one(dd)) return nn;
      return { t: 'div', n: nn, d: dd };
    }
    return { t: 'div', n, d };
  }
  const negS = e => isNeg(e) ? e.a[0].e : zero(e) ? e : neg(e);
  // сократить одинаковые множители сверху и снизу: 3x²/x³ → 3/x, (1−x²)/(1−x²)² → 1/(1−x²)
  function cancelND(n, d) {
    const fl = e => e.t === 'mul' ? e.a.slice() : [e];
    const be = f => f.t === 'pow' && f.e.t === 'num' && !f.e.name && Number.isInteger(f.e.v) && f.e.v > 0 ? [f.b, f.e.v] : [f, 1];
    const A = fl(n).map(be), B = fl(d).map(be); let hit = false;
    for (const a of A) {
      if (!hasX(a[0])) continue;
      const ka = JSON.stringify(a[0]);
      for (const b of B) if (a[1] > 0 && b[1] > 0 && JSON.stringify(b[0]) === ka) { const m = Math.min(a[1], b[1]); a[1] -= m; b[1] -= m; hit = true; }
    }
    if (!hit) return null;
    const rb = L => { const f = L.filter(p => p[1] > 0).map(([b, e]) => e === 1 ? b : pow(b, N(e))); return f.length === 0 ? N(1) : f.length === 1 ? f[0] : mul(...f); };
    return [rb(A), rb(B)];
  }
  function Spow(b, e) {
    if (zero(e)) return N(1);
    if (one(e)) return b;
    if (one(b)) return N(1);
    if (b.t === 'num' && e.t === 'num' && !b.name && !e.name) { const v = Math.pow(b.v, e.v); if (Number.isInteger(v) && Math.abs(v) < 1e6) return N(v); }
    if (e.t === 'num' && !e.name && e.v < 0) return Sdiv(N(1), Spow(b, N(-e.v)));
    if (isNeg(e) && e.a[0].e.t === 'num') return Sdiv(N(1), Spow(b, e.a[0].e));
    if (e.t === 'num' && e.v === 0.5) return fn('sqrt', b);
    if (b.t === 'pow' && e.t === 'num' && b.e.t === 'num') return Spow(b.b, N(b.e.v * e.v));
    return pow(b, e);
  }

  // ---------- производная ----------
  const ONE = N(1), TWO = N(2);
  function outer(f, u, b) { // f′(u)
    switch (f) {
      case 'sin': return fn('cos', u);
      case 'cos': return neg(fn('sin', u));
      case 'tg': return div(ONE, pow(fn('cos', u), TWO));
      case 'ctg': return neg(div(ONE, pow(fn('sin', u), TWO)));
      case 'ln': return div(ONE, u);
      case 'log': return div(ONE, mul(u, fn('ln', b)));
      case 'sqrt': return div(ONE, mul(TWO, fn('sqrt', u)));
      case 'arcsin': return div(ONE, fn('sqrt', sub(ONE, pow(u, TWO))));
      case 'arccos': return neg(div(ONE, fn('sqrt', sub(ONE, pow(u, TWO)))));
      case 'arctg': return div(ONE, add(ONE, pow(u, TWO)));
      case 'arcctg': return neg(div(ONE, add(ONE, pow(u, TWO))));
    }
  }
  function d(n) {
    if (!hasX(n)) return N(0);
    switch (n.t) {
      case 'var': return N(1);
      case 'add': return { t: 'add', a: n.a.map(t => ({ s: t.s, e: d(t.e) })) };
      case 'mul': return { t: 'add', a: n.a.map((f, i) => ({ s: 1, e: hasX(f) ? mul(...n.a.map((g, j) => j === i ? d(g) : g)) : N(0) })) };
      case 'div':
        if (!hasX(n.d)) return div(d(n.n), n.d);
        if (!hasX(n.n) && n.d.t === 'pow' && !hasX(n.d.e)) return d(mul(n.n, pow(n.d.b, neg(n.d.e))));
        if (!hasX(n.n) && n.d.t === 'var') return d(mul(n.n, pow(n.d, N(-1))));
        if (!hasX(n.n)) return neg(div(mul(n.n, d(n.d)), pow(n.d, TWO)));
        return div(sub(mul(d(n.n), n.d), mul(n.n, d(n.d))), pow(n.d, TWO));
      case 'pow':
        if (!hasX(n.e)) return mul(n.e, pow(n.b, sub(n.e, ONE)), d(n.b));
        if (!hasX(n.b)) return isE(n.b) ? mul(n, d(n.e)) : mul(n, fn('ln', n.b), d(n.e));
        return mul(n, add(mul(d(n.e), fn('ln', n.b)), div(mul(n.e, d(n.b)), n.b)));
      case 'fn': return mul(outer(n.f, n.a, n.b), d(n.a));
    }
  }
  const deriv = n => S(d(n));

  // ---------- отрисовка в HTML ----------
  const NAMES = { sin: 'sin', cos: 'cos', tg: 'tg', ctg: 'ctg', ln: 'ln', arcsin: 'arcsin', arccos: 'arccos', arctg: 'arctg', arcctg: 'arcctg' };
  const fmtN = n => n.name || (Number.isInteger(n.v) ? (n.v < 0 ? M + (-n.v) : '' + n.v) : (n.v < 0 ? M : '') + (+Math.abs(n.v).toFixed(4)).toString().replace('.', ','));
  const atomArg = a => a.t === 'var' || (a.t === 'num' && a.v >= 0) || (a.t === 'mul' && a.a.length === 2 && a.a[0].t === 'num' && !a.a[0].name && a.a[1].t === 'var');
  const argH = a => atomArg(a) ? ' ' + H(a) : '(' + H(a) + ')';
  function H(n) {
    switch (n.t) {
      case 'num': return fmtN(n);
      case 'var': return n.n === 'c' ? 'C' : n.n;
      case 'add': return n.a.map((t, i) => {
        const inner = t.e.t === 'add' ? '(' + H(t.e) + ')' : H(t.e);
        return i === 0 ? (t.s < 0 ? M : '') + inner : (t.s < 0 ? ' − ' : ' + ') + inner;
      }).join('');
      case 'mul': {
        let o = '', prevNum = false;
        n.a.forEach((f, i) => {
          const s = f.t === 'add' || (f.t === 'num' && f.v < 0 && !f.name) ? '(' + H(f) + ')' : H(f);
          if (i === 0) o = s;
          else if (prevNum && (f.t === 'var' || f.t === 'add' || (f.t === 'pow' && (f.b.t !== 'num' || f.b.name === 'e')) || (f.t === 'fn' && f.f === 'sqrt'))) o += s;
          else if (prevNum && f.t === 'fn') o += ' ' + s;
          else o += '·' + s;
          prevNum = f.t === 'num' && !f.name;
        });
        return o;
      }
      case 'div': return F(H(n.n), H(n.d));
      case 'pow': {
        if (n.e.t === 'div' && one(n.e.n) && n.e.d.t === 'num' && n.e.d.v === 2) return SQ(H(n.b));
        if (n.e.t === 'div' && one(n.e.n) && n.e.d.t === 'num' && [3, 4, 5].includes(n.e.d.v)) return `<sup class="ri">${n.e.d.v}</sup>` + SQ(H(n.b));
        const e = H(n.e);
        if (n.b.t === 'fn' && n.b.f !== 'sqrt' && !n.b.b && n.e.t === 'num') return `${NAMES[n.b.f]}<sup>${e}</sup>${argH(n.b.a)}`;
        const b = n.b.t === 'var' || (n.b.t === 'num' && (n.b.v >= 0 || n.b.name)) ? H(n.b) : '(' + H(n.b) + ')';
        return `${b}<sup>${e}</sup>`;
      }
      case 'fn':
        if (n.f === 'sqrt') return SQ(H(n.a));
        if (n.f === 'log') return `log<sub>${H(n.b)}</sub>` + argH(n.a);
        return NAMES[n.f] + argH(n.a);
    }
    return '?';
  }

  // ---------- решение по шагам ----------
  const U = { t: 'var', n: 'u' }, DU = { t: 'var', n: 'u′' };
  const simple = n => n.t === 'var' || (n.t === 'pow' && n.b.t === 'var' && !hasX(n.e)) || (n.t === 'fn' && n.a.t === 'var') ||
    (n.t === 'mul' && n.a.length === 2 && !hasX(n.a[0]) && simple(n.a[1])) || (n.t === 'div' && !hasX(n.n) && simple(n.d));
  const FNAME = { sqrt: '√', ln: 'ln', log: 'log' };
  function steps(f) {
    const lines = [];
    function rec(n, top) {
      if (!hasX(n) || (!top && simple(n))) return;
      let rule = '';
      if (n.t === 'add') { n.a.forEach(t => rec(t.e)); rule = 'каждое слагаемое отдельно'; }
      else if (n.t === 'mul') {
        const xs = n.a.filter(hasX); xs.forEach(f => rec(f));
        rule = xs.length > 1 ? 'произведение: (uv)′ = u′v + uv′' : 'число просто умножается';
      } else if (n.t === 'div') {
        rec(n.n); rec(n.d);
        rule = hasX(n.n) && hasX(n.d) ? 'дробь: (u/v)′ = (u′v − uv′)/v²' : hasX(n.n) ? 'делим на число' : 'число/v → −число·v′/v²';
      } else if (n.t === 'pow') {
        if (!hasX(n.e)) { rec(n.b); rule = simple(n.b) || n.b.t === 'var' ? 'степень вперёд, минус один' : `луковица: снаружи степень → ${H(S(mul(n.e, pow(U, sub(n.e, ONE)))))}, × (середина)′`; }
        else if (!hasX(n.b)) { rec(n.e); rule = isE(n.b) ? 'луковица: (eᵘ)′ = eᵘ·u′' : 'луковица: (aᵘ)′ = aᵘ·ln a·u′'; }
        else { rec(n.b); rec(n.e); rule = 'uᵛ = e^(v·ln u)'; }
      } else if (n.t === 'fn') {
        rec(n.a);
        rule = n.a.t === 'var' ? 'по таблице' : `луковица: (${n.f === 'sqrt' ? SQ('u') : (FNAME[n.f] || NAMES[n.f]) + ' u'})′ = ${H(S(mul(outer(n.f, U, n.b), DU)))}`;
      }
      lines.push(`<div class="ln m">${top ? 'y′' : `(${H(n)})′`} = ${H(deriv(n))}${rule ? ` <span class="h">— ${rule}</span>` : ''}</div>`);
    }
    rec(f, true);
    return lines.join('');
  }

  // ---------- HTML старых заданий → запись для разбора ----------
  function h2t(h) {
    const re = /<(\/?)([a-z0-9]+)([^>]*)>|([^<]+)/g, rootN = { ch: [] }, st = [rootN]; let m;
    while ((m = re.exec(h))) {
      if (m[4] !== undefined) { st[st.length - 1].ch.push(m[4].replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&')); continue; }
      if (m[1]) { if (st.length > 1) st.pop(); continue; }
      if (m[2] === 'br') { st[st.length - 1].ch.push(' '); continue; }
      const node = { tag: m[2], cls: (m[3].match(/class="([^"]*)"/) || [])[1] || '', ch: [] };
      st[st.length - 1].ch.push(node); st.push(node);
    }
    const kids = n => n.ch.filter(x => typeof x !== 'string');
    const ser = ch => {
      let o = '';
      for (let i = 0; i < ch.length; i++) {
        const c = ch[i];
        if (typeof c === 'string') { o += c; continue; }
        if (c.tag === 'small') continue;
        if (c.tag === 'sup' && c.cls === 'ri' && ch[i + 1] && ch[i + 1].cls === 'rt') { o += `((${ser(kids(ch[i + 1])[0].ch)})^(1/(${ser(c.ch)})))`; i++; continue; }
        if (c.tag === 'sup') { o += '^(' + ser(c.ch) + ')'; continue; }
        if (c.tag === 'sub') { o += '_(' + ser(c.ch) + ')'; continue; }
        if (c.cls === 'fr') { const k = kids(c); o += `((${ser(k[0].ch)})/(${ser(k[1].ch)}))`; continue; }
        if (c.cls === 'rt') { o += 'sqrt(' + ser(kids(c)[0].ch) + ')'; continue; }
        o += ser(c.ch);
      }
      return o;
    };
    return ser(rootN.ch);
  }

  root.MX = { parse, ev, nd, check, deriv, steps, H, S, h2t, hasX, outer };
})(typeof window !== 'undefined' ? window : globalThis);
