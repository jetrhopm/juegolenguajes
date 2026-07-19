/* =========================================================================
   LA MAZMORRA DEL CÓDIGO · JavaScript · NIVEL 1 — Variables, tipos y asignaciones
   JS ya es el 3er lenguaje: comparamos con C y Java.
   Exclusivo de JS: variables con let (sin declarar tipo), console.log,
   los números SIEMPRE son decimales (7/2 = 3.5, no 3), tipos dinámicos,
   == (suelto) vs === (estricto), typeof.
   ========================================================================= */
CONTENT.js[1] = [
  {
    type: 'output', concept: 'Variables y suma',
    code:
`let monedas = 5;
monedas = monedas + 3;
console.log(monedas);`,
    question: '¿Qué imprime?',
    accept: ['8'], answer: '8',
    compare: { note: 'Misma lógica que en C y Java. En JS no se declara el tipo (se usa let) y se imprime con console.log.',
      langs: [
        { id: 'c', code: `int monedas = 5;\nmonedas = monedas + 3;\nprintf("%d", monedas);` },
        { id: 'java', code: `int monedas = 5;\nmonedas += 3;\nSystem.out.print(monedas);` }
      ] },
    explica: 'En JavaScript no dices de qué tipo es la variable: usas "let" y JS se encarga. Aquí monedas empieza en 5 y le sumamos 3 → 8.',
    hints: ['5 + 3.'], good: 'La asignación guarda el resultado.', confuse: '8.', steps: ['monedas = 5 + 3 = 8.'],
    remember: 'En JS las variables se declaran con let (sin tipo) y se imprime con console.log.'
  },
  {
    type: 'value', concept: 'Reasignación',
    code:
`let x = 10;
x = 4;`,
    question: '¿Cuánto vale x al final?',
    accept: ['4'], answer: '4',
    compare: { note: 'Reasignar reemplaza el valor, igual que en C y Java.',
      langs: [{ id: 'c', code: `int x = 10; x = 4;   // C` }, { id: 'java', code: `int x = 10; x = 4;   // Java` }] },
    hints: ['La segunda línea reemplaza.'], good: 'Asignar sobrescribe.', confuse: 'x = 4.', steps: ['x = 4.'],
    remember: 'Cada asignación reemplaza el valor previo.'
  },
  {
    type: 'output', concept: 'Resta',
    code:
`let vida = 20;
vida = vida - 7;
console.log(vida);`,
    question: '¿Qué imprime?',
    accept: ['13'], answer: '13',
    compare: { note: 'La resta es igual en los tres lenguajes.',
      langs: [{ id: 'c', code: `printf("%d", vida);   // C` }, { id: 'java', code: `System.out.print(vida);   // Java` }] },
    hints: ['20 - 7.'], good: 'Restaste sobre el valor actual.', confuse: '13.', steps: ['20 - 7 = 13.'],
    remember: 'vida = vida - 7 resta y guarda de nuevo.'
  },
  {
    type: 'output', concept: 'Multiplicación',
    code:
`let poder = 6;
poder = poder * 2;
console.log(poder);`,
    question: '¿Qué imprime?',
    accept: ['12'], answer: '12',
    compare: { note: 'El operador * es igual en C, Java y JS.',
      langs: [{ id: 'c', code: `poder = poder * 2;   // C` }, { id: 'java', code: `poder *= 2;   // Java` }] },
    hints: ['6 · 2.'], good: 'Multiplicaste.', confuse: '12.', steps: ['6·2 = 12.'],
    remember: 'El operador * multiplica.'
  },
  {
    type: 'output', concept: 'División (¡siempre decimal en JS!)',
    code:
`let r = 7 / 2;
console.log(r);`,
    question: '¿Qué imprime?',
    accept: ['3.5', '3,5'], answer: '3.5',
    compare: { note: 'Diferencia clave: en JS TODOS los números son decimales, así que 7/2 = 3.5. En C y Java (con enteros) daría 3 (división entera).',
      langs: [{ id: 'c', code: `int r = 7 / 2;   // C: r = 3 (entera)` }, { id: 'java', code: `int r = 7 / 2;   // Java: r = 3` }] },
    explica: 'En JavaScript no hay "números enteros" separados de los decimales: todo número puede tener decimales. Por eso 7 ÷ 2 da 3.5, no 3 como en C o Java.',
    hints: ['7 entre 2 exacto.'], good: 'Viste que JS no corta los decimales.', confuse: 'JS: 3.5 (en C/Java sería 3).', steps: ['7 / 2 = 3.5.'],
    remember: 'En JS la división siempre da decimales: 7/2 = 3.5 (en C/Java con int daría 3).'
  },
  {
    type: 'output', concept: 'Módulo %',
    code:
`let r = 10 % 3;
console.log(r);`,
    question: '¿Qué imprime?',
    accept: ['1'], answer: '1',
    compare: { note: 'El % (residuo) funciona igual en los tres.',
      langs: [{ id: 'c', code: `// C: 10 % 3 = 1` }, { id: 'java', code: `// Java: 10 % 3 = 1` }] },
    hints: ['Resto de 10 entre 3.'], good: 'Usaste el residuo.', confuse: '1.', steps: ['10 % 3 = 1.'],
    remember: 'El % devuelve el residuo (igual en C, Java y JS).'
  },
  {
    type: 'output', concept: 'Incremento ++',
    code:
`let n = 5;
n++;
console.log(n);`,
    question: '¿Qué imprime?',
    accept: ['6'], answer: '6',
    compare: { note: '++ existe igual en los tres.',
      langs: [{ id: 'c', code: `// C: n++ → 6` }, { id: 'java', code: `// Java: n++ → 6` }] },
    hints: ['n++ suma 1.'], good: '++ aumenta en 1.', confuse: '6.', steps: ['5 + 1 = 6.'],
    remember: 'n++ incrementa en 1.'
  },
  {
    type: 'value', concept: 'Decremento --',
    code:
`let energia = 8;
energia--;
energia--;`,
    question: '¿Cuánto vale energia al final?',
    accept: ['6'], answer: '6',
    compare: { note: 'Mismo -- que en C y Java.',
      langs: [{ id: 'c', code: `// C: 8 - 2 = 6` }, { id: 'java', code: `// Java: 6` }] },
    hints: ['Dos veces -1.'], good: 'Decrementaste dos veces.', confuse: '6.', steps: ['8 → 7 → 6.'],
    remember: 'n-- resta 1.'
  },
  {
    type: 'output', concept: 'Operador +=',
    code:
`let score = 4;
score += 6;
console.log(score);`,
    question: '¿Qué imprime?',
    accept: ['10'], answer: '10',
    compare: { note: '+= es igual en los tres.',
      langs: [{ id: 'c', code: `// C: 4 + 6 = 10` }, { id: 'java', code: `// Java: 10` }] },
    hints: ['4 + 6.'], good: 'Acumulaste con +=.', confuse: '10.', steps: ['4 + 6 = 10.'],
    remember: 'x += a equivale a x = x + a.'
  },
  {
    type: 'value', concept: 'Combinar -= y *=',
    code:
`let x = 20;
x -= 5;
x *= 2;`,
    question: '¿Cuánto vale x al final?',
    accept: ['30'], answer: '30',
    compare: { note: 'Igual que en C y Java: cada línea usa el valor más reciente.',
      langs: [{ id: 'c', code: `// C: (20-5)*2 = 30` }, { id: 'java', code: `// Java: 30` }] },
    hints: ['Primero -5, luego *2.'], good: 'Respetaste el orden.', confuse: '15·2 = 30.', steps: ['20-5=15.', '15*2=30.'],
    remember: 'Cada instrucción usa el valor más reciente.'
  },
  {
    type: 'output', concept: 'División entera con Math.floor()',
    code:
`let r = Math.floor(7 / 2);
console.log(r);`,
    question: '¿Qué imprime?',
    accept: ['3'], answer: '3',
    compare: { note: 'Como en JS la división da decimales, para imitar la división ENTERA de C/Java se usa Math.floor (redondea hacia abajo).',
      langs: [{ id: 'c', code: `int r = 7 / 2;   // C: ya da 3` }, { id: 'java', code: `int r = 7 / 2;   // Java: ya da 3` }] },
    explica: '7/2 da 3.5 en JS. Math.floor() recorta los decimales hacia abajo, dejando 3 — igual que la división entera que C y Java hacen solitos.',
    hints: ['7/2 = 3.5; floor recorta.'], good: 'Imitaste la división entera con Math.floor.', confuse: 'floor(3.5) = 3.', steps: ['7/2 = 3.5.', 'Math.floor(3.5) = 3.'],
    remember: 'Para división entera en JS: Math.floor(a / b).'
  },
  {
    type: 'output', concept: 'Tipos dinámicos: texto + número',
    code:
`console.log("5" + 3);`,
    question: '¿Qué imprime?',
    accept: ['53'], answer: '53',
    compare: { note: 'Exclusivo de JS (tipos dinámicos): "5" es texto, así que + concatena en vez de sumar. C y Java ni siquiera te dejarían mezclar así.' },
    explica: 'El "5" entre comillas es TEXTO, no número. Cuando sumas texto con +, JS pega las cosas: "5" + 3 se vuelve "53" (no 8).',
    hints: ['"5" es texto, no número.'], good: 'Viste cómo + concatena con texto.', confuse: '"5"+3 = "53" (no 8).', steps: ['"5" es texto.', '"5" + 3 → "53".'],
    remember: 'En JS, "texto" + número concatena. Cuidado: "5" no es lo mismo que 5.'
  },
  {
    type: 'output', concept: 'typeof (saber el tipo)',
    code:
`console.log(typeof 5);`,
    question: '¿Qué imprime?',
    accept: ['number'], answer: 'number',
    compare: { note: 'Exclusivo de JS: typeof dice el tipo de un valor en tiempo de ejecución. En C/Java el tipo se fija al declarar.' },
    explica: 'Como en JS no declaras tipos, typeof sirve para preguntar de qué tipo es un valor. El 5 es un número, así que typeof 5 responde "number".',
    hints: ['5 es un número.'], good: 'Usaste typeof.', confuse: 'typeof 5 → "number".', steps: ['typeof 5 = "number".'],
    remember: 'typeof revela el tipo de un valor (number, string, boolean...).'
  },
  {
    type: 'output', concept: '== compara valores convirtiendo tipos',
    code:
`console.log(5 == "5");`,
    question: '¿Qué imprime? (true / false)',
    accept: ['true'], answer: 'true',
    compare: { note: 'Exclusivo de JS: == convierte tipos antes de comparar, así que 5 (número) y "5" (texto) resultan "iguales". El estricto === daría false.' },
    explica: 'El == es "flexible": antes de comparar, convierte el texto "5" a número 5, y entonces 5 == 5 es verdadero (true). Por eso muchos prefieren ===, que NO convierte.',
    hints: ['== convierte tipos.'], good: 'Viste el == flexible de JS.', confuse: '5 == "5" → true (con === sería false).', steps: ['== convierte "5" a 5.', '5 == 5 → true.'],
    remember: 'En JS, == convierte tipos (5 == "5" es true). Usa === para comparar valor Y tipo.'
  },
  {
    type: 'mc', concept: '== vs === en JavaScript',
    code:
`console.log(5 == "5");    // ?
console.log(5 === "5");   // ?`,
    question: '¿Qué diferencia hay entre == y === ?',
    options: [
      '== compara convirtiendo tipos (5 == "5" es true); === compara valor Y tipo (5 === "5" es false).',
      'Son idénticos.', '=== es más lento.', '== solo sirve para números.'
    ],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Exclusivo de JS: no existe en C ni Java (allá == ya compara valor y, al ser tipado, no mezclas tipos). En JS se recomienda usar === casi siempre.' },
    explica: 'En JS hay dos "iguales": == es flexible y convierte tipos antes de comparar; === es estricto y exige que sean del MISMO tipo además del mismo valor. Por eso 5 === "5" es false (uno es número, otro texto).',
    hints: ['Uno convierte tipos, el otro no.'], good: 'Distinguiste == de ===.', confuse: '=== compara también el tipo.', steps: ['== convierte tipos.', '=== exige mismo tipo y valor.'],
    remember: 'Usa === (estricto) para evitar sorpresas; == convierte tipos.'
  },
  {
    type: 'output', concept: 'Cadena de operaciones compuestas',
    code:
`let x = 4;
x += 2;
x *= 3;
x -= 1;
console.log(x);`,
    question: '¿Qué imprime?',
    accept: ['17'], answer: '17',
    compare: { note: 'Igual que en C y Java.',
      langs: [{ id: 'c', code: `// C: ((4+2)*3)-1 = 17` }, { id: 'java', code: `// Java: 17` }] },
    hints: ['Paso a paso.'], good: 'Seguiste el valor.', confuse: '6, 18, 17.', steps: ['4+2=6.', '6*3=18.', '18-1=17.'],
    remember: 'Lleva la "cuenta viva" del valor en cada línea.'
  },
  {
    type: 'output', concept: 'Módulo para paridad',
    code:
`let n = 9;
console.log(n % 2);`,
    question: '¿Qué imprime?',
    accept: ['1'], answer: '1',
    compare: { note: 'n % 2 como prueba par/impar es igual en los tres.',
      langs: [{ id: 'c', code: `// C: 9 % 2 = 1` }, { id: 'java', code: `// Java: 1` }] },
    hints: ['9 es impar.'], good: 'Paridad con %.', confuse: '1 (impar).', steps: ['9 % 2 = 1.'],
    remember: 'n % 2 vale 0 (par) o 1 (impar).'
  },
  {
    type: 'output', concept: 'División decimal mayor',
    code:
`let r = 9 / 2;
console.log(r);`,
    question: '¿Qué imprime?',
    accept: ['4.5', '4,5'], answer: '4.5',
    compare: { note: 'De nuevo: en JS la división conserva decimales (en C/Java con int daría 4).',
      langs: [{ id: 'c', code: `int r = 9 / 2;   // C: 4` }, { id: 'java', code: `int r = 9 / 2;   // Java: 4` }] },
    hints: ['9 entre 2.'], good: 'JS conserva el decimal.', confuse: 'JS: 4.5 (C/Java: 4).', steps: ['9 / 2 = 4.5.'],
    remember: 'En JS, 9/2 = 4.5 (no 4).'
  },
  {
    type: 'code', concept: 'Convertir lógica a código',
    code: '// (sin código previo)',
    question: 'Escribe en JavaScript: declara una variable "puntos" con valor 0 y súmale 50.',
    accept: [], answer:
`let puntos = 0;
puntos += 50;   // también: puntos = puntos + 50;`,
    selfCheck: true,
    compare: { note: 'En JS se usa let (sin tipo); en C/Java declararías int.',
      langs: [{ id: 'c', code: `int puntos = 0; puntos += 50;   // C` }, { id: 'java', code: `int puntos = 0; puntos += 50;   // Java` }] },
    hints: ['Declara con let y acumula con +=.'], good: 'Declaraste con let y acumulaste.', confuse: 'let puntos = 0; puntos += 50;', steps: ['let puntos = 0;', 'puntos += 50;'],
    remember: 'En JS: let nombre = valor; y luego modificas.'
  },
  {
    type: 'output', concept: 'Mini reto de juego (acumulador)',
    code:
`let vida = 100;
let dano = 30;
vida -= dano;
vida -= dano;
let pocion = 20;
vida += pocion;
console.log(vida);`,
    question: '¿Con cuánta vida termina?',
    accept: ['60'], answer: '60',
    compare: { note: 'Mismo mini-juego que en C y Java.',
      langs: [{ id: 'c', code: `// C: 100-30-30+20 = 60` }, { id: 'java', code: `// Java: 60` }] },
    hints: ['100 - 30 - 30 + 20.'], good: 'Vida como acumulador.', confuse: '60.', steps: ['100-30=70.', '70-30=40.', '40+20=60.'],
    remember: 'La vida es un acumulador que cambia con cada evento.'
  },
];
