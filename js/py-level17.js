/* =========================================================================
   LA MAZMORRA DEL CÓDIGO · Python · NIVEL 17 — Ordenar y buscar
   Algoritmos clásicos de búsqueda (lineal, binaria) y ordenamiento (burbuja)
   en Python. Camino propio del lenguaje (siguiente paso del Aprendiz): sin
   paneles "compare". Listas con len(), recorrido con range/for-in, // entera y
   el intercambio idiomático a, b = b, a.
   ========================================================================= */
CONTENT.python[17] = [
  {
    type: 'output', concept: 'Búsqueda lineal: encontrar la posición',
    code:
`a = [4, 7, 2, 9]
pos = -1
for i in range(len(a)):
    if a[i] == 2:
        pos = i
        break
print(pos)`,
    question: '¿Qué imprime?',
    accept: ['2'], answer: '2',
    explica: 'La búsqueda lineal recorre la lista comparando cada elemento. Al hallar el 2 guarda su índice y corta con break. El 2 está en la posición 2.',
    hints: ['Recorre y compara con 2.', 'len(a) da el tamaño (4); índices 0..3.'],
    good: 'Seguiste la búsqueda hasta encontrar el valor.', confuse: 'El 2 está en el índice 2.',
    steps: ['a[0]=4 no, a[1]=7 no, a[2]=2 → pos=2.'],
    remember: 'Búsqueda lineal: recorrer comparando hasta encontrar.'
  },
  {
    type: 'output', concept: 'Búsqueda lineal: no encontrado',
    code:
`a = [4, 7, 2, 9]
pos = -1
for i in range(len(a)):
    if a[i] == 5:
        pos = i
        break
print(pos)`,
    question: '¿Qué imprime?',
    accept: ['-1'], answer: '-1',
    hints: ['¿Está el 5 en la lista?', 'pos solo cambia si encuentra.'],
    good: 'Usaste -1 como "no encontrado".', confuse: 'El 5 no aparece → pos sigue en -1.',
    steps: ['Ningún a[i] es 5 → -1.'],
    remember: 'Iniciar pos en -1 indica "no encontrado".'
  },
  {
    type: 'value', concept: 'Buscar el máximo',
    code:
`a = [3, 8, 5, 2]
maximo = a[0]
for i in range(1, len(a)):
    if a[i] > maximo:
        maximo = a[i]`,
    question: '¿Cuánto vale maximo al final?',
    accept: ['8'], answer: '8',
    hints: ['maximo guarda el mayor visto.', '¿El mayor de 3,8,5,2?'],
    good: 'Aplicaste el patrón del máximo.', confuse: 'El mayor es 8.',
    steps: ['maximo=3; 8>3 → maximo=8.'],
    remember: 'Máximo: empezar con el primero y quedarse con el mayor.'
  },
  {
    type: 'value', concept: 'Buscar el mínimo',
    code:
`a = [3, 8, 5, 2]
minimo = a[0]
for i in range(1, len(a)):
    if a[i] < minimo:
        minimo = a[i]`,
    question: '¿Cuánto vale minimo al final?',
    accept: ['2'], answer: '2',
    hints: ['minimo guarda el menor visto.', '¿El menor de 3,8,5,2?'],
    good: 'El mínimo es el reflejo del máximo.', confuse: 'El menor es 2.',
    steps: ['minimo=3; 2<3 → minimo=2.'],
    remember: 'Mínimo: igual que el máximo, pero con <.'
  },
  {
    type: 'fill', concept: 'La condición de la búsqueda',
    code:
`for i in range(len(a)):
    if a[i] ___ objetivo:   # ¿es el que busco?
        return i`,
    question: 'Escribe el operador que compara si son iguales.',
    accept: ['=='], answer: '==',
    hints: ['Comparar igualdad, no asignar.', 'En Python son dos signos.'],
    good: 'Comparaste con ==.', confuse: 'Buscar es comparar: a[i] == objetivo.',
    steps: ['if a[i] == objetivo: return i'],
    remember: 'Buscar compara con == (un = asignaría).'
  },
  {
    type: 'value', concept: 'Contar cuántos cumplen',
    code:
`a = [3, 8, 5, 9, 2]
c = 0
for x in a:
    if x > 5:
        c += 1`,
    question: '¿Cuánto vale c?',
    accept: ['2'], answer: '2',
    hints: ['Mayores que 5: 8 y 9.', '¿El 5 cuenta? No.'],
    good: 'Contaste con una condición.', confuse: '8 y 9 → 2.',
    steps: ['8>5 y 9>5 → 2.'],
    remember: 'Contar = recorrer + condición + c += 1.'
  },
  {
    type: 'value', concept: 'Posición (índice) del máximo',
    code:
`a = [3, 8, 5, 2]
pos = 0
for i in range(1, len(a)):
    if a[i] > a[pos]:
        pos = i`,
    question: '¿Cuánto vale pos al final?',
    accept: ['1'], answer: '1',
    explica: 'Guardamos la POSICIÓN del mayor, no su valor. Comparamos cada a[i] contra a[pos]. El máximo (8) está en el índice 1.',
    hints: ['Guarda el índice del mayor.', 'El 8 está en la posición 1.'],
    good: 'Distinguiste el valor de la posición.', confuse: 'El 8 está en 1.',
    steps: ['pos=0; a[1]=8 > 3 → pos=1.'],
    remember: 'A veces interesa la posición del máximo, no su valor.'
  },
  {
    type: 'mc', concept: '¿Qué es la búsqueda lineal?',
    code:
`for i in range(len(a)):
    if a[i] == x:
        return i`,
    question: '¿Qué hace la búsqueda lineal?',
    options: [
      'Recorre la lista de inicio a fin comparando uno por uno hasta encontrar el valor.',
      'Divide la lista a la mitad en cada paso.',
      'Solo funciona si la lista está ordenada.',
      'Ordena la lista antes de buscar.'
    ],
    accept: ['a', '1'], answer: 'a',
    hints: ['Mira el bucle: ¿uno por uno o salta?', 'No exige nada de la lista.'],
    good: 'Identificaste la búsqueda lineal.', confuse: 'Lineal = uno por uno, ordenada o no.',
    steps: ['Recorre comparando hasta hallar x.'],
    remember: 'La búsqueda lineal funciona en cualquier lista.'
  },
  {
    type: 'output', concept: 'Intercambiar dos elementos (swap)',
    code:
`a = [1, 2]
a[0], a[1] = a[1], a[0]
print(a[0])`,
    question: '¿Qué imprime?',
    accept: ['2'], answer: '2',
    explica: 'Exclusivo de Python: puedes intercambiar dos valores en UNA línea con a[0], a[1] = a[1], a[0], sin variable temporal. Así a[0] pasa a valer 2.',
    hints: ['Python intercambia los dos lados de un golpe.'],
    good: 'Usaste el intercambio idiomático de Python.', confuse: 'a[0] termina con el 2.',
    steps: ['a[0], a[1] = a[1], a[0] → a = [2, 1]; a[0]=2.'],
    remember: 'En Python: a, b = b, a intercambia sin variable temporal.'
  },
  {
    type: 'fill', concept: 'Completar el intercambio',
    code:
`# intercambiar a[0] y a[1]
a[0], a[1] = a[1], ___`,
    question: 'Escribe lo que falta para completar el intercambio.',
    accept: ['a[0]'], answer: 'a[0]',
    hints: ['a[1] debe recibir el a[0] original.'],
    good: 'Completaste el swap de Python.', confuse: 'a[1] recibe a[0].',
    steps: ['a[0], a[1] = a[1], a[0].'],
    remember: 'El intercambio lista los dos valores en el orden contrario.'
  },
  {
    type: 'output', concept: 'Una pasada de burbuja',
    code:
`a = [3, 1, 2]
for j in range(2):
    if a[j] > a[j + 1]:
        a[j], a[j + 1] = a[j + 1], a[j]
print(a[2])`,
    question: '¿Qué imprime?',
    accept: ['3'], answer: '3',
    explica: 'En una pasada de burbuja comparas pares vecinos y los intercambias si están desordenados. El mayor "burbujea" al final. Tras la pasada, el 3 queda al final.',
    hints: ['Compara a[0]-a[1], luego a[1]-a[2].'],
    good: 'Viste cómo el mayor sube al final.', confuse: '[3,1,2]→[1,3,2]→[1,2,3]; a[2]=3.',
    steps: ['j=0: swap → [1,3,2].', 'j=1: swap → [1,2,3].'],
    remember: 'Una pasada de burbuja lleva el mayor al final.'
  },
  {
    type: 'value', concept: 'Ordenamiento burbuja completo',
    code:
`a = [5, 2, 8, 1]
n = len(a)
for i in range(n - 1):
    for j in range(n - 1 - i):
        if a[j] > a[j + 1]:
            a[j], a[j + 1] = a[j + 1], a[j]`,
    question: '¿Cuánto vale a[0] al final?',
    accept: ['1'], answer: '1',
    explica: 'La burbuja completa repite pasadas hasta ordenar de menor a mayor: [5,2,8,1] → [1,2,5,8]. El primero (a[0]) es el menor, 1.',
    hints: ['Ordenado ascendente, ¿qué queda en a[0]?'],
    good: 'Entendiste la burbuja completa.', confuse: 'Ordenado [1,2,5,8]; a[0]=1.',
    steps: ['[5,2,8,1] → [1,2,5,8]; a[0]=1.'],
    remember: 'Burbuja completa = pasadas repetidas hasta ordenar todo.'
  },
  {
    type: 'output', concept: 'Búsqueda binaria',
    code:
`a = [1, 3, 5, 7, 9]
ini, fin, objetivo, pos = 0, len(a) - 1, 7, -1
while ini <= fin:
    medio = (ini + fin) // 2
    if a[medio] == objetivo:
        pos = medio
        break
    elif a[medio] < objetivo:
        ini = medio + 1
    else:
        fin = medio - 1
print(pos)`,
    question: '¿Qué imprime?',
    accept: ['3'], answer: '3',
    explica: 'La búsqueda binaria mira el elemento de en medio: si es menor, descarta la mitad izquierda; si es mayor, la derecha. Requiere la lista ORDENADA. El 7 está en el índice 3. (Se usa // para que el medio sea entero.)',
    hints: ['medio empieza en 2 (a[2]=5).', '5<7 → descarta la izquierda.'],
    good: 'Seguiste la búsqueda binaria.', confuse: 'medio=2 (5<7)→ini=3; medio=3 (7) → pos=3.',
    steps: ['medio=2: 5<7 → ini=3.', 'medio=3: 7 → pos=3.'],
    remember: 'Binaria: mirar el medio y descartar media lista (requiere orden).'
  },
  {
    type: 'mc', concept: '¿Por qué la binaria es más rápida?',
    code:
`medio = (ini + fin) // 2
if a[medio] < objetivo:
    ini = medio + 1
else:
    fin = medio - 1`,
    question: '¿Por qué la búsqueda binaria es más rápida que la lineal?',
    options: [
      'Descarta la mitad de los elementos en cada paso (pero exige la lista ordenada).',
      'Recorre todos los elementos pero más rápido.',
      'No necesita comparar valores.',
      'Funciona en cualquier lista, ordenada o no.'
    ],
    accept: ['a', '1'], answer: 'a',
    explica: 'Cada paso parte el rango a la mitad, así que con pocos pasos cubre muchos elementos. El precio: la lista debe estar ordenada.',
    hints: ['¿Cuántos elementos elimina cada paso?'],
    good: 'Captaste la ventaja y el requisito.', confuse: 'Descarta media lista por paso; necesita orden.',
    steps: ['Cada paso elimina la mitad.'],
    remember: 'Binaria: rapidísima, pero solo sobre datos ordenados.'
  },
  {
    type: 'fill', concept: 'El punto medio',
    code:
`medio = (ini + fin) ___ 2   # posición de en medio (entera)`,
    question: 'Escribe el operador para obtener el medio como entero.',
    accept: ['//'], answer: '//',
    hints: ['Queremos un índice entero, no decimal.', 'En Python la división entera es //.'],
    good: 'Usaste // para el índice entero.', confuse: 'medio = (ini + fin) // 2.',
    steps: ['(ini + fin) // 2.'],
    remember: 'En Python el medio entero es (ini + fin) // 2 (// no /).'
  },
  {
    type: 'output', concept: 'Ordenar y luego buscar (integrador)',
    code:
`a = [30, 10, 20, 40]
n = len(a)
for i in range(n - 1):
    for j in range(n - 1 - i):
        if a[j] > a[j + 1]:
            a[j], a[j + 1] = a[j + 1], a[j]
pos = -1
for i in range(n):
    if a[i] == 30:
        pos = i
        break
print(pos)`,
    question: '¿Qué imprime?',
    accept: ['2'], answer: '2',
    explica: 'Primero la burbuja ordena [30,10,20,40] en [10,20,30,40]. Luego la búsqueda encuentra el 30 en la posición 2.',
    hints: ['Primero ordena, después busca.', 'Ordenado: [10,20,30,40].'],
    good: '¡Encadenaste ordenar y buscar!', confuse: 'El 30 queda en el índice 2.',
    steps: ['Ordena → [10,20,30,40].', 'Busca 30 → 2.'],
    remember: 'Ordenar primero hace las búsquedas más predecibles.'
  },
  {
    type: 'value', concept: 'Contar intercambios al ordenar',
    code:
`a = [3, 2, 1]
n = len(a)
swaps = 0
for i in range(n - 1):
    for j in range(n - 1 - i):
        if a[j] > a[j + 1]:
            a[j], a[j + 1] = a[j + 1], a[j]
            swaps += 1`,
    question: '¿Cuántos intercambios (swaps) hace?',
    accept: ['3'], answer: '3',
    hints: ['La lista está al revés: peor caso.'],
    good: 'Contaste los intercambios.', confuse: '[3,2,1]→...→[1,2,3]: 3 swaps.',
    steps: ['i=0: 2 swaps; i=1: 1 swap → 3.'],
    remember: 'Una lista invertida causa el máximo de intercambios.'
  },
  {
    type: 'value', concept: 'Pasos de la búsqueda binaria',
    code:
`a = [2, 4, 6, 8, 10]
ini, fin, objetivo, pasos, pos = 0, len(a) - 1, 10, 0, -1
while ini <= fin:
    medio = (ini + fin) // 2
    pasos += 1
    if a[medio] == objetivo:
        pos = medio
        break
    elif a[medio] < objetivo:
        ini = medio + 1
    else:
        fin = medio - 1`,
    question: '¿Cuántos pasos (pasos) tarda en encontrar el 10?',
    accept: ['3'], answer: '3',
    hints: ['Cuenta cuántas veces calcula medio.'],
    good: 'Contaste los pasos de la binaria.', confuse: 'medio 2(6)→3(8)→4(10): 3 pasos.',
    steps: ['6<10→ini=3; 8<10→ini=4; 10 → 3 pasos.'],
    remember: 'La binaria encuentra en muy pocos pasos.'
  },
  {
    type: 'code', concept: 'Escribir la búsqueda lineal',
    code: '# (sin código previo)',
    question: 'Escribe en Python una función buscar(a, x) que devuelva el índice de x en la lista a, o -1 si no está.',
    accept: [], answer:
`def buscar(a, x):
    for i in range(len(a)):
        if a[i] == x:
            return i
    return -1`,
    selfCheck: true,
    hints: ['Recorre con range(len(a)) y compara con ==.', 'return -1 va fuera del for.'],
    good: 'Encapsulaste la búsqueda lineal.', confuse: 'El return -1 va al final (no encontrado).',
    steps: ['for i: if a[i] == x: return i', 'return -1'],
    remember: 'Búsqueda lineal en función: return i al hallar, -1 al final.'
  },
  {
    type: 'code', concept: 'Escribir el ordenamiento burbuja',
    code: '# a es una lista de n = len(a) números; ordénala de menor a mayor',
    question: 'Escribe el doble for de la ordenación burbuja (ascendente) con su intercambio.',
    accept: [], answer:
`n = len(a)
for i in range(n - 1):
    for j in range(n - 1 - i):
        if a[j] > a[j + 1]:
            a[j], a[j + 1] = a[j + 1], a[j]`,
    selfCheck: true,
    hints: ['Dos for anidados; compara a[j] y a[j+1].', 'Intercambia con a[j], a[j+1] = a[j+1], a[j].'],
    good: '¡Cerraste el nivel con un algoritmo completo!', confuse: 'El interno llega hasta n-1-i.',
    steps: ['for i de pasadas.', 'for j compara vecinos.', 'Si a[j] > a[j+1], intercambia.'],
    remember: 'Burbuja = comparar vecinos e intercambiar, pasada tras pasada.'
  },
];
