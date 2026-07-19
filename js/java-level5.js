/* =========================================================================
   LA MAZMORRA DEL CÓDIGO · Java · NIVEL 5 — Arrays y recorridos (20 ejercicios)
   Espejo de C Nivel 5. Diferencias: se declara int[] a y existe a.length;
   acceder fuera de rango LANZA una excepción (en C es comportamiento indefinido).
   ========================================================================= */
CONTENT.java[5] = [
  {
    type: 'output', concept: 'Acceso por índice (empieza en 0)',
    code:
`public class Main {
    public static void main(String[] args) {
        int[] a = {10, 20, 30};
        System.out.print(a[0]);
    }
}`,
    question: '¿Qué imprime?',
    accept: ['10'], answer: '10',
    compare: { note: 'Igual que en C, pero Java declara int[] a (el índice 0 sigue siendo el primero).',
      langs: [{ id: 'c', code: `int a[] = {10, 20, 30};\nprintf("%d", a[0]);   // C` }] },
    hints: ['a[0] es el primero.'],
    good: 'El índice 0 es el primer elemento.',
    confuse: 'a[0] = 10.',
    steps: ['a[0] = 10.'],
    remember: 'En Java y C el primer elemento es a[0].'
  },
  {
    type: 'output', concept: 'Último por índice',
    code:
`public class Main {
    public static void main(String[] args) {
        int[] a = {10, 20, 30};
        System.out.print(a[2]);
    }
}`,
    question: '¿Qué imprime?',
    accept: ['30'], answer: '30',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `printf("%d", a[2]);   // C: 30` }] },
    hints: ['Índices 0,1,2.'],
    good: 'Ubicaste el último por índice.',
    confuse: 'Último índice es 2.',
    steps: ['a[2] = 30.'],
    remember: 'En un array de n, el último índice es n-1.'
  },
  {
    type: 'value', concept: 'Longitud vs último índice',
    code:
`int[] a = {5, 6, 7, 8};`,
    question: '¿Cuál es el índice del ÚLTIMO elemento?',
    accept: ['3'], answer: '3',
    compare: { note: 'Igual que en C: 4 elementos → índices 0..3. En Java la longitud es a.length.',
      langs: [{ id: 'c', code: `// C: int a[]={5,6,7,8}; último índice 3` }] },
    hints: ['4 elementos, desde 0.'],
    good: 'Distinguiste cantidad de índice final.',
    confuse: '4 elementos → último índice 3.',
    steps: ['Índices 0..3.'],
    remember: 'Longitud n → índices 0..n-1. En Java: a.length.'
  },
  {
    type: 'output', concept: 'Sumar todos (con a.length)',
    code:
`public class Main {
    public static void main(String[] args) {
        int[] a = {1, 2, 3};
        int s = 0;
        for (int i = 0; i < a.length; i++) {
            s += a[i];
        }
        System.out.print(s);
    }
}`,
    question: '¿Qué imprime?',
    accept: ['6'], answer: '6',
    compare: { note: 'Java tiene a.length; en C debes recordar tú el tamaño.',
      langs: [{ id: 'c', code: `for (int i=0;i<3;i++) s += a[i];   // C: sin .length` }] },
    hints: ['1+2+3.'],
    good: 'Recorriste el array con a.length.',
    confuse: '1+2+3 = 6.',
    steps: ['s=1,3,6.'],
    remember: 'En Java usa a.length para el tamaño; en C lo llevas tú.'
  },
  {
    type: 'output', concept: 'Modificar un elemento',
    code:
`public class Main {
    public static void main(String[] args) {
        int[] a = {1, 2, 3};
        a[1] = 9;
        System.out.print(a[1]);
    }
}`,
    question: '¿Qué imprime?',
    accept: ['9'], answer: '9',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `a[1] = 9;   // C` }] },
    hints: ['Cambia el índice 1.'],
    good: 'Asignaste un valor a una posición.',
    confuse: 'a[1] pasa a 9.',
    steps: ['a[1] = 9.'],
    remember: 'Puedes escribir: a[i] = valor.'
  },
  {
    type: 'value', concept: 'Contar elementos',
    code:
`int[] a = {4, 8, 15, 16, 23, 42};`,
    question: '¿Cuántos elementos tiene? (a.length)',
    accept: ['6'], answer: '6',
    compare: { note: 'En Java esto es a.length; en C cuentas a mano.', langs: [{ id: 'c', code: `// C: 6 elementos` }] },
    hints: ['Cuéntalos.'],
    good: 'Contaste los elementos.',
    confuse: '6 valores.',
    steps: ['Son 6.'],
    remember: 'a.length da la cantidad de elementos en Java.'
  },
  {
    type: 'output', concept: 'Suma con elementos iguales',
    code:
`public class Main {
    public static void main(String[] args) {
        int[] a = {5, 5, 5, 5};
        int s = 0;
        for (int i = 0; i < a.length; i++) s += a[i];
        System.out.print(s);
    }
}`,
    question: '¿Qué imprime?',
    accept: ['20'], answer: '20',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `// C: 5·4 → 20` }] },
    hints: ['Cuatro 5.'],
    good: 'Aplicaste recorrido y suma.',
    confuse: '20.',
    steps: ['5+5+5+5 = 20.'],
    remember: 'Recorrer y acumular funciona con cualquier valor.'
  },
  {
    type: 'output', concept: 'Encontrar el máximo',
    code:
`public class Main {
    public static void main(String[] args) {
        int[] a = {3, 9, 2, 7};
        int max = a[0];
        for (int i = 1; i < a.length; i++) {
            if (a[i] > max) max = a[i];
        }
        System.out.print(max);
    }
}`,
    question: '¿Qué imprime?',
    accept: ['9'], answer: '9',
    compare: { note: 'Patrón del máximo idéntico a C.', langs: [{ id: 'c', code: `// C: max → 9` }] },
    hints: ['max guarda el mayor visto.'],
    good: 'Aplicaste el patrón del máximo.',
    confuse: 'max queda en 9.',
    steps: ['max=3 → 9.'],
    remember: 'Máximo: empieza con el primero y actualiza si ves algo mayor.'
  },
  {
    type: 'output', concept: 'Encontrar el mínimo',
    code:
`public class Main {
    public static void main(String[] args) {
        int[] a = {3, 9, 2, 7};
        int min = a[0];
        for (int i = 1; i < a.length; i++) {
            if (a[i] < min) min = a[i];
        }
        System.out.print(min);
    }
}`,
    question: '¿Qué imprime?',
    accept: ['2'], answer: '2',
    compare: { note: 'Patrón del mínimo idéntico a C.', langs: [{ id: 'c', code: `// C: min → 2` }] },
    hints: ['min guarda el menor.'],
    good: 'Aplicaste el patrón del mínimo.',
    confuse: 'min baja a 2.',
    steps: ['min=3 → 2.'],
    remember: 'Mínimo: empieza con el primero y actualiza si ves algo menor.'
  },
  {
    type: 'output', concept: 'Contar pares en el array',
    code:
`public class Main {
    public static void main(String[] args) {
        int[] a = {1, 2, 3, 4, 5, 6};
        int c = 0;
        for (int i = 0; i < a.length; i++) {
            if (a[i] % 2 == 0) c++;
        }
        System.out.print(c);
    }
}`,
    question: '¿Qué imprime?',
    accept: ['3'], answer: '3',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `// C: pares 2,4,6 → 3` }] },
    hints: ['2,4,6.'],
    good: 'Recorrido + condición para contar.',
    confuse: '3 pares.',
    steps: ['Pares: 2,4,6.'],
    remember: 'Recorrer + if = contar los que cumplen.'
  },
  {
    type: 'output', concept: 'Buscar si existe un valor',
    code:
`public class Main {
    public static void main(String[] args) {
        int[] a = {4, 8, 15};
        int existe = 0;
        for (int i = 0; i < a.length; i++) {
            if (a[i] == 15) existe = 1;
        }
        System.out.print(existe);
    }
}`,
    question: '¿Qué imprime?',
    accept: ['1'], answer: '1',
    compare: { note: 'Misma técnica de bandera que en C.', langs: [{ id: 'c', code: `// C: existe → 1` }] },
    hints: ['¿Está el 15?'],
    good: 'Usaste una bandera para la búsqueda.',
    confuse: '15 sí está → 1.',
    steps: ['a[2]==15 → existe=1.'],
    remember: 'Una bandera (0/1) recuerda si algo se encontró.'
  },
  {
    type: 'output', concept: 'Suma de posiciones pares (índices 0,2,...)',
    code:
`public class Main {
    public static void main(String[] args) {
        int[] a = {10, 20, 30, 40};
        int s = 0;
        for (int i = 0; i < a.length; i += 2) {
            s += a[i];
        }
        System.out.print(s);
    }
}`,
    question: '¿Qué imprime?',
    accept: ['40'], answer: '40',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `// C: a[0]+a[2] → 40` }] },
    hints: ['Índices 0 y 2.'],
    good: 'Recorriste solo ciertas posiciones.',
    confuse: 'a[0]+a[2] = 40.',
    steps: ['i=0:10.', 'i=2:40.'],
    remember: 'El paso controla qué índices visitas.'
  },
  {
    type: 'output', concept: 'Posición (índice) de un valor',
    code:
`public class Main {
    public static void main(String[] args) {
        int[] a = {7, 3, 9, 1};
        int pos = -1;
        for (int i = 0; i < a.length; i++) {
            if (a[i] == 9) pos = i;
        }
        System.out.print(pos);
    }
}`,
    question: '¿Qué imprime?',
    accept: ['2'], answer: '2',
    compare: { note: 'Igual que en C: guardas el índice, no el valor.', langs: [{ id: 'c', code: `// C: pos del 9 → 2` }] },
    hints: ['¿En qué posición está el 9?'],
    good: 'Recuperaste el índice, no el valor.',
    confuse: 'El 9 está en el índice 2.',
    steps: ['a[2]==9 → pos=2.'],
    remember: 'Para una posición, guarda i (no a[i]).'
  },
  {
    type: 'fill', concept: 'Completar el límite del recorrido',
    code:
`int[] a = {1, 2, 3, 4, 5};
for (int i = 0; i ___ a.length; i++) {
    System.out.print(a[i]);
}`,
    question: 'Escribe el operador que va en el espacio.',
    accept: ['<'], answer: '<',
    compare: { note: 'Igual que en C: i < tamaño (en Java, a.length).', langs: [{ id: 'c', code: `for (int i=0;i<5;i++) ...   // C` }] },
    hints: ['Índices 0..4.'],
    good: 'Pusiste el límite correcto.',
    confuse: 'i <= a.length se saldría.',
    steps: ['i < a.length cubre 0..4.'],
    remember: 'Recorrer: for (i = 0; i < a.length; i++).'
  },
  {
    type: 'mc', concept: 'Diferencia con C: índice fuera de rango',
    code:
`int[] a = {1, 2, 3};
System.out.print(a[3]);   // <-- algo está mal`,
    question: '¿Qué ocurre en Java?',
    options: [
      'Lanza una excepción (ArrayIndexOutOfBoundsException): índices válidos 0,1,2.',
      'Imprime 0.',
      'Imprime basura sin avisar.',
      'No hay problema.'
    ],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Contraste: Java AVISA con una excepción; C accede a memoria inválida sin avisar.',
      langs: [{ id: 'c', code: `printf("%d", a[3]);   // C: comportamiento indefinido (no avisa)` }] },
    hints: ['¿Java revisa los límites?', 'Con 3 elementos, ¿existe a[3]?'],
    good: 'Notaste que Java verifica los límites del array.',
    confuse: 'Java lanza una excepción; C no avisa (lee memoria inválida).',
    steps: ['3 elementos → 0,1,2.', 'a[3] no existe.', 'Java lanza excepción.'],
    remember: 'Java verifica los límites (excepción); C no (comportamiento indefinido).'
  },
  {
    type: 'output', concept: 'Promedio (suma / cantidad)',
    code:
`public class Main {
    public static void main(String[] args) {
        int[] a = {2, 4, 6, 8};
        int s = 0;
        for (int i = 0; i < a.length; i++) s += a[i];
        System.out.print(s / a.length);
    }
}`,
    question: '¿Qué imprime?',
    accept: ['5'], answer: '5',
    compare: { note: 'Igual que en C (división entera).', langs: [{ id: 'c', code: `// C: 20/4 → 5` }] },
    hints: ['20 / 4.'],
    good: 'Calculaste un promedio.',
    confuse: '20/4 = 5.',
    steps: ['Suma 20.', '20/4 = 5.'],
    remember: 'Promedio = suma / cantidad.'
  },
  {
    type: 'output', concept: 'Contar mayores que un valor',
    code:
`public class Main {
    public static void main(String[] args) {
        int[] a = {5, 12, 7, 20, 3};
        int c = 0;
        for (int i = 0; i < a.length; i++) {
            if (a[i] > 10) c++;
        }
        System.out.print(c);
    }
}`,
    question: '¿Qué imprime?',
    accept: ['2'], answer: '2',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `// C: >10 → 12,20 → 2` }] },
    hints: ['12 y 20.'],
    good: 'Contaste por umbral.',
    confuse: 'Mayores que 10: 2.',
    steps: ['12,20 → 2.'],
    remember: 'Recorrer + umbral = conteo condicional.'
  },
  {
    type: 'output', concept: 'Recorrer al revés',
    code:
`public class Main {
    public static void main(String[] args) {
        int[] a = {1, 2, 3};
        for (int i = a.length - 1; i >= 0; i--) {
            System.out.print(a[i]);
        }
    }
}`,
    question: '¿Qué imprime?',
    accept: ['321'], answer: '321',
    compare: { note: 'Igual que en C: empezar en n-1 (aquí a.length-1).', langs: [{ id: 'c', code: `for (int i=2;i>=0;i--) ...   // C: 321` }] },
    hints: ['a[2],a[1],a[0].'],
    good: 'Recorriste en orden inverso.',
    confuse: 'Imprime 3,2,1.',
    steps: ['i=2,1,0.'],
    remember: 'Al revés: empieza en a.length-1 y baja a 0.'
  },
  {
    type: 'code', concept: 'Escribir un recorrido',
    code:
`int[] a = {7, 8, 9};
// Recorre el array e imprime cada elemento:`,
    question: 'Escribe en Java el for que imprime cada elemento de a (usa a.length).',
    accept: [], answer:
`for (int i = 0; i < a.length; i++) {
    System.out.print(a[i]);
}`,
    selfCheck: true,
    compare: { note: 'Como en C, pero con a.length en vez de un 3 fijo.', langs: [{ id: 'c', code: `for (int i=0;i<3;i++) printf("%d", a[i]);   // C` }] },
    hints: ['i < a.length, imprime a[i].'],
    good: 'Escribiste el recorrido estándar con a.length.',
    confuse: 'a.length evita errores de tamaño.',
    steps: ['for (i=0; i<a.length; i++).'],
    remember: 'Recorrido base en Java: for (i=0; i<a.length; i++).'
  },
  {
    type: 'output', concept: 'Mini reto de juego (inventario)',
    code:
`public class Main {
    public static void main(String[] args) {
        int[] inventario = {2, 0, 5, 1};
        int total = 0;
        for (int i = 0; i < inventario.length; i++) {
            total += inventario[i];
        }
        System.out.print(total);
    }
}`,
    question: '¿Cuántos objetos hay en total?',
    accept: ['8'], answer: '8',
    compare: { note: 'Mismo inventario que en C.', langs: [{ id: 'c', code: `// C: 2+0+5+1 → 8` }] },
    hints: ['2+0+5+1.'],
    good: 'Modelaste un inventario como array y lo sumaste.',
    confuse: '8 objetos.',
    steps: ['Suma 2,0,5,1 → 8.'],
    remember: 'Recorrer un array da totales y conteos.'
  },
];
