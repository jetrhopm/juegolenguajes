/* =========================================================================
   LA MAZMORRA DEL CÓDIGO · Python · NIVEL 18 — Casos borde y robustez
   Lógica defensiva: vacío, cero, negativos, límites. Python revisa los límites
   y lanza excepciones (ZeroDivisionError, IndexError). Camino propio del
   lenguaje, sin "compare". Para promedios enteros se usa // .
   ========================================================================= */
CONTENT.python[18] = [
  {
    type: 'output', concept: 'Lista vacía (el bucle no corre)',
    code:
`a = [1, 2, 3, 4, 5]
n = 0          # decidimos no usar ninguno
s = 0
for i in range(n):
    s += a[i]
print(s)`,
    question: '¿Qué imprime?',
    accept: ['0'], answer: '0',
    explica: 'Si n es 0, range(0) está vacío: el for no entra. s se queda en 0. "Cero elementos" es un caso borde clásico.',
    hints: ['¿Cuántas vueltas da range(0)?'],
    good: 'Viste que con n=0 el bucle no ejecuta.', confuse: 'El for no corre → s = 0.',
    steps: ['range(0) vacío → 0 vueltas.'],
    remember: 'Con cero elementos, un for bien escrito simplemente no corre.'
  },
  {
    type: 'value', concept: 'Un solo elemento',
    code:
`a = [7]
maximo = a[0]
for i in range(1, len(a)):
    if a[i] > maximo:
        maximo = a[i]`,
    question: '¿Cuánto vale maximo?',
    accept: ['7'], answer: '7',
    hints: ['Con un solo elemento, range(1, 1) está vacío.'],
    good: 'Un elemento también es caso borde válido.', confuse: 'maximo = a[0] = 7.',
    steps: ['maximo=7; range(1,1) vacío → 7.'],
    remember: 'Iniciar el máximo con a[0] funciona incluso con un solo dato.'
  },
  {
    type: 'mc', concept: 'Dividir entre cero',
    code:
`a, b = 10, 0
r = a / b`,
    question: '¿Qué pasa en Python al dividir entre 0?',
    options: [
      'Lanza ZeroDivisionError. Hay que validar b antes de dividir.',
      'Da 0 automáticamente.',
      'Da infinito.',
      'Es comportamiento indefinido silencioso.'
    ],
    accept: ['a', '1'], answer: 'a',
    explica: 'En Python, dividir entre 0 NO es silencioso: lanza ZeroDivisionError y, si no la atrapas, detiene el programa. Por eso conviene validar el divisor antes.',
    hints: ['¿Python avisa o falla en silencio?'],
    good: 'Sabes que Python protege con una excepción.', confuse: 'Python lanza ZeroDivisionError.',
    steps: ['b podría ser 0 → revisa antes de dividir.'],
    remember: 'En Python, dividir entre 0 lanza ZeroDivisionError.'
  },
  {
    type: 'output', concept: 'Validar antes de dividir',
    code:
`a, b = 10, 0
if b != 0:
    print(a // b)
else:
    print("no se puede")`,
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
`a = [-3, -8, -1]
maximo = a[0]
for i in range(1, len(a)):
    if a[i] > maximo:
        maximo = a[i]`,
    question: '¿Cuánto vale maximo?',
    accept: ['-1'], answer: '-1',
    explica: 'Aunque todos son negativos, el patrón funciona porque maximo empieza en a[0], no en 0. El mayor de -3, -8, -1 es -1.',
    hints: ['¿El "menos negativo"?'],
    good: 'El máximo también funciona con puros negativos.', confuse: 'El mayor es -1.',
    steps: ['maximo=-3; -1 > -3 → maximo=-1.'],
    remember: 'Con negativos, iniciar maximo en a[0] (no en 0) es clave.'
  },
  {
    type: 'mc', concept: 'Error off-by-one',
    code:
`a = [1, 2, 3]
for i in range(len(a) + 1):
    print(a[i])`,
    question: '¿Qué ocurre?',
    options: [
      'Con range(len(a) + 1) llega a a[3], que no existe → lanza IndexError. Es un "off-by-one".',
      'Imprime 1 2 3 sin problema.',
      'El for no corre nunca.',
      'Devuelve None.'
    ],
    accept: ['a', '1'], answer: 'a',
    explica: 'Una lista de 3 tiene índices 0,1,2. range(len(a) + 1) genera 0,1,2,3 y al pedir a[3] Python lanza IndexError. Pasarse por uno es el clásico off-by-one.',
    hints: ['¿Cuál es el último índice válido?', 'Python revisa los límites.'],
    good: 'Detectaste el off-by-one (y que Python lo castiga).', confuse: 'a[3] → IndexError.',
    steps: ['Índices 0,1,2.', 'range(len(a)+1) pide a[3] → IndexError.'],
    remember: 'Para recorrer una lista usa range(len(a)) (el último índice es len-1).'
  },
  {
    type: 'fill', concept: 'El recorrido correcto',
    code:
`for i in range(___):   # recorrer sin salirse
    print(a[i])`,
    question: 'Escribe lo que va dentro de range( ) para recorrer toda la lista.',
    accept: ['len(a)'], answer: 'len(a)',
    hints: ['range(len(a)) da 0..len-1.'],
    good: 'range(len(a)) recorre sin pasarse.', confuse: 'range(len(a)) → índices válidos.',
    steps: ['for i in range(len(a)):'],
    remember: 'Recorrer una lista: range(len(a)).'
  },
  {
    type: 'output', concept: 'Promedio de un conjunto vacío',
    code:
`n, s = 0, 0
if n == 0:
    print("0")
else:
    print(s // n)`,
    question: '¿Qué imprime?',
    accept: ['0'], answer: '0',
    explica: 'El promedio es suma / cantidad. Si la cantidad es 0, dividir lanzaría ZeroDivisionError; por eso revisamos n == 0 y damos un resultado seguro.',
    hints: ['¿Qué pasaría con s // n si n es 0?'],
    good: 'Evitaste el promedio de vacío.', confuse: 'n es 0 → "0" sin dividir.',
    steps: ['n == 0 → "0".'],
    remember: 'Antes de promediar, asegúrate de que hay al menos un elemento.'
  },
  {
    type: 'mc', concept: 'Por qué NO iniciar el máximo en 0',
    code:
`maximo = 0   # <-- ¿buena idea?
# la lista podría ser [-3, -8, -1]`,
    question: 'Si la lista puede tener solo negativos, ¿por qué iniciar maximo en 0 es un bug?',
    options: [
      'Porque 0 sería mayor que todos los negativos, dando un máximo falso (0). Mejor iniciar con a[0].',
      'Porque 0 no es un número válido.',
      'Porque maximo debe ser siempre negativo.',
      'No es un bug.'
    ],
    accept: ['a', '1'], answer: 'a',
    hints: ['¿0 es mayor o menor que -1?'],
    good: 'Entendiste el riesgo del valor inicial.', confuse: '0 ganaría a todos los negativos.',
    steps: ['maximo=0; ningún negativo lo supera → devuelve 0 (mal).'],
    remember: 'Inicia acumuladores con un valor real de la lista (a[0]).'
  },
  {
    type: 'value', concept: 'Contar incluyendo ceros',
    code:
`a = [0, 3, 0, 5, 0]
c = 0
for x in a:
    if x == 0:
        c += 1`,
    question: '¿Cuánto vale c?',
    accept: ['3'], answer: '3',
    hints: ['Cuenta cuántos son exactamente 0.'],
    good: 'El 0 también es un dato a contar.', confuse: 'Hay tres ceros.',
    steps: ['Tres valores 0 → 3.'],
    remember: 'El 0 es un valor válido: no es lo mismo que "vacío".'
  },
  {
    type: 'output', concept: 'Buscar en una lista vacía',
    code:
`a = [1, 2, 3, 4, 5]
n = 0
pos = -1
for i in range(n):
    if a[i] == 3:
        pos = i
        break
print(pos)`,
    question: '¿Qué imprime?',
    accept: ['-1'], answer: '-1',
    hints: ['Con n=0 el bucle no busca nada.'],
    good: 'Buscar en vacío devuelve "no encontrado".', confuse: 'No hay qué recorrer → -1.',
    steps: ['range(0) vacío → -1.'],
    remember: 'Una búsqueda en datos vacíos debe devolver "no encontrado".'
  },
  {
    type: 'output', concept: 'Validar un rango de entrada',
    code:
`edad = 150
if edad >= 0 and edad <= 120:
    print("ok")
else:
    print("invalida")`,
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
`if n >= 0 ___ n <= 100:   # dentro del rango
    print("valido")`,
    question: 'Escribe la palabra lógica que une las dos condiciones.',
    accept: ['and'], answer: 'and',
    hints: ['Las DOS deben cumplirse.', 'En Python el "Y" es la palabra and.'],
    good: 'Usaste and para exigir ambas.', confuse: 'Rango = n >= 0 and n <= 100.',
    steps: ['n >= 0 and n <= 100.'],
    remember: 'Validar un rango en Python: límite inferior and límite superior.'
  },
  {
    type: 'mc', concept: 'Índice fuera de rango en Python',
    code:
`a = [1, 2, 3, 4, 5]
print(a[100])`,
    question: '¿Qué hace Python al leer a[100] en una lista de 5?',
    options: [
      'Lanza IndexError: Python SÍ revisa los límites y avisa con una excepción.',
      'Devuelve None.',
      'Lee memoria basura, como en C.',
      'Devuelve el último elemento.'
    ],
    accept: ['a', '1'], answer: 'a',
    explica: 'A diferencia de C, Python comprueba cada acceso y lanza IndexError si te sales. Es más seguro, pero igual debes evitarlo cuidando los índices.',
    hints: ['¿Python revisa los límites de las listas?'],
    good: 'Sabes cómo reacciona Python al salirse.', confuse: 'Python lanza IndexError.',
    steps: ['a[100] fuera → IndexError.'],
    remember: 'En Python, salirse de la lista lanza IndexError (no es silencioso).'
  },
  {
    type: 'output', concept: 'Valor centinela (sin datos)',
    code:
`encontrado = -1   # -1 = "nada todavía"
# ... no se encontró nada ...
if encontrado == -1:
    print("sin datos")
else:
    print(encontrado)`,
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
`vida, cura, MAX = 90, 30, 100
vida += cura
if vida > MAX:
    vida = MAX
print(vida)`,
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
`a = [2, 4, 6, 8]
s = 0
for x in a:
    s += x`,
    question: '¿Cuánto vale s?',
    accept: ['20'], answer: '20',
    explica: 'Recorrer con "for x in a" toma cada elemento sin manejar índices: imposible pasarse. Suma 2+4+6+8 = 20.',
    hints: ['for x in a recorre cada elemento.'],
    good: 'Recorriste con for-in, sin riesgo de salirte.', confuse: '2+4+6+8 = 20.',
    steps: ['Suma 2+4+6+8 = 20.'],
    remember: 'En Python, "for x in a" recorre sin tocar índices fuera de rango.'
  },
  {
    type: 'mc', concept: '¿Qué es un caso borde?',
    code:
`# vacío, cero, el límite exacto, negativos...`,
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
    code: '# (sin código previo)',
    question: 'Escribe en Python una función dividir(a, b) que devuelva a // b, o 0 si b es 0.',
    accept: [], answer:
`def dividir(a, b):
    if b == 0:
        return 0
    return a // b`,
    selfCheck: true,
    hints: ['Revisa b antes de dividir.', 'Si b es 0, devuelve 0; si no, a // b.'],
    good: 'Protegiste la división dentro de una función.', confuse: 'El guard (if b == 0) va ANTES de dividir.',
    steps: ['if b == 0: return 0', 'return a // b'],
    remember: 'Una función robusta valida sus entradas antes de operar.'
  },
  {
    type: 'code', concept: 'Validar un rango',
    code: '# (sin código previo)',
    question: 'Escribe en Python una función es_valido(n) que devuelva True si n está entre 1 y 100 (inclusive).',
    accept: [], answer:
`def es_valido(n):
    return n >= 1 and n <= 100`,
    selfCheck: true,
    hints: ['Devuelve directamente la comparación con and.', 'Incluye los bordes con >= y <=.'],
    good: '¡Validación de rango robusta!', confuse: 'return n >= 1 and n <= 100',
    steps: ['return n >= 1 and n <= 100'],
    remember: 'Validar el rango inclusivo: n >= min and n <= max.'
  },
];
