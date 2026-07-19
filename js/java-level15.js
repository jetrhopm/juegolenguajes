/* =========================================================================
   LA MAZMORRA DEL CÓDIGO · Java · NIVEL 15 — Matrices / arrays 2D
   Espejo de C Nivel 15. En Java: int[][] m; m.length (filas), m[i].length (columnas).
   ========================================================================= */
CONTENT.java[15] = [
  {
    type: 'output', concept: 'Acceso m[fila][col]',
    code:
`public class Main {
    public static void main(String[] args) {
        int[][] m = {{1, 2}, {3, 4}};
        System.out.print(m[0][0]);
    }
}`,
    question: '¿Qué imprime?',
    accept: ['1'], answer: '1',
    compare: { note: 'Igual que en C; en Java se declara int[][] m.', langs: [{ id: 'c', code: `int m[2][2] = {{1,2},{3,4}};   // C` }] },
    hints: ['Fila 0, columna 0.'], good: 'Acceso con dos índices.', confuse: 'm[0][0] = 1.', steps: ['esquina = 1.'],
    remember: 'm[fila][columna]; ambos desde 0.'
  },
  {
    type: 'output', concept: 'Esquina opuesta',
    code:
`public class Main {
    public static void main(String[] args) {
        int[][] m = {{1, 2}, {3, 4}};
        System.out.print(m[1][1]);
    }
}`,
    question: '¿Qué imprime?',
    accept: ['4'], answer: '4',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `// C: m[1][1] = 4` }] },
    hints: ['Fila 1, col 1.'], good: 'Ubicaste por fila/col.', confuse: 'm[1][1] = 4.', steps: ['fila1{3,4}, col1 = 4.'],
    remember: 'm[1][1] es la segunda fila, segunda columna.'
  },
  {
    type: 'output', concept: 'Fila 0, columna 1',
    code:
`public class Main {
    public static void main(String[] args) {
        int[][] m = {{1, 2}, {3, 4}};
        System.out.print(m[0][1]);
    }
}`,
    question: '¿Qué imprime?',
    accept: ['2'], answer: '2',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `// C: m[0][1] = 2` }] },
    hints: ['Fila 0, col 1.'], good: 'Distinguiste fila de columna.', confuse: 'm[0][1] = 2.', steps: ['fila0{1,2}, col1 = 2.'],
    remember: 'Primer índice = fila; segundo = columna.'
  },
  {
    type: 'output', concept: 'Fila 1, columna 0',
    code:
`public class Main {
    public static void main(String[] args) {
        int[][] m = {{1, 2}, {3, 4}};
        System.out.print(m[1][0]);
    }
}`,
    question: '¿Qué imprime?',
    accept: ['3'], answer: '3',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `// C: m[1][0] = 3` }] },
    hints: ['Fila 1, col 0.'], good: 'No confundiste el orden.', confuse: 'm[1][0] = 3.', steps: ['fila1{3,4}, col0 = 3.'],
    remember: 'm[1][0] ≠ m[0][1].'
  },
  {
    type: 'mc', concept: '¿Qué es int[][] m = new int[3][4]?',
    code:
`int[][] m = new int[3][4];`,
    question: '¿Qué describe?',
    options: ['Una matriz de 3 filas y 4 columnas (12 elementos).', 'Un arreglo de 7.', 'Tres variables m.', 'Una cadena de 12.'],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Igual que en C (int m[3][4]); en Java se usa new para reservarla.', langs: [{ id: 'c', code: `int m[3][4];   // C` }] },
    hints: ['Filas × columnas.'], good: 'Interpretaste las dimensiones.', confuse: '3×4 = 12.', steps: ['3 filas, 4 columnas.'],
    remember: 'int[F][C] → F filas × C columnas.'
  },
  {
    type: 'output', concept: 'Modificar un elemento',
    code:
`public class Main {
    public static void main(String[] args) {
        int[][] m = {{1, 2}, {3, 4}};
        m[0][0] = 9;
        System.out.print(m[0][0]);
    }
}`,
    question: '¿Qué imprime?',
    accept: ['9'], answer: '9',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `// C: m[0][0] = 9` }] },
    hints: ['Reasigna [0][0].'], good: 'Escribiste en una casilla.', confuse: 'm[0][0] = 9.', steps: ['1 → 9.'],
    remember: 'Se escribe igual: m[i][j] = valor.'
  },
  {
    type: 'output', concept: 'Sumar una fila',
    code:
`public class Main {
    public static void main(String[] args) {
        int[][] m = {{1, 2}, {3, 4}};
        System.out.print(m[0][0] + m[0][1]);
    }
}`,
    question: '¿Qué imprime?',
    accept: ['3'], answer: '3',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `// C: 1+2 = 3` }] },
    hints: ['Fila 0: 1+2.'], good: 'Sumaste una fila.', confuse: '1+2 = 3.', steps: ['m[0][0]+m[0][1] = 3.'],
    remember: 'Fila: fijas el primer índice, varías el segundo.'
  },
  {
    type: 'output', concept: 'Sumar una columna',
    code:
`public class Main {
    public static void main(String[] args) {
        int[][] m = {{1, 2}, {3, 4}};
        System.out.print(m[0][0] + m[1][0]);
    }
}`,
    question: '¿Qué imprime?',
    accept: ['4'], answer: '4',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `// C: 1+3 = 4` }] },
    hints: ['Columna 0: 1+3.'], good: 'Sumaste una columna.', confuse: '1+3 = 4.', steps: ['m[0][0]+m[1][0] = 4.'],
    remember: 'Columna: fijas el segundo índice, varías el primero.'
  },
  {
    type: 'output', concept: 'Sumar toda la matriz (doble for)',
    code:
`public class Main {
    public static void main(String[] args) {
        int[][] m = {{1, 2}, {3, 4}};
        int s = 0;
        for (int i = 0; i < m.length; i++) {
            for (int j = 0; j < m[i].length; j++) {
                s += m[i][j];
            }
        }
        System.out.print(s);
    }
}`,
    question: '¿Qué imprime?',
    accept: ['10'], answer: '10',
    compare: { note: 'Igual que en C; en Java se usa m.length (filas) y m[i].length (columnas).', langs: [{ id: 'c', code: `for (i=0;i<2;i++) for (j=0;j<2;j++) s+=m[i][j];   // C` }] },
    hints: ['1+2+3+4.'], good: 'Recorriste con ciclos anidados.', confuse: '10.', steps: ['1+2+3+4 = 10.'],
    remember: 'Java: m.length filas, m[i].length columnas.'
  },
  {
    type: 'value', concept: 'Cantidad de elementos',
    code:
`int[][] m = new int[3][4];`,
    question: '¿Cuántos elementos tiene?',
    accept: ['12'], answer: '12',
    compare: { note: 'Filas × columnas, igual que en C.', langs: [{ id: 'c', code: `// C: 3×4 = 12` }] },
    hints: ['3 × 4.'], good: 'Total de casillas.', confuse: '12.', steps: ['3·4 = 12.'],
    remember: 'Total = filas × columnas.'
  },
  {
    type: 'output', concept: 'Suma de la diagonal',
    code:
`public class Main {
    public static void main(String[] args) {
        int[][] m = {{1,2,3},{4,5,6},{7,8,9}};
        System.out.print(m[0][0] + m[1][1] + m[2][2]);
    }
}`,
    question: '¿Qué imprime?',
    accept: ['15'], answer: '15',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `// C: 1+5+9 = 15` }] },
    hints: ['1+5+9.'], good: 'Diagonal principal.', confuse: '15.', steps: ['1+5+9 = 15.'],
    remember: 'Diagonal: m[i][i].'
  },
  {
    type: 'output', concept: 'Sumar una fila con for',
    code:
`public class Main {
    public static void main(String[] args) {
        int[][] m = {{1,2,3},{4,5,6}};
        int s = 0;
        for (int j = 0; j < m[1].length; j++) {
            s += m[1][j];
        }
        System.out.print(s);
    }
}`,
    question: '¿Qué imprime?',
    accept: ['15'], answer: '15',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `// C: fila 1 = 4+5+6 = 15` }] },
    hints: ['Fila 1: 4+5+6.'], good: 'Recorriste una fila.', confuse: '15.', steps: ['4+5+6 = 15.'],
    remember: 'Para sumar la fila i: fija i, recorre j.'
  },
  {
    type: 'output', concept: 'Contar pares en la matriz',
    code:
`public class Main {
    public static void main(String[] args) {
        int[][] m = {{2, 5}, {4, 7}};
        int c = 0;
        for (int i = 0; i < m.length; i++) {
            for (int j = 0; j < m[i].length; j++) {
                if (m[i][j] % 2 == 0) c++;
            }
        }
        System.out.print(c);
    }
}`,
    question: '¿Qué imprime?',
    accept: ['2'], answer: '2',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `// C: pares 2,4 → 2` }] },
    hints: ['2 y 4.'], good: 'Doble recorrido + condición.', confuse: '2 pares.', steps: ['2,4 → 2.'],
    remember: 'Doble for + if cuenta casillas que cumplen.'
  },
  {
    type: 'fill', concept: 'Completar el límite de columnas',
    code:
`int[][] m = new int[2][3];
for (int i = 0; i < m.length; i++) {
    for (int j = 0; j ___ m[i].length; j++) {
        // ...
    }
}`,
    question: 'Escribe el operador del for interno.',
    accept: ['<'], answer: '<',
    compare: { note: 'Igual que en C: índice < tamaño (aquí m[i].length).', langs: [{ id: 'c', code: `for (j=0;j<3;j++) ...   // C` }] },
    hints: ['Índices 0,1,2.'], good: 'Límite correcto.', confuse: 'j < m[i].length.', steps: ['j < columnas.'],
    remember: 'Cada dimensión: índice < su tamaño.'
  },
  {
    type: 'mc', concept: 'Índice de matriz fuera de rango',
    code:
`int[][] m = {{1,2},{3,4}};
System.out.print(m[2][0]);   // <-- bug`,
    question: '¿Qué ocurre?',
    options: ['Lanza ArrayIndexOutOfBoundsException: solo hay filas 0 y 1.', 'Imprime 0.', 'No compila.', 'Funciona.'],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Java lanza excepción; en C sería comportamiento indefinido.', langs: [{ id: 'c', code: `// C: m[2][0] lee memoria inválida sin avisar` }] },
    hints: ['¿Cuántas filas hay?'], good: 'Detectaste el fuera de rango.', confuse: 'Filas 0,1; m[2] no existe.', steps: ['m[2] fuera de rango.'],
    remember: 'Cada dimensión va de 0 a tamaño-1; Java avisa con excepción.'
  },
  {
    type: 'output', concept: 'Máximo de la matriz',
    code:
`public class Main {
    public static void main(String[] args) {
        int[][] m = {{3, 8}, {5, 2}};
        int max = m[0][0];
        for (int i = 0; i < m.length; i++) {
            for (int j = 0; j < m[i].length; j++) {
                if (m[i][j] > max) max = m[i][j];
            }
        }
        System.out.print(max);
    }
}`,
    question: '¿Qué imprime?',
    accept: ['8'], answer: '8',
    compare: { note: 'Patrón del máximo, igual que en C.', langs: [{ id: 'c', code: `// C: max → 8` }] },
    hints: ['El mayor.'], good: 'Máximo en 2D.', confuse: 'max = 8.', steps: ['mayor de 3,8,5,2 = 8.'],
    remember: 'El máximo funciona igual en 2D (doble for).'
  },
  {
    type: 'output', concept: 'Sumar una columna con for',
    code:
`public class Main {
    public static void main(String[] args) {
        int[][] m = {{1,2},{3,4},{5,6}};
        int s = 0;
        for (int i = 0; i < m.length; i++) {
            s += m[i][0];
        }
        System.out.print(s);
    }
}`,
    question: '¿Qué imprime?',
    accept: ['9'], answer: '9',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `// C: columna 0 = 1+3+5 = 9` }] },
    hints: ['Columna 0: 1+3+5.'], good: 'Recorriste una columna.', confuse: '9.', steps: ['1+3+5 = 9.'],
    remember: 'Para la columna j: fija j, recorre i.'
  },
  {
    type: 'output', concept: 'Contar casillas que cumplen',
    code:
`public class Main {
    public static void main(String[] args) {
        int[][] m = {{10, 3}, {8, 15}};
        int c = 0;
        for (int i = 0; i < m.length; i++) {
            for (int j = 0; j < m[i].length; j++) {
                if (m[i][j] >= 8) c++;
            }
        }
        System.out.print(c);
    }
}`,
    question: '¿Qué imprime?',
    accept: ['3'], answer: '3',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `// C: >=8 → 10,8,15 → 3` }] },
    hints: ['10,8,15.'], good: 'Conteo por umbral en 2D.', confuse: '3.', steps: ['10,8,15 cumplen.'],
    remember: 'Doble recorrido + umbral cuenta casillas.'
  },
  {
    type: 'code', concept: 'Escribir el recorrido de una matriz',
    code:
`int[][] m = {{1,2},{3,4}};
int s = 0;
// Suma TODOS los elementos en s:`,
    question: 'Escribe los dos for que suman todos los elementos (usa m.length y m[i].length).',
    accept: [], answer:
`for (int i = 0; i < m.length; i++) {
    for (int j = 0; j < m[i].length; j++) {
        s += m[i][j];
    }
}`,
    selfCheck: true,
    compare: { note: 'Como en C, pero con m.length / m[i].length.', langs: [{ id: 'c', code: `for (i=0;i<2;i++) for (j=0;j<2;j++) s+=m[i][j];   // C` }] },
    hints: ['for de filas y, dentro, de columnas.'], good: 'Doble recorrido estándar.', confuse: 'm.length y m[i].length.', steps: ['for i, for j, s += m[i][j].'],
    remember: 'Recorrer matriz = dos for (filas y columnas).'
  },
  {
    type: 'output', concept: 'Mini reto de juego (contar enemigos)',
    code:
`public class Main {
    public static void main(String[] args) {
        int[][] tablero = {{0,1,0},{1,0,1}};   // 1 = enemigo
        int enemigos = 0;
        for (int i = 0; i < tablero.length; i++) {
            for (int j = 0; j < tablero[i].length; j++) {
                if (tablero[i][j] == 1) enemigos++;
            }
        }
        System.out.print(enemigos);
    }
}`,
    question: '¿Cuántos enemigos hay?',
    accept: ['3'], answer: '3',
    compare: { note: 'Mismo tablero que en C.', langs: [{ id: 'c', code: `// C: tres 1 → 3` }] },
    hints: ['Cuenta los 1.'], good: 'Tablero con matriz.', confuse: '3 enemigos.', steps: ['1 en (0,1),(1,0),(1,2) → 3.'],
    remember: 'Una matriz modela un tablero; recorrerla cuenta lo que hay.'
  },
];
