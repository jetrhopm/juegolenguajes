/* =========================================================================
   LA MAZMORRA DEL CÓDIGO · JavaScript · NIVEL 5 — Arrays y recorridos
   Arrays con [] y .length (como Java, pero con let). Exclusivo de JS:
   salirse del rango devuelve undefined (no error ni basura), y .includes()
   para buscar.
   ========================================================================= */
CONTENT.js[5] = [
  {
    type: 'output', concept: 'Acceso por índice (empieza en 0)',
    code:
`let a = [10, 20, 30];
console.log(a[0]);`,
    question: '¿Qué imprime?',
    accept: ['10'], answer: '10',
    compare: { note: 'Igual que en C/Java; en JS el arreglo se declara con [].',
      langs: [{ id: 'c', code: `int a[] = {10,20,30}; a[0];   // C` }, { id: 'java', code: `int[] a = {10,20,30}; a[0];   // Java` }] },
    hints: ['a[0] es el primero.'], good: 'El índice 0 es el primero.', confuse: '10.', steps: ['a[0] = 10.'],
    remember: 'En JS el arreglo se escribe con []: let a = [10,20,30].'
  },
  {
    type: 'output', concept: 'Último por índice',
    code:
`let a = [10, 20, 30];
console.log(a[2]);`,
    question: '¿Qué imprime?',
    accept: ['30'], answer: '30',
    compare: { note: 'Igual que en C y Java.', langs: [{ id: 'c', code: `// C: 30` }, { id: 'java', code: `// Java: 30` }] },
    hints: ['Índices 0,1,2.'], good: 'Último por índice.', confuse: '30.', steps: ['a[2] = 30.'],
    remember: 'En un arreglo de n, el último índice es n-1.'
  },
  {
    type: 'value', concept: 'Longitud vs último índice',
    code:
`let a = [5, 6, 7, 8];`,
    question: '¿Cuál es el índice del ÚLTIMO elemento?',
    accept: ['3'], answer: '3',
    compare: { note: 'Igual que en C/Java: 4 elementos → índices 0..3. La longitud es a.length.', langs: [{ id: 'c', code: `// C: último índice 3` }, { id: 'java', code: `// Java: a.length = 4` }] },
    hints: ['4 elementos, desde 0.'], good: 'Cantidad vs índice final.', confuse: 'Último índice 3.', steps: ['Índices 0..3.'],
    remember: 'Longitud n → índices 0..n-1.'
  },
  {
    type: 'output', concept: 'Sumar todos (con a.length)',
    code:
`let a = [1, 2, 3];
let s = 0;
for (let i = 0; i < a.length; i++) {
    s += a[i];
}
console.log(s);`,
    question: '¿Qué imprime?',
    accept: ['6'], answer: '6',
    compare: { note: 'Como Java, JS tiene a.length. En C debes recordar el tamaño.', langs: [{ id: 'c', code: `for (i=0;i<3;i++) s += a[i];   // C` }, { id: 'java', code: `// Java: i < a.length` }] },
    hints: ['1+2+3.'], good: 'Recorriste con a.length.', confuse: '6.', steps: ['s = 1,3,6.'],
    remember: 'En JS y Java usa a.length; en C lo llevas tú.'
  },
  {
    type: 'output', concept: 'Modificar un elemento',
    code:
`let a = [1, 2, 3];
a[1] = 9;
console.log(a[1]);`,
    question: '¿Qué imprime?',
    accept: ['9'], answer: '9',
    compare: { note: 'Igual que en C y Java.', langs: [{ id: 'c', code: `// C: a[1] = 9` }, { id: 'java', code: `// Java: 9` }] },
    hints: ['Cambia el índice 1.'], good: 'Asignaste una posición.', confuse: '9.', steps: ['a[1] = 9.'],
    remember: 'Puedes escribir: a[i] = valor.'
  },
  {
    type: 'value', concept: 'Contar elementos',
    code:
`let a = [4, 8, 15, 16, 23, 42];`,
    question: '¿Cuántos elementos tiene? (a.length)',
    accept: ['6'], answer: '6',
    compare: { note: 'a.length, como en Java.', langs: [{ id: 'c', code: `// C: 6 (a mano)` }, { id: 'java', code: `// Java: a.length = 6` }] },
    hints: ['Cuéntalos.'], good: 'Contaste los elementos.', confuse: '6.', steps: ['6 valores.'],
    remember: 'a.length da la cantidad de elementos.'
  },
  {
    type: 'output', concept: 'Suma con elementos iguales',
    code:
`let a = [5, 5, 5, 5];
let s = 0;
for (let i = 0; i < a.length; i++) s += a[i];
console.log(s);`,
    question: '¿Qué imprime?',
    accept: ['20'], answer: '20',
    compare: { note: 'Igual que en C y Java.', langs: [{ id: 'c', code: `// C: 20` }, { id: 'java', code: `// Java: 20` }] },
    hints: ['Cuatro 5.'], good: 'Recorrido y suma.', confuse: '20.', steps: ['5·4 = 20.'],
    remember: 'Recorrer y acumular funciona con cualquier valor.'
  },
  {
    type: 'output', concept: 'Encontrar el máximo',
    code:
`let a = [3, 9, 2, 7];
let max = a[0];
for (let i = 1; i < a.length; i++) {
    if (a[i] > max) max = a[i];
}
console.log(max);`,
    question: '¿Qué imprime?',
    accept: ['9'], answer: '9',
    compare: { note: 'Patrón del máximo, igual que en C y Java.', langs: [{ id: 'c', code: `// C: 9` }, { id: 'java', code: `// Java: 9` }] },
    hints: ['max guarda el mayor.'], good: 'Patrón del máximo.', confuse: '9.', steps: ['max → 9.'],
    remember: 'Máximo: empieza con el primero y actualiza si ves algo mayor.'
  },
  {
    type: 'output', concept: 'Encontrar el mínimo',
    code:
`let a = [3, 9, 2, 7];
let min = a[0];
for (let i = 1; i < a.length; i++) {
    if (a[i] < min) min = a[i];
}
console.log(min);`,
    question: '¿Qué imprime?',
    accept: ['2'], answer: '2',
    compare: { note: 'Igual que en C y Java.', langs: [{ id: 'c', code: `// C: 2` }, { id: 'java', code: `// Java: 2` }] },
    hints: ['min guarda el menor.'], good: 'Patrón del mínimo.', confuse: '2.', steps: ['min → 2.'],
    remember: 'Mínimo: empieza con el primero y actualiza si ves algo menor.'
  },
  {
    type: 'output', concept: 'Contar pares en el array',
    code:
`let a = [1, 2, 3, 4, 5, 6];
let c = 0;
for (let i = 0; i < a.length; i++) {
    if (a[i] % 2 === 0) c++;
}
console.log(c);`,
    question: '¿Qué imprime?',
    accept: ['3'], answer: '3',
    compare: { note: 'Igual que en C y Java.', langs: [{ id: 'c', code: `// C: 3` }, { id: 'java', code: `// Java: 3` }] },
    hints: ['2,4,6.'], good: 'Recorrido + condición.', confuse: '3.', steps: ['Pares: 2,4,6.'],
    remember: 'Recorrer + if = contar los que cumplen.'
  },
  {
    type: 'output', concept: 'Buscar con .includes() (exclusivo de JS)',
    code:
`let a = [4, 8, 15];
console.log(a.includes(15));`,
    question: '¿Qué imprime? (true / false)',
    accept: ['true'], answer: 'true',
    compare: { note: 'Exclusivo de JS: .includes(x) dice si el valor está en el arreglo, sin escribir un bucle. En C y Java tendrías que recorrer con un for y una bandera.' },
    explica: '.includes() revisa por ti si un valor está dentro del arreglo y responde true (sí) o false (no). Como el 15 sí está, devuelve true.',
    hints: ['¿Está el 15?'], good: 'Usaste .includes(), un atajo de JS.', confuse: '15 está → true.', steps: ['a.includes(15) → true.'],
    remember: 'En JS, arreglo.includes(valor) busca por ti (true/false).'
  },
  {
    type: 'output', concept: 'Suma de posiciones pares (índices 0,2,...)',
    code:
`let a = [10, 20, 30, 40];
let s = 0;
for (let i = 0; i < a.length; i += 2) {
    s += a[i];
}
console.log(s);`,
    question: '¿Qué imprime?',
    accept: ['40'], answer: '40',
    compare: { note: 'Igual que en C y Java.', langs: [{ id: 'c', code: `// C: a[0]+a[2] = 40` }, { id: 'java', code: `// Java: 40` }] },
    hints: ['Índices 0 y 2.'], good: 'Recorriste ciertas posiciones.', confuse: '10+30 = 40.', steps: ['i=0,2.'],
    remember: 'El paso controla qué índices visitas.'
  },
  {
    type: 'output', concept: 'Posición (índice) de un valor',
    code:
`let a = [7, 3, 9, 1];
let pos = -1;
for (let i = 0; i < a.length; i++) {
    if (a[i] === 9) pos = i;
}
console.log(pos);`,
    question: '¿Qué imprime?',
    accept: ['2'], answer: '2',
    compare: { note: 'Igual que en C/Java (en JS también existe a.indexOf(9)).', langs: [{ id: 'c', code: `// C: pos = 2` }, { id: 'java', code: `// Java: 2` }] },
    hints: ['¿Dónde está el 9?'], good: 'Recuperaste el índice.', confuse: 'El 9 está en 2.', steps: ['pos = 2.'],
    remember: 'Para una posición, guarda i (no a[i]).'
  },
  {
    type: 'fill', concept: 'Completar el límite del recorrido',
    code:
`let a = [1, 2, 3, 4, 5];
for (let i = 0; i ___ a.length; i++) {
    console.log(a[i]);
}`,
    question: 'Escribe el operador que va en el espacio.',
    accept: ['<'], answer: '<',
    compare: { note: 'Igual que en C/Java: i < a.length.', langs: [{ id: 'c', code: `for (i=0;i<5;i++) ...   // C` }, { id: 'java', code: `// Java: i < a.length` }] },
    hints: ['Índices 0..4.'], good: 'Límite correcto.', confuse: 'i <= a.length se saldría.', steps: ['i < a.length.'],
    remember: 'Recorrer: for (i = 0; i < a.length; i++).'
  },
  {
    type: 'mc', concept: 'Salirse del rango (devuelve undefined)',
    code:
`let a = [1, 2, 3];
console.log(a[3]);   // <-- fuera de rango`,
    question: '¿Qué imprime en JavaScript?',
    options: [
      'undefined: JS no da error ni basura, simplemente devuelve undefined (no hay nada en esa posición).',
      '0', 'Lanza una excepción.', 'No se ejecuta.'
    ],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Tres comportamientos distintos: C lee basura (sin avisar), Java lanza una excepción, y JS devuelve undefined (silencioso).',
      langs: [{ id: 'c', code: `a[3];   // C: basura, sin avisar` }, { id: 'java', code: `a[3];   // Java: lanza excepción` }] },
    explica: 'En JS, si pides una posición que no existe, no se rompe nada: simplemente te da "undefined", que significa "aquí no hay valor". Es más silencioso que C (basura) y que Java (excepción).',
    hints: ['¿JS avisa o devuelve algo?'], good: 'Conociste el undefined de JS.', confuse: 'JS: undefined. C: basura. Java: excepción.', steps: ['a[3] no existe → undefined.'],
    remember: 'Salirse del rango: JS → undefined, Java → excepción, C → basura.'
  },
  {
    type: 'output', concept: 'Promedio (suma / cantidad)',
    code:
`let a = [2, 4, 6, 8];
let s = 0;
for (let i = 0; i < a.length; i++) s += a[i];
console.log(s / a.length);`,
    question: '¿Qué imprime?',
    accept: ['5'], answer: '5',
    compare: { note: 'En este caso la división es exacta (20/4 = 5), así que da igual en los tres.', langs: [{ id: 'c', code: `// C: 20/4 = 5` }, { id: 'java', code: `// Java: 5` }] },
    hints: ['20 / 4.'], good: 'Calculaste un promedio.', confuse: '5.', steps: ['20/4 = 5.'],
    remember: 'Promedio = suma / cantidad.'
  },
  {
    type: 'output', concept: 'Contar mayores que un valor',
    code:
`let a = [5, 12, 7, 20, 3];
let c = 0;
for (let i = 0; i < a.length; i++) {
    if (a[i] > 10) c++;
}
console.log(c);`,
    question: '¿Qué imprime?',
    accept: ['2'], answer: '2',
    compare: { note: 'Igual que en C y Java.', langs: [{ id: 'c', code: `// C: 12,20 → 2` }, { id: 'java', code: `// Java: 2` }] },
    hints: ['12 y 20.'], good: 'Contaste por umbral.', confuse: '2.', steps: ['12,20.'],
    remember: 'Recorrer + umbral = conteo condicional.'
  },
  {
    type: 'output', concept: 'Recorrer al revés',
    code:
`let a = [1, 2, 3];
for (let i = a.length - 1; i >= 0; i--) {
    console.log(a[i]);
}`,
    question: '¿Qué imprime, en orden?',
    accept: ['321', '3 2 1'], answer: '321',
    compare: { note: 'Igual que en C/Java: empezar en n-1 (aquí a.length-1).', langs: [{ id: 'c', code: `// C: 3 2 1` }, { id: 'java', code: `// Java: 3 2 1` }] },
    hints: ['a[2], a[1], a[0].'], good: 'Recorrido inverso.', confuse: '3,2,1.', steps: ['i=2,1,0.'],
    remember: 'Al revés: empieza en a.length-1 y baja a 0.'
  },
  {
    type: 'code', concept: 'Escribir un recorrido',
    code:
`let a = [7, 8, 9];
// Recorre el array e imprime cada elemento:`,
    question: 'Escribe en JavaScript el for que imprime cada elemento de a (usa a.length).',
    accept: [], answer:
`for (let i = 0; i < a.length; i++) {
    console.log(a[i]);
}`,
    selfCheck: true,
    compare: { note: 'Como en Java, con a.length; o también con for...of.', langs: [{ id: 'c', code: `for (i=0;i<3;i++) printf("%d", a[i]);   // C` }, { id: 'java', code: `// Java: i < a.length` }] },
    hints: ['i < a.length, imprime a[i].'], good: 'Recorrido estándar.', confuse: 'a.length evita errores.', steps: ['for (let i=0; i<a.length; i++).'],
    remember: 'Recorrido base en JS: for (let i=0; i<a.length; i++) — o for...of.'
  },
  {
    type: 'output', concept: 'Mini reto de juego (inventario)',
    code:
`let inventario = [2, 0, 5, 1];
let total = 0;
for (let i = 0; i < inventario.length; i++) {
    total += inventario[i];
}
console.log(total);`,
    question: '¿Cuántos objetos hay en total?',
    accept: ['8'], answer: '8',
    compare: { note: 'Mismo inventario que en C y Java.', langs: [{ id: 'c', code: `// C: 2+0+5+1 = 8` }, { id: 'java', code: `// Java: 8` }] },
    hints: ['2+0+5+1.'], good: 'Inventario como arreglo.', confuse: '8.', steps: ['Suma 8.'],
    remember: 'Recorrer un arreglo da totales y conteos.'
  },
];
