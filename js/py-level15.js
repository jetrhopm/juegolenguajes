/* =========================================================================
   LA MAZMORRA DEL CÓDIGO · Python · NIVEL 15 — Matrices (listas de listas)
   En Python una matriz es una lista cuyos elementos son listas: [[1,2],[3,4]].
   len(m) = filas, len(m[i]) = columnas.
   ========================================================================= */
CONTENT.python[15] = [
  {
    type: 'output', concept: 'Acceso m[fila][col]',
    code:
`m = [[1, 2], [3, 4]]
print(m[0][0])`,
    question: '¿Qué imprime?',
    accept: ['1'], answer: '1',
    compare: { note: 'Igual idea; en Python es una lista de listas [[...]].', langs: [{ id: 'java', code: `int[][] m;   // Java` }, { id: 'js', code: `let m = [[..]];   // JS` }] },
    hints: ['Fila 0, columna 0.'], good: 'Acceso con dos índices.', confuse: 'm[0][0] = 1.', steps: ['esquina = 1.'],
    remember: 'En Python una matriz es [[fila],[fila]]; se accede con m[fila][col].'
  },
  {
    type: 'output', concept: 'Esquina opuesta',
    code:
`m = [[1, 2], [3, 4]]
print(m[1][1])`,
    question: '¿Qué imprime?',
    accept: ['4'], answer: '4',
    compare: { note: 'Igual que en todos.', langs: [{ id: 'c', code: `// C: 4` }, { id: 'js', code: `// JS: 4` }] },
    hints: ['Fila 1, col 1.'], good: 'Ubicaste por fila/col.', confuse: 'm[1][1] = 4.', steps: ['fila1 col1 = 4.'],
    remember: 'm[1][1] es la segunda fila, segunda columna.'
  },
  {
    type: 'output', concept: 'Fila 0, columna 1',
    code:
`m = [[1, 2], [3, 4]]
print(m[0][1])`,
    question: '¿Qué imprime?',
    accept: ['2'], answer: '2',
    compare: { note: 'Igual que en todos.', langs: [{ id: 'c', code: `// C: 2` }, { id: 'js', code: `// JS: 2` }] },
    hints: ['Fila 0, col 1.'], good: 'Distinguiste fila de columna.', confuse: 'm[0][1] = 2.', steps: ['fila0 col1 = 2.'],
    remember: 'Primer índice = fila; segundo = columna.'
  },
  {
    type: 'output', concept: 'Fila 1, columna 0',
    code:
`m = [[1, 2], [3, 4]]
print(m[1][0])`,
    question: '¿Qué imprime?',
    accept: ['3'], answer: '3',
    compare: { note: 'Igual que en todos.', langs: [{ id: 'c', code: `// C: 3` }, { id: 'js', code: `// JS: 3` }] },
    hints: ['Fila 1, col 0.'], good: 'No confundiste el orden.', confuse: 'm[1][0] = 3.', steps: ['fila1 col0 = 3.'],
    remember: 'm[1][0] ≠ m[0][1].'
  },
  {
    type: 'mc', concept: 'Dimensiones de una matriz',
    code:
`m = [[1, 2, 3], [4, 5, 6]]`,
    question: '¿Qué dimensiones tiene?',
    options: ['2 filas y 3 columnas (6 elementos).', '3 filas y 2 columnas.', '6 filas.', 'Una lista de 5.'],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'len(m) = filas (2), len(m[0]) = columnas (3).', langs: [{ id: 'c', code: `int m[2][3];   // C` }, { id: 'java', code: `int[2][3]   // Java` }] },
    hints: ['¿Cuántas listas hay y de qué tamaño?'], good: 'Interpretaste las dimensiones.', confuse: '2 filas × 3 columnas.', steps: ['2 filas, 3 columnas → 6.'],
    remember: 'len(m) = filas; len(m[i]) = columnas.'
  },
  {
    type: 'output', concept: 'Modificar un elemento',
    code:
`m = [[1, 2], [3, 4]]
m[0][0] = 9
print(m[0][0])`,
    question: '¿Qué imprime?',
    accept: ['9'], answer: '9',
    compare: { note: 'Igual que en todos.', langs: [{ id: 'c', code: `// C: 9` }, { id: 'js', code: `// JS: 9` }] },
    hints: ['Reasigna [0][0].'], good: 'Escribiste en una casilla.', confuse: 'm[0][0] = 9.', steps: ['1 → 9.'],
    remember: 'Se escribe igual: m[i][j] = valor.'
  },
  {
    type: 'output', concept: 'Sumar una fila',
    code:
`m = [[1, 2], [3, 4]]
print(m[0][0] + m[0][1])`,
    question: '¿Qué imprime?',
    accept: ['3'], answer: '3',
    compare: { note: 'Igual que en todos.', langs: [{ id: 'c', code: `// C: 3` }, { id: 'js', code: `// JS: 3` }] },
    hints: ['Fila 0: 1+2.'], good: 'Sumaste una fila.', confuse: '1+2 = 3.', steps: ['m[0][0]+m[0][1] = 3.'],
    remember: 'Fila: fijas el primer índice, varías el segundo.'
  },
  {
    type: 'output', concept: 'Sumar una columna',
    code:
`m = [[1, 2], [3, 4]]
print(m[0][0] + m[1][0])`,
    question: '¿Qué imprime?',
    accept: ['4'], answer: '4',
    compare: { note: 'Igual que en todos.', langs: [{ id: 'c', code: `// C: 4` }, { id: 'js', code: `// JS: 4` }] },
    hints: ['Columna 0: 1+3.'], good: 'Sumaste una columna.', confuse: '1+3 = 4.', steps: ['m[0][0]+m[1][0] = 4.'],
    remember: 'Columna: fijas el segundo índice, varías el primero.'
  },
  {
    type: 'output', concept: 'Sumar toda la matriz (doble for)',
    code:
`m = [[1, 2], [3, 4]]
s = 0
for i in range(len(m)):
    for j in range(len(m[i])):
        s += m[i][j]
print(s)`,
    question: '¿Qué imprime?',
    accept: ['10'], answer: '10',
    compare: { note: 'Con len(m) (filas) y len(m[i]) (columnas).', langs: [{ id: 'c', code: `for(i)for(j) s+=m[i][j];   // C` }, { id: 'js', code: `// JS: m.length / m[i].length` }] },
    hints: ['1+2+3+4.'], good: 'Recorriste con ciclos anidados.', confuse: '10.', steps: ['1+2+3+4 = 10.'],
    remember: 'En Python: len(m) filas, len(m[i]) columnas.'
  },
  {
    type: 'value', concept: 'Cantidad de elementos',
    code:
`m = [[1, 2, 3], [4, 5, 6]]`,
    question: '¿Cuántos elementos tiene en total?',
    accept: ['6'], answer: '6',
    compare: { note: 'Filas × columnas: 2 × 3 = 6.', langs: [{ id: 'c', code: `// C: 6` }, { id: 'js', code: `// JS: 6` }] },
    hints: ['2 × 3.'], good: 'Total de casillas.', confuse: '6.', steps: ['2·3 = 6.'],
    remember: 'Total = filas × columnas.'
  },
  {
    type: 'output', concept: 'Suma de la diagonal',
    code:
`m = [[1,2,3],[4,5,6],[7,8,9]]
print(m[0][0] + m[1][1] + m[2][2])`,
    question: '¿Qué imprime?',
    accept: ['15'], answer: '15',
    compare: { note: 'Igual que en todos.', langs: [{ id: 'c', code: `// C: 15` }, { id: 'js', code: `// JS: 15` }] },
    hints: ['1+5+9.'], good: 'Diagonal principal.', confuse: '15.', steps: ['1+5+9 = 15.'],
    remember: 'Diagonal: m[i][i].'
  },
  {
    type: 'output', concept: 'Sumar una fila con for',
    code:
`m = [[1,2,3],[4,5,6]]
s = 0
for j in range(len(m[1])):
    s += m[1][j]
print(s)`,
    question: '¿Qué imprime?',
    accept: ['15'], answer: '15',
    compare: { note: 'Igual que en todos.', langs: [{ id: 'c', code: `// C: 15` }, { id: 'js', code: `// JS: 15` }] },
    hints: ['Fila 1: 4+5+6.'], good: 'Recorriste una fila.', confuse: '15.', steps: ['4+5+6 = 15.'],
    remember: 'Para sumar la fila i: fija i, recorre j.'
  },
  {
    type: 'output', concept: 'Contar pares en la matriz',
    code:
`m = [[2, 5], [4, 7]]
c = 0
for i in range(len(m)):
    for j in range(len(m[i])):
        if m[i][j] % 2 == 0:
            c += 1
print(c)`,
    question: '¿Qué imprime?',
    accept: ['2'], answer: '2',
    compare: { note: 'Igual que en todos.', langs: [{ id: 'c', code: `// C: 2` }, { id: 'js', code: `// JS: 2` }] },
    hints: ['2 y 4.'], good: 'Doble recorrido + condición.', confuse: '2 pares.', steps: ['2,4 → 2.'],
    remember: 'Doble for + if cuenta casillas que cumplen.'
  },
  {
    type: 'fill', concept: 'Completar el límite de columnas',
    code:
`m = [[1,2,3],[4,5,6]]
for i in range(len(m)):
    for j in range(___):   # columnas de la fila i
        pass`,
    question: 'Escribe lo que va dentro de range( ) para las columnas.',
    accept: ['len(m[i])', 'len (m[i])'], answer: 'len(m[i])',
    compare: { note: 'En Python: len(m[i]) da el número de columnas de la fila i.', langs: [{ id: 'js', code: `m[i].length   // JS` }, { id: 'java', code: `m[i].length   // Java` }] },
    hints: ['Columnas de la fila i: len(m[i]).'], good: 'Límite correcto.', confuse: 'range(len(m[i])).', steps: ['len(m[i]) columnas.'],
    remember: 'Las columnas de la fila i son len(m[i]).'
  },
  {
    type: 'mc', concept: 'Índice de matriz fuera de rango',
    code:
`m = [[1,2],[3,4]]
print(m[2][0])   # <-- bug`,
    question: '¿Qué ocurre en Python?',
    options: ['m[2] no existe → IndexError (solo hay filas 0 y 1).', 'Imprime undefined.', 'Imprime 1.', 'Funciona.'],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Python lanza IndexError (como Java). JS daría undefined; C, basura.',
      langs: [{ id: 'js', code: `// JS: error (undefined[0])` }, { id: 'java', code: `// Java: excepción` }] },
    hints: ['¿Cuántas filas hay?'], good: 'Detectaste el fuera de rango.', confuse: 'm[2] no existe.', steps: ['m[2] → IndexError.'],
    remember: 'Salirse del rango en Python lanza IndexError.'
  },
  {
    type: 'output', concept: 'Máximo de la matriz',
    code:
`m = [[3, 8], [5, 2]]
maximo = m[0][0]
for i in range(len(m)):
    for j in range(len(m[i])):
        if m[i][j] > maximo:
            maximo = m[i][j]
print(maximo)`,
    question: '¿Qué imprime?',
    accept: ['8'], answer: '8',
    compare: { note: 'Patrón del máximo, igual que en todos.', langs: [{ id: 'c', code: `// C: 8` }, { id: 'js', code: `// JS: 8` }] },
    hints: ['El mayor.'], good: 'Máximo en 2D.', confuse: 'maximo = 8.', steps: ['mayor de 3,8,5,2 = 8.'],
    remember: 'El máximo funciona igual en 2D (doble for).'
  },
  {
    type: 'output', concept: 'Sumar una columna con for',
    code:
`m = [[1,2],[3,4],[5,6]]
s = 0
for i in range(len(m)):
    s += m[i][0]
print(s)`,
    question: '¿Qué imprime?',
    accept: ['9'], answer: '9',
    compare: { note: 'Igual que en todos.', langs: [{ id: 'c', code: `// C: 9` }, { id: 'js', code: `// JS: 9` }] },
    hints: ['Columna 0: 1+3+5.'], good: 'Recorriste una columna.', confuse: '9.', steps: ['1+3+5 = 9.'],
    remember: 'Para la columna j: fija j, recorre i.'
  },
  {
    type: 'output', concept: 'Contar casillas que cumplen',
    code:
`m = [[10, 3], [8, 15]]
c = 0
for i in range(len(m)):
    for j in range(len(m[i])):
        if m[i][j] >= 8:
            c += 1
print(c)`,
    question: '¿Qué imprime?',
    accept: ['3'], answer: '3',
    compare: { note: 'Igual que en todos.', langs: [{ id: 'c', code: `// C: 3` }, { id: 'js', code: `// JS: 3` }] },
    hints: ['10,8,15.'], good: 'Conteo por umbral en 2D.', confuse: '3.', steps: ['10,8,15 cumplen.'],
    remember: 'Doble recorrido + umbral cuenta casillas.'
  },
  {
    type: 'code', concept: 'Escribir el recorrido de una matriz',
    code:
`m = [[1,2],[3,4]]
s = 0
# Suma TODOS los elementos en s:`,
    question: 'Escribe los dos for que suman todos los elementos (usa len(m) y len(m[i])).',
    accept: [], answer:
`for i in range(len(m)):
    for j in range(len(m[i])):
        s += m[i][j]`,
    selfCheck: true,
    compare: { note: 'Con len(m) / len(m[i]).', langs: [{ id: 'c', code: `// C: for(i)for(j)` }, { id: 'js', code: `// JS: m.length / m[i].length` }] },
    hints: ['for de filas y, dentro, de columnas.'], good: 'Doble recorrido estándar.', confuse: 'len(m) y len(m[i]).', steps: ['for i, for j, s += m[i][j].'],
    remember: 'Recorrer matriz = dos for (filas y columnas).'
  },
  {
    type: 'output', concept: 'Mini reto de juego (contar enemigos)',
    code:
`tablero = [[0,1,0],[1,0,1]]   # 1 = enemigo
enemigos = 0
for i in range(len(tablero)):
    for j in range(len(tablero[i])):
        if tablero[i][j] == 1:
            enemigos += 1
print(enemigos)`,
    question: '¿Cuántos enemigos hay?',
    accept: ['3'], answer: '3',
    compare: { note: 'Mismo tablero que en todos.', langs: [{ id: 'c', code: `// C: 3` }, { id: 'js', code: `// JS: 3` }] },
    hints: ['Cuenta los 1.'], good: 'Tablero con matriz.', confuse: '3 enemigos.', steps: ['1 en (0,1),(1,0),(1,2) → 3.'],
    remember: 'Una matriz modela un tablero; recorrerla cuenta lo que hay.'
  },
];
