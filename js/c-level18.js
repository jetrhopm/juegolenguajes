/* =========================================================================
   LA MAZMORRA DEL CÓDIGO · C · NIVEL 18 — Casos borde y robustez
   Pensar en lo que suele romper el código: vacío, cero, negativos, límites,
   índices fuera de rango. Lógica defensiva, sin tecnicismo. Sin paneles
   "compare": es el camino propio del lenguaje (siguiente paso del Aprendiz).
   ========================================================================= */
CONTENT.c[18] = [
  {
    type: 'output', concept: 'Arreglo vacío (el bucle no corre)',
    code:
`int a[5] = {1, 2, 3, 4, 5};
int n = 0;          // decidimos no usar ninguno
int s = 0;
for (int i = 0; i < n; i++) {
    s += a[i];
}
printf("%d", s);`,
    question: '¿Qué imprime?',
    accept: ['0'], answer: '0',
    explica: 'Si n es 0, la condición i < 0 es falsa desde el inicio: el for no entra ni una vez. Por eso s se queda en 0. "Cero elementos" es un caso borde muy común.',
    hints: ['¿Cuántas vueltas da el for si n es 0?'],
    good: 'Viste que con n=0 el bucle no ejecuta.', confuse: 'El for no corre → s sigue en 0.',
    steps: ['i=0 < 0 es falso → 0 vueltas.', 's = 0.'],
    remember: 'Con cero elementos, un for bien escrito simplemente no corre.'
  },
  {
    type: 'value', concept: 'Un solo elemento',
    code:
`int a[1] = {7};
int max = a[0];
for (int i = 1; i < 1; i++) {
    if (a[i] > max) max = a[i];
}`,
    question: '¿Cuánto vale max?',
    accept: ['7'], answer: '7',
    hints: ['Con un solo elemento, el bucle desde i=1 no corre.'],
    good: 'Un elemento también es un caso borde válido.', confuse: 'max = a[0] = 7; el for no entra.',
    steps: ['max=7; i=1 < 1 falso → 7.'],
    remember: 'Iniciar el máximo con a[0] hace que funcione incluso con un solo dato.'
  },
  {
    type: 'mc', concept: 'Dividir entre cero',
    code:
`int a = 10, b = 0;
int r = a / b;`,
    question: '¿Qué pasa en C al dividir un entero entre 0?',
    options: [
      'Es comportamiento indefinido: el programa puede caerse. Hay que validar b antes de dividir.',
      'Da 0 automáticamente.',
      'Da infinito.',
      'C lo corrige solo.'
    ],
    accept: ['a', '1'], answer: 'a',
    hints: ['¿Confiarías en dividir entre 0 sin revisar?'],
    good: 'Sabes que hay que proteger la división.', confuse: 'Dividir entre 0 es indefinido; valida antes.',
    steps: ['b podría ser 0 → revisa antes de dividir.'],
    remember: 'Nunca dividas sin asegurarte de que el divisor no es 0.'
  },
  {
    type: 'output', concept: 'Validar antes de dividir',
    code:
`int a = 10, b = 0;
if (b != 0) {
    printf("%d", a / b);
} else {
    printf("no se puede");
}`,
    question: '¿Qué imprime?',
    accept: ['no se puede'], answer: 'no se puede',
    hints: ['¿b es distinto de 0?'],
    good: 'Protegiste la división con un if.', confuse: 'b es 0 → entra al else.',
    steps: ['b != 0 es falso → "no se puede".'],
    remember: 'Validar el divisor evita el caso borde de dividir entre 0.'
  },
  {
    type: 'value', concept: 'Solo valores negativos',
    code:
`int a[3] = {-3, -8, -1};
int max = a[0];
for (int i = 1; i < 3; i++) {
    if (a[i] > max) max = a[i];
}`,
    question: '¿Cuánto vale max?',
    accept: ['-1'], answer: '-1',
    explica: 'Aunque todos son negativos, el patrón del máximo funciona porque max empieza en a[0] (no en 0). El mayor de -3, -8, -1 es -1.',
    hints: ['¿Cuál es el "menos negativo"?'],
    good: 'El máximo también funciona con puros negativos.', confuse: 'El mayor de los negativos es -1.',
    steps: ['max=-3; -1 > -3 → max=-1.'],
    remember: 'Con negativos, iniciar max en a[0] (no en 0) es clave.'
  },
  {
    type: 'mc', concept: 'Error off-by-one',
    code:
`int a[3] = {1, 2, 3};
for (int i = 0; i <= 3; i++) {
    printf("%d", a[i]);
}`,
    question: '¿Cuál es el problema?',
    options: [
      'Con i <= 3 accede a a[3], que no existe (el último índice es 2). Es un error "off-by-one".',
      'Imprime 123 sin problema.',
      'El for no corre nunca.',
      'Falta un punto y coma.'
    ],
    accept: ['a', '1'], answer: 'a',
    explica: 'Un arreglo de 3 tiene índices 0, 1 y 2. Con i <= 3 el bucle llega a a[3], que está fuera. Pasarse por uno es el clásico error "off-by-one".',
    hints: ['¿Cuál es el último índice válido de un arreglo de 3?'],
    good: 'Detectaste el off-by-one.', confuse: 'i <= 3 toca a[3], que no existe.',
    steps: ['Índices válidos: 0,1,2.', 'i<=3 llega a a[3] → fuera de rango.'],
    remember: 'Para n elementos, el último índice es n-1. Usa i < n.'
  },
  {
    type: 'fill', concept: 'El límite correcto del recorrido',
    code:
`for (int i = 0; i ___ n; i++) {   // recorrer sin salirse
    printf("%d", a[i]);
}`,
    question: 'Escribe el operador que evita salirse del arreglo.',
    accept: ['<'], answer: '<',
    hints: ['Debe parar antes de llegar a n.'],
    good: 'i < n recorre sin pasarse.', confuse: 'Con < llega hasta n-1 (correcto).',
    steps: ['i < n → índices 0..n-1.'],
    remember: 'Recorrer un arreglo: i < n (no i <= n).'
  },
  {
    type: 'output', concept: 'Promedio de un conjunto vacío',
    code:
`int n = 0, s = 0;
if (n == 0) {
    printf("0");
} else {
    printf("%d", s / n);
}`,
    question: '¿Qué imprime?',
    accept: ['0'], answer: '0',
    explica: 'El promedio es suma / cantidad. Si la cantidad es 0, dividir explotaría; por eso primero revisamos n == 0 y damos un resultado seguro (0).',
    hints: ['¿Qué pasaría con s / n si n es 0?'],
    good: 'Evitaste el promedio de vacío.', confuse: 'n es 0 → imprime "0" sin dividir.',
    steps: ['n == 0 → "0".'],
    remember: 'Antes de promediar, asegúrate de que hay al menos un elemento.'
  },
  {
    type: 'mc', concept: 'Por qué NO iniciar el máximo en 0',
    code:
`int max = 0;   // <-- ¿buena idea?
// el arreglo podría ser {-3, -8, -1}`,
    question: 'Si el arreglo puede tener solo negativos, ¿por qué iniciar max en 0 es un bug?',
    options: [
      'Porque 0 sería mayor que todos los negativos, dando un máximo falso (0). Mejor iniciar con a[0].',
      'Porque 0 no es un número válido.',
      'Porque max debe ser siempre negativo.',
      'No es un bug, siempre da bien.'
    ],
    accept: ['a', '1'], answer: 'a',
    hints: ['¿0 es mayor o menor que -1?'],
    good: 'Entendiste el riesgo del valor inicial.', confuse: '0 ganaría a todos los negativos → máximo falso.',
    steps: ['max=0; ningún negativo lo supera → devuelve 0 (mal).'],
    remember: 'Inicia acumuladores con un valor real del arreglo (a[0]), no con 0.'
  },
  {
    type: 'value', concept: 'Contar incluyendo ceros',
    code:
`int a[5] = {0, 3, 0, 5, 0};
int c = 0;
for (int i = 0; i < 5; i++) {
    if (a[i] == 0) c++;
}`,
    question: '¿Cuánto vale c?',
    accept: ['3'], answer: '3',
    hints: ['Cuenta cuántos son exactamente 0.'],
    good: 'El 0 también es un dato a contar.', confuse: 'Hay tres ceros.',
    steps: ['Posiciones 0,2,4 son 0 → 3.'],
    remember: 'El 0 es un valor válido: no lo confundas con "vacío".'
  },
  {
    type: 'output', concept: 'Buscar en un arreglo vacío',
    code:
`int a[5] = {1, 2, 3, 4, 5};
int n = 0;
int pos = -1;
for (int i = 0; i < n; i++) {
    if (a[i] == 3) { pos = i; break; }
}
printf("%d", pos);`,
    question: '¿Qué imprime?',
    accept: ['-1'], answer: '-1',
    hints: ['Con n=0 el bucle no busca nada.'],
    good: 'Buscar en vacío devuelve "no encontrado".', confuse: 'No hay qué recorrer → pos sigue en -1.',
    steps: ['for no corre → -1.'],
    remember: 'Una búsqueda en datos vacíos debe devolver "no encontrado".'
  },
  {
    type: 'output', concept: 'Validar un rango de entrada',
    code:
`int edad = 150;
if (edad >= 0 && edad <= 120) {
    printf("ok");
} else {
    printf("invalida");
}`,
    question: '¿Qué imprime?',
    accept: ['invalida'], answer: 'invalida',
    hints: ['¿150 está entre 0 y 120?'],
    good: 'Validaste un rango razonable.', confuse: '150 > 120 → "invalida".',
    steps: ['edad <= 120 es falso → "invalida".'],
    remember: 'No confíes en la entrada: valida que esté dentro de un rango con sentido.'
  },
  {
    type: 'fill', concept: 'Condición de rango válido',
    code:
`if (n >= 0 ___ n <= 100) {   // dentro del rango
    printf("valido");
}`,
    question: 'Escribe el operador lógico que une las dos condiciones.',
    accept: ['&&'], answer: '&&',
    hints: ['Las DOS deben cumplirse.'],
    good: 'Usaste && para exigir ambas.', confuse: 'Rango = n >= 0 && n <= 100.',
    steps: ['n >= 0 && n <= 100.'],
    remember: 'Validar un rango: límite inferior && límite superior.'
  },
  {
    type: 'mc', concept: 'Índice fuera de rango en C',
    code:
`int a[5] = {1,2,3,4,5};
printf("%d", a[100]);`,
    question: '¿Qué hace C al leer a[100] en un arreglo de 5?',
    options: [
      'Comportamiento indefinido: lee memoria basura o se cae. C NO avisa con un error controlado.',
      'Devuelve 0.',
      'Devuelve el último elemento.',
      'Lanza una excepción que puedes atrapar.'
    ],
    accept: ['a', '1'], answer: 'a',
    explica: 'A diferencia de otros lenguajes, C no revisa los límites de los arreglos. Acceder fuera lee lo que haya en esa memoria (basura) o tumba el programa. Por eso TÚ debes cuidar los índices.',
    hints: ['¿C revisa los límites de los arreglos?'],
    good: 'Conoces el peligro de C con los límites.', confuse: 'C no protege: comportamiento indefinido.',
    steps: ['a[100] está fuera → indefinido.'],
    remember: 'En C, salirse del arreglo no da error: da basura o crash. Cuídalo tú.'
  },
  {
    type: 'output', concept: 'Valor centinela (sin datos)',
    code:
`int encontrado = -1;   // -1 = "nada todavía"
// ... no se encontró nada ...
if (encontrado == -1) {
    printf("sin datos");
} else {
    printf("%d", encontrado);
}`,
    question: '¿Qué imprime?',
    accept: ['sin datos'], answer: 'sin datos',
    hints: ['¿Qué significa que siga en -1?'],
    good: 'Usaste un centinela para "sin resultado".', confuse: 'Sigue en -1 → "sin datos".',
    steps: ['encontrado == -1 → "sin datos".'],
    remember: 'Un valor centinela (-1) distingue "sin resultado" de un resultado real.'
  },
  {
    type: 'output', concept: 'Limitar (clamp) a un máximo',
    code:
`int vida = 90, cura = 30, MAX = 100;
vida += cura;
if (vida > MAX) {
    vida = MAX;
}
printf("%d", vida);`,
    question: '¿Qué imprime?',
    accept: ['100'], answer: '100',
    explica: 'Curar 30 sobre 90 daría 120, pero la vida no debe pasar de 100. El if "recorta" (clamp) el valor al máximo. Resultado: 100.',
    hints: ['90 + 30 = 120, pero el tope es 100.'],
    good: 'Aplicaste un tope para no pasarte.', confuse: '120 > 100 → se recorta a 100.',
    steps: ['vida=120; 120>100 → vida=100.'],
    remember: 'Recortar (clamp) evita que un valor pase de su límite permitido.'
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
    good: 'Tienes claro qué es un caso borde.', confuse: 'Caso borde = entrada extrema que hay que contemplar.',
    steps: ['Vacío, 0, límite, negativo → casos borde.'],
    remember: 'Probar los casos borde es lo que hace robusto a un programa.'
  },
  {
    type: 'value', concept: 'Recorrer sin pasarse',
    code:
`int a[4] = {2, 4, 6, 8};
int s = 0;
for (int i = 0; i < 4; i++) {   // i < 4: índices 0..3
    s += a[i];
}`,
    question: '¿Cuánto vale s?',
    accept: ['20'], answer: '20',
    hints: ['i < 4 recorre exactamente los 4 elementos.'],
    good: 'Recorriste justo el arreglo, sin salirte.', confuse: '2+4+6+8 = 20.',
    steps: ['i = 0,1,2,3 → 2+4+6+8 = 20.'],
    remember: 'i < n recorre todo el arreglo sin tocar a[n] (que no existe).'
  },
  {
    type: 'code', concept: 'División segura',
    code: '/* (sin código previo) */',
    question: 'Escribe en C una función dividir(int a, int b) que devuelva a/b, o 0 si b es 0.',
    accept: [], answer:
`int dividir(int a, int b) {
    if (b == 0) {
        return 0;
    }
    return a / b;
}`,
    selfCheck: true,
    hints: ['Revisa b antes de dividir.', 'Si b es 0, devuelve 0; si no, a/b.'],
    good: 'Protegiste la división dentro de una función.', confuse: 'El guard (if b==0) va ANTES de dividir.',
    steps: ['if (b == 0) return 0;', 'return a / b;'],
    remember: 'Una función robusta valida sus entradas antes de operar.'
  },
  {
    type: 'code', concept: 'Validar un rango',
    code: '/* (sin código previo) */',
    question: 'Escribe en C una función esValido(int n) que devuelva 1 si n está entre 1 y 100 (inclusive), 0 si no.',
    accept: [], answer:
`int esValido(int n) {
    if (n >= 1 && n <= 100) {
        return 1;
    }
    return 0;
}`,
    selfCheck: true,
    hints: ['Usa && con los dos límites.', 'Incluye los bordes con >= y <=.'],
    good: '¡Validación de rango robusta!', confuse: 'Incluye 1 y 100 con >= y <=.',
    steps: ['if (n >= 1 && n <= 100) return 1;', 'return 0;'],
    remember: 'Validar el rango inclusivo: n >= min && n <= max.'
  },
];
