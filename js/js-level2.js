/* =========================================================================
   LA MAZMORRA DEL CÓDIGO · JavaScript · NIVEL 2 — Condicionales
   Exclusivo de JS: === (igualdad estricta) y valores "truthy/falsy"
   (un texto vacío "" es falso, un texto con algo es verdadero).
   ========================================================================= */
CONTENT.js[2] = [
  {
    type: 'output', concept: 'if simple (verdadero)',
    code:
`let x = 5;
if (x > 3) {
    console.log("mayor");
}`,
    question: '¿Qué imprime?',
    accept: ['mayor'], answer: 'mayor',
    compare: { note: 'El if es igual que en C y Java; cambia console.log.',
      langs: [{ id: 'c', code: `if (x > 3) printf("mayor");   // C` }, { id: 'java', code: `if (x > 3) System.out.print("mayor");   // Java` }] },
    hints: ['¿5 > 3?'], good: 'El if corre si la condición es verdadera.', confuse: '"mayor".', steps: ['5>3 → "mayor".'],
    remember: 'El if ejecuta su bloque solo si la condición es verdadera.'
  },
  {
    type: 'output', concept: 'if falso (no imprime)',
    code:
`let x = 2;
if (x > 5) {
    console.log("hola");
}`,
    question: '¿Qué imprime? (si nada, escribe "nada")',
    accept: ['nada', 'no imprime nada', 'no imprime'], answer: 'nada',
    compare: { note: 'Sin else, un if falso no hace nada (igual que en C y Java).',
      langs: [{ id: 'c', code: `// C: no imprime` }, { id: 'java', code: `// Java: no imprime` }] },
    hints: ['¿2 > 5?'], good: 'Un if falso no hace nada.', confuse: 'Nada.', steps: ['2>5 falso → nada.'],
    remember: 'Sin else, un if falso se salta.'
  },
  {
    type: 'output', concept: 'Igualdad estricta ===',
    code:
`let a = 4;
if (a === 4) {
    console.log("igual");
}`,
    question: '¿Qué imprime?',
    accept: ['igual'], answer: 'igual',
    compare: { note: 'En JS se recomienda === (compara valor Y tipo). En C y Java basta == porque son tipados.',
      langs: [{ id: 'c', code: `if (a == 4) ...   // C` }, { id: 'java', code: `if (a == 4) ...   // Java` }] },
    explica: 'En JavaScript se usa === (tres iguales) para comparar: revisa que el valor Y el tipo coincidan. Aquí a vale 4 (número) y comparamos con 4 (número) → verdadero.',
    hints: ['=== compara valor y tipo.'], good: 'Usaste la igualdad estricta de JS.', confuse: 'a === 4 verdadero.', steps: ['a=4 → "igual".'],
    remember: 'En JS compara con === (valor y tipo).'
  },
  {
    type: 'output', concept: 'if / else',
    code:
`let x = 1;
if (x > 10) {
    console.log("A");
} else {
    console.log("B");
}`,
    question: '¿Qué imprime?',
    accept: ['b'], answer: 'B',
    compare: { note: 'if/else idéntico a C y Java.',
      langs: [{ id: 'c', code: `// C: → "B"` }, { id: 'java', code: `// Java: → "B"` }] },
    hints: ['¿1 > 10?'], good: 'El else corre al fallar el if.', confuse: '"B".', steps: ['1>10 falso → else → "B".'],
    remember: 'El else corre cuando el if es falso.'
  },
  {
    type: 'output', concept: 'Menor que <',
    code:
`let edad = 15;
if (edad < 18) {
    console.log("menor");
} else {
    console.log("mayor");
}`,
    question: '¿Qué imprime?',
    accept: ['menor'], answer: 'menor',
    compare: { note: 'El < es igual en los tres.',
      langs: [{ id: 'c', code: `// C: "menor"` }, { id: 'java', code: `// Java: "menor"` }] },
    hints: ['¿15 < 18?'], good: 'Comparaste con <.', confuse: '"menor".', steps: ['15<18 → "menor".'],
    remember: '< pregunta si el primero es estrictamente menor.'
  },
  {
    type: 'output', concept: 'Valores "truthy" (un texto no vacío es verdadero)',
    code:
`let nombre = "Ana";
if (nombre) {
    console.log("hay nombre");
} else {
    console.log("vacio");
}`,
    question: '¿Qué imprime?',
    accept: ['hay nombre'], answer: 'hay nombre',
    compare: { note: 'Exclusivo de JS: dentro de un if, los valores se interpretan como verdadero/falso. Un texto con contenido es "verdadero" (truthy); "" (vacío) y 0 son "falsos". En C/Java la condición debe ser claramente booleana o numérica.' },
    explica: 'En JS no hace falta comparar: un texto que tiene letras cuenta como "verdadero", y un texto vacío "" o el 0 cuentan como "falso". Como nombre = "Ana" (tiene letras), entra al if.',
    hints: ['¿"Ana" cuenta como verdadero?'], good: 'Entendiste los valores truthy.', confuse: 'Un texto no vacío es verdadero.', steps: ['"Ana" es truthy → "hay nombre".'],
    remember: 'En JS, un texto no vacío y un número distinto de 0 cuentan como verdadero (truthy).'
  },
  {
    type: 'output', concept: 'Mayor o igual >=',
    code:
`let n = 10;
if (n >= 10) {
    console.log("ok");
}`,
    question: '¿Qué imprime?',
    accept: ['ok'], answer: 'ok',
    compare: { note: '>= incluye la igualdad, igual que en C y Java.',
      langs: [{ id: 'c', code: `// C: "ok"` }, { id: 'java', code: `// Java: "ok"` }] },
    hints: ['¿10 >= 10?'], good: '>= también es verdadero al ser iguales.', confuse: '"ok".', steps: ['10>=10 → "ok".'],
    remember: '>= es verdadero si es mayor O igual.'
  },
  {
    type: 'fill', concept: 'Completar: menor o igual',
    code:
`let v = 5;
if (v ___ 5) {           // "si" cuando v es 5 o MENOS
    console.log("si");
}`,
    question: 'Escribe el operador que va en el espacio.',
    accept: ['<=', '=<'], answer: '<=',
    compare: { note: 'El operador <= es igual en los tres.',
      langs: [{ id: 'c', code: `if (v <= 5) ...   // C` }, { id: 'java', code: `if (v <= 5) ...   // Java` }] },
    hints: ['"5 o menos" incluye el 5.'], good: 'Incluiste el borde.', confuse: '<=.', steps: ['Operador <=.'],
    remember: '<= incluye el valor del borde.'
  },
  {
    type: 'output', concept: 'else if (cadena)',
    code:
`let x = 2;
if (x === 1) console.log("uno");
else if (x === 2) console.log("dos");
else console.log("otro");`,
    question: '¿Qué imprime?',
    accept: ['dos'], answer: 'dos',
    compare: { note: 'La cadena if/else if es igual; en JS se compara con ===.',
      langs: [{ id: 'c', code: `// C: con == → "dos"` }, { id: 'java', code: `// Java: → "dos"` }] },
    hints: ['¿Cuál es verdadera?'], good: 'Primera condición verdadera gana.', confuse: '"dos".', steps: ['x===2 → "dos".'],
    remember: 'Solo corre la PRIMERA condición verdadera.'
  },
  {
    type: 'output', concept: 'else if que cae en else',
    code:
`let x = 9;
if (x === 1) console.log("uno");
else if (x === 2) console.log("dos");
else console.log("otro");`,
    question: '¿Qué imprime?',
    accept: ['otro'], answer: 'otro',
    compare: { note: 'Igual que en C y Java.',
      langs: [{ id: 'c', code: `// C: "otro"` }, { id: 'java', code: `// Java: "otro"` }] },
    hints: ['¿Alguna se cumple?'], good: 'El else final atrapa lo demás.', confuse: '"otro".', steps: ['Nada coincide → "otro".'],
    remember: 'El else final cubre los casos restantes.'
  },
  {
    type: 'output', concept: 'Operador Y (&&)',
    code:
`let edad = 20;
if (edad >= 18 && edad < 65) {
    console.log("adulto");
} else {
    console.log("otro");
}`,
    question: '¿Qué imprime?',
    accept: ['adulto'], answer: 'adulto',
    compare: { note: '&& funciona igual en los tres.',
      langs: [{ id: 'c', code: `// C: "adulto"` }, { id: 'java', code: `// Java: "adulto"` }] },
    hints: ['¿20>=18 y 20<65?'], good: 'Ambas se cumplen.', confuse: '"adulto".', steps: ['Sí && Sí → "adulto".'],
    remember: '&& es verdadero solo si AMBAS condiciones lo son.'
  },
  {
    type: 'output', concept: 'Operador O (||)',
    code:
`let dia = 6;
if (dia === 0 || dia === 6) {
    console.log("finde");
} else {
    console.log("laboral");
}`,
    question: '¿Qué imprime?',
    accept: ['finde'], answer: 'finde',
    compare: { note: '|| funciona igual en los tres.',
      langs: [{ id: 'c', code: `// C: "finde"` }, { id: 'java', code: `// Java: "finde"` }] },
    hints: ['¿dia === 6?'], good: 'Con || basta una.', confuse: '"finde".', steps: ['dia===6 → "finde".'],
    remember: '|| es verdadero si al menos una condición lo es.'
  },
  {
    type: 'output', concept: 'Negación (!)',
    code:
`let llueve = false;
if (!llueve) {
    console.log("salir");
} else {
    console.log("quedarse");
}`,
    question: '¿Qué imprime?',
    accept: ['salir'], answer: 'salir',
    compare: { note: 'JS usa true/false como Java; el ! invierte igual.',
      langs: [{ id: 'c', code: `int llueve = 0;   // C: 0 = falso` }, { id: 'java', code: `boolean llueve = false;   // Java` }] },
    hints: ['!false = true.'], good: 'Aplicaste la negación.', confuse: '"salir".', steps: ['!false → true → "salir".'],
    remember: 'El ! invierte: !false = true.'
  },
  {
    type: 'fill', concept: 'Completar: condición de aprobado',
    code:
`let nota = 70;
if (nota ___ 70) {        // aprobado si es 70 o MÁS
    console.log("aprobado");
} else {
    console.log("reprobado");
}`,
    question: 'Escribe el operador que va en el espacio.',
    accept: ['>=', '=>'], answer: '>=',
    compare: { note: '>= es igual en los tres.',
      langs: [{ id: 'c', code: `if (nota >= 70) ...   // C` }, { id: 'java', code: `if (nota >= 70) ...   // Java` }] },
    hints: ['"70 o más" incluye el 70.'], good: 'Incluiste el borde.', confuse: '>=.', steps: ['Operador >=.'],
    remember: '"X o más" se traduce como >= X.'
  },
  {
    type: 'mc', concept: 'Bug: = en vez de == en el if',
    code:
`let x = 3;
if (x = 5) {            // <-- bug
    console.log("cinco");
}`,
    question: '¿Qué pasa en JavaScript?',
    options: [
      'x = 5 asigna 5 y el if lo toma como verdadero (5 es truthy): SIEMPRE entra. Igual que en C, es un bug silencioso. Debe ser ===.',
      'No compila.', 'Nunca entra.', 'Imprime solo si x era 5.'
    ],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Como en C: if (x = 5) compila y siempre entra (5 es "verdadero"). A diferencia de Java, que NO compila. En JS usa === para comparar.',
      langs: [{ id: 'c', code: `if (x = 5) ...   // C: igual, siempre entra` }, { id: 'java', code: `if (x = 5) ...   // Java: ERROR de compilación` }] },
    explica: 'Un solo = asigna; aquí mete 5 en x. Como en JS el 5 cuenta como "verdadero", el if siempre entra. Para comparar de verdad usa === (o ==).',
    hints: ['¿Cuántos = hay?'], good: 'Detectaste el bug del = en la condición.', confuse: 'x = 5 asigna; usa ===.', steps: ['x = 5 asigna y vale 5 (truthy).', 'Siempre entra. Debe ser ===.'],
    remember: 'Dentro de un if, compara con === (no =).'
  },
  {
    type: 'output', concept: 'Cadena con rangos',
    code:
`let temp = 30;
if (temp < 10) console.log("frio");
else if (temp < 25) console.log("templado");
else console.log("calor");`,
    question: '¿Qué imprime?',
    accept: ['calor'], answer: 'calor',
    compare: { note: 'Misma cadena de rangos que en C y Java.',
      langs: [{ id: 'c', code: `// C: "calor"` }, { id: 'java', code: `// Java: "calor"` }] },
    hints: ['¿30<10? ¿30<25?'], good: 'Recorriste el rango.', confuse: '"calor".', steps: ['Nada se cumple → "calor".'],
    remember: 'Las cadenas else if dividen rangos; el orden importa.'
  },
  {
    type: 'output', concept: 'Combinar && y || con paréntesis',
    code:
`let x = 5;
if (x > 0 && (x < 3 || x > 4)) {
    console.log("si");
} else {
    console.log("no");
}`,
    question: '¿Qué imprime?',
    accept: ['si'], answer: 'si',
    compare: { note: 'Precedencia y paréntesis igual que en C y Java.',
      langs: [{ id: 'c', code: `// C: "si"` }, { id: 'java', code: `// Java: "si"` }] },
    hints: ['Resuelve el paréntesis primero.'], good: 'Respetaste el paréntesis.', confuse: '"si".', steps: ['x>0 sí.', '(5<3 no || 5>4 sí) → sí.'],
    remember: 'Los paréntesis controlan el orden al mezclar && y ||.'
  },
  {
    type: 'output', concept: 'if anidado',
    code:
`let edad = 20, dinero = 100;
if (edad >= 18) {
    if (dinero >= 50) console.log("entra");
    else console.log("sin dinero");
} else {
    console.log("menor");
}`,
    question: '¿Qué imprime?',
    accept: ['entra'], answer: 'entra',
    compare: { note: 'Los if anidados se comportan igual en los tres.',
      langs: [{ id: 'c', code: `// C: "entra"` }, { id: 'java', code: `// Java: "entra"` }] },
    hints: ['Primero el externo.'], good: 'Seguiste la lógica anidada.', confuse: '"entra".', steps: ['edad>=18 sí, dinero>=50 sí → "entra".'],
    remember: 'Un if anidado solo se evalúa si el externo fue verdadero.'
  },
  {
    type: 'code', concept: 'Convertir lógica a código',
    code: '// (sin código previo)',
    question: 'Escribe en JavaScript: si la variable "vidas" vale 0, imprime "Game Over".',
    accept: [], answer:
`if (vidas === 0) {
    console.log("Game Over");
}`,
    selfCheck: true,
    compare: { note: 'Igual que en C/Java, pero con === y console.log.',
      langs: [{ id: 'c', code: `if (vidas == 0) printf("Game Over");   // C` }, { id: 'java', code: `if (vidas == 0) System.out.print("Game Over");   // Java` }] },
    hints: ['Usa === para comparar.'], good: 'Tradujiste con === correcto.', confuse: 'Usa === (o ==), no =.', steps: ['if (vidas === 0) console.log("Game Over");'],
    remember: 'Patrón: if (condición) { acción; } usando === para comparar.'
  },
  {
    type: 'output', concept: 'Mini reto de juego (estado del jugador)',
    code:
`let hp = 15, enemigo = 20;
if (hp <= 0) console.log("derrota");
else if (hp < enemigo) console.log("en peligro");
else console.log("ganando");`,
    question: '¿Qué imprime?',
    accept: ['en peligro'], answer: 'en peligro',
    compare: { note: 'Mismo mini-juego que en C y Java.',
      langs: [{ id: 'c', code: `// C: "en peligro"` }, { id: 'java', code: `// Java: "en peligro"` }] },
    hints: ['¿hp<=0? ¿hp<enemigo?'], good: 'Clasificaste el estado.', confuse: '15<20 → "en peligro".', steps: ['hp<=0 no.', '15<20 sí → "en peligro".'],
    remember: 'Una cadena if/else if clasifica el estado en categorías.'
  },
];
