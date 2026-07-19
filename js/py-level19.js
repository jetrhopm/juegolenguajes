/* =========================================================================
   LA MAZMORRA DEL CÓDIGO · Python · NIVEL 19 — Mini-proyecto integrador
   Un "Gestor de puntajes" completo: totales, estadísticas, ranking y consultas.
   Integra listas (len()/range/for-in), condiciones y funciones. Sin "compare".
   ========================================================================= */
CONTENT.python[19] = [
  {
    type: 'output', concept: 'Leer un dato del sistema',
    code:
`puntajes = [50, 80, 30, 90, 70]
print(puntajes[0])`,
    question: '¿Qué imprime?',
    accept: ['50'], answer: '50',
    hints: ['El primer puntaje está en el índice 0.'],
    good: 'Empezaste por leer el primer dato.', confuse: 'puntajes[0] = 50.',
    steps: ['puntajes[0] = 50.'],
    remember: 'Un sistema empieza con sus datos: aquí, una lista de puntajes.'
  },
  {
    type: 'value', concept: 'Total de puntos',
    code:
`puntajes = [50, 80, 30, 90, 70]
total = 0
for x in puntajes:
    total += x`,
    question: '¿Cuánto vale total?',
    accept: ['320'], answer: '320',
    hints: ['50+80+30+90+70.'],
    good: 'Sumaste todos los puntajes.', confuse: '320.',
    steps: ['50+80+30+90+70 = 320.'],
    remember: 'Sumar una lista: acumulador en 0 + recorrido.'
  },
  {
    type: 'value', concept: 'Promedio del grupo',
    code:
`total, n = 320, 5
promedio = total // n`,
    question: '¿Cuánto vale promedio?',
    accept: ['64'], answer: '64',
    explica: 'Usamos // para que el promedio sea entero: 320 // 5 = 64 (con / daría 64.0).',
    hints: ['320 entre 5.'],
    good: 'Calculaste el promedio entero.', confuse: '320 // 5 = 64.',
    steps: ['320 // 5 = 64.'],
    remember: 'Promedio entero = total // cantidad.'
  },
  {
    type: 'value', concept: 'Mejor puntaje (máximo)',
    code:
`p = [50, 80, 30, 90, 70]
maximo = p[0]
for i in range(1, len(p)):
    if p[i] > maximo:
        maximo = p[i]`,
    question: '¿Cuánto vale maximo?',
    accept: ['90'], answer: '90',
    hints: ['¿El puntaje más alto?'],
    good: 'Hallaste el mejor puntaje.', confuse: 'El mayor es 90.',
    steps: ['maximo → 90.'],
    remember: 'El máximo encuentra al mejor del grupo.'
  },
  {
    type: 'value', concept: 'Peor puntaje (mínimo)',
    code:
`p = [50, 80, 30, 90, 70]
minimo = p[0]
for i in range(1, len(p)):
    if p[i] < minimo:
        minimo = p[i]`,
    question: '¿Cuánto vale minimo?',
    accept: ['30'], answer: '30',
    hints: ['¿El puntaje más bajo?'],
    good: 'Hallaste el peor puntaje.', confuse: 'El menor es 30.',
    steps: ['minimo → 30.'],
    remember: 'El mínimo encuentra al más bajo del grupo.'
  },
  {
    type: 'value', concept: 'Cuántos aprobaron (>= 60)',
    code:
`p = [50, 80, 30, 90, 70]
aprobados = 0
for x in p:
    if x >= 60:
        aprobados += 1`,
    question: '¿Cuánto vale aprobados?',
    accept: ['3'], answer: '3',
    hints: ['¿Cuáles llegan a 60? 80, 90, 70.'],
    good: 'Contaste a los aprobados.', confuse: '80, 90, 70 → 3.',
    steps: ['80,90,70 >= 60 → 3.'],
    remember: 'Contar con condición: el corazón de los reportes.'
  },
  {
    type: 'value', concept: 'Posición del mejor',
    code:
`p = [50, 80, 30, 90, 70]
pos = 0
for i in range(1, len(p)):
    if p[i] > p[pos]:
        pos = i`,
    question: '¿Cuánto vale pos?',
    accept: ['3'], answer: '3',
    hints: ['¿En qué índice está el 90?'],
    good: 'Encontraste QUIÉN es el mejor (su posición).', confuse: 'El 90 está en el índice 3.',
    steps: ['90 está en pos 3.'],
    remember: 'La posición del máximo identifica al ganador.'
  },
  {
    type: 'fill', concept: 'Condición de aprobado',
    code:
`if p[i] ___ 60:   # aprobado
    aprobados += 1`,
    question: 'Escribe el operador (aprueba con 60 o más).',
    accept: ['>='], answer: '>=',
    hints: ['"60 o más" incluye al 60.'],
    good: '>= incluye el límite.', confuse: 'Aprobar con 60 incluido: >=.',
    steps: ['p[i] >= 60.'],
    remember: '"X o más" se escribe con >=.'
  },
  {
    type: 'value', concept: 'Cuántos reprobaron (< 60)',
    code:
`p = [50, 80, 30, 90, 70]
reprobados = 0
for x in p:
    if x < 60:
        reprobados += 1`,
    question: '¿Cuánto vale reprobados?',
    accept: ['2'], answer: '2',
    hints: ['¿Cuáles quedan abajo de 60? 50 y 30.'],
    good: 'El reverso de los aprobados.', confuse: '50 y 30 → 2.',
    steps: ['50,30 < 60 → 2.'],
    remember: 'Aprobados + reprobados debe dar el total.'
  },
  {
    type: 'output', concept: 'Buscar un puntaje',
    code:
`p = [50, 80, 30, 90, 70]
existe = 0
for x in p:
    if x == 80:
        existe = 1
        break
print(existe)`,
    question: '¿Qué imprime?',
    accept: ['1'], answer: '1',
    hints: ['¿Está el 80 en la lista?'],
    good: 'Búsqueda dentro del sistema.', confuse: 'El 80 sí está → 1.',
    steps: ['80 encontrado → existe=1.'],
    remember: 'Una bandera (0/1) responde "¿existe?".'
  },
  {
    type: 'value', concept: 'Tras ordenar, el tope',
    code:
`p = [50, 80, 30, 90, 70]
n = len(p)
for i in range(n - 1):
    for j in range(n - 1 - i):
        if p[j] > p[j + 1]:
            p[j], p[j + 1] = p[j + 1], p[j]
top = p[n - 1]`,
    question: '¿Cuánto vale top?',
    accept: ['90'], answer: '90',
    explica: 'Tras ordenar de menor a mayor, el último elemento (índice n-1) es el mayor. El tope del ranking es 90.',
    hints: ['Ordenado ascendente, el último es el mayor.'],
    good: 'Usaste ordenar para un ranking.', confuse: 'Ordenado [30,50,70,80,90]; el último es 90.',
    steps: ['Ordena → [30,50,70,80,90]; p[4]=90.'],
    remember: 'Ordenar permite leer el ranking directamente.'
  },
  {
    type: 'value', concept: 'El segundo mejor',
    code:
`p = [30, 50, 70, 80, 90]   # ya ordenado
segundo = p[3]`,
    question: '¿Cuánto vale segundo?',
    accept: ['80'], answer: '80',
    hints: ['En un ranking ascendente, el penúltimo es el 2º mejor.'],
    good: 'Leíste el 2º lugar del ranking.', confuse: 'Penúltimo (índice 3) = 80.',
    steps: ['p[3] = 80.'],
    remember: 'Con la lista ordenada, cada posición es un puesto.'
  },
  {
    type: 'value', concept: 'Rango (máximo - mínimo)',
    code:
`maximo, minimo = 90, 30
rango = maximo - minimo`,
    question: '¿Cuánto vale rango?',
    accept: ['60'], answer: '60',
    hints: ['90 - 30.'],
    good: 'El rango mide la dispersión.', confuse: '90 - 30 = 60.',
    steps: ['90 - 30 = 60.'],
    remember: 'El rango (max - min) resume qué tan dispersos están.'
  },
  {
    type: 'value', concept: 'Bonus a todos y nuevo total',
    code:
`p = [50, 80, 30, 90, 70]
for i in range(len(p)):
    p[i] += 5
total = 0
for x in p:
    total += x`,
    question: '¿Cuánto vale total?',
    accept: ['345'], answer: '345',
    hints: ['5 personas × 5 = 25 extra sobre 320.'],
    good: 'Modificaste el sistema y recalculaste.', confuse: '320 + 25 = 345.',
    steps: ['Cada uno +5 → +25.', '320 + 25 = 345.'],
    remember: 'Modificar datos suele requerir recalcular los totales.'
  },
  {
    type: 'mc', concept: '¿Qué hace este sistema?',
    code:
`# sumar, promediar, máximo, aprobados, buscar, ordenar`,
    question: '¿Qué es, en conjunto, este programa?',
    options: [
      'Un mini sistema de gestión de puntajes: calcula totales, estadísticas, ranking y consultas.',
      'Un juego de disparos.',
      'Un editor de texto.',
      'Una sola operación matemática.'
    ],
    accept: ['a', '1'], answer: 'a',
    hints: ['Junta todas las piezas que armaste.'],
    good: 'Viste el sistema completo.', confuse: 'Es un gestor de puntajes con reportes.',
    steps: ['Datos + estadísticas + ranking + búsqueda.'],
    remember: 'Un proyecto integra muchas piezas pequeñas en un sistema útil.'
  },
  {
    type: 'value', concept: 'Cuántos sobre el promedio',
    code:
`p = [50, 80, 30, 90, 70]
prom = 64
sobre = 0
for x in p:
    if x > prom:
        sobre += 1`,
    question: '¿Cuánto vale sobre?',
    accept: ['3'], answer: '3',
    hints: ['¿Cuáles superan 64? 80, 90, 70.'],
    good: 'Comparaste cada dato contra el promedio.', confuse: '80,90,70 > 64 → 3.',
    steps: ['80,90,70 > 64 → 3.'],
    remember: 'Comparar contra el promedio es un reporte común.'
  },
  {
    type: 'output', concept: 'Clasificar un puntaje',
    code:
`x = 80
if x >= 90:
    print("A")
elif x >= 70:
    print("B")
else:
    print("C")`,
    question: '¿Qué imprime?',
    accept: ['b', 'B'], answer: 'B',
    hints: ['¿80 llega a 90? ¿llega a 70?'],
    good: 'Clasificaste con una cadena de rangos.', confuse: '80 >= 70 → "B".',
    steps: ['80 < 90; 80 >= 70 → "B".'],
    remember: 'if/elif clasifica en categorías por rango.'
  },
  {
    type: 'value', concept: 'Ignorar datos inválidos',
    code:
`p = [50, -1, 80, -1, 70]   # -1 = sin registrar
total = 0
for x in p:
    if x != -1:
        total += x`,
    question: '¿Cuánto vale total?',
    accept: ['200'], answer: '200',
    explica: 'El -1 marca un puntaje "sin registrar". Antes de sumar comprobamos que no sea -1. Sumamos 50 + 80 + 70 = 200.',
    hints: ['Salta los -1 al sumar.'],
    good: 'Filtraste los datos inválidos.', confuse: '50+80+70 = 200.',
    steps: ['Suma solo válidos: 50+80+70 = 200.'],
    remember: 'Un buen sistema ignora o valida los datos inválidos.'
  },
  {
    type: 'code', concept: 'Función de promedio',
    code: '# (sin código previo)',
    question: 'Escribe en Python una función promedio(a) que devuelva la suma de a entre len(a) (entera, con //).',
    accept: [], answer:
`def promedio(a):
    total = 0
    for x in a:
        total += x
    return total // len(a)`,
    selfCheck: true,
    hints: ['Suma con un for y divide entre len(a) usando //.'],
    good: 'Encapsulaste el promedio.', confuse: 'Suma primero, luego total // len(a).',
    steps: ['Acumula total.', 'return total // len(a)'],
    remember: 'Encapsular cálculos en funciones hace el sistema reutilizable.'
  },
  {
    type: 'code', concept: 'Función de conteo',
    code: '# (sin código previo)',
    question: 'Escribe en Python una función contar_aprobados(a, minimo) que cuente cuántos x de a son >= minimo.',
    accept: [], answer:
`def contar_aprobados(a, minimo):
    c = 0
    for x in a:
        if x >= minimo:
            c += 1
    return c`,
    selfCheck: true,
    hints: ['Recorre y cuenta los que llegan a minimo.'],
    good: '¡Cerraste el sistema con una función de reporte!', confuse: 'Cuenta los x >= minimo.',
    steps: ['Recorre.', 'if x >= minimo: c += 1', 'return c'],
    remember: 'Un parámetro (minimo) hace la función flexible para distintos cortes.'
  },
];
