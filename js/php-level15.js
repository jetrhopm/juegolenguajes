/* =========================================================================
   LA MAZMORRA DEL CÓDIGO · PHP · NIVEL 15 — Matrices (arrays de arrays)
   En PHP una matriz es un array cuyos elementos son arrays: [[1,2],[3,4]].
   count($m) = filas; count($m[$i]) = columnas.
   ========================================================================= */
CONTENT.php[15] = [
  {
    type: 'output', concept: 'Acceso $m[fila][col]',
    code:
`$m = [[1, 2], [3, 4]];
echo $m[0][0];`,
    question: '¿Qué imprime?',
    accept: ['1'], answer: '1',
    compare: { note: 'En PHP es un array de arrays [[..]].',
      langs: [{ id: 'java', code: `int[][] m;   // Java` }, { id: 'python', code: `m = [[..]]   # Python` }] },
    hints: ['Fila 0, columna 0.'], good: 'Acceso con dos índices.', confuse: '$m[0][0] = 1.', steps: ['esquina = 1.'],
    remember: 'En PHP una matriz es [[fila],[fila]]; se accede con $m[fila][col].'
  },
  {
    type: 'output', concept: 'Esquina opuesta',
    code:
`$m = [[1, 2], [3, 4]];
echo $m[1][1];`,
    question: '¿Qué imprime?',
    accept: ['4'], answer: '4',
    compare: { note: 'Igual que en todos.', langs: [{ id: 'c', code: `// C: 4` }, { id: 'js', code: `// JS: 4` }] },
    hints: ['Fila 1, col 1.'], good: 'Ubicaste por fila/col.', confuse: '$m[1][1] = 4.', steps: ['fila1 col1 = 4.'],
    remember: '$m[1][1] es la segunda fila, segunda columna.'
  },
  {
    type: 'output', concept: 'Fila 0, columna 1',
    code:
`$m = [[1, 2], [3, 4]];
echo $m[0][1];`,
    question: '¿Qué imprime?',
    accept: ['2'], answer: '2',
    compare: { note: 'Igual que en todos.', langs: [{ id: 'c', code: `// C: 2` }, { id: 'js', code: `// JS: 2` }] },
    hints: ['Fila 0, col 1.'], good: 'Distinguiste fila de columna.', confuse: '$m[0][1] = 2.', steps: ['fila0 col1 = 2.'],
    remember: 'Primer índice = fila; segundo = columna.'
  },
  {
    type: 'output', concept: 'Fila 1, columna 0',
    code:
`$m = [[1, 2], [3, 4]];
echo $m[1][0];`,
    question: '¿Qué imprime?',
    accept: ['3'], answer: '3',
    compare: { note: 'Igual que en todos.', langs: [{ id: 'c', code: `// C: 3` }, { id: 'js', code: `// JS: 3` }] },
    hints: ['Fila 1, col 0.'], good: 'No confundiste el orden.', confuse: '$m[1][0] = 3.', steps: ['fila1 col0 = 3.'],
    remember: '$m[1][0] ≠ $m[0][1].'
  },
  {
    type: 'mc', concept: 'Dimensiones de una matriz',
    code:
`$m = [[1, 2, 3], [4, 5, 6]];`,
    question: '¿Qué dimensiones tiene?',
    options: ['2 filas y 3 columnas (6 elementos).', '3 filas y 2 columnas.', '6 filas.', 'Un array de 5.'],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'count($m) = filas (2), count($m[0]) = columnas (3).',
      langs: [{ id: 'c', code: `int m[2][3];   // C` }, { id: 'java', code: `int[2][3]   // Java` }] },
    hints: ['¿Cuántos arrays y de qué tamaño?'], good: 'Interpretaste las dimensiones.', confuse: '2 filas × 3 columnas.', steps: ['2 filas, 3 columnas → 6.'],
    remember: 'count($m) = filas; count($m[$i]) = columnas.'
  },
  {
    type: 'output', concept: 'Modificar un elemento',
    code:
`$m = [[1, 2], [3, 4]];
$m[0][0] = 9;
echo $m[0][0];`,
    question: '¿Qué imprime?',
    accept: ['9'], answer: '9',
    compare: { note: 'Se escribe igual: $m[i][j] = valor.', langs: [{ id: 'c', code: `// C: 9` }, { id: 'python', code: `# Python: 9` }] },
    hints: ['Reasigna [0][0].'], good: 'Escribiste en una casilla.', confuse: '$m[0][0] = 9.', steps: ['1 → 9.'],
    remember: 'Se modifica con $m[$i][$j] = valor.'
  },
  {
    type: 'output', concept: 'Sumar una fila',
    code:
`$m = [[1, 2], [3, 4]];
echo $m[0][0] + $m[0][1];`,
    question: '¿Qué imprime?',
    accept: ['3'], answer: '3',
    compare: { note: 'Igual que en todos.', langs: [{ id: 'c', code: `// C: 3` }, { id: 'js', code: `// JS: 3` }] },
    hints: ['Fila 0: 1+2.'], good: 'Sumaste una fila.', confuse: '1+2 = 3.', steps: ['$m[0][0]+$m[0][1] = 3.'],
    remember: 'Fila: fijas el primer índice, varías el segundo.'
  },
  {
    type: 'output', concept: 'Sumar una columna',
    code:
`$m = [[1, 2], [3, 4]];
echo $m[0][0] + $m[1][0];`,
    question: '¿Qué imprime?',
    accept: ['4'], answer: '4',
    compare: { note: 'Igual que en todos.', langs: [{ id: 'c', code: `// C: 4` }, { id: 'js', code: `// JS: 4` }] },
    hints: ['Columna 0: 1+3.'], good: 'Sumaste una columna.', confuse: '1+3 = 4.', steps: ['$m[0][0]+$m[1][0] = 4.'],
    remember: 'Columna: fijas el segundo índice, varías el primero.'
  },
  {
    type: 'output', concept: 'Sumar toda la matriz (doble for)',
    code:
`$m = [[1, 2], [3, 4]];
$s = 0;
for ($i = 0; $i < count($m); $i++) {
  for ($j = 0; $j < count($m[$i]); $j++) {
    $s += $m[$i][$j];
  }
}
echo $s;`,
    question: '¿Qué imprime?',
    accept: ['10'], answer: '10',
    compare: { note: 'Con count($m) (filas) y count($m[$i]) (columnas).',
      langs: [{ id: 'js', code: `m.length / m[i].length   // JS` }, { id: 'python', code: `len(m) / len(m[i])   # Python` }] },
    hints: ['1+2+3+4.'], good: 'Recorriste con ciclos anidados.', confuse: '10.', steps: ['1+2+3+4 = 10.'],
    remember: 'En PHP: count($m) filas, count($m[$i]) columnas.'
  },
  {
    type: 'value', concept: 'Cantidad de elementos',
    code:
`$m = [[1, 2, 3], [4, 5, 6]];`,
    question: '¿Cuántos elementos tiene en total?',
    accept: ['6'], answer: '6',
    compare: { note: 'Filas × columnas: 2 × 3 = 6.', langs: [{ id: 'c', code: `// C: 6` }, { id: 'js', code: `// JS: 6` }] },
    hints: ['2 × 3.'], good: 'Total de casillas.', confuse: '6.', steps: ['2·3 = 6.'],
    remember: 'Total = filas × columnas.'
  },
  {
    type: 'output', concept: 'Suma de la diagonal',
    code:
`$m = [[1,2,3],[4,5,6],[7,8,9]];
echo $m[0][0] + $m[1][1] + $m[2][2];`,
    question: '¿Qué imprime?',
    accept: ['15'], answer: '15',
    compare: { note: 'Igual que en todos.', langs: [{ id: 'c', code: `// C: 15` }, { id: 'js', code: `// JS: 15` }] },
    hints: ['1+5+9.'], good: 'Diagonal principal.', confuse: '15.', steps: ['1+5+9 = 15.'],
    remember: 'Diagonal: $m[$i][$i].'
  },
  {
    type: 'output', concept: 'Sumar una fila con for',
    code:
`$m = [[1,2,3],[4,5,6]];
$s = 0;
for ($j = 0; $j < count($m[1]); $j++) {
  $s += $m[1][$j];
}
echo $s;`,
    question: '¿Qué imprime?',
    accept: ['15'], answer: '15',
    compare: { note: 'Igual que en todos.', langs: [{ id: 'c', code: `// C: 15` }, { id: 'js', code: `// JS: 15` }] },
    hints: ['Fila 1: 4+5+6.'], good: 'Recorriste una fila.', confuse: '15.', steps: ['4+5+6 = 15.'],
    remember: 'Para sumar la fila i: fija i, recorre j.'
  },
  {
    type: 'value', concept: 'Contar pares en la matriz',
    code:
`$m = [[2, 5], [4, 7]];
$c = 0;
for ($i = 0; $i < count($m); $i++) {
  for ($j = 0; $j < count($m[$i]); $j++) {
    if ($m[$i][$j] % 2 == 0) {
      $c++;
    }
  }
}`,
    question: '¿Cuánto vale $c?',
    accept: ['2'], answer: '2',
    compare: { note: 'Igual que en todos.', langs: [{ id: 'c', code: `// C: 2` }, { id: 'js', code: `// JS: 2` }] },
    hints: ['2 y 4.'], good: 'Doble recorrido + condición.', confuse: '2 pares.', steps: ['2,4 → 2.'],
    remember: 'Doble for + if cuenta casillas que cumplen.'
  },
  {
    type: 'fill', concept: 'Completar el límite de columnas',
    code:
`$m = [[1,2,3],[4,5,6]];
for ($i = 0; $i < count($m); $i++) {
  for ($j = 0; $j < ___; $j++) {   // columnas de la fila i
  }
}`,
    question: 'Escribe lo que va dentro del for de columnas.',
    accept: ['count($m[$i])', 'count ($m[$i])'], answer: 'count($m[$i])',
    compare: { note: 'En PHP: count($m[$i]) da el número de columnas de la fila i.',
      langs: [{ id: 'js', code: `m[i].length   // JS` }, { id: 'python', code: `len(m[i])   # Python` }] },
    hints: ['Columnas de la fila i.'], good: 'Límite correcto.', confuse: 'count($m[$i]).', steps: ['$j < count($m[$i]).'],
    remember: 'Las columnas de la fila i son count($m[$i]).'
  },
  {
    type: 'mc', concept: 'Índice de matriz fuera de rango',
    code:
`$m = [[1,2],[3,4]];
echo $m[2][0];   // <-- bug`,
    question: '¿Qué ocurre en PHP?',
    options: ['$m[2] no existe → Warning (undefined key) y null (solo hay filas 0 y 1).', 'Imprime 1.', 'Error fatal.', 'Funciona.'],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'PHP avisa con Warning y da null (parecido a JS undefined). En Java/Python sería una excepción.',
      langs: [{ id: 'js', code: `// JS: error (undefined[0])` }, { id: 'python', code: `# Python: IndexError` }] },
    hints: ['¿Cuántas filas hay?'], good: 'Detectaste el fuera de rango.', confuse: '$m[2] no existe.', steps: ['$m[2] → Warning, null.'],
    remember: 'Salirse del rango en PHP da Warning y null.'
  },
  {
    type: 'output', concept: 'Máximo de la matriz',
    code:
`$m = [[3, 8], [5, 2]];
$max = $m[0][0];
for ($i = 0; $i < count($m); $i++) {
  for ($j = 0; $j < count($m[$i]); $j++) {
    if ($m[$i][$j] > $max) {
      $max = $m[$i][$j];
    }
  }
}
echo $max;`,
    question: '¿Qué imprime?',
    accept: ['8'], answer: '8',
    compare: { note: 'Patrón del máximo en 2D.', langs: [{ id: 'c', code: `// C: 8` }, { id: 'js', code: `// JS: 8` }] },
    hints: ['El mayor.'], good: 'Máximo en 2D.', confuse: '$max = 8.', steps: ['mayor de 3,8,5,2 = 8.'],
    remember: 'El máximo funciona igual en 2D (doble for).'
  },
  {
    type: 'output', concept: 'Sumar una columna con for',
    code:
`$m = [[1,2],[3,4],[5,6]];
$s = 0;
for ($i = 0; $i < count($m); $i++) {
  $s += $m[$i][0];
}
echo $s;`,
    question: '¿Qué imprime?',
    accept: ['9'], answer: '9',
    compare: { note: 'Igual que en todos.', langs: [{ id: 'c', code: `// C: 9` }, { id: 'js', code: `// JS: 9` }] },
    hints: ['Columna 0: 1+3+5.'], good: 'Recorriste una columna.', confuse: '9.', steps: ['1+3+5 = 9.'],
    remember: 'Para la columna j: fija j, recorre i.'
  },
  {
    type: 'value', concept: 'Contar casillas que cumplen',
    code:
`$m = [[10, 3], [8, 15]];
$c = 0;
for ($i = 0; $i < count($m); $i++) {
  for ($j = 0; $j < count($m[$i]); $j++) {
    if ($m[$i][$j] >= 8) {
      $c++;
    }
  }
}`,
    question: '¿Cuánto vale $c?',
    accept: ['3'], answer: '3',
    compare: { note: 'Igual que en todos.', langs: [{ id: 'c', code: `// C: 3` }, { id: 'js', code: `// JS: 3` }] },
    hints: ['10,8,15.'], good: 'Conteo por umbral en 2D.', confuse: '3.', steps: ['10,8,15 cumplen.'],
    remember: 'Doble recorrido + umbral cuenta casillas.'
  },
  {
    type: 'code', concept: 'Escribir el recorrido de una matriz',
    code:
`$m = [[1,2],[3,4]];
$s = 0;
// Suma TODOS los elementos en $s:`,
    question: 'Escribe los dos for que suman todos los elementos (usa count($m) y count($m[$i])).',
    accept: [], answer:
`for ($i = 0; $i < count($m); $i++) {
  for ($j = 0; $j < count($m[$i]); $j++) {
    $s += $m[$i][$j];
  }
}`,
    selfCheck: true,
    compare: { note: 'Con count($m) / count($m[$i]).',
      langs: [{ id: 'js', code: `// JS: m.length / m[i].length` }, { id: 'python', code: `# Python: len(m) / len(m[i])` }] },
    hints: ['for de filas y, dentro, de columnas.'], good: 'Doble recorrido estándar.', confuse: 'count($m) y count($m[$i]).', steps: ['for $i, for $j, $s += $m[$i][$j].'],
    remember: 'Recorrer matriz = dos for (filas y columnas).'
  },
  {
    type: 'value', concept: 'Mini reto de juego (contar enemigos)',
    code:
`$tablero = [[0,1,0],[1,0,1]];   // 1 = enemigo
$enemigos = 0;
for ($i = 0; $i < count($tablero); $i++) {
  for ($j = 0; $j < count($tablero[$i]); $j++) {
    if ($tablero[$i][$j] == 1) {
      $enemigos++;
    }
  }
}`,
    question: '¿Cuánto vale $enemigos?',
    accept: ['3'], answer: '3',
    compare: { note: 'Mismo tablero que en todos.', langs: [{ id: 'c', code: `// C: 3` }, { id: 'js', code: `// JS: 3` }] },
    hints: ['Cuenta los 1.'], good: 'Tablero con matriz.', confuse: '3 enemigos.', steps: ['1 en (0,1),(1,0),(1,2) → 3.'],
    remember: 'Una matriz modela un tablero; recorrerla cuenta lo que hay.'
  },
];
