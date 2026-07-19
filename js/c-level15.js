/* =========================================================================
   LA MAZMORRA DEL CÓDIGO · C · NIVEL 15 — Matrices / arrays 2D (20 ejercicios)
   Conceptos: m[fila][col], dobles ciclos, sumar, recorrer filas/columnas,
   diagonal, máximo, tableros (grids).
   ========================================================================= */
CONTENT.c[15] = [
  {
    type: 'output', concept: 'Acceso m[fila][col]',
    code:
`#include <stdio.h>

int main() {
    int m[2][2] = {{1, 2}, {3, 4}};
    printf("%d", m[0][0]);
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['1'], answer: '1',
    hints: ['m[0][0] = fila 0, columna 0.', 'Es el primer elemento.'],
    good: 'Accediste con dos índices (fila y columna).',
    confuse: 'm[0][0] es la esquina superior izquierda: 1.',
    steps: ['Fila 0: {1,2}.', 'Columna 0: 1.', 'm[0][0] = 1.'],
    remember: 'En una matriz, m[fila][columna]; ambos empiezan en 0.'
  },
  {
    type: 'output', concept: 'Elemento de la esquina opuesta',
    code:
`#include <stdio.h>

int main() {
    int m[2][2] = {{1, 2}, {3, 4}};
    printf("%d", m[1][1]);
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['4'], answer: '4',
    hints: ['Fila 1, columna 1.'],
    good: 'Ubicaste un elemento por fila y columna.',
    confuse: 'm[1][1] = fila 1 {3,4}, columna 1 → 4.',
    steps: ['Fila 1: {3,4}.', 'Columna 1: 4.'],
    remember: 'm[1][1] es fila 1, columna 1 (la segunda de cada una).'
  },
  {
    type: 'output', concept: 'Fila 0, columna 1',
    code:
`#include <stdio.h>

int main() {
    int m[2][2] = {{1, 2}, {3, 4}};
    printf("%d", m[0][1]);
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['2'], answer: '2',
    hints: ['Fila 0, columna 1.'],
    good: 'Distinguiste fila de columna.',
    confuse: 'm[0][1] = fila 0 {1,2}, columna 1 → 2.',
    steps: ['Fila 0: {1,2}.', 'Columna 1: 2.'],
    remember: 'El primer índice es la fila; el segundo, la columna.'
  },
  {
    type: 'output', concept: 'Fila 1, columna 0',
    code:
`#include <stdio.h>

int main() {
    int m[2][2] = {{1, 2}, {3, 4}};
    printf("%d", m[1][0]);
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['3'], answer: '3',
    hints: ['Fila 1, columna 0.'],
    good: 'No confundiste el orden de los índices.',
    confuse: 'm[1][0] = fila 1 {3,4}, columna 0 → 3.',
    steps: ['Fila 1: {3,4}.', 'Columna 0: 3.'],
    remember: 'm[1][0] ≠ m[0][1]; el orden fila/columna importa.'
  },
  {
    type: 'mc', concept: '¿Qué es m[fila][col]?',
    code:
`int m[3][4];`,
    question: '¿Qué describe la declaración int m[3][4]?',
    options: [
      'Una matriz de 3 filas y 4 columnas (12 elementos).',
      'Un arreglo de 7 elementos.',
      'Tres variables llamadas m.',
      'Una cadena de 12 caracteres.'
    ],
    accept: ['a', '1'], answer: 'a',
    hints: ['El primer número son filas; el segundo, columnas.', '3 × 4.'],
    good: 'Interpretaste las dimensiones de una matriz.',
    confuse: 'm[3][4] = 3 filas × 4 columnas = 12 casillas.',
    steps: ['3 filas.', '4 columnas.', '3·4 = 12 elementos.'],
    remember: 'int m[F][C] reserva F filas × C columnas.'
  },
  {
    type: 'output', concept: 'Modificar un elemento',
    code:
`#include <stdio.h>

int main() {
    int m[2][2] = {{1, 2}, {3, 4}};
    m[0][0] = 9;
    printf("%d", m[0][0]);
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['9'], answer: '9',
    hints: ['Se reasigna la casilla [0][0].'],
    good: 'Escribiste en una casilla de la matriz.',
    confuse: 'm[0][0] pasa de 1 a 9.',
    steps: ['m[0][0] valía 1.', 'm[0][0] = 9.', 'Imprime 9.'],
    remember: 'Se lee y escribe igual: m[i][j] = valor.'
  },
  {
    type: 'output', concept: 'Sumar una fila',
    code:
`#include <stdio.h>

int main() {
    int m[2][2] = {{1, 2}, {3, 4}};
    printf("%d", m[0][0] + m[0][1]);
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['3'], answer: '3',
    hints: ['Suma la fila 0: m[0][0] y m[0][1].', '1 + 2.'],
    good: 'Sumaste los elementos de una fila.',
    confuse: 'Fila 0 = 1 + 2 = 3.',
    steps: ['m[0][0]=1.', 'm[0][1]=2.', '1+2 = 3.'],
    remember: 'Una fila se recorre fijando el primer índice y variando el segundo.'
  },
  {
    type: 'output', concept: 'Sumar una columna',
    code:
`#include <stdio.h>

int main() {
    int m[2][2] = {{1, 2}, {3, 4}};
    printf("%d", m[0][0] + m[1][0]);
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['4'], answer: '4',
    hints: ['Columna 0: m[0][0] y m[1][0].', '1 + 3.'],
    good: 'Sumaste una columna (fijando el segundo índice).',
    confuse: 'Columna 0 = 1 + 3 = 4.',
    steps: ['m[0][0]=1.', 'm[1][0]=3.', '1+3 = 4.'],
    remember: 'Una columna se recorre fijando el segundo índice y variando el primero.'
  },
  {
    type: 'output', concept: 'Sumar toda la matriz (doble for)',
    code:
`#include <stdio.h>

int main() {
    int m[2][2] = {{1, 2}, {3, 4}};
    int s = 0;
    for (int i = 0; i < 2; i++) {
        for (int j = 0; j < 2; j++) {
            s += m[i][j];
        }
    }
    printf("%d", s);
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['10'], answer: '10',
    hints: ['Dos for: uno por filas, otro por columnas.', '1+2+3+4.'],
    good: 'Recorriste una matriz completa con ciclos anidados.',
    confuse: 'Suma de todas las casillas: 1+2+3+4 = 10.',
    steps: ['Recorre filas (i) y columnas (j).', 'Suma cada m[i][j].', '1+2+3+4 = 10.'],
    remember: 'Para recorrer una matriz: un for de filas y, dentro, otro de columnas.'
  },
  {
    type: 'value', concept: 'Cantidad de elementos',
    code:
`int m[3][4];`,
    question: '¿Cuántos elementos tiene la matriz?',
    accept: ['12'], answer: '12',
    hints: ['Filas × columnas.', '3 × 4.'],
    good: 'Calculaste el total de casillas.',
    confuse: '3 filas × 4 columnas = 12.',
    steps: ['3 × 4 = 12.'],
    remember: 'Total de casillas = filas × columnas.'
  },
  {
    type: 'output', concept: 'Suma de la diagonal',
    code:
`#include <stdio.h>

int main() {
    int m[3][3] = {{1,2,3},{4,5,6},{7,8,9}};
    printf("%d", m[0][0] + m[1][1] + m[2][2]);
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['15'], answer: '15',
    hints: ['La diagonal son m[0][0], m[1][1], m[2][2].', '1 + 5 + 9.'],
    good: 'Sumaste la diagonal principal.',
    confuse: 'Diagonal: 1+5+9 = 15.',
    steps: ['m[0][0]=1.', 'm[1][1]=5.', 'm[2][2]=9. Suma 15.'],
    remember: 'La diagonal principal cumple fila == columna (m[i][i]).'
  },
  {
    type: 'output', concept: 'Sumar una fila con for',
    code:
`#include <stdio.h>

int main() {
    int m[2][3] = {{1,2,3},{4,5,6}};
    int s = 0;
    for (int j = 0; j < 3; j++) {
        s += m[1][j];
    }
    printf("%d", s);
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['15'], answer: '15',
    hints: ['Fila fija (1), columna variable (j).', '4+5+6.'],
    good: 'Recorriste una sola fila con un for.',
    confuse: 'Fila 1 = {4,5,6} → 15.',
    steps: ['Fila 1: 4,5,6.', '4+5+6 = 15.'],
    remember: 'Para sumar la fila i: fija i y recorre las columnas con j.'
  },
  {
    type: 'output', concept: 'Contar pares en la matriz',
    code:
`#include <stdio.h>

int main() {
    int m[2][2] = {{2, 5}, {4, 7}};
    int c = 0;
    for (int i = 0; i < 2; i++) {
        for (int j = 0; j < 2; j++) {
            if (m[i][j] % 2 == 0) c++;
        }
    }
    printf("%d", c);
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['2'], answer: '2',
    hints: ['Cuenta los pares en toda la matriz.', '2 y 4.'],
    good: 'Combinaste doble recorrido con una condición.',
    confuse: 'Pares: 2 y 4 → 2.',
    steps: ['Recorre 2,5,4,7.', 'Pares: 2,4.', 'c = 2.'],
    remember: 'El doble for + if cuenta casillas que cumplen algo.'
  },
  {
    type: 'fill', concept: 'Completar el límite de columnas',
    code:
`int m[2][3];
for (int i = 0; i < 2; i++) {
    for (int j = 0; j ___ 3; j++) {   // 3 columnas
        // ...
    }
}`,
    question: 'Escribe el operador del límite del for interno.',
    accept: ['<'], answer: '<',
    hints: ['Hay 3 columnas → índices 0,1,2.', 'No debe llegar a 3.'],
    good: 'Pusiste el límite correcto de columnas.',
    confuse: 'Con 3 columnas, j < 3 cubre 0,1,2.',
    steps: ['3 columnas → índices 0..2.', 'j < 3.'],
    remember: 'Cada dimensión se recorre con índice < su tamaño.'
  },
  {
    type: 'mc', concept: 'Bug: índice de matriz fuera de rango',
    code:
`int m[2][2] = {{1,2},{3,4}};
printf("%d", m[2][0]);   // <-- bug`,
    question: '¿Cuál es el problema?',
    options: [
      'La fila 2 no existe: con 2 filas, los índices válidos son 0 y 1.',
      'Faltan columnas en la matriz.',
      'printf no imprime matrices.',
      'm debería ser de 1 dimensión.'
    ],
    accept: ['a', '1'], answer: 'a',
    hints: ['¿Cuántas filas hay?', 'Con 2 filas, ¿cuál es el último índice?'],
    good: 'Detectaste el acceso fuera de rango en 2D.',
    confuse: 'm[2][0] usa la fila 2, pero solo existen filas 0 y 1.',
    steps: ['2 filas → índices 0,1.', 'm[2][0] se sale.', 'El último válido es m[1][...].'],
    remember: 'Cada dimensión va de 0 a (tamaño-1); pasarse es salir de rango.'
  },
  {
    type: 'output', concept: 'Máximo de la matriz',
    code:
`#include <stdio.h>

int main() {
    int m[2][2] = {{3, 8}, {5, 2}};
    int max = m[0][0];
    for (int i = 0; i < 2; i++) {
        for (int j = 0; j < 2; j++) {
            if (m[i][j] > max) max = m[i][j];
        }
    }
    printf("%d", max);
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['8'], answer: '8',
    hints: ['Busca el mayor recorriendo toda la matriz.'],
    good: 'Aplicaste el patrón del máximo en 2D.',
    confuse: 'El mayor de 3,8,5,2 es 8.',
    steps: ['max empieza en 3.', 'Sube a 8.', 'Nada lo supera → 8.'],
    remember: 'El patrón del máximo funciona igual en 1D y en 2D (con doble for).'
  },
  {
    type: 'output', concept: 'Sumar una columna con for',
    code:
`#include <stdio.h>

int main() {
    int m[3][2] = {{1,2},{3,4},{5,6}};
    int s = 0;
    for (int i = 0; i < 3; i++) {
        s += m[i][0];
    }
    printf("%d", s);
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['9'], answer: '9',
    hints: ['Columna 0, recorriendo las filas.', '1+3+5.'],
    good: 'Recorriste una columna fijando el segundo índice.',
    confuse: 'Columna 0 = 1+3+5 = 9.',
    steps: ['m[0][0]=1, m[1][0]=3, m[2][0]=5.', 'Suma 9.'],
    remember: 'Para sumar la columna j: fija j y recorre las filas con i.'
  },
  {
    type: 'output', concept: 'Contar casillas que cumplen',
    code:
`#include <stdio.h>

int main() {
    int m[2][2] = {{10, 3}, {8, 15}};
    int c = 0;
    for (int i = 0; i < 2; i++) {
        for (int j = 0; j < 2; j++) {
            if (m[i][j] >= 8) c++;
        }
    }
    printf("%d", c);
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['3'], answer: '3',
    hints: ['Cuenta los >= 8.', '10, 8, 15.'],
    good: 'Contaste casillas según un umbral.',
    confuse: '>=8: 10, 8, 15 → 3.',
    steps: ['10 ✓, 3 ✗.', '8 ✓, 15 ✓.', 'c = 3.'],
    remember: 'Doble recorrido + umbral cuenta casillas válidas en un tablero.'
  },
  {
    type: 'code', concept: 'Escribir el recorrido de una matriz',
    code:
`int m[2][2] = {{1,2},{3,4}};
int s = 0;
// Suma TODOS los elementos en s:`,
    question: 'Escribe los dos for que suman todos los elementos de m en s.',
    accept: [], answer:
`for (int i = 0; i < 2; i++) {
    for (int j = 0; j < 2; j++) {
        s += m[i][j];
    }
}`,
    selfCheck: true,
    hints: ['Un for de filas y, dentro, uno de columnas.', 'Acumula m[i][j].'],
    good: 'Escribiste el doble recorrido estándar.',
    confuse: 'El for interno usa j; el externo, i.',
    steps: ['for filas (i).', 'for columnas (j).', 's += m[i][j].'],
    remember: 'Recorrer una matriz = dos for anidados (filas y columnas).'
  },
  {
    type: 'output', concept: 'Mini reto de juego (contar enemigos en el tablero)',
    code:
`#include <stdio.h>

int main() {
    int tablero[2][3] = {{0,1,0},{1,0,1}};   // 1 = enemigo
    int enemigos = 0;
    for (int i = 0; i < 2; i++) {
        for (int j = 0; j < 3; j++) {
            if (tablero[i][j] == 1) enemigos++;
        }
    }
    printf("%d", enemigos);
    return 0;
}`,
    question: '¿Cuántos enemigos hay en el tablero?',
    accept: ['3'], answer: '3',
    hints: ['Cuenta los 1 en toda la cuadrícula.'],
    good: 'Modelaste un tablero de juego con una matriz.',
    confuse: 'Hay tres 1 (enemigos): (0,1), (1,0), (1,2).',
    steps: ['Fila 0: un 1.', 'Fila 1: dos 1.', 'Total 3 enemigos.'],
    remember: 'Una matriz es perfecta para un tablero/grid; recorrerla cuenta lo que hay.'
  },
];
