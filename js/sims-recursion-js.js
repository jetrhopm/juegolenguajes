/* =========================================================================
   LA MAZMORRA DEL CÓDIGO · Generador de simulaciones de recursividad (JS)
   Como el de C/Java pero con sintaxis JS: function, ===, console.log y sin
   clase/main. Se carga DESPUÉS de js-level11.js.
   ========================================================================= */
(function () {
  const L = (typeof CONTENT !== 'undefined') && CONTENT.js && CONTENT.js[11];
  if (!L) return;

  // Plantilla JS (índices: 0=cabecera, 1=if, 2=base, 4=recursivo, 7=print).
  function linesTpl(sig, cond, baseRet, rec, call) {
    return [
      'function ' + sig + ' {',
      '    if (' + cond + ') {',
      '        return ' + baseRet + ';',
      '    }',
      '    return ' + rec + ';',
      '}',
      '',
      'console.log(' + call + ');'
    ];
  }

  function buildSingle(cfg) {
    const steps = []; const fn = cfg.fnName;
    steps.push({ l: 7, s: ['(global)'], n: 'console.log llama a ' + fn + '(' + cfg.argsText(cfg.callArgs) + ')', o: '' });
    function descend(args, below) {
      const stack = below.concat([cfg.frame(args)]);
      steps.push({ l: 0, s: stack.slice(), n: 'Entra ' + fn + ' con ' + cfg.varText(args), o: '' });
      const base = cfg.isBase(args);
      steps.push({ l: 1, s: stack.slice(), n: cfg.condText(args), o: '' });
      if (base) {
        const v = cfg.baseRet(args);
        steps.push({ l: 2, s: stack.slice(), n: 'return ' + v + ' — ' + fn + '(' + cfg.argsText(args) + ') devuelve ' + v, o: '' });
        return v;
      }
      steps.push({ l: 4, s: stack.slice(), n: 'return ' + cfg.recExpr(args) + ': primero calcula ' + cfg.innerCall(args), o: '' });
      const inner = descend(cfg.next(args), stack);
      const result = cfg.combine(args, inner);
      steps.push({ l: 4, s: stack.slice(), n: fn + '(' + cfg.argsText(args) + '): return ' + cfg.combineText(args, inner, result), o: '' });
      return result;
    }
    const final = descend(cfg.callArgs, ['(global)']);
    steps.push({ l: 7, s: ['(global)'], n: fn + '(' + cfg.argsText(cfg.callArgs) + ') devolvió ' + final + ' → imprime ' + final, o: '' + final });
    return { lines: cfg.lines, steps: steps };
  }

  function factCfg(n0) {
    return {
      lines: linesTpl('fact(n)', 'n === 0', '1', 'n * fact(n - 1)', 'fact(' + n0 + ')'),
      fnName: 'fact', callArgs: [n0], frame: a => 'fact · n=' + a[0], varText: a => 'n = ' + a[0],
      isBase: a => a[0] === 0, condText: a => '¿' + a[0] + ' === 0? ' + (a[0] === 0 ? 'Sí → caso base' : 'No'),
      baseRet: () => 1, recExpr: a => a[0] + ' * fact(' + (a[0] - 1) + ')', innerCall: a => 'fact(' + (a[0] - 1) + ')',
      next: a => [a[0] - 1], combine: (a, i) => a[0] * i, combineText: (a, i, r) => a[0] + ' * ' + i + ' = ' + r, argsText: a => '' + a[0]
    };
  }
  function sumaCfg(n0) {
    return {
      lines: linesTpl('suma(n)', 'n === 0', '0', 'n + suma(n - 1)', 'suma(' + n0 + ')'),
      fnName: 'suma', callArgs: [n0], frame: a => 'suma · n=' + a[0], varText: a => 'n = ' + a[0],
      isBase: a => a[0] === 0, condText: a => '¿' + a[0] + ' === 0? ' + (a[0] === 0 ? 'Sí → caso base' : 'No'),
      baseRet: () => 0, recExpr: a => a[0] + ' + suma(' + (a[0] - 1) + ')', innerCall: a => 'suma(' + (a[0] - 1) + ')',
      next: a => [a[0] - 1], combine: (a, i) => a[0] + i, combineText: (a, i, r) => a[0] + ' + ' + i + ' = ' + r, argsText: a => '' + a[0]
    };
  }
  function contarCfg(n0) {
    return {
      lines: linesTpl('contar(n)', 'n === 0', '0', '1 + contar(n - 1)', 'contar(' + n0 + ')'),
      fnName: 'contar', callArgs: [n0], frame: a => 'contar · n=' + a[0], varText: a => 'n = ' + a[0],
      isBase: a => a[0] === 0, condText: a => '¿' + a[0] + ' === 0? ' + (a[0] === 0 ? 'Sí → caso base' : 'No'),
      baseRet: () => 0, recExpr: a => '1 + contar(' + (a[0] - 1) + ')', innerCall: a => 'contar(' + (a[0] - 1) + ')',
      next: a => [a[0] - 1], combine: (a, i) => 1 + i, combineText: (a, i, r) => '1 + ' + i + ' = ' + r, argsText: a => '' + a[0]
    };
  }
  function misterioCfg(n0) {
    return {
      lines: linesTpl('misterio(n)', 'n === 0', '0', 'n + misterio(n - 2)', 'misterio(' + n0 + ')'),
      fnName: 'misterio', callArgs: [n0], frame: a => 'misterio · n=' + a[0], varText: a => 'n = ' + a[0],
      isBase: a => a[0] === 0, condText: a => '¿' + a[0] + ' === 0? ' + (a[0] === 0 ? 'Sí → caso base' : 'No'),
      baseRet: () => 0, recExpr: a => a[0] + ' + misterio(' + (a[0] - 2) + ')', innerCall: a => 'misterio(' + (a[0] - 2) + ')',
      next: a => [a[0] - 2], combine: (a, i) => a[0] + i, combineText: (a, i, r) => a[0] + ' + ' + i + ' = ' + r, argsText: a => '' + a[0]
    };
  }
  function danoCfg(n0) {
    return {
      lines: linesTpl('dano(nivel)', 'nivel === 0', '0', 'nivel * 10 + dano(nivel - 1)', 'dano(' + n0 + ')'),
      fnName: 'dano', callArgs: [n0], frame: a => 'dano · nivel=' + a[0], varText: a => 'nivel = ' + a[0],
      isBase: a => a[0] === 0, condText: a => '¿' + a[0] + ' === 0? ' + (a[0] === 0 ? 'Sí → caso base' : 'No'),
      baseRet: () => 0, recExpr: a => a[0] + ' * 10 + dano(' + (a[0] - 1) + ')', innerCall: a => 'dano(' + (a[0] - 1) + ')',
      next: a => [a[0] - 1], combine: (a, i) => a[0] * 10 + i, combineText: (a, i, r) => a[0] + ' * 10 + ' + i + ' = ' + r, argsText: a => '' + a[0]
    };
  }
  function potCfg(base, exp) {
    return {
      lines: linesTpl('pot(base, exp)', 'exp === 0', '1', 'base * pot(base, exp - 1)', 'pot(' + base + ', ' + exp + ')'),
      fnName: 'pot', callArgs: [base, exp], frame: a => 'pot · b=' + a[0] + ',e=' + a[1], varText: a => 'base = ' + a[0] + ', exp = ' + a[1],
      isBase: a => a[1] === 0, condText: a => '¿exp (' + a[1] + ') === 0? ' + (a[1] === 0 ? 'Sí → caso base' : 'No'),
      baseRet: () => 1, recExpr: a => a[0] + ' * pot(' + a[0] + ', ' + (a[1] - 1) + ')', innerCall: a => 'pot(' + a[0] + ', ' + (a[1] - 1) + ')',
      next: a => [a[0], a[1] - 1], combine: (a, i) => a[0] * i, combineText: (a, i, r) => a[0] + ' * ' + i + ' = ' + r, argsText: a => a[0] + ', ' + a[1]
    };
  }

  function buildFib(callN) {
    const lines = linesTpl('fib(n)', 'n < 2', 'n', 'fib(n - 1) + fib(n - 2)', 'fib(' + callN + ')');
    const steps = [];
    steps.push({ l: 7, s: ['(global)'], n: 'console.log llama a fib(' + callN + ')', o: '' });
    function ev(n, below) {
      const stack = below.concat(['fib · n=' + n]);
      steps.push({ l: 0, s: stack.slice(), n: 'Entra fib con n = ' + n, o: '' });
      const base = n < 2;
      steps.push({ l: 1, s: stack.slice(), n: '¿' + n + ' < 2? ' + (base ? 'Sí → caso base' : 'No'), o: '' });
      if (base) { steps.push({ l: 2, s: stack.slice(), n: 'return ' + n + ' — fib(' + n + ') devuelve ' + n, o: '' }); return n; }
      steps.push({ l: 4, s: stack.slice(), n: 'return fib(' + (n - 1) + ') + fib(' + (n - 2) + '): primero fib(' + (n - 1) + ')', o: '' });
      const a = ev(n - 1, stack);
      steps.push({ l: 4, s: stack.slice(), n: 'fib(' + n + '): ya tengo fib(' + (n - 1) + ')=' + a + '; ahora fib(' + (n - 2) + ')', o: '' });
      const b = ev(n - 2, stack);
      const r = a + b;
      steps.push({ l: 4, s: stack.slice(), n: 'fib(' + n + '): return ' + a + ' + ' + b + ' = ' + r, o: '' });
      return r;
    }
    const final = ev(callN, ['(global)']);
    steps.push({ l: 7, s: ['(global)'], n: 'fib(' + callN + ') devolvió ' + final + ' → imprime ' + final, o: '' + final });
    return { lines: lines, steps: steps };
  }

  // void: cuenta (índices: 0 header, 1 if, 2 return, 4 log, 5 reccall, 8 call)
  function buildCuenta(n0) {
    const lines = [
      'function cuenta(n) {', '    if (n === 0) {', '        return;', '    }',
      '    console.log(n);', '    cuenta(n - 1);', '}', '', 'cuenta(' + n0 + ');'
    ];
    const steps = []; let cons = '';
    steps.push({ l: 8, s: ['(global)'], n: 'console.log: se llama cuenta(' + n0 + ')', o: '' });
    function go(n, below) {
      const stack = below.concat(['cuenta · n=' + n]);
      steps.push({ l: 0, s: stack.slice(), n: 'Entra cuenta con n = ' + n, o: cons });
      steps.push({ l: 1, s: stack.slice(), n: '¿' + n + ' === 0? ' + (n === 0 ? 'Sí → caso base' : 'No'), o: cons });
      if (n === 0) { steps.push({ l: 2, s: stack.slice(), n: 'return: cuenta(0) termina sin imprimir', o: cons }); return; }
      cons += n; steps.push({ l: 4, s: stack.slice(), n: 'imprime ' + n, o: cons });
      steps.push({ l: 5, s: stack.slice(), n: 'Llama a cuenta(' + (n - 1) + ')', o: cons });
      go(n - 1, stack);
    }
    go(n0, ['(global)']);
    steps.push({ l: 8, s: ['(global)'], n: 'Todas las llamadas terminan. Consola: ' + cons, o: cons });
    return { lines: lines, steps: steps };
  }

  // void: sube (índices: 0 header, 1 if, 2 return, 4 reccall, 5 log, 8 call)
  function buildSube(n0) {
    const lines = [
      'function sube(n) {', '    if (n === 0) {', '        return;', '    }',
      '    sube(n - 1);', '    console.log(n);', '}', '', 'sube(' + n0 + ');'
    ];
    const steps = []; let cons = '';
    steps.push({ l: 8, s: ['(global)'], n: 'console.log: se llama sube(' + n0 + ')', o: '' });
    function go(n, below) {
      const stack = below.concat(['sube · n=' + n]);
      steps.push({ l: 0, s: stack.slice(), n: 'Entra sube con n = ' + n, o: cons });
      steps.push({ l: 1, s: stack.slice(), n: '¿' + n + ' === 0? ' + (n === 0 ? 'Sí → caso base' : 'No'), o: cons });
      if (n === 0) { steps.push({ l: 2, s: stack.slice(), n: 'return: sube(0) termina y vuelve', o: cons }); return; }
      steps.push({ l: 4, s: stack.slice(), n: 'Llama a sube(' + (n - 1) + ') ANTES de imprimir', o: cons });
      go(n - 1, stack);
      cons += n; steps.push({ l: 5, s: stack.slice(), n: 'AHORA sube(' + n + ') imprime ' + n, o: cons });
    }
    go(n0, ['(global)']);
    steps.push({ l: 8, s: ['(global)'], n: 'Termina. Consola: ' + cons + ' (al revés que la cuenta regresiva)', o: cons });
    return { lines: lines, steps: steps };
  }

  const set = (idx, sim) => { if (L[idx] && !L[idx].sim) L[idx].sim = sim; };
  set(2, buildSingle(factCfg(0)));      // #3  fact(0)
  set(3, buildCuenta(3));               // #4  cuenta(3)
  set(4, buildSingle(factCfg(1)));      // #5  fact(1)
  set(5, buildSingle(factCfg(3)));      // #6  fact(3)
  set(6, buildSingle(sumaCfg(4)));      // #7  suma(4)
  set(7, buildSingle(potCfg(2, 3)));    // #8  pot(2,3)
  set(8, buildSingle(factCfg(4)));      // #9  fact(4)
  set(10, buildSube(3));                // #11 sube(3)
  set(11, buildSingle(sumaCfg(5)));     // #12 suma(5)
  set(12, buildSingle(contarCfg(5)));   // #13 contar(5)
  set(15, buildFib(5));                 // #16 fib(5)
  set(16, buildSingle(potCfg(3, 3)));   // #17 pot(3,3)
  set(17, buildSingle(misterioCfg(6))); // #18 misterio(6)
  set(19, buildSingle(danoCfg(3)));     // #20 dano(3)
})();
