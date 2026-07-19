/* =========================================================================
   LA MAZMORRA DEL CÓDIGO · JavaScript · NIVEL 12 — switch / case
   El switch de JS compara con === y acepta texto (como Java). Mirror de C/Java.
   ========================================================================= */
CONTENT.js[12] = [
  {
    type: 'output', concept: 'switch básico',
    code:
`let x = 2;
switch (x) {
    case 1: console.log("uno"); break;
    case 2: console.log("dos"); break;
    default: console.log("otro");
}`,
    question: '¿Qué imprime?',
    accept: ['dos'], answer: 'dos',
    compare: { note: 'switch igual que en C y Java.', langs: [{ id: 'c', code: `// C: "dos"` }, { id: 'java', code: `// Java: "dos"` }] },
    hints: ['x = 2.'], good: 'switch elige el case igual.', confuse: 'case 2 → "dos".', steps: ['x=2 → "dos".'],
    remember: 'switch compara contra cada case.'
  },
  {
    type: 'output', concept: 'Sin coincidencia ni default',
    code:
`let x = 5;
switch (x) {
    case 1: console.log("a"); break;
    case 2: console.log("b"); break;
}`,
    question: '¿Qué imprime? (si nada, escribe "nada")',
    accept: ['nada', 'no imprime nada', 'no imprime'], answer: 'nada',
    compare: { note: 'Igual que en C y Java.', langs: [{ id: 'c', code: `// C: nada` }, { id: 'java', code: `// Java: nada` }] },
    hints: ['¿Hay case 5 o default?'], good: 'Sin coincidencia ni default no pasa nada.', confuse: 'Ninguno coincide.', steps: ['No imprime.'],
    remember: 'Sin case que coincida y sin default, no hace nada.'
  },
  {
    type: 'output', concept: 'default',
    code:
`let x = 9;
switch (x) {
    case 1: console.log("uno"); break;
    default: console.log("otro");
}`,
    question: '¿Qué imprime?',
    accept: ['otro'], answer: 'otro',
    compare: { note: 'Igual que en C y Java.', langs: [{ id: 'c', code: `// C: "otro"` }, { id: 'java', code: `// Java: "otro"` }] },
    hints: ['¿Hay case 9?'], good: 'default es el "else".', confuse: 'No hay case 9 → default.', steps: ['default → "otro".'],
    remember: 'default corre si ningún case coincide.'
  },
  {
    type: 'output', concept: 'fall-through (sin break)',
    code:
`let x = 1;
switch (x) {
    case 1: console.log("a");
    case 2: console.log("b"); break;
    case 3: console.log("c");
}`,
    question: '¿Qué imprime, en orden?',
    accept: ['ab', 'a b'], answer: 'ab',
    compare: { note: 'Igual que en C y Java: sin break cae al siguiente case.', langs: [{ id: 'c', code: `// C: "ab"` }, { id: 'java', code: `// Java: "ab"` }] },
    hints: ['case 1 no tiene break.'], good: 'Detectaste el fall-through.', confuse: 'case 1 cae a case 2.', steps: ['"a" + "b".'],
    remember: 'Sin break, la ejecución cae al siguiente case.'
  },
  {
    type: 'output', concept: 'switch con una letra (texto)',
    code:
`let c = "b";
switch (c) {
    case "a": console.log("alfa"); break;
    case "b": console.log("beta"); break;
}`,
    question: '¿Qué imprime?',
    accept: ['beta'], answer: 'beta',
    compare: { note: 'En JS no hay tipo char: las letras son texto. El switch las compara con ===.', langs: [{ id: 'c', code: `case 'b':   // C usa char` }, { id: 'java', code: `case 'b':   // Java usa char` }] },
    hints: ['c es "b".'], good: 'switch con texto.', confuse: 'case "b" → "beta".', steps: ['"b" → "beta".'],
    remember: 'En JS las letras son texto; el switch las compara con ===.'
  },
  {
    type: 'mc', concept: '¿Para qué sirve break?',
    code:
`switch (x) {
    case 1: console.log("uno"); break;
    case 2: console.log("dos"); break;
}`,
    question: '¿Qué hace break en un switch?',
    options: ['Evita caer al siguiente case; corta el switch ahí.', 'Reinicia el switch.', 'Es obligatorio siempre.', 'Lo vuelve un for.'],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Igual que en C y Java.', langs: [{ id: 'c', code: `// C: break corta` }, { id: 'java', code: `// Java: igual` }] },
    hints: ['¿Y si lo quitas?'], good: 'Entendiste el break.', confuse: 'Sin break cae al siguiente.', steps: ['break corta.'],
    remember: 'break separa los casos; sin él, se encadenan.'
  },
  {
    type: 'output', concept: 'Menú con switch',
    code:
`let op = 3;
switch (op) {
    case 1: console.log("jugar"); break;
    case 2: console.log("opciones"); break;
    case 3: console.log("salir"); break;
}`,
    question: '¿Qué imprime?',
    accept: ['salir'], answer: 'salir',
    compare: { note: 'Igual que en C y Java.', langs: [{ id: 'c', code: `// C: "salir"` }, { id: 'java', code: `// Java: "salir"` }] },
    hints: ['op = 3.'], good: 'Menú con switch.', confuse: 'case 3 → "salir".', steps: ['op=3 → "salir".'],
    remember: 'switch es ideal para menús.'
  },
  {
    type: 'output', concept: 'Agrupar varios case',
    code:
`let n = 2;
switch (n) {
    case 1:
    case 2:
    case 3: console.log("bajo"); break;
    default: console.log("alto");
}`,
    question: '¿Qué imprime?',
    accept: ['bajo'], answer: 'bajo',
    compare: { note: 'Igual que en C y Java.', langs: [{ id: 'c', code: `// C: "bajo"` }, { id: 'java', code: `// Java: "bajo"` }] },
    hints: ['1,2,3 comparten bloque.'], good: 'Agrupaste casos.', confuse: 'n=2 → "bajo".', steps: ['cae al printf compartido.'],
    remember: 'Varios case juntos comparten el mismo bloque.'
  },
  {
    type: 'output', concept: 'Olvidar break (cae a todos)',
    code:
`let x = 1;
switch (x) {
    case 1: console.log("1");
    case 2: console.log("2");
    default: console.log("3");
}`,
    question: '¿Qué imprime, en orden?',
    accept: ['123', '1 2 3'], answer: '123',
    compare: { note: 'Igual que en C y Java.', langs: [{ id: 'c', code: `// C: "123"` }, { id: 'java', code: `// Java: "123"` }] },
    hints: ['No hay break.'], good: 'Fall-through completo.', confuse: 'Cae por todos.', steps: ['"1"+"2"+"3".'],
    remember: 'Sin breaks, un case arrastra a los siguientes.'
  },
  {
    type: 'output', concept: 'switch sobre texto (palabra)',
    code:
`let dia = "lunes";
switch (dia) {
    case "lunes": console.log("inicio"); break;
    case "viernes": console.log("casi"); break;
}`,
    question: '¿Qué imprime?',
    accept: ['inicio'], answer: 'inicio',
    compare: { note: 'En JS (como en Java) el switch acepta texto. En C el switch SOLO admite int o char, no cadenas.',
      langs: [{ id: 'c', code: `// C: switch NO acepta cadenas` }, { id: 'java', code: `// Java: switch sí acepta String` }] },
    hints: ['dia es "lunes".'], good: 'switch sobre texto.', confuse: '"lunes" → "inicio".', steps: ['case "lunes" → "inicio".'],
    remember: 'JS y Java permiten switch sobre texto; C no.'
  },
  {
    type: 'mc', concept: 'Bug: falta break',
    code:
`// Imprimir solo "uno" cuando x es 1
let x = 1;
switch (x) {
    case 1: console.log("uno");   // <-- bug
    case 2: console.log("dos"); break;
}`,
    question: '¿Por qué imprime "unodos"?',
    options: ['Falta break tras case 1: cae en case 2 e imprime "dos".', 'x debe ser texto.', 'case 2 va primero.', 'switch no admite console.log.'],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Mismo bug que en C y Java.', langs: [{ id: 'c', code: `// C: igual` }, { id: 'java', code: `// Java: igual` }] },
    hints: ['¿Qué separa los case?'], good: 'Detectaste el fall-through accidental.', confuse: 'Falta break tras case 1.', steps: ['Agrega break.'],
    remember: 'Olvidar break es el bug clásico del switch.'
  },
  {
    type: 'output', concept: 'Fin de semana con case agrupados',
    code:
`let dia = 6;
switch (dia) {
    case 6:
    case 7: console.log("finde"); break;
    default: console.log("laboral");
}`,
    question: '¿Qué imprime?',
    accept: ['finde'], answer: 'finde',
    compare: { note: 'Igual que en C y Java.', langs: [{ id: 'c', code: `// C: "finde"` }, { id: 'java', code: `// Java: "finde"` }] },
    hints: ['6 y 7 comparten.'], good: 'Agrupaste casos.', confuse: 'dia=6 → "finde".', steps: ['cae a "finde".'],
    remember: 'Agrupar case evita repetir código.'
  },
  {
    type: 'output', concept: 'Acumular con fall-through',
    code:
`let x = 2, y = 0;
switch (x) {
    case 2: y += 10;
    case 3: y += 5; break;
    case 4: y += 1;
}
console.log(y);`,
    question: '¿Qué imprime?',
    accept: ['15'], answer: '15',
    compare: { note: 'Igual que en C y Java.', langs: [{ id: 'c', code: `// C: 15` }, { id: 'java', code: `// Java: 15` }] },
    hints: ['case 2 sin break.'], good: 'Caída intencional acumulando.', confuse: 'y+=10, cae +5 → 15.', steps: ['10 → 15.'],
    remember: 'A veces el fall-through se usa a propósito.'
  },
  {
    type: 'fill', concept: 'Completar: cortar el case',
    code:
`switch (x) {
    case 1: console.log("uno"); ___    // que NO caiga
    case 2: console.log("dos"); break;
}`,
    question: 'Escribe la palabra clave (con ;).',
    accept: ['break;', 'break'], answer: 'break;',
    compare: { note: 'Igual que en C y Java.', langs: [{ id: 'c', code: `case 1: ...; break;   // C` }, { id: 'java', code: `// Java: break;` }] },
    hints: ['¿Qué evita la caída?'], good: 'Cerraste el case.', confuse: 'Sin break cae a case 2.', steps: ['Agrega break;'],
    remember: 'Cierra cada case con break; salvo que quieras fall-through.'
  },
  {
    type: 'output', concept: 'Calificación con texto',
    code:
`let g = "B";
switch (g) {
    case "A": console.log("excelente"); break;
    case "B": console.log("bien"); break;
    case "C": console.log("regular"); break;
}`,
    question: '¿Qué imprime?',
    accept: ['bien'], answer: 'bien',
    compare: { note: 'En JS la calificación es texto; en C/Java sería char.', langs: [{ id: 'c', code: `case 'B':   // C: char` }, { id: 'java', code: `case 'B':   // Java: char` }] },
    hints: ['g es "B".'], good: 'switch aplicado a calificaciones.', confuse: '"B" → "bien".', steps: ['"B" → "bien".'],
    remember: 'switch con texto sirve para menús de letras y calificaciones.'
  },
  {
    type: 'output', concept: 'Calculadora con switch',
    code:
`let a = 8, b = 2, r;
let op = "*";
switch (op) {
    case "+": r = a + b; break;
    case "-": r = a - b; break;
    case "*": r = a * b; break;
    default: r = 0;
}
console.log(r);`,
    question: '¿Qué imprime?',
    accept: ['16'], answer: '16',
    compare: { note: 'Igual que en C y Java (en JS el operador es texto).', langs: [{ id: 'c', code: `// C: 16` }, { id: 'java', code: `// Java: 16` }] },
    hints: ['op es "*".'], good: 'Calculadora con switch.', confuse: '8·2 = 16.', steps: ['8·2 = 16.'],
    remember: 'switch sobre un operador es una calculadora limpia.'
  },
  {
    type: 'output', concept: 'Bono acumulado por nivel',
    code:
`let nivel = 2, puntos = 0;
switch (nivel) {
    case 3: puntos += 30;
    case 2: puntos += 20;
    case 1: puntos += 10;
}
console.log(puntos);`,
    question: '¿Qué imprime?',
    accept: ['30'], answer: '30',
    compare: { note: 'Igual que en C y Java.', langs: [{ id: 'c', code: `// C: 30` }, { id: 'java', code: `// Java: 30` }] },
    hints: ['nivel 2 cae a case 1.'], good: 'Fall-through para bonos.', confuse: '20+10 = 30.', steps: ['case 2 +20, cae +10.'],
    remember: 'El fall-through puede sumar premios de niveles anteriores.'
  },
  {
    type: 'output', concept: 'Opción inválida → default',
    code:
`let op = 5;
switch (op) {
    case 1:
    case 2:
    case 3: console.log("valido"); break;
    default: console.log("invalido");
}`,
    question: '¿Qué imprime?',
    accept: ['invalido'], answer: 'invalido',
    compare: { note: 'Igual que en C y Java.', langs: [{ id: 'c', code: `// C: "invalido"` }, { id: 'java', code: `// Java: "invalido"` }] },
    hints: ['¿5 entre 1 y 3?'], good: 'default valida opciones.', confuse: '5 no es 1-3 → default.', steps: ['default → "invalido".'],
    remember: 'default detecta entradas fuera de las opciones válidas.'
  },
  {
    type: 'code', concept: 'Escribir un switch',
    code:
`let op = 1;
// 1 → "A", 2 → "B", cualquier otro → "X".`,
    question: 'Escribe el switch (con break) para op: 1→"A", 2→"B", default→"X".',
    accept: [], answer:
`switch (op) {
    case 1: console.log("A"); break;
    case 2: console.log("B"); break;
    default: console.log("X");
}`,
    selfCheck: true,
    compare: { note: 'Misma estructura que en C/Java; con console.log.', langs: [{ id: 'c', code: `// C: printf` }, { id: 'java', code: `// Java: System.out.print` }] },
    hints: ['Un case por opción, con break, y default.'], good: 'Estructura completa del switch.', confuse: 'No olvides break ni default.', steps: ['case 1/2 + default.'],
    remember: 'switch (v) { case k: ...; break; default: ...; }'
  },
  {
    type: 'output', concept: 'Mini reto de juego (usar un objeto)',
    code:
`let item = 2, vida = 50;
switch (item) {
    case 1: vida += 20; break;
    case 2: vida += 50; break;
    case 3: vida -= 10; break;
}
console.log(vida);`,
    question: '¿Con cuánta vida queda?',
    accept: ['100'], answer: '100',
    compare: { note: 'Igual que en C y Java.', langs: [{ id: 'c', code: `// C: 100` }, { id: 'java', code: `// Java: 100` }] },
    hints: ['item 2 = +50.'], good: 'Efecto de objetos con switch.', confuse: '50+50 = 100.', steps: ['+50 → 100.'],
    remember: 'switch resuelve qué efecto aplica cada objeto/acción.'
  },
];
