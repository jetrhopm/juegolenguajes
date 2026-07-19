/* =========================================================================
   LA MAZMORRA DEL CÓDIGO · Java · NIVEL 18 — Casos borde y robustez
   Lógica defensiva: vacío, cero, negativos, límites. A diferencia de C, Java
   SÍ revisa los límites y lanza excepciones (ArithmeticException,
   ArrayIndexOutOfBoundsException). Camino propio del lenguaje, sin "compare".
   ========================================================================= */
CONTENT.java[18] = [
  {
    type: 'output', concept: 'Arreglo vacío (el bucle no corre)',
    code:
`int[] a = {1, 2, 3, 4, 5};
int n = 0;          // decidimos no usar ninguno
int s = 0;
for (int i = 0; i < n; i++) {
    s += a[i];
}
System.out.print(s);`,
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
`int[] a = {7};
int max = a[0];
for (int i = 1; i < a.length; i++) {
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
`int a = 10, b = 0;
int r = a / b;`,
    question: '¿Qué pasa en Java al dividir un entero entre 0?',
    options: [
      'Lanza una excepción (ArithmeticException: "/ by zero"). Hay que validar b antes de dividir.',
      'Da 0 automáticamente.',
      'Da infinito.',
      'Es comportamiento indefinido silencioso.'
    ],
    accept: ['a', '1'], answer: 'a',
    explica: 'En Java, dividir un entero entre 0 NO es silencioso: lanza ArithmeticException y, si no la atrapas, detiene el programa. Por eso conviene validar el divisor antes.',
    hints: ['¿Java avisa o falla en silencio?'],
    good: 'Sabes que Java protege con una excepción.', confuse: 'Java lanza ArithmeticException; valida antes.',
    steps: ['b podría ser 0 → revisa antes de dividir.'],
    remember: 'En Java, dividir entre 0 (enteros) lanza ArithmeticException.'
  },
  {
    type: 'output', concept: 'Validar antes de dividir',
    code:
`int a = 10, b = 0;
if (b != 0) {
    System.out.print(a / b);
} else {
    System.out.print("no se puede");
}`,
    question: '¿Qué imprime?',
    accept: ['no se puede'], answer: 'no se puede',
    hints: ['¿b es distinto de 0?'],
    good: 'Protegiste la división con un if.', confuse: 'b es 0 → entra al else.',
    steps: ['b != 0 falso → "no se puede".'],
    remember: 'Validar el divisor evita la excepción de dividir entre 0.'
  },
  {
    type: 'value', concept: 'Solo valores negativos',
    code:
`int[] a = {-3, -8, -1};
int max = a[0];
for (int i = 1; i < a.length; i++) {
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
`int[] a = {1, 2, 3};
for (int i = 0; i <= a.length; i++) {
    System.out.print(a[i]);
}`,
    question: '¿Qué ocurre?',
    options: [
      'Con i <= a.length accede a a[3], que no existe → lanza ArrayIndexOutOfBoundsException. Es un "off-by-one".',
      'Imprime 123 sin problema.',
      'El for no corre nunca.',
      'Devuelve null.'
    ],
    accept: ['a', '1'], answer: 'a',
    explica: 'Un arreglo de 3 tiene índices 0,1,2. Con i <= a.length el bucle llega a a[3] y Java lanza ArrayIndexOutOfBoundsException. Pasarse por uno es el clásico off-by-one.',
    hints: ['¿Cuál es el último índice válido?', 'Java revisa los límites.'],
    good: 'Detectaste el off-by-one (y que Java lo castiga).', confuse: 'i <= a.length toca a[3] → excepción.',
    steps: ['Índices 0,1,2.', 'a[3] → ArrayIndexOutOfBoundsException.'],
    remember: 'Para n elementos, usa i < a.length (el último índice es n-1).'
  },
  {
    type: 'fill', concept: 'El límite correcto del recorrido',
    code:
`for (int i = 0; i ___ a.length; i++) {   // recorrer sin salirse
    System.out.print(a[i]);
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
`int n = 0, s = 0;
if (n == 0) {
    System.out.print("0");
} else {
    System.out.print(s / n);
}`,
    question: '¿Qué imprime?',
    accept: ['0'], answer: '0',
    explica: 'El promedio es suma / cantidad. Si la cantidad es 0, dividir lanzaría ArithmeticException; por eso revisamos n == 0 y damos un resultado seguro.',
    hints: ['¿Qué pasaría con s / n si n es 0?'],
    good: 'Evitaste el promedio de vacío.', confuse: 'n es 0 → "0" sin dividir.',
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
`int[] a = {0, 3, 0, 5, 0};
int c = 0;
for (int i = 0; i < a.length; i++) {
    if (a[i] == 0) c++;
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
`int[] a = {1, 2, 3, 4, 5};
int n = 0;
int pos = -1;
for (int i = 0; i < n; i++) {
    if (a[i] == 3) { pos = i; break; }
}
System.out.print(pos);`,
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
`int edad = 150;
if (edad >= 0 && edad <= 120) {
    System.out.print("ok");
} else {
    System.out.print("invalida");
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
    System.out.print("valido");
}`,
    question: 'Escribe el operador lógico que une las dos condiciones.',
    accept: ['&&'], answer: '&&',
    hints: ['Las DOS deben cumplirse.'],
    good: 'Usaste && para exigir ambas.', confuse: 'Rango = n >= 0 && n <= 100.',
    steps: ['n >= 0 && n <= 100.'],
    remember: 'Validar un rango: límite inferior && límite superior.'
  },
  {
    type: 'mc', concept: 'Índice fuera de rango en Java',
    code:
`int[] a = {1,2,3,4,5};
System.out.print(a[100]);`,
    question: '¿Qué hace Java al leer a[100] en un arreglo de 5?',
    options: [
      'Lanza ArrayIndexOutOfBoundsException: Java SÍ revisa los límites y te avisa con una excepción.',
      'Lee memoria basura, como en C.',
      'Devuelve 0.',
      'Devuelve el último elemento.'
    ],
    accept: ['a', '1'], answer: 'a',
    explica: 'A diferencia de C (que da basura o se cae sin avisar), Java comprueba cada acceso y lanza ArrayIndexOutOfBoundsException si te sales. Es más seguro, pero igual debes evitarlo.',
    hints: ['¿Java revisa los límites de los arreglos?'],
    good: 'Sabes cómo reacciona Java al salirse.', confuse: 'Java lanza una excepción (no da basura).',
    steps: ['a[100] fuera → ArrayIndexOutOfBoundsException.'],
    remember: 'En Java, salirse del arreglo lanza una excepción (no es silencioso como C).'
  },
  {
    type: 'output', concept: 'Valor centinela (sin datos)',
    code:
`int encontrado = -1;   // -1 = "nada todavía"
// ... no se encontró nada ...
if (encontrado == -1) {
    System.out.print("sin datos");
} else {
    System.out.print(encontrado);
}`,
    question: '¿Qué imprime?',
    accept: ['sin datos'], answer: 'sin datos',
    hints: ['¿Qué significa que siga en -1?'],
    good: 'Usaste un centinela para "sin resultado".', confuse: 'Sigue en -1 → "sin datos".',
    steps: ['encontrado == -1 → "sin datos".'],
    remember: 'Un centinela (-1) distingue "sin resultado" de un resultado real.'
  },
  {
    type: 'output', concept: 'Limitar (clamp) a un máximo',
    code:
`int vida = 90, cura = 30, MAX = 100;
vida += cura;
if (vida > MAX) {
    vida = MAX;
}
System.out.print(vida);`,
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
`int[] a = {2, 4, 6, 8};
int s = 0;
for (int i = 0; i < a.length; i++) {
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
    question: 'Escribe en Java un método static int dividir(int a, int b) que devuelva a/b, o 0 si b es 0.',
    accept: [], answer:
`static int dividir(int a, int b) {
    if (b == 0) {
        return 0;
    }
    return a / b;
}`,
    selfCheck: true,
    hints: ['Revisa b antes de dividir.', 'Si b es 0, devuelve 0.'],
    good: 'Protegiste la división dentro de un método.', confuse: 'El guard (if b==0) va ANTES de dividir.',
    steps: ['if (b == 0) return 0;', 'return a / b;'],
    remember: 'Un método robusto valida sus entradas antes de operar.'
  },
  {
    type: 'code', concept: 'Validar un rango',
    code: '// (sin código previo)',
    question: 'Escribe en Java un método static boolean esValido(int n) que devuelva true si n está entre 1 y 100 (inclusive).',
    accept: [], answer:
`static boolean esValido(int n) {
    return n >= 1 && n <= 100;
}`,
    selfCheck: true,
    hints: ['Devuelve directamente la comparación con &&.', 'Incluye los bordes con >= y <=.'],
    good: '¡Validación de rango robusta!', confuse: 'return n >= 1 && n <= 100;',
    steps: ['return n >= 1 && n <= 100;'],
    remember: 'Validar el rango inclusivo: n >= min && n <= max.'
  },
];
