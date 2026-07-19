/* =========================================================================
   LA MAZMORRA DEL CÓDIGO · Python · NIVEL 5 — Listas
   En Python los arreglos se llaman listas: [1, 2, 3]. Exclusivo de Python:
   len(lista) es una FUNCIÓN (no .length), existe el índice negativo lista[-1]
   (último), el operador "in" para buscar, y salirse del rango lanza IndexError.
   ========================================================================= */
CONTENT.python[5] = [
  {
    type: 'output', concept: 'Acceso por índice (empieza en 0)',
    code:
`a = [10, 20, 30]
print(a[0])`,
    question: '¿Qué imprime?',
    accept: ['10'], answer: '10',
    compare: { note: 'Igual idea; en Python la lista se escribe con [] (sin tipo).',
      langs: [{ id: 'java', code: `int[] a = {10,20,30}; a[0];` }, { id: 'js', code: `let a = [10,20,30]; a[0];` }] },
    hints: ['a[0] es el primero.'], good: 'El índice 0 es el primero.', confuse: '10.', steps: ['a[0] = 10.'],
    remember: 'En Python una lista se escribe con [] y se accede con a[i].'
  },
  {
    type: 'output', concept: 'Último por índice',
    code:
`a = [10, 20, 30]
print(a[2])`,
    question: '¿Qué imprime?',
    accept: ['30'], answer: '30',
    compare: { note: 'Igual que en los otros.', langs: [{ id: 'c', code: `// C: 30` }, { id: 'js', code: `// JS: 30` }] },
    hints: ['Índices 0,1,2.'], good: 'Último por índice.', confuse: '30.', steps: ['a[2] = 30.'],
    remember: 'En una lista de n, el último índice es n-1.'
  },
  {
    type: 'value', concept: 'Longitud vs último índice',
    code:
`a = [5, 6, 7, 8]`,
    question: '¿Cuál es el índice del ÚLTIMO elemento?',
    accept: ['3'], answer: '3',
    compare: { note: '4 elementos → índices 0..3. La cantidad se obtiene con len(a).', langs: [{ id: 'java', code: `a.length = 4` }, { id: 'js', code: `a.length = 4` }] },
    hints: ['4 elementos, desde 0.'], good: 'Cantidad vs índice final.', confuse: 'Último índice 3.', steps: ['Índices 0..3.'],
    remember: 'Longitud n → índices 0..n-1.'
  },
  {
    type: 'output', concept: 'Sumar todos (con len())',
    code:
`a = [1, 2, 3]
s = 0
for i in range(len(a)):
    s += a[i]
print(s)`,
    question: '¿Qué imprime?',
    accept: ['6'], answer: '6',
    compare: { note: 'Exclusivo de Python: la longitud se pide con la FUNCIÓN len(a). En Java es a.length(), en JS a.length.',
      langs: [{ id: 'java', code: `a.length   // Java` }, { id: 'js', code: `a.length   // JS` }] },
    explica: 'En Python, para saber cuántos elementos tiene una lista se usa len(a) (una función). range(len(a)) genera los índices 0, 1, 2. Sumamos a[i]: 1+2+3 = 6.',
    hints: ['1+2+3.'], good: 'Recorriste con len().', confuse: '6.', steps: ['s = 1,3,6.'],
    remember: 'En Python la longitud es len(a) (función, no .length).'
  },
  {
    type: 'output', concept: 'Modificar un elemento',
    code:
`a = [1, 2, 3]
a[1] = 9
print(a[1])`,
    question: '¿Qué imprime?',
    accept: ['9'], answer: '9',
    compare: { note: 'Igual que en los otros.', langs: [{ id: 'c', code: `// C: 9` }, { id: 'js', code: `// JS: 9` }] },
    hints: ['Cambia el índice 1.'], good: 'Asignaste una posición.', confuse: '9.', steps: ['a[1] = 9.'],
    remember: 'Puedes escribir: a[i] = valor.'
  },
  {
    type: 'output', concept: 'Contar elementos con len()',
    code:
`a = [4, 8, 15, 16, 23, 42]
print(len(a))`,
    question: '¿Qué imprime?',
    accept: ['6'], answer: '6',
    compare: { note: 'len(a) cuenta los elementos.', langs: [{ id: 'java', code: `a.length   // Java` }, { id: 'js', code: `a.length   // JS` }] },
    hints: ['Cuéntalos.'], good: 'Usaste len().', confuse: '6.', steps: ['6 elementos.'],
    remember: 'len(a) da la cantidad de elementos.'
  },
  {
    type: 'output', concept: 'Suma con elementos iguales',
    code:
`a = [5, 5, 5, 5]
s = 0
for i in range(len(a)):
    s += a[i]
print(s)`,
    question: '¿Qué imprime?',
    accept: ['20'], answer: '20',
    compare: { note: 'Igual que en los otros.', langs: [{ id: 'c', code: `// C: 20` }, { id: 'js', code: `// JS: 20` }] },
    hints: ['Cuatro 5.'], good: 'Recorrido y suma.', confuse: '20.', steps: ['5·4 = 20.'],
    remember: 'Recorrer y acumular funciona con cualquier valor.'
  },
  {
    type: 'output', concept: 'Encontrar el máximo',
    code:
`a = [3, 9, 2, 7]
maximo = a[0]
for i in range(1, len(a)):
    if a[i] > maximo:
        maximo = a[i]
print(maximo)`,
    question: '¿Qué imprime?',
    accept: ['9'], answer: '9',
    compare: { note: 'Patrón del máximo. (Python también tiene max(a) listo.)', langs: [{ id: 'c', code: `// C: 9` }, { id: 'js', code: `// JS: 9` }] },
    hints: ['maximo guarda el mayor.'], good: 'Patrón del máximo.', confuse: '9.', steps: ['maximo → 9.'],
    remember: 'Máximo: empieza con el primero y actualiza si ves algo mayor.'
  },
  {
    type: 'output', concept: 'Encontrar el mínimo',
    code:
`a = [3, 9, 2, 7]
minimo = a[0]
for i in range(1, len(a)):
    if a[i] < minimo:
        minimo = a[i]
print(minimo)`,
    question: '¿Qué imprime?',
    accept: ['2'], answer: '2',
    compare: { note: 'Patrón del mínimo. (Python también tiene min(a).)', langs: [{ id: 'c', code: `// C: 2` }, { id: 'js', code: `// JS: 2` }] },
    hints: ['minimo guarda el menor.'], good: 'Patrón del mínimo.', confuse: '2.', steps: ['minimo → 2.'],
    remember: 'Mínimo: empieza con el primero y actualiza si ves algo menor.'
  },
  {
    type: 'output', concept: 'Contar pares en la lista',
    code:
`a = [1, 2, 3, 4, 5, 6]
c = 0
for i in range(len(a)):
    if a[i] % 2 == 0:
        c += 1
print(c)`,
    question: '¿Qué imprime?',
    accept: ['3'], answer: '3',
    compare: { note: 'Igual que en los otros.', langs: [{ id: 'c', code: `// C: 3` }, { id: 'js', code: `// JS: 3` }] },
    hints: ['2,4,6.'], good: 'Recorrido + condición.', confuse: '3.', steps: ['Pares: 2,4,6.'],
    remember: 'Recorrer + if = contar los que cumplen.'
  },
  {
    type: 'output', concept: 'Buscar con "in" (exclusivo de Python)',
    code:
`a = [4, 8, 15]
print(15 in a)`,
    question: '¿Qué imprime? (True / False)',
    accept: ['true', 'True'], answer: 'True',
    compare: { note: 'Exclusivo de Python: "valor in lista" dice si el valor está en la lista, sin escribir un bucle. (JS usa lista.includes(); C/Java recorren con un for.)',
      langs: [{ id: 'js', code: `a.includes(15)   // JS` }, { id: 'java', code: `// Java: con un for` }] },
    explica: 'En Python basta escribir "15 in a" para saber si el 15 está en la lista. Devuelve True (sí) o False (no). Como el 15 está, da True.',
    hints: ['¿Está el 15?'], good: 'Usaste "in", un atajo de Python.', confuse: '15 está → True.', steps: ['15 in a → True.'],
    remember: 'En Python: valor in lista busca por ti (True/False).'
  },
  {
    type: 'output', concept: 'Suma de posiciones pares (índices 0,2,...)',
    code:
`a = [10, 20, 30, 40]
s = 0
for i in range(0, len(a), 2):
    s += a[i]
print(s)`,
    question: '¿Qué imprime?',
    accept: ['40'], answer: '40',
    compare: { note: 'range con paso 2 visita los índices 0 y 2.', langs: [{ id: 'c', code: `// C: a[0]+a[2] = 40` }, { id: 'js', code: `// JS: 40` }] },
    hints: ['Índices 0 y 2.'], good: 'Recorriste ciertas posiciones.', confuse: '10+30 = 40.', steps: ['i=0,2.'],
    remember: 'range(0, len(a), 2) visita índices de 2 en 2.'
  },
  {
    type: 'output', concept: 'Posición (índice) de un valor',
    code:
`a = [7, 3, 9, 1]
pos = -1
for i in range(len(a)):
    if a[i] == 9:
        pos = i
print(pos)`,
    question: '¿Qué imprime?',
    accept: ['2'], answer: '2',
    compare: { note: 'Guardas el índice, no el valor. (Python también tiene a.index(9).)', langs: [{ id: 'c', code: `// C: pos = 2` }, { id: 'js', code: `// JS: 2` }] },
    hints: ['¿Dónde está el 9?'], good: 'Recuperaste el índice.', confuse: 'El 9 está en 2.', steps: ['pos = 2.'],
    remember: 'Para una posición, guarda i (no a[i]).'
  },
  {
    type: 'fill', concept: 'Completar el recorrido',
    code:
`a = [1, 2, 3, 4, 5]
for i in range(___):   # recorrer todos
    print(a[i])`,
    question: 'Escribe lo que va dentro de range( ) para recorrer toda la lista.',
    accept: ['len(a)', 'len (a)', '5'], answer: 'len(a)',
    compare: { note: 'En Python: range(len(a)) da los índices 0..len(a)-1.', langs: [{ id: 'js', code: `i < a.length   // JS` }, { id: 'java', code: `i < a.length   // Java` }] },
    hints: ['¿Cómo se obtiene la cantidad de elementos?'], good: 'Usaste len(a) para recorrer.', confuse: 'range(len(a)).', steps: ['range(len(a)) → 0..4.'],
    remember: 'Recorrer una lista: for i in range(len(a)).'
  },
  {
    type: 'mc', concept: 'Salirse del rango (IndexError)',
    code:
`a = [1, 2, 3]
print(a[3])   # <-- fuera de rango`,
    question: '¿Qué ocurre en Python?',
    options: [
      'Lanza un error (IndexError: list index out of range): la posición 3 no existe.',
      'Imprime undefined.', 'Imprime 0.', 'Funciona.'
    ],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Python AVISA con IndexError (como Java con su excepción). JS devolvería undefined; C leería basura.',
      langs: [{ id: 'js', code: `a[3]   // JS: undefined` }, { id: 'java', code: `a[3]   // Java: excepción` }] },
    hints: ['¿Existe la posición 3?'], good: 'Conociste el IndexError.', confuse: 'Python avisa con error.', steps: ['a[3] no existe → IndexError.'],
    remember: 'Salirse del rango en Python lanza IndexError (Java: excepción; JS: undefined).'
  },
  {
    type: 'output', concept: 'Promedio (con // para entero)',
    code:
`a = [2, 4, 6, 8]
s = 0
for i in range(len(a)):
    s += a[i]
print(s // len(a))`,
    question: '¿Qué imprime?',
    accept: ['5'], answer: '5',
    compare: { note: 'Ojo: en Python s / len(a) daría 5.0 (decimal). Con // da 5 (entero).',
      langs: [{ id: 'c', code: `s / 4   // C: 5` }, { id: 'js', code: `s / 4   // JS: 5` }] },
    explica: 'La suma es 20 y hay 4 elementos. Con / daría 5.0 (decimal); usamos // para obtener 5 sin decimales.',
    hints: ['20 // 4.'], good: 'Usaste // para el promedio entero.', confuse: '20 // 4 = 5.', steps: ['20 // 4 = 5.'],
    remember: 'En Python usa // si quieres el promedio entero (/ daría decimales).'
  },
  {
    type: 'output', concept: 'Contar mayores que un valor',
    code:
`a = [5, 12, 7, 20, 3]
c = 0
for i in range(len(a)):
    if a[i] > 10:
        c += 1
print(c)`,
    question: '¿Qué imprime?',
    accept: ['2'], answer: '2',
    compare: { note: 'Igual que en los otros.', langs: [{ id: 'c', code: `// C: 2` }, { id: 'js', code: `// JS: 2` }] },
    hints: ['12 y 20.'], good: 'Contaste por umbral.', confuse: '2.', steps: ['12,20.'],
    remember: 'Recorrer + umbral = conteo condicional.'
  },
  {
    type: 'output', concept: 'Índice negativo (último elemento)',
    code:
`a = [10, 20, 30]
print(a[-1])`,
    question: '¿Qué imprime?',
    accept: ['30'], answer: '30',
    compare: { note: 'Exclusivo de Python: el índice -1 es el ÚLTIMO elemento, -2 el penúltimo, etc. En C/Java/JS eso daría error o undefined.',
      langs: [{ id: 'js', code: `a[a.length-1]   // JS: el último` }, { id: 'c', code: `// C: a[2]` }] },
    explica: 'En Python puedes contar desde el final con índices negativos: a[-1] es el último, a[-2] el penúltimo. Aquí a[-1] es 30.',
    hints: ['-1 es el último.'], good: 'Conociste el índice negativo de Python.', confuse: 'a[-1] = 30 (el último).', steps: ['a[-1] = 30.'],
    remember: 'En Python, a[-1] es el último elemento (los negativos cuentan desde el final).'
  },
  {
    type: 'code', concept: 'Escribir un recorrido',
    code:
`a = [7, 8, 9]
# Recorre la lista e imprime cada elemento:`,
    question: 'Escribe en Python el for que imprime cada elemento de a (usa range y len).',
    accept: [], answer:
`for i in range(len(a)):
    print(a[i])`,
    selfCheck: true,
    compare: { note: 'Con range(len(a)); o más simple, for x in a.', langs: [{ id: 'c', code: `for (i=0;i<3;i++) printf("%d", a[i]);   // C` }, { id: 'js', code: `// JS: i < a.length` }] },
    hints: ['range(len(a)) y print(a[i]).'], good: 'Recorrido estándar.', confuse: 'O también: for x in a: print(x).', steps: ['for i in range(len(a)):', '    print(a[i])'],
    remember: 'Recorrer en Python: for i in range(len(a)) — o directo for x in a.'
  },
  {
    type: 'output', concept: 'Mini reto de juego (inventario)',
    code:
`inventario = [2, 0, 5, 1]
total = 0
for i in range(len(inventario)):
    total += inventario[i]
print(total)`,
    question: '¿Cuántos objetos hay en total?',
    accept: ['8'], answer: '8',
    compare: { note: 'Mismo inventario. (Python también tiene sum(inventario).)', langs: [{ id: 'c', code: `// C: 8` }, { id: 'js', code: `// JS: 8` }] },
    hints: ['2+0+5+1.'], good: 'Inventario como lista.', confuse: '8.', steps: ['Suma 8.'],
    remember: 'Recorrer una lista da totales y conteos.'
  },
];
