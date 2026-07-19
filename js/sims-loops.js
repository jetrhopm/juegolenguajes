/* =========================================================================
   LA MAZMORRA DEL CÓDIGO · Generador de simulaciones de ciclos
   -------------------------------------------------------------------------
   Construye el campo "sim" para los ejercicios de C Nivel 3 (Ciclos),
   ejecutando el bucle de verdad en JS y mostrando el contador y el
   acumulador cambiar en cada vuelta (panel "Variables", no pila).
   Se carga DESPUÉS de c-level3.js. No toca ejercicios que ya traen sim.
   ========================================================================= */
(function () {
  const L = (typeof CONTENT !== 'undefined') && CONTENT.c && CONTENT.c[3];
  if (!L) return;

  const PANEL = { panelTitle: 'Variables', panelIcon: '📊', reverse: false };

  function lines(ex) { return ex.code.split('\n'); }
  function findFrom(ls, re, from) { for (let i = from || 0; i < ls.length; i++) if (re.test(ls[i])) return i; return -1; }

  // ---- Generador para un bucle for/while con contador y acumulador opcional ----
  function loopSim(ex, sp) {
    const ls = lines(ex);
    const head = findFrom(ls, /\b(for|while)\s*\(/);
    const isFor = /\bfor\s*\(/.test(ls[head]);
    const acc = sp.acc || null;
    const cnt = sp.counter;
    const declLine = acc ? findFrom(ls, new RegExp('\\b' + acc.name + '\\b\\s*=')) : -1;
    const guardLine = sp.guard ? findFrom(ls, /\bif\s*\(/, head + 1) : -1;
    let actLine = -1, afterLine = -1;
    if (sp.action === 'print') actLine = findFrom(ls, /printf|System\.out/, head + 1);
    else if (sp.action === 'acc') {
      actLine = findFrom(ls, new RegExp('\\b' + acc.name + '\\b\\s*(\\+=|\\*=|\\+\\+)'), head + 1);
      afterLine = findFrom(ls, /printf|System\.out/, head + 1);
    }
    let stepLine = head;
    if (!isFor) stepLine = findFrom(ls, new RegExp('\\b' + cnt + '\\b\\s*(\\+\\+|--)'), head + 1);

    const op = sp.op, lim = sp.limit;
    const cond = i => op === '<=' ? i <= lim : op === '<' ? i < lim : op === '>=' ? i >= lim : i > lim;
    const condTxt = i => i + ' ' + op + ' ' + lim;
    const stepFn = i => sp.stepKind === '--' ? i - 1 : sp.stepKind === '+=2' ? i + 2 : i + 1;
    const stepTxt = n => sp.stepKind === '--' ? cnt + '-- → ' + cnt + ' = ' + n
      : sp.stepKind === '+=2' ? cnt + ' += 2 → ' + cnt + ' = ' + n
        : cnt + '++ → ' + cnt + ' = ' + n;

    const st = { i: sp.init };
    if (acc) st.acc = acc.init;
    const fmt = () => acc ? [cnt + ' = ' + st.i, acc.name + ' = ' + st.acc] : [cnt + ' = ' + st.i];
    const I = 0, A = 1;

    const steps = []; let cons = '';
    const add = (l, n, hl) => steps.push({ l, s: fmt(), n, o: cons, hl: hl == null ? -1 : hl });

    if (declLine >= 0) add(declLine, acc.name + ' empieza en ' + acc.init, A);
    add(head, 'Empieza el ciclo: ' + cnt + ' = ' + st.i, I);
    let guard = 999;
    while (cond(st.i) && guard-- > 0) {
      add(head, '¿' + condTxt(st.i) + '? Sí → entra al ciclo', I);
      let doAct = true;
      if (sp.guard) { doAct = sp.guard.fn(st.i); add(guardLine, sp.guard.text(st.i) + (doAct ? ' → sí' : ' → no, salta'), I); }
      if (doAct && sp.action !== 'none') {
        if (sp.action === 'print') { const pv = sp.printVal(st.i); cons += pv; add(actLine, 'imprime ' + pv.replace(/ $/, ''), I); }
        else { const old = st.acc; st.acc = acc.fn(st.acc, st.i); add(actLine, acc.text(old, st.i, st.acc), A); }
      }
      st.i = stepFn(st.i);
      add(stepLine, stepTxt(st.i), I);
    }
    add(head, '¿' + condTxt(st.i) + '? No → termina el ciclo', I);
    if (sp.action === 'acc' && afterLine >= 0) { cons += String(st.acc); add(afterLine, 'printf imprime ' + st.acc, -1); }
    return Object.assign({ lines: ls, steps }, PANEL);
  }

  // ---- do-while: cuerpo primero, condición al final ----
  function buildHola(ex) {
    const ls = lines(ex);
    const li = findFrom(ls, /int i\s*=/);
    const ld = findFrom(ls, /\bdo\b/);
    const lp = findFrom(ls, /printf|System\.out/);
    const lw = findFrom(ls, /while\s*\(/, ld);
    const v = ['i = 10'];
    return Object.assign({
      lines: ls, steps: [
        { l: li, s: v, n: 'i = 10', o: '', hl: 0 },
        { l: ld, s: v, n: 'do: ejecuta el cuerpo ANTES de revisar la condición', o: '', hl: 0 },
        { l: lp, s: v, n: 'imprime "hola"', o: 'hola', hl: 0 },
        { l: lw, s: v, n: '¿i < 5? (10 < 5) No → no se repite', o: 'hola', hl: 0 }
      ]
    }, PANEL);
  }

  function buildDoFact(ex) {
    const ls = lines(ex);
    const ld = findFrom(ls, /\bdo\b/);
    const lf = findFrom(ls, /f\s*\*=/);
    const ln = findFrom(ls, /n\s*\+\+/);
    const lw = findFrom(ls, /while\s*\(/, ld);
    const lp = findFrom(ls, /printf|System\.out/, lw);
    const ldecl = findFrom(ls, /int n\s*=/);
    const steps = []; const st = { n: 1, f: 1 };
    const v = () => ['n = ' + st.n, 'f = ' + st.f];
    steps.push({ l: ldecl, s: v(), n: 'n = 1, f = 1', o: '', hl: 1 });
    steps.push({ l: ld, s: v(), n: 'do: ejecuta el cuerpo al menos una vez', o: '', hl: 0 });
    let g = 99;
    do {
      const of = st.f; st.f *= st.n;
      steps.push({ l: lf, s: v(), n: 'f *= ' + st.n + ' → f = ' + st.f, o: '', hl: 1 });
      st.n++;
      steps.push({ l: ln, s: v(), n: 'n++ → n = ' + st.n, o: '', hl: 0 });
      const rep = st.n <= 5;
      steps.push({ l: lw, s: v(), n: '¿' + st.n + ' <= 5? ' + (rep ? 'Sí → repite' : 'No → termina'), o: '', hl: 0 });
    } while (st.n <= 5 && g-- > 0);
    steps.push({ l: lp, s: v(), n: 'printf imprime ' + st.f, o: '' + st.f, hl: 1 });
    return Object.assign({ lines: ls, steps }, PANEL);
  }

  // ---- bucles anidados (contador c) ----
  function buildNested(ex) {
    const ls = lines(ex);
    const lc = findFrom(ls, /int c\s*=/);
    const lo = findFrom(ls, /for\s*\([^)]*i\b/);
    const li = findFrom(ls, /for\s*\([^)]*j\b/, lo + 1);
    const lcc = findFrom(ls, /c\s*\+\+/);
    const lp = findFrom(ls, /printf|System\.out/, li);
    const steps = []; const st = { i: 0, j: 0, c: 0 };
    const vIC = () => ['i = ' + st.i, 'c = ' + st.c];
    const vIJC = () => ['i = ' + st.i, 'j = ' + st.j, 'c = ' + st.c];
    steps.push({ l: lc, s: ['c = 0'], n: 'c = 0', o: '', hl: 0 });
    for (st.i = 1; st.i <= 2; st.i++) {
      steps.push({ l: lo, s: vIC(), n: '¿i <= 2? Sí (i = ' + st.i + ')', o: '', hl: 0 });
      for (st.j = 1; st.j <= 3; st.j++) {
        steps.push({ l: li, s: vIJC(), n: '¿j <= 3? Sí (j = ' + st.j + ')', o: '', hl: 1 });
        st.c++;
        steps.push({ l: lcc, s: vIJC(), n: 'c++ → c = ' + st.c, o: '', hl: 2 });
      }
      steps.push({ l: li, s: vIJC(), n: '¿j <= 3? No → sale del for interno', o: '', hl: 1 });
      steps.push({ l: lo, s: vIC(), n: 'i++ (siguiente vuelta del for externo)', o: '', hl: 0 });
    }
    steps.push({ l: lo, s: ['i = 3', 'c = ' + st.c], n: '¿i <= 2? No → termina', o: '', hl: 0 });
    steps.push({ l: lp, s: ['c = ' + st.c], n: 'printf imprime ' + st.c, o: '' + st.c, hl: 0 });
    return Object.assign({ lines: ls, steps }, PANEL);
  }

  const set = (idx, sim) => { if (L[idx] && !L[idx].sim) L[idx].sim = sim; };

  // for / while con el generador genérico
  set(0, loopSim(L[0], { counter: 'i', init: 0, op: '<', limit: 3, stepKind: '++', action: 'print', printVal: i => '' + i }));            // #1 0..2
  set(1, loopSim(L[1], { counter: 'i', init: 1, op: '<=', limit: 3, stepKind: '++', action: 'acc', acc: { name: 'suma', init: 0, fn: (a, i) => a + i, text: (o, i, n) => 'suma += ' + i + ' → suma = ' + n } })); // #2
  set(2, loopSim(L[2], { counter: 'i', init: 0, op: '<', limit: 4, stepKind: '++', action: 'print', printVal: () => '*' }));               // #3 ****
  set(3, loopSim(L[3], { counter: 'n', init: 5, op: '>', limit: 0, stepKind: '--', action: 'none' }));                                      // #4 n→0
  set(5, loopSim(L[5], { counter: 'i', init: 0, op: '<', limit: 6, stepKind: '+=2', action: 'print', printVal: i => i + ' ' }));            // #6 0 2 4
  set(6, loopSim(L[6], { counter: 'i', init: 1, op: '<=', limit: 10, stepKind: '++', action: 'acc', acc: { name: 'total', init: 0, fn: a => a + 1, text: (o, i, n) => 'total++ → total = ' + n } })); // #7
  set(7, loopSim(L[7], { counter: 'i', init: 1, op: '<=', limit: 5, stepKind: '++', action: 'acc', acc: { name: 's', init: 0, fn: (a, i) => a + i, text: (o, i, n) => 's += ' + i + ' → s = ' + n } })); // #8
  set(8, loopSim(L[8], { counter: 'i', init: 1, op: '<=', limit: 4, stepKind: '++', action: 'acc', acc: { name: 'p', init: 1, fn: (a, i) => a * i, text: (o, i, n) => 'p *= ' + i + ' → p = ' + n } })); // #9
  set(9, loopSim(L[9], { counter: 'i', init: 3, op: '>=', limit: 1, stepKind: '--', action: 'print', printVal: i => '' + i }));            // #10 321
  set(10, loopSim(L[10], { counter: 'i', init: 1, op: '<=', limit: 10, stepKind: '++', action: 'acc', guard: { fn: i => i % 2 === 0, text: i => '¿' + i + ' es par? (i % 2 == 0)' }, acc: { name: 'c', init: 0, fn: a => a + 1, text: (o, i, n) => 'c++ → c = ' + n } })); // #11
  set(11, loopSim(L[11], { counter: 'i', init: 1, op: '<=', limit: 6, stepKind: '++', action: 'acc', guard: { fn: i => i % 2 === 0, text: i => '¿' + i + ' es par?' }, acc: { name: 's', init: 0, fn: (a, i) => a + i, text: (o, i, n) => 's += ' + i + ' → s = ' + n } })); // #12
  set(12, loopSim(L[12], { counter: 'i', init: 1, op: '<=', limit: 4, stepKind: '++', action: 'acc', acc: { name: 'total', init: 0, fn: (a, i) => a + i * 2, text: (o, i, n) => 'total += ' + (i * 2) + ' (' + i + '*2) → total = ' + n } })); // #13
  set(16, loopSim(L[16], { counter: 'i', init: 1, op: '<=', limit: 5, stepKind: '++', action: 'acc', acc: { name: 's', init: 0, fn: (a, i) => a + i * i, text: (o, i, n) => 's += ' + (i * i) + ' (' + i + '*' + i + ') → s = ' + n } })); // #17
  set(19, loopSim(L[19], { counter: 'ronda', init: 1, op: '<=', limit: 3, stepKind: '++', action: 'acc', acc: { name: 'score', init: 0, fn: (a, i) => a + i * 10, text: (o, i, n) => 'score += ' + (i * 10) + ' (' + i + '*10) → score = ' + n } })); // #20

  // do-while y anidados (a medida)
  set(4, buildHola(L[4]));      // #5
  set(17, buildDoFact(L[17]));  // #18
  set(15, buildNested(L[15]));  // #16
})();
