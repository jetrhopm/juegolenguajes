/* =========================================================================
   LA MAZMORRA DEL CÓDIGO · Generador de simulaciones de recursividad
   -------------------------------------------------------------------------
   Construye automáticamente el campo "sim" (rastro paso a paso) para las
   funciones recursivas de C Nivel 11, en vez de escribirlo a mano.
   Se carga DESPUÉS de c-level11.js. No toca ejercicios que ya traen sim.
   ========================================================================= */
(function () {
  const L = (typeof CONTENT !== 'undefined') && CONTENT.c && CONTENT.c[11];
  if (!L) return;

  // Plantilla de código estándar (índices fijos: 2=cabecera, 3=if, 4=base, 6=recursivo, 10=printf).
  function linesTpl(header, cond, baseRet, rec, call) {
    return [
      '#include <stdio.h>', '',
      header,
      '    if (' + cond + ') {',
      '        return ' + baseRet + ';',
      '    }',
      '    return ' + rec + ';',
      '}', '',
      'int main() {',
      '    printf("%d", ' + call + ');',
      '    return 0;',
      '}'
    ];
  }

  // Constructor genérico para recursión de UNA sola llamada (fact, suma, pot, ...).
  function buildSingle(cfg) {
    const steps = [];
    const fn = cfg.fnName;
    steps.push({ l: 10, s: ['main'], n: 'main llama a ' + fn + '(' + cfg.argsText(cfg.callArgs) + ')', o: '' });
    function descend(args, below) {
      const stack = below.concat([cfg.frame(args)]);
      steps.push({ l: 2, s: stack.slice(), n: 'Entra ' + fn + ' con ' + cfg.varText(args), o: '' });
      const base = cfg.isBase(args);
      steps.push({ l: 3, s: stack.slice(), n: cfg.condText(args), o: '' });
      if (base) {
        const v = cfg.baseRet(args);
        steps.push({ l: 4, s: stack.slice(), n: 'return ' + v + ' — ' + fn + '(' + cfg.argsText(args) + ') devuelve ' + v, o: '' });
        return v;
      }
      steps.push({ l: 6, s: stack.slice(), n: 'return ' + cfg.recExpr(args) + ': primero calcula ' + cfg.innerCall(args), o: '' });
      const inner = descend(cfg.next(args), stack);
      const result = cfg.combine(args, inner);
      steps.push({ l: 6, s: stack.slice(), n: fn + '(' + cfg.argsText(args) + '): return ' + cfg.combineText(args, inner, result), o: '' });
      return result;
    }
    const final = descend(cfg.callArgs, ['main']);
    steps.push({ l: 10, s: ['main'], n: fn + '(' + cfg.argsText(cfg.callArgs) + ') devolvió ' + final + ' → printf imprime ' + final, o: '' + final });
    return { lines: cfg.lines, steps: steps };
  }

  // ---- Configs de cada función de un parámetro ----
  function factCfg(n0) {
    return {
      lines: linesTpl('int fact(int n) {', 'n == 0', '1', 'n * fact(n - 1)', 'fact(' + n0 + ')'),
      fnName: 'fact', callArgs: [n0],
      frame: a => 'fact · n=' + a[0], varText: a => 'n = ' + a[0],
      isBase: a => a[0] === 0, condText: a => '¿' + a[0] + ' == 0? ' + (a[0] === 0 ? 'Sí → caso base' : 'No'),
      baseRet: () => 1, recExpr: a => a[0] + ' * fact(' + (a[0] - 1) + ')', innerCall: a => 'fact(' + (a[0] - 1) + ')',
      next: a => [a[0] - 1], combine: (a, i) => a[0] * i, combineText: (a, i, r) => a[0] + ' * ' + i + ' = ' + r, argsText: a => '' + a[0]
    };
  }
  function sumaCfg(n0) {
    return {
      lines: linesTpl('int suma(int n) {', 'n == 0', '0', 'n + suma(n - 1)', 'suma(' + n0 + ')'),
      fnName: 'suma', callArgs: [n0],
      frame: a => 'suma · n=' + a[0], varText: a => 'n = ' + a[0],
      isBase: a => a[0] === 0, condText: a => '¿' + a[0] + ' == 0? ' + (a[0] === 0 ? 'Sí → caso base' : 'No'),
      baseRet: () => 0, recExpr: a => a[0] + ' + suma(' + (a[0] - 1) + ')', innerCall: a => 'suma(' + (a[0] - 1) + ')',
      next: a => [a[0] - 1], combine: (a, i) => a[0] + i, combineText: (a, i, r) => a[0] + ' + ' + i + ' = ' + r, argsText: a => '' + a[0]
    };
  }
  function contarCfg(n0) {
    return {
      lines: linesTpl('int contar(int n) {', 'n == 0', '0', '1 + contar(n - 1)', 'contar(' + n0 + ')'),
      fnName: 'contar', callArgs: [n0],
      frame: a => 'contar · n=' + a[0], varText: a => 'n = ' + a[0],
      isBase: a => a[0] === 0, condText: a => '¿' + a[0] + ' == 0? ' + (a[0] === 0 ? 'Sí → caso base' : 'No'),
      baseRet: () => 0, recExpr: a => '1 + contar(' + (a[0] - 1) + ')', innerCall: a => 'contar(' + (a[0] - 1) + ')',
      next: a => [a[0] - 1], combine: (a, i) => 1 + i, combineText: (a, i, r) => '1 + ' + i + ' = ' + r, argsText: a => '' + a[0]
    };
  }
  function misterioCfg(n0) {
    return {
      lines: linesTpl('int misterio(int n) {', 'n == 0', '0', 'n + misterio(n - 2)', 'misterio(' + n0 + ')'),
      fnName: 'misterio', callArgs: [n0],
      frame: a => 'misterio · n=' + a[0], varText: a => 'n = ' + a[0],
      isBase: a => a[0] === 0, condText: a => '¿' + a[0] + ' == 0? ' + (a[0] === 0 ? 'Sí → caso base' : 'No'),
      baseRet: () => 0, recExpr: a => a[0] + ' + misterio(' + (a[0] - 2) + ')', innerCall: a => 'misterio(' + (a[0] - 2) + ')',
      next: a => [a[0] - 2], combine: (a, i) => a[0] + i, combineText: (a, i, r) => a[0] + ' + ' + i + ' = ' + r, argsText: a => '' + a[0]
    };
  }
  function danoCfg(n0) {
    return {
      lines: linesTpl('int dano(int nivel) {', 'nivel == 0', '0', 'nivel * 10 + dano(nivel - 1)', 'dano(' + n0 + ')'),
      fnName: 'dano', callArgs: [n0],
      frame: a => 'dano · nivel=' + a[0], varText: a => 'nivel = ' + a[0],
      isBase: a => a[0] === 0, condText: a => '¿' + a[0] + ' == 0? ' + (a[0] === 0 ? 'Sí → caso base' : 'No'),
      baseRet: () => 0, recExpr: a => a[0] + ' * 10 + dano(' + (a[0] - 1) + ')', innerCall: a => 'dano(' + (a[0] - 1) + ')',
      next: a => [a[0] - 1], combine: (a, i) => a[0] * 10 + i, combineText: (a, i, r) => a[0] + ' * 10 + ' + i + ' = ' + r, argsText: a => '' + a[0]
    };
  }
  // pot: dos parámetros (base, exp); el caso base es exp == 0.
  function potCfg(base, exp) {
    return {
      lines: linesTpl('int pot(int base, int exp) {', 'exp == 0', '1', 'base * pot(base, exp - 1)', 'pot(' + base + ', ' + exp + ')'),
      fnName: 'pot', callArgs: [base, exp],
      frame: a => 'pot · b=' + a[0] + ',e=' + a[1], varText: a => 'base = ' + a[0] + ', exp = ' + a[1],
      isBase: a => a[1] === 0, condText: a => '¿exp (' + a[1] + ') == 0? ' + (a[1] === 0 ? 'Sí → caso base' : 'No'),
      baseRet: () => 1, recExpr: a => a[0] + ' * pot(' + a[0] + ', ' + (a[1] - 1) + ')', innerCall: a => 'pot(' + a[0] + ', ' + (a[1] - 1) + ')',
      next: a => [a[0], a[1] - 1], combine: (a, i) => a[0] * i, combineText: (a, i, r) => a[0] + ' * ' + i + ' = ' + r, argsText: a => a[0] + ', ' + a[1]
    };
  }

  // Fibonacci: recursión en árbol (dos llamadas por nivel).
  function buildFib(callN) {
    const lines = linesTpl('int fib(int n) {', 'n < 2', 'n', 'fib(n - 1) + fib(n - 2)', 'fib(' + callN + ')');
    const steps = [];
    steps.push({ l: 10, s: ['main'], n: 'main llama a fib(' + callN + ')', o: '' });
    function ev(n, below) {
      const stack = below.concat(['fib · n=' + n]);
      steps.push({ l: 2, s: stack.slice(), n: 'Entra fib con n = ' + n, o: '' });
      const base = n < 2;
      steps.push({ l: 3, s: stack.slice(), n: '¿' + n + ' < 2? ' + (base ? 'Sí → caso base' : 'No'), o: '' });
      if (base) { steps.push({ l: 4, s: stack.slice(), n: 'return ' + n + ' — fib(' + n + ') devuelve ' + n, o: '' }); return n; }
      steps.push({ l: 6, s: stack.slice(), n: 'return fib(' + (n - 1) + ') + fib(' + (n - 2) + '): primero fib(' + (n - 1) + ')', o: '' });
      const a = ev(n - 1, stack);
      steps.push({ l: 6, s: stack.slice(), n: 'fib(' + n + '): ya tengo fib(' + (n - 1) + ')=' + a + '; ahora calcula fib(' + (n - 2) + ')', o: '' });
      const b = ev(n - 2, stack);
      const r = a + b;
      steps.push({ l: 6, s: stack.slice(), n: 'fib(' + n + '): return ' + a + ' + ' + b + ' = ' + r, o: '' });
      return r;
    }
    const final = ev(callN, ['main']);
    steps.push({ l: 10, s: ['main'], n: 'fib(' + callN + ') devolvió ' + final + ' → printf imprime ' + final, o: '' + final });
    return { lines: lines, steps: steps };
  }

  // Asigna sim a los ejercicios (por índice) que aún no la tienen.
  function setSim(idx, sim) { if (L[idx] && !L[idx].sim) L[idx].sim = sim; }
  setSim(2, buildSingle(factCfg(0)));      // #3  fact(0)
  setSim(4, buildSingle(factCfg(1)));      // #5  fact(1)
  setSim(7, buildSingle(potCfg(2, 3)));    // #8  pot(2,3)
  setSim(8, buildSingle(factCfg(4)));      // #9  fact(4)
  setSim(11, buildSingle(sumaCfg(5)));     // #12 suma(5)
  setSim(12, buildSingle(contarCfg(5)));   // #13 contar(5)
  setSim(15, buildFib(5));                  // #16 fib(5)
  setSim(16, buildSingle(potCfg(3, 3)));   // #17 pot(3,3)
  setSim(17, buildSingle(misterioCfg(6))); // #18 misterio(6)
  setSim(19, buildSingle(danoCfg(3)));     // #20 dano(3)
})();
