/* =========================================================================
   LA MAZMORRA DEL CÓDIGO · JavaScript · NIVEL 14 — Referencias
   Como Java, JS NO tiene punteros: los primitivos (números) se pasan POR
   VALOR (copia) y los arreglos/objetos POR REFERENCIA (apuntan al mismo dato).
   ========================================================================= */
CONTENT.js[14] = [
  {
    type: 'mc', concept: '¿JavaScript tiene punteros como C?',
    code:
`let n = 5;
// En C: int *p = &n;  (puntero)`,
    question: '¿JS tiene punteros con * y & como C?',
    options: ['No: JS usa referencias automáticas (como Java), sin & ni *.', 'Sí, idénticos a C.', 'Solo en arreglos.', 'Sí, con la palabra ref.'],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Como Java: JS oculta las direcciones y usa referencias automáticas para arreglos y objetos.',
      langs: [{ id: 'c', code: `int *p = &n;   // C: puntero` }, { id: 'java', code: `// Java: referencias (sin punteros)` }] },
    hints: ['¿Ves & o * en JS?'], good: 'JS no expone punteros.', confuse: 'Usa referencias.', steps: ['Sin & ni *.'],
    remember: 'JS (como Java) no tiene punteros; usa referencias.'
  },
  {
    type: 'output', concept: 'Primitivo por valor (no cambia)',
    code:
`function cambia(x) {
    x = 99;
}
let n = 5;
cambia(n);
console.log(n);`,
    question: '¿Qué imprime?',
    accept: ['5'], answer: '5',
    compare: { note: 'Igual que en C/Java: los números se pasan por valor (copia).', langs: [{ id: 'c', code: `// C: n sigue 5` }, { id: 'java', code: `// Java: n sigue 5` }] },
    hints: ['cambia recibe una copia.'], good: 'Los números se pasan por valor.', confuse: 'n sigue en 5.', steps: ['Trabaja con copia.'],
    remember: 'Los números (primitivos) se pasan por valor.'
  },
  {
    type: 'output', concept: 'Arreglo por referencia (sí cambia)',
    code:
`function doble(a) {
    a[0] = a[0] * 2;
}
let x = [5];
doble(x);
console.log(x[0]);`,
    question: '¿Qué imprime?',
    accept: ['10'], answer: '10',
    compare: { note: 'Como en Java: un arreglo se pasa por REFERENCIA, así que el método sí lo modifica. En C usarías un puntero.',
      langs: [{ id: 'c', code: `void doble(int *a){...}   // C: puntero` }, { id: 'java', code: `// Java: por referencia` }] },
    hints: ['El arreglo se comparte.'], good: 'Los arreglos se pasan por referencia.', confuse: 'a y x son el mismo arreglo → 10.', steps: ['a[0]*2 cambia el real.'],
    remember: 'Los arreglos (y objetos) se pasan por referencia: la función los modifica.'
  },
  {
    type: 'output', concept: 'Dos referencias al mismo arreglo',
    code:
`let a = [1, 2, 3];
let b = a;
b[0] = 9;
console.log(a[0]);`,
    question: '¿Qué imprime?',
    accept: ['9'], answer: '9',
    compare: { note: 'b = a NO copia el arreglo; ambos apuntan al mismo. Igual que en Java.' },
    explica: 'Cuando haces b = a con un arreglo, NO se crea una copia: a y b son dos nombres para el MISMO arreglo. Por eso cambiar b[0] también cambia a[0].',
    hints: ['b = a no copia.'], good: 'Captaste el alias de referencias.', confuse: 'a y b son el mismo arreglo.', steps: ['b = a: misma referencia.'],
    remember: 'Asignar un arreglo a otra variable comparte la referencia (no copia).'
  },
  {
    type: 'mc', concept: '¿Por qué cambió a[0]?',
    code:
`let a = [1, 2, 3];
let b = a;
b[0] = 9;`,
    question: '¿Por qué a[0] terminó en 9?',
    options: ['Porque b y a apuntan al mismo arreglo (b = a copió la referencia, no el contenido).', 'Porque los arreglos valen 9.', 'Porque a es const.', 'Es un error.'],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Para una copia independiente: let b = [...a] (copia el arreglo).' },
    hints: ['b = a, ¿copia o comparte?'], good: 'Entendiste el alias.', confuse: 'Comparten el arreglo.', steps: ['Misma referencia.'],
    remember: 'b = a comparte la referencia; para copiar: let b = [...a].'
  },
  {
    type: 'output', concept: 'Función que modifica todo el arreglo',
    code:
`function inc(a) {
    for (let i = 0; i < a.length; i++) {
        a[i]++;
    }
}
let x = [1, 2, 3];
inc(x);
console.log(x[0] + x[1] + x[2]);`,
    question: '¿Qué imprime?',
    accept: ['9'], answer: '9',
    compare: { note: 'El arreglo se modifica (referencia).', langs: [{ id: 'c', code: `// C: puntero` }, { id: 'java', code: `// Java: referencia` }] },
    hints: ['Cada elemento sube 1.'], good: 'Modificó el arreglo original.', confuse: '{2,3,4} → 9.', steps: ['2+3+4 = 9.'],
    remember: 'Una función puede modificar un arreglo porque lo recibe por referencia.'
  },
  {
    type: 'output', concept: 'Swap de primitivos NO funciona',
    code:
`function swap(a, b) {
    let t = a; a = b; b = t;
}
let x = 1, y = 2;
swap(x, y);
console.log("" + x + y);`,
    question: '¿Qué imprime?',
    accept: ['12'], answer: '12',
    compare: { note: 'Como en Java: con primitivos por valor, el swap no afecta a x e y. En C con punteros SÍ funcionaría.',
      langs: [{ id: 'c', code: `void swap(int *a,int *b){...}   // C: sí` }, { id: 'java', code: `// Java: no (por valor)` }] },
    hints: ['swap recibe copias.'], good: 'Viste el límite del paso por valor.', confuse: 'x e y no cambian → "12".', steps: ['Trabaja con copias.'],
    remember: 'No puedes intercambiar dos números con una función (se pasan por valor).'
  },
  {
    type: 'mc', concept: '¿Cómo intercambiar de verdad en JS?',
    code:
`let x = 1, y = 2;
// Queremos x = 2, y = 1`,
    question: '¿Cómo se intercambian dos variables en JavaScript?',
    options: ['Con [x, y] = [y, x]: JS permite intercambiar en una línea (o usando una variable temporal).', 'Con punteros como en C.', 'Es imposible en JS.', 'Con swap(x, y).'],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Exclusivo de JS: la desestructuración [x, y] = [y, x] intercambia sin temporal. En C/Java usarías una temporal (o punteros en C).' },
    explica: 'JS tiene un truco: [x, y] = [y, x] intercambia los dos valores en una sola línea, sin necesidad de una variable temporal.',
    hints: ['JS tiene un atajo con [ ].'], good: 'Conociste el swap de JS.', confuse: '[x, y] = [y, x].', steps: ['[x, y] = [y, x].'],
    remember: 'En JS: [x, y] = [y, x] intercambia dos valores.'
  },
  {
    type: 'output', concept: 'Copia de un primitivo (independiente)',
    code:
`let a = 5;
let b = a;
b = 10;
console.log(a);`,
    question: '¿Qué imprime?',
    accept: ['5'], answer: '5',
    compare: { note: 'Con primitivos, b = a copia el valor; cambiar b no afecta a a.', langs: [{ id: 'c', code: `// C: copia` }, { id: 'java', code: `// Java: copia` }] },
    hints: ['¿b es copia o comparte?'], good: 'Los números se copian.', confuse: 'a sigue en 5.', steps: ['b = a copia.'],
    remember: 'Primitivos: b = a copia. Arreglos/objetos: comparten la referencia.'
  },
  {
    type: 'output', concept: 'Modificar un arreglo en una función persiste',
    code:
`function poner(a) {
    a[1] = 99;
}
let x = [0, 0, 0];
poner(x);
console.log(x[1]);`,
    question: '¿Qué imprime?',
    accept: ['99'], answer: '99',
    compare: { note: 'El cambio persiste porque el arreglo se pasa por referencia.' },
    hints: ['a y x son el mismo arreglo.'], good: 'El cambio persiste.', confuse: 'x[1] = 99.', steps: ['Modifica el arreglo real.'],
    remember: 'Los cambios a un arreglo dentro de una función se ven afuera.'
  },
  {
    type: 'output', concept: 'Un objeto también se pasa por referencia',
    code:
`let jugador = { vida: 100 };
let p = jugador;
p.vida = 70;
console.log(jugador.vida);`,
    question: '¿Qué imprime?',
    accept: ['70'], answer: '70',
    compare: { note: 'Exclusivo de JS: los objetos {} se comparten por referencia, igual que los arreglos. p y jugador son el MISMO objeto.' },
    explica: 'Un objeto { } también se comparte: p = jugador no copia, ambos apuntan al mismo objeto. Por eso cambiar p.vida cambia jugador.vida.',
    hints: ['p = jugador, ¿copia o comparte?'], good: 'Los objetos se comparten por referencia.', confuse: 'p y jugador son el mismo objeto.', steps: ['p.vida = 70 → jugador.vida = 70.'],
    remember: 'Los objetos { } se comparten por referencia (no se copian al asignar).'
  },
  {
    type: 'mc', concept: 'Referencia null (error al usarla)',
    code:
`let a = null;
console.log(a.length);   // <-- ¿?`,
    question: '¿Qué ocurre?',
    options: ['Da error (TypeError): a no apunta a nada (null), así que no tiene .length.', 'Imprime 0.', 'Imprime null.', 'Imprime undefined.'],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Como en Java (NullPointerException): usar una referencia null falla. En JS es un TypeError.',
      langs: [{ id: 'c', code: `// C: puntero nulo, indefinido` }, { id: 'java', code: `// Java: NullPointerException` }] },
    hints: ['a no apunta a nada.'], good: 'Reconociste el error de null.', confuse: 'Usar null falla.', steps: ['a = null → a.length da error.'],
    remember: 'Usar una referencia null da error (TypeError en JS, NullPointerException en Java).'
  },
  {
    type: 'fill', concept: 'Completar: pasar un arreglo (sin &)',
    code:
`let x = [5];
doble(___);   // en C sería &x[0]; en JS basta el arreglo`,
    question: 'Escribe lo que va dentro de doble( ).',
    accept: ['x'], answer: 'x',
    compare: { note: 'Como en Java: pasas el arreglo directamente (ya es referencia). En C pasarías una dirección con &.',
      langs: [{ id: 'c', code: `doble(x);   // y recibe int *` }, { id: 'java', code: `doble(x);   // Java: igual` }] },
    hints: ['El arreglo ya es una referencia.'], good: 'Pasaste el arreglo directo.', confuse: 'Solo x.', steps: ['doble(x).'],
    remember: 'En JS se pasa el arreglo directamente; no hace falta &.'
  },
  {
    type: 'mc', concept: 'Pasar para modificar: C vs JS',
    code:
`// Objetivo: que una función modifique un dato`,
    question: 'Para que una función modifique un dato, ¿qué usa cada lenguaje?',
    options: ['C: un puntero (& y *). JS y Java: una referencia (un arreglo u objeto).', 'Todos usan punteros.', 'Todos usan &.', 'No se puede.'],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Mismo objetivo, distinto mecanismo: punteros (C) vs referencias (Java y JS).' },
    hints: ['¿& en cuál?'], good: 'Relacionaste punteros con referencias.', confuse: 'C punteros; JS/Java referencias.', steps: ['C: &/*. JS/Java: arreglo/objeto.'],
    remember: 'C modifica con punteros; JS y Java con referencias.'
  },
  {
    type: 'output', concept: 'Devolver el valor (alternativa)',
    code:
`function doble(x) {
    return x * 2;
}
let n = 5;
n = doble(n);
console.log(n);`,
    question: '¿Qué imprime?',
    accept: ['10'], answer: '10',
    compare: { note: 'Como los primitivos no se modifican por función, lo común es DEVOLVER el valor y reasignar.' },
    hints: ['n = doble(n).'], good: 'Patrón "devolver y reasignar".', confuse: 'n = 10.', steps: ['doble(5)=10 → n=10.'],
    remember: 'Para "cambiar" un primitivo: devuelve el nuevo valor y reasígnalo.'
  },
  {
    type: 'output', concept: 'Arreglos distintos NO comparten',
    code:
`let a = [1];
let b = [1];
b[0] = 9;
console.log(a[0]);`,
    question: '¿Qué imprime?',
    accept: ['1'], answer: '1',
    compare: { note: 'a y b son arreglos DISTINTOS (cada [1] crea uno nuevo). Cambiar b no afecta a a. Distinto de b = a.' },
    hints: ['¿a y b son el mismo arreglo?'], good: 'Dos arreglos aparte no se comparten.', confuse: 'Son distintos → a[0] = 1.', steps: ['[1] y [1] son dos arreglos.'],
    remember: 'Comparten referencia solo si una variable se asignó de la otra (b = a).'
  },
  {
    type: 'output', concept: 'Comparar arreglos con === (referencia)',
    code:
`let a = [1, 2];
let b = [1, 2];
console.log(a === b);`,
    question: '¿Qué imprime? (true / false)',
    accept: ['false'], answer: 'false',
    compare: { note: 'Como en Java: === entre arreglos compara si son el MISMO objeto, no su contenido. a y b son distintos → false.' },
    explica: 'Aunque a y b tengan los mismos valores, son dos arreglos distintos en memoria. El === pregunta si son EL MISMO objeto, no si tienen lo mismo, por eso da false.',
    hints: ['¿a y b son el mismo objeto?'], good: '=== compara referencias, no contenido.', confuse: 'Son distintos → false.', steps: ['a === b → false.'],
    remember: '=== entre arreglos/objetos compara si son el mismo, no su contenido.'
  },
  {
    type: 'mc', concept: 'Copiar un número vs "copiar" un arreglo',
    code:
`let a = 5;        let arr = [5];
let b = a;        let brr = arr;`,
    question: '¿Qué diferencia hay entre b = a y brr = arr?',
    options: [
      'b = a copia el valor (independiente); brr = arr comparte la MISMA referencia (mismo arreglo).',
      'Son exactamente iguales.', 'b = a falla.', 'brr = arr copia el arreglo.'
    ],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Esta distinción valor/referencia es clave en JS (igual que en Java). En C la controlas con punteros.' },
    explica: 'Con números, b = a hace una copia: cambiar b no afecta a a. Con arreglos (u objetos), brr = arr NO copia: ambos apuntan al mismo arreglo, así que cambiar uno cambia el otro.',
    hints: ['Uno copia, el otro comparte.'], good: 'Distinguiste valor de referencia.', confuse: 'Número copia; arreglo comparte.', steps: ['b independiente; brr alias.'],
    remember: 'Número = copia de valor; arreglo/objeto = copia de referencia.'
  },
  {
    type: 'code', concept: 'Función que modifica un arreglo',
    code: '// (sin código previo)',
    question: 'Escribe en JavaScript una función que reciba un arreglo a y duplique su primer elemento (a[0]).',
    accept: [], answer:
`function duplicaPrimero(a) {
    a[0] = a[0] * 2;
}`,
    selfCheck: true,
    compare: { note: 'En JS/Java basta recibir el arreglo (es referencia). En C recibirías un puntero.', langs: [{ id: 'c', code: `void duplicaPrimero(int *a){ a[0] *= 2; }   // C` }, { id: 'java', code: `// Java: int[] a` }] },
    hints: ['Recibe a y modifica a[0].'], good: 'Aprovechaste el paso por referencia.', confuse: 'No hace falta devolver nada.', steps: ['a[0] = a[0] * 2;'],
    remember: 'Recibir un arreglo permite modificarlo (referencia), sin punteros.'
  },
  {
    type: 'output', concept: 'Mini reto de juego (aplicar daño a un arreglo)',
    code:
`function dano(vidas, i, d) {
    vidas[i] -= d;
}
let vidas = [100, 100];
dano(vidas, 0, 30);
console.log(vidas[0]);`,
    question: '¿Con cuánta vida queda el jugador 0?',
    accept: ['70'], answer: '70',
    compare: { note: 'La función modifica el arreglo de vidas porque es una referencia (en C: un puntero).', langs: [{ id: 'c', code: `void dano(int *vidas,...)   // C` }, { id: 'java', code: `// Java: int[] vidas` }] },
    hints: ['100 - 30.'], good: 'Modificaste el estado del juego vía referencia.', confuse: 'vidas[0] = 70.', steps: ['100 - 30 = 70.'],
    remember: 'Un arreglo de estado se modifica desde funciones por ser referencia.'
  },
];
