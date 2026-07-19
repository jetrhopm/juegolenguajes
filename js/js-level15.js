/* =========================================================================
   LA MAZMORRA DEL CÓDIGO · JavaScript · NIVEL 15 — Matrices (arreglos de arreglos)
   En JS una matriz es un arreglo cuyos elementos son arreglos: [[1,2],[3,4]].
   m.length = filas, m[i].length = columnas. Como en Java.
   ========================================================================= */
CONTENT.js[15] = [
  {
    type: 'output', concept: 'Acceso m[fila][col]',
    code:
`let m = [[1, 2], [3, 4]];
console.log(m[0][0]);`,
    question: '¿Qué imprime?',
    accept: ['1'], answer: '1',
    compare: { note: 'Igual que en C/Java; en JS la matriz es un arreglo de arreglos [[...]].', langs: [{ id: 'c', code: `int m[2][2];   // C` }, { id: 'java', code: `int[][] m;   // Java` }] },
    hints: ['Fila 0, columna 0.'], good: 'Acceso con dos índices.', confuse: 'm[0][0] = 1.', steps: ['esquina = 1.'],
    remember: 'En JS una matriz es [[fila],[fila]]; se accede con m[fila][col].'
  },
  {
    type: 'output', concept: 'Esquina opuesta',
    code:
`let m = [[1, 2], [3, 4]];
console.log(m[1][1]);`,
    question: '¿Qué imprime?',
    accept: ['4'], answer: '4',
    compare: { note: 'Igual que en C y Java.', langs: [{ id: 'c', code: `// C: 4` }, { id: 'java', code: `// Java: 4` }] },
    hints: ['Fila 1, col 1.'], good: 'Ubicaste por fila/col.', confuse: 'm[1][1] = 4.', steps: ['fila1 col1 = 4.'],
    remember: 'm[1][1] es la segunda fila, segunda columna.'
  },
  {
    type: 'output', concept: 'Fila 0, columna 1',
    code:
`let m = [[1, 2], [3, 4]];
console.log(m[0][1]);`,
    question: '¿Qué imprime?',
    accept: ['2'], answer: '2',
    compare: { note: 'Igual que en C y Java.', langs: [{ id: 'c', code: `// C: 2` }, { id: 'java', code: `// Java: 2` }] },
    hints: ['Fila 0, col 1.'], good: 'Distinguiste fila de columna.', confuse: 'm[0][1] = 2.', steps: ['fila0 col1 = 2.'],
    remember: 'Primer índice = fila; segundo = columna.'
  },
  {
    type: 'output', concept: 'Fila 1, columna 0',
    code:
`let m = [[1, 2], [3, 4]];
console.log(m[1][0]);`,
    question: '¿Qué imprime?',
    accept: ['3'], answer: '3',
    compare: { note: 'Igual que en C y Java.', langs: [{ id: 'c', code: `// C: 3` }, { id: 'java', code: `// Java: 3` }] },
    hints: ['Fila 1, col 0.'], good: 'No confundiste el orden.', confuse: 'm[1][0] = 3.', steps: ['fila1 col0 = 3.'],
    remember: 'm[1][0] ≠ m[0][1].'
  },
  {
    type: 'mc', concept: 'Dimensiones de una matriz',
    code:
`let m = [[1, 2, 3], [4, 5, 6]];`,
    question: '¿Qué dimensiones tiene?',
    options: ['2 filas y 3 columnas (6 elementos).', '3 filas y 2 columnas.', '6 filas.', 'Un arreglo de 5.'],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'm.length = filas (2), m[0].length = columnas (3).', langs: [{ id: 'c', code: `int m[2][3];   // C` }, { id: 'java', code: `int[2][3]   // Java` }] },
    hints: ['¿Cuántos arreglos hay y de qué tamaño?'], good: 'Interpretaste las dimensiones.', confuse: '2 filas × 3 columnas.', steps: ['2 filas, 3 columnas → 6.'],
    remember: 'm.length = filas; m[i].length = columnas.'
  },
  {
    type: 'output', concept: 'Modificar un elemento',
    code:
`let m = [[1, 2], [3, 4]];
m[0][0] = 9;
console.log(m[0][0]);`,
    question: '¿Qué imprime?',
    accept: ['9'], answer: '9',
    compare: { note: 'Igual que en C y Java.', langs: [{ id: 'c', code: `// C: 9` }, { id: 'java', code: `// Java: 9` }] },
    hints: ['Reasigna [0][0].'], good: 'Escribiste en una casilla.', confuse: 'm[0][0] = 9.', steps: ['1 → 9.'],
    remember: 'Se escribe igual: m[i][j] = valor.'
  },
  {
    type: 'output', concept: 'Sumar una fila',
    code:
`let m = [[1, 2], [3, 4]];
console.log(m[0][0] + m[0][1]);`,
    question: '¿Qué imprime?',
    accept: ['3'], answer: '3',
    compare: { note: 'Igual que en C y Java.', langs: [{ id: 'c', code: `// C: 3` }, { id: 'java', code: `// Java: 3` }] },
    hints: ['Fila 0: 1+2.'], good: 'Sumaste una fila.', confuse: '1+2 = 3.', steps: ['m[0][0]+m[0][1] = 3.'],
    remember: 'Fila: fijas el primer índice, varías el segundo.'
  },
  {
    type: 'output', concept: 'Sumar una columna',
    code:
`let m = [[1, 2], [3, 4]];
console.log(m[0][0] + m[1][0]);`,
    question: '¿Qué imprime?',
    accept: ['4'], answer: '4',
    compare: { note: 'Igual que en C y Java.', langs: [{ id: 'c', code: `// C: 4` }, { id: 'java', code: `// Java: 4` }] },
    hints: ['Columna 0: 1+3.'], good: 'Sumaste una columna.', confuse: '1+3 = 4.', steps: ['m[0][0]+m[1][0] = 4.'],
    remember: 'Columna: fijas el segundo índice, varías el primero.'
  },
  {
    type: 'output', concept: 'Sumar toda la matriz (doble for)',
    code:
`let m = [[1, 2], [3, 4]];
let s = 0;
for (let i = 0; i < m.length; i++) {
    for (let j = 0; j < m[i].length; j++) {
        s += m[i][j];
    }
}
console.log(s);`,
    question: '¿Qué imprime?',
    accept: ['10'], answer: '10',
    compare: { note: 'Igual que en Java; con m.length (filas) y m[i].length (columnas).', langs: [{ id: 'c', code: `for(i)for(j) s+=m[i][j];   // C` }, { id: 'java', code: `// Java: m.length / m[i].length` }] },
    hints: ['1+2+3+4.'], good: 'Recorriste con ciclos anidados.', confuse: '10.', steps: ['1+2+3+4 = 10.'],
    remember: 'm.length filas, m[i].length columnas.'
  },
  {
    type: 'value', concept: 'Cantidad de elementos',
    code:
`let m = [[1, 2, 3], [4, 5, 6]];`,
    question: '¿Cuántos elementos tiene en total?',
    accept: ['6'], answer: '6',
    compare: { note: 'Filas × columnas: 2 × 3 = 6.', langs: [{ id: 'c', code: `// C: 6` }, { id: 'java', code: `// Java: 6` }] },
    hints: ['2 × 3.'], good: 'Total de casillas.', confuse: '6.', steps: ['2·3 = 6.'],
    remember: 'Total = filas × columnas.'
  },
  {
    type: 'output', concept: 'Suma de la diagonal',
    code:
`let m = [[1,2,3],[4,5,6],[7,8,9]];
console.log(m[0][0] + m[1][1] + m[2][2]);`,
    question: '¿Qué imprime?',
    accept: ['15'], answer: '15',
    compare: { note: 'Igual que en C y Java.', langs: [{ id: 'c', code: `// C: 15` }, { id: 'java', code: `// Java: 15` }] },
    hints: ['1+5+9.'], good: 'Diagonal principal.', confuse: '15.', steps: ['1+5+9 = 15.'],
    remember: 'Diagonal: m[i][i].'
  },
  {
    type: 'output', concept: 'Sumar una fila con for',
    code:
`let m = [[1,2,3],[4,5,6]];
let s = 0;
for (let j = 0; j < m[1].length; j++) {
    s += m[1][j];
}
console.log(s);`,
    question: '¿Qué imprime?',
    accept: ['15'], answer: '15',
    compare: { note: 'Igual que en C y Java.', langs: [{ id: 'c', code: `// C: 15` }, { id: 'java', code: `// Java: 15` }] },
    hints: ['Fila 1: 4+5+6.'], good: 'Recorriste una fila.', confuse: '15.', steps: ['4+5+6 = 15.'],
    remember: 'Para sumar la fila i: fija i, recorre j.'
  },
  {
    type: 'output', concept: 'Contar pares en la matriz',
    code:
`let m = [[2, 5], [4, 7]];
let c = 0;
for (let i = 0; i < m.length; i++) {
    for (let j = 0; j < m[i].length; j++) {
        if (m[i][j] % 2 === 0) c++;
    }
}
console.log(c);`,
    question: '¿Qué imprime?',
    accept: ['2'], answer: '2',
    compare: { note: 'Igual que en C y Java.', langs: [{ id: 'c', code: `// C: 2` }, { id: 'java', code: `// Java: 2` }] },
    hints: ['2 y 4.'], good: 'Doble recorrido + condición.', confuse: '2 pares.', steps: ['2,4 → 2.'],
    remember: 'Doble for + if cuenta casillas que cumplen.'
  },
  {
    type: 'fill', concept: 'Completar el límite de columnas',
    code:
`let m = [[1,2,3],[4,5,6]];
for (let i = 0; i < m.length; i++) {
    for (let j = 0; j ___ m[i].length; j++) {
        // ...
    }
}`,
    question: 'Escribe el operador del for interno.',
    accept: ['<'], answer: '<',
    compare: { note: 'Igual que en C/Java: j < m[i].length.', langs: [{ id: 'c', code: `// C: j < 3` }, { id: 'java', code: `// Java: j < m[i].length` }] },
    hints: ['Índices 0,1,2.'], good: 'Límite correcto.', confuse: 'j < m[i].length.', steps: ['j < columnas.'],
    remember: 'Cada dimensión: índice < su tamaño.'
  },
  {
    type: 'mc', concept: 'Índice de matriz fuera de rango',
    code:
`let m = [[1,2],[3,4]];
console.log(m[2][0]);   // <-- bug`,
    question: '¿Qué ocurre en JavaScript?',
    options: ['m[2] no existe (devuelve undefined) y pedir [0] de undefined da error.', 'Imprime 0.', 'Imprime 1.', 'Funciona.'],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'JS: m[2] es undefined y m[2][0] da error. Java lanzaría excepción; C leería basura.',
      langs: [{ id: 'c', code: `// C: basura` }, { id: 'java', code: `// Java: excepción` }] },
    hints: ['¿Cuántas filas hay?'], good: 'Detectaste el fuera de rango.', confuse: 'm[2] no existe.', steps: ['m[2] = undefined.'],
    remember: 'Fuera de rango en JS: la fila es undefined; acceder a ella da error.'
  },
  {
    type: 'output', concept: 'Máximo de la matriz',
    code:
`let m = [[3, 8], [5, 2]];
let max = m[0][0];
for (let i = 0; i < m.length; i++) {
    for (let j = 0; j < m[i].length; j++) {
        if (m[i][j] > max) max = m[i][j];
    }
}
console.log(max);`,
    question: '¿Qué imprime?',
    accept: ['8'], answer: '8',
    compare: { note: 'Patrón del máximo, igual que en C y Java.', langs: [{ id: 'c', code: `// C: 8` }, { id: 'java', code: `// Java: 8` }] },
    hints: ['El mayor.'], good: 'Máximo en 2D.', confuse: 'max = 8.', steps: ['mayor de 3,8,5,2 = 8.'],
    remember: 'El máximo funciona igual en 2D (doble for).'
  },
  {
    type: 'output', concept: 'Sumar una columna con for',
    code:
`let m = [[1,2],[3,4],[5,6]];
let s = 0;
for (let i = 0; i < m.length; i++) {
    s += m[i][0];
}
console.log(s);`,
    question: '¿Qué imprime?',
    accept: ['9'], answer: '9',
    compare: { note: 'Igual que en C y Java.', langs: [{ id: 'c', code: `// C: 9` }, { id: 'java', code: `// Java: 9` }] },
    hints: ['Columna 0: 1+3+5.'], good: 'Recorriste una columna.', confuse: '9.', steps: ['1+3+5 = 9.'],
    remember: 'Para la columna j: fija j, recorre i.'
  },
  {
    type: 'output', concept: 'Contar casillas que cumplen',
    code:
`let m = [[10, 3], [8, 15]];
let c = 0;
for (let i = 0; i < m.length; i++) {
    for (let j = 0; j < m[i].length; j++) {
        if (m[i][j] >= 8) c++;
    }
}
console.log(c);`,
    question: '¿Qué imprime?',
    accept: ['3'], answer: '3',
    compare: { note: 'Igual que en C y Java.', langs: [{ id: 'c', code: `// C: 3` }, { id: 'java', code: `// Java: 3` }] },
    hints: ['10,8,15.'], good: 'Conteo por umbral en 2D.', confuse: '3.', steps: ['10,8,15 cumplen.'],
    remember: 'Doble recorrido + umbral cuenta casillas.'
  },
  {
    type: 'code', concept: 'Escribir el recorrido de una matriz',
    code:
`let m = [[1,2],[3,4]];
let s = 0;
// Suma TODOS los elementos en s:`,
    question: 'Escribe los dos for que suman todos los elementos (usa m.length y m[i].length).',
    accept: [], answer:
`for (let i = 0; i < m.length; i++) {
    for (let j = 0; j < m[i].length; j++) {
        s += m[i][j];
    }
}`,
    selfCheck: true,
    compare: { note: 'Como en Java, con m.length / m[i].length.', langs: [{ id: 'c', code: `// C: for(i)for(j)` }, { id: 'java', code: `// Java: m.length / m[i].length` }] },
    hints: ['for de filas y, dentro, de columnas.'], good: 'Doble recorrido estándar.', confuse: 'm.length y m[i].length.', steps: ['for i, for j, s += m[i][j].'],
    remember: 'Recorrer matriz = dos for (filas y columnas).'
  },
  {
    type: 'output', concept: 'Mini reto de juego (contar enemigos)',
    code:
`let tablero = [[0,1,0],[1,0,1]];   // 1 = enemigo
let enemigos = 0;
for (let i = 0; i < tablero.length; i++) {
    for (let j = 0; j < tablero[i].length; j++) {
        if (tablero[i][j] === 1) enemigos++;
    }
}
console.log(enemigos);`,
    question: '¿Cuántos enemigos hay?',
    accept: ['3'], answer: '3',
    compare: { note: 'Mismo tablero que en C y Java.', langs: [{ id: 'c', code: `// C: 3` }, { id: 'java', code: `// Java: 3` }] },
    hints: ['Cuenta los 1.'], good: 'Tablero con matriz.', confuse: '3 enemigos.', steps: ['1 en (0,1),(1,0),(1,2) → 3.'],
    remember: 'Una matriz modela un tablero; recorrerla cuenta lo que hay.'
  },
];
