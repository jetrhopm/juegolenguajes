/* =========================================================================
   LA MAZMORRA DEL CÓDIGO · JavaScript · NIVEL 18 — Casos borde y robustez
   Lógica defensiva: vacío, cero, negativos, límites. En JS dividir entre 0 da
   Infinity (no error) y salirse del arreglo da undefined (no error): por eso
   hay que validar igual. Camino propio del lenguaje, sin "compare".
   ========================================================================= */
CONTENT.js[18] = [
  {
    type: 'output', concept: 'Arreglo vacío (el bucle no corre)',
    code:
`let a = [1, 2, 3, 4, 5];
let n = 0;          // decidimos no usar ninguno
let s = 0;
for (let i = 0; i < n; i++) {
    s += a[i];
}
console.log(s);`,
    question: '¿Qué imprime?',
    accept: ['0'], answer: '0',
    explica: 'Si n es 0, la condición i < 0 es falsa desde el inicio: el for no entra. s se queda en 0. "Cero elementos" es un caso borde clásico.',
    hints: ['¿Cuántas vueltas si n es 0?'],
    good: 'Viste que con n=0 el bucle no ejecuta.', confuse: 'El for no corre → s = 0.',
    steps: ['i=0 < 0 falso → 0 vueltas.'],
    remember: 'Con cero elementos, un for bien escrito simplemente no corre.'
  },
  {
    type: 'value', concept: 'Un solo elemento',
    code:
`let a = [7];
let max = a[0];
for (let i = 1; i < a.length; i++) {
    if (a[i] > max) max = a[i];
}`,
    question: '¿Cuánto vale max?',
    accept: ['7'], answer: '7',
    hints: ['Con un solo elemento, el for desde i=1 no corre.'],
    good: 'Un elemento también es caso borde válido.', confuse: 'max = a[0] = 7.',
    steps: ['max=7; i=1 < 1 falso → 7.'],
    remember: 'Iniciar el máximo con a[0] funciona incluso con un solo dato.'
  },
  {
    type: 'mc', concept: 'Dividir entre cero',
    code:
`let a = 10, b = 0;
let r = a / b;`,
    question: '¿Qué pasa en JS al dividir entre 0?',
    options: [
      'Da Infinity (y 0/0 da NaN). JS NO lanza error, así que conviene validar igual para no propagar Infinity.',
      'Lanza una excepción que detiene el programa.',
      'Da 0 automáticamente.',
      'Es comportamiento indefinido como en C.'
    ],
    accept: ['a', '1'], answer: 'a',
    explica: 'En JS, 10/0 no falla: devuelve Infinity (y 0/0 devuelve NaN). El problema es que ese Infinity puede arruinar cálculos siguientes sin avisar. Por eso conviene validar el divisor.',
    hints: ['¿JS lanza error o devuelve algo raro?'],
    good: 'Sabes que JS devuelve Infinity, no un error.', confuse: 'JS: 10/0 = Infinity (silencioso).',
    steps: ['b podría ser 0 → revisa para no propagar Infinity.'],
    remember: 'En JS, dividir entre 0 da Infinity/NaN sin error: valida igual.'
  },
  {
    type: 'output', concept: 'Validar antes de dividir',
    code:
`let a = 10, b = 0;
if (b !== 0) {
    console.log(a / b);
} else {
    console.log("no se puede");
}`,
    question: '¿Qué imprime?',
    accept: ['no se puede'], answer: 'no se puede',
    hints: ['¿b es distinto de 0?'],
    good: 'Protegiste la división con un if.', confuse: 'b es 0 → entra al else.',
    steps: ['b !== 0 falso → "no se puede".'],
    remember: 'Validar el divisor evita propagar Infinity/NaN.'
  },
  {
    type: 'value', concept: 'Solo valores negativos',
    code:
`let a = [-3, -8, -1];
let max = a[0];
for (let i = 1; i < a.length; i++) {
    if (a[i] > max) max = a[i];
}`,
    question: '¿Cuánto vale max?',
    accept: ['-1'], answer: '-1',
    explica: 'Aunque todos son negativos, el patrón funciona porque max empieza en a[0], no en 0. El mayor de -3, -8, -1 es -1.',
    hints: ['¿El "menos negativo"?'],
    good: 'El máximo también funciona con puros negativos.', confuse: 'El mayor es -1.',
    steps: ['max=-3; -1 > -3 → max=-1.'],
    remember: 'Con negativos, iniciar max en a[0] (no en 0) es clave.'
  },
  {
    type: 'mc', concept: 'Error off-by-one',
    code:
`let a = [1, 2, 3];
for (let i = 0; i <= a.length; i++) {
    console.log(a[i]);
}`,
    question: '¿Qué ocurre?',
    options: [
      'Con i <= a.length accede a a[3], que es undefined. JS NO lanza error: imprime 1, 2, 3 y luego undefined.',
      'Lanza una excepción de índice fuera de rango.',
      'Imprime 1 2 3 sin problema.',
      'El for no corre nunca.'
    ],
    accept: ['a', '1'], answer: 'a',
    explica: 'Un arreglo de 3 tiene índices 0,1,2. Con i <= a.length el bucle llega a a[3], que en JS es undefined (no hay error). El bug es silencioso: aparece un "undefined" de más.',
    hints: ['¿Cuál es el último índice válido?', '¿JS lanza error o da undefined?'],
    good: 'Detectaste el off-by-one (silencioso en JS).', confuse: 'a[3] es undefined; JS no avisa.',
    steps: ['Índices 0,1,2.', 'a[3] → undefined.'],
    remember: 'En JS, salirse da undefined sin error: usa i < a.length.'
  },
  {
    type: 'fill', concept: 'El límite correcto del recorrido',
    code:
`for (let i = 0; i ___ a.length; i++) {   // recorrer sin salirse
    console.log(a[i]);
}`,
    question: 'Escribe el operador que evita salirse del arreglo.',
    accept: ['<'], answer: '<',
    hints: ['Debe parar antes de llegar a a.length.'],
    good: 'i < a.length recorre sin pasarse.', confuse: 'Con < llega hasta length-1.',
    steps: ['i < a.length → índices 0..length-1.'],
    remember: 'Recorrer: i < a.length (no <=).'
  },
  {
    type: 'output', concept: 'Promedio de un conjunto vacío',
    code:
`let n = 0, s = 0;
if (n === 0) {
    console.log("0");
} else {
    console.log(s / n);
}`,
    question: '¿Qué imprime?',
    accept: ['0'], answer: '0',
    explica: 'El promedio es suma / cantidad. Si la cantidad es 0, s/n daría NaN; por eso revisamos n === 0 y damos un resultado seguro.',
    hints: ['¿Qué daría s / n si n es 0? (NaN)'],
    good: 'Evitaste el promedio de vacío.', confuse: 'n es 0 → "0" sin dividir.',
    steps: ['n === 0 → "0".'],
    remember: 'Antes de promediar, asegúrate de que hay al menos un elemento.'
  },
  {
    type: 'mc', concept: 'Por qué NO iniciar el máximo en 0',
    code:
`let max = 0;   // <-- ¿buena idea?
// el arreglo podría ser [-3, -8, -1]`,
    question: 'Si el arreglo puede tener solo negativos, ¿por qué iniciar max en 0 es un bug?',
    options: [
      'Porque 0 sería mayor que todos los negativos, dando un máximo falso (0). Mejor iniciar con a[0].',
      'Porque 0 no es un número válido.',
      'Porque max debe ser siempre negativo.',
      'No es un bug.'
    ],
    accept: ['a', '1'], answer: 'a',
    hints: ['¿0 es mayor o menor que -1?'],
    good: 'Entendiste el riesgo del valor inicial.', confuse: '0 ganaría a todos los negativos.',
    steps: ['max=0; ningún negativo lo supera → devuelve 0 (mal).'],
    remember: 'Inicia acumuladores con un valor real del arreglo (a[0]).'
  },
  {
    type: 'value', concept: 'Contar incluyendo ceros',
    code:
`let a = [0, 3, 0, 5, 0];
let c = 0;
for (let i = 0; i < a.length; i++) {
    if (a[i] === 0) c++;
}`,
    question: '¿Cuánto vale c?',
    accept: ['3'], answer: '3',
    hints: ['Cuenta cuántos son exactamente 0.'],
    good: 'El 0 también es un dato a contar.', confuse: 'Hay tres ceros.',
    steps: ['Posiciones 0,2,4 son 0 → 3.'],
    remember: 'El 0 es un valor válido: no es lo mismo que "vacío".'
  },
  {
    type: 'output', concept: 'Buscar en un arreglo vacío',
    code:
`let a = [1, 2, 3, 4, 5];
let n = 0;
let pos = -1;
for (let i = 0; i < n; i++) {
    if (a[i] === 3) { pos = i; break; }
}
console.log(pos);`,
    question: '¿Qué imprime?',
    accept: ['-1'], answer: '-1',
    hints: ['Con n=0 el bucle no busca nada.'],
    good: 'Buscar en vacío devuelve "no encontrado".', confuse: 'No hay qué recorrer → -1.',
    steps: ['for no corre → -1.'],
    remember: 'Una búsqueda en datos vacíos debe devolver "no encontrado".'
  },
  {
    type: 'output', concept: 'Validar un rango de entrada',
    code:
`let edad = 150;
if (edad >= 0 && edad <= 120) {
    console.log("ok");
} else {
    console.log("invalida");
}`,
    question: '¿Qué imprime?',
    accept: ['invalida'], answer: 'invalida',
    hints: ['¿150 está entre 0 y 120?'],
    good: 'Validaste un rango razonable.', confuse: '150 > 120 → "invalida".',
    steps: ['edad <= 120 falso → "invalida".'],
    remember: 'No confíes en la entrada: valida que tenga sentido.'
  },
  {
    type: 'fill', concept: 'Condición de rango válido',
    code:
`if (n >= 0 ___ n <= 100) {   // dentro del rango
    console.log("valido");
}`,
    question: 'Escribe el operador lógico que une las dos condiciones.',
    accept: ['&&'], answer: '&&',
    hints: ['Las DOS deben cumplirse.'],
    good: 'Usaste && para exigir ambas.', confuse: 'Rango = n >= 0 && n <= 100.',
    steps: ['n >= 0 && n <= 100.'],
    remember: 'Validar un rango: límite inferior && límite superior.'
  },
  {
    type: 'mc', concept: 'Índice fuera de rango en JS',
    code:
`let a = [1, 2, 3, 4, 5];
console.log(a[100]);`,
    question: '¿Qué hace JS al leer a[100] en un arreglo de 5?',
    options: [
      'Devuelve undefined: JS no lanza error al salirse, simplemente da undefined.',
      'Lanza una excepción de índice fuera de rango.',
      'Lee memoria basura, como en C.',
      'Devuelve el último elemento.'
    ],
    accept: ['a', '1'], answer: 'a',
    explica: 'En JS, leer una posición que no existe devuelve undefined (sin error). Eso puede ocultar bugs: un cálculo con undefined da NaN. Por eso cuida los índices igual.',
    hints: ['¿JS lanza error o da undefined?'],
    good: 'Sabes cómo reacciona JS al salirse.', confuse: 'JS da undefined (silencioso).',
    steps: ['a[100] no existe → undefined.'],
    remember: 'En JS, salirse del arreglo da undefined sin error.'
  },
  {
    type: 'output', concept: 'Valor centinela (sin datos)',
    code:
`let encontrado = -1;   // -1 = "nada todavía"
// ... no se encontró nada ...
if (encontrado === -1) {
    console.log("sin datos");
} else {
    console.log(encontrado);
}`,
    question: '¿Qué imprime?',
    accept: ['sin datos'], answer: 'sin datos',
    hints: ['¿Qué significa que siga en -1?'],
    good: 'Usaste un centinela para "sin resultado".', confuse: 'Sigue en -1 → "sin datos".',
    steps: ['encontrado === -1 → "sin datos".'],
    remember: 'Un centinela (-1) distingue "sin resultado" de un resultado real.'
  },
  {
    type: 'output', concept: 'Limitar (clamp) a un máximo',
    code:
`let vida = 90, cura = 30, MAX = 100;
vida += cura;
if (vida > MAX) {
    vida = MAX;
}
console.log(vida);`,
    question: '¿Qué imprime?',
    accept: ['100'], answer: '100',
    explica: 'Curar 30 sobre 90 daría 120, pero la vida no debe pasar de 100. El if recorta (clamp) el valor al máximo. Resultado: 100.',
    hints: ['90 + 30 = 120, pero el tope es 100.'],
    good: 'Aplicaste un tope para no pasarte.', confuse: '120 > 100 → 100.',
    steps: ['vida=120; 120>100 → 100.'],
    remember: 'Recortar (clamp) evita que un valor pase de su límite.'
  },
  {
    type: 'value', concept: 'Recorrer sin pasarse',
    code:
`let a = [2, 4, 6, 8];
let s = 0;
for (let i = 0; i < a.length; i++) {
    s += a[i];
}`,
    question: '¿Cuánto vale s?',
    accept: ['20'], answer: '20',
    hints: ['i < a.length recorre los 4 elementos.'],
    good: 'Recorriste justo el arreglo.', confuse: '2+4+6+8 = 20.',
    steps: ['i = 0..3 → 20.'],
    remember: 'i < a.length recorre todo sin tocar a[length].'
  },
  {
    type: 'mc', concept: '¿Qué es un caso borde?',
    code:
`// vacío, cero, el límite exacto, negativos...`,
    question: '¿Qué es un "caso borde"?',
    options: [
      'Una entrada extrema (vacío, cero, el límite, negativo) que suele romper el código si no se contempla.',
      'Un error de sintaxis.',
      'El borde visual de la pantalla.',
      'Un comentario en el código.'
    ],
    accept: ['a', '1'], answer: 'a',
    hints: ['¿Qué entradas suelen romper un programa?'],
    good: 'Tienes claro qué es un caso borde.', confuse: 'Entrada extrema que hay que contemplar.',
    steps: ['Vacío, 0, límite, negativo → casos borde.'],
    remember: 'Probar los casos borde es lo que hace robusto a un programa.'
  },
  {
    type: 'code', concept: 'División segura',
    code: '// (sin código previo)',
    question: 'Escribe en JS una función dividir(a, b) que devuelva a/b, o 0 si b es 0.',
    accept: [], answer:
`function dividir(a, b) {
    if (b === 0) {
        return 0;
    }
    return a / b;
}`,
    selfCheck: true,
    hints: ['Revisa b antes de dividir.', 'Si b es 0, devuelve 0.'],
    good: 'Protegiste la división dentro de una función.', confuse: 'El guard (if b===0) va ANTES de dividir.',
    steps: ['if (b === 0) return 0;', 'return a / b;'],
    remember: 'Una función robusta valida sus entradas antes de operar.'
  },
  {
    type: 'code', concept: 'Validar un rango',
    code: '// (sin código previo)',
    question: 'Escribe en JS una función esValido(n) que devuelva true si n está entre 1 y 100 (inclusive).',
    accept: [], answer:
`function esValido(n) {
    return n >= 1 && n <= 100;
}`,
    selfCheck: true,
    hints: ['Devuelve directamente la comparación con &&.', 'Incluye los bordes con >= y <=.'],
    good: '¡Validación de rango robusta!', confuse: 'return n >= 1 && n <= 100;',
    steps: ['return n >= 1 && n <= 100;'],
    remember: 'Validar el rango inclusivo: n >= min && n <= max.'
  },
];
