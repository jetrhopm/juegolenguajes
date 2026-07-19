/* =========================================================================
   LA MAZMORRA DEL CÓDIGO · Java · NIVEL 14 — Referencias y objetos
   Java NO tiene punteros (* ni &). En su lugar:
   - Los tipos primitivos (int, etc.) se pasan POR VALOR (una copia).
   - Los arreglos y objetos se pasan POR REFERENCIA (apuntan al mismo dato).
   Comparamos con los punteros de C donde tiene sentido.
   ========================================================================= */
CONTENT.java[14] = [
  {
    type: 'mc', concept: '¿Java tiene punteros como C?',
    code:
`int n = 5;
// En C: int *p = &n;  (puntero a n)`,
    question: '¿Java tiene punteros con * y & como C?',
    options: [
      'No: Java usa REFERENCIAS automáticas (no hay & ni * a la vista).',
      'Sí, idénticos a C.', 'Sí, pero se llaman macros.', 'Solo en arreglos.'
    ],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Exclusivo conceptual: C maneja direcciones con punteros (& y *). Java los oculta: usa referencias automáticas para objetos y arreglos.' },
    hints: ['¿Ves & o * en Java?'], good: 'Entendiste la gran diferencia con C.', confuse: 'Java no expone punteros; usa referencias.', steps: ['Sin & ni *.'],
    remember: 'Java no tiene punteros explícitos; usa referencias.'
  },
  {
    type: 'output', concept: 'Primitivo por valor (no cambia)',
    code:
`public class Main {
    static void cambia(int x) {
        x = 99;
    }
    public static void main(String[] args) {
        int n = 5;
        cambia(n);
        System.out.print(n);
    }
}`,
    question: '¿Qué imprime?',
    accept: ['5'], answer: '5',
    compare: { note: 'Igual que en C sin punteros: el int se pasa por valor (copia). Para cambiarlo en C usarías un puntero (int *).',
      langs: [{ id: 'c', code: `void cambia(int x){ x = 99; }   // C: tampoco cambia la n real` }] },
    hints: ['cambia recibe una copia.'], good: 'Los primitivos se pasan por valor.', confuse: 'n sigue en 5.', steps: ['cambia trabaja con copia.'],
    remember: 'Los tipos primitivos se pasan por valor (copia).'
  },
  {
    type: 'output', concept: 'Arreglo por referencia (sí cambia)',
    code:
`public class Main {
    static void doble(int[] a) {
        a[0] = a[0] * 2;
    }
    public static void main(String[] args) {
        int[] x = {5};
        doble(x);
        System.out.print(x[0]);
    }
}`,
    question: '¿Qué imprime?',
    accept: ['10'], answer: '10',
    compare: { note: 'Diferencia clave: un arreglo se pasa por REFERENCIA (apunta al mismo dato), así que el método sí lo modifica. En C lograrías esto pasando un puntero.',
      langs: [{ id: 'c', code: `void doble(int *a){ a[0] *= 2; }   // C: hay que usar puntero` }] },
    hints: ['El arreglo no se copia: se comparte.'], good: 'Viste que los arreglos se pasan por referencia.', confuse: 'a y x son el MISMO arreglo → x[0] = 10.', steps: ['a[0]*2 cambia el arreglo real.'],
    remember: 'Los arreglos (y objetos) se pasan por referencia: el método los modifica.'
  },
  {
    type: 'output', concept: 'Dos referencias al mismo arreglo',
    code:
`public class Main {
    public static void main(String[] args) {
        int[] a = {1, 2, 3};
        int[] b = a;
        b[0] = 9;
        System.out.print(a[0]);
    }
}`,
    question: '¿Qué imprime?',
    accept: ['9'], answer: '9',
    compare: { note: 'Exclusivo de Java (referencias): b = a NO copia el arreglo, ambos apuntan al MISMO. Cambiar b[0] cambia a[0].' },
    hints: ['b = a no copia el arreglo.'], good: 'Captaste el "aliasing" de referencias.', confuse: 'a y b son el mismo arreglo → a[0] = 9.', steps: ['b = a: misma referencia.', 'b[0]=9 → a[0]=9.'],
    remember: 'Asignar un arreglo a otra variable comparte la referencia (no copia).'
  },
  {
    type: 'mc', concept: '¿Por qué cambió a[0]?',
    code:
`int[] a = {1, 2, 3};
int[] b = a;
b[0] = 9;`,
    question: '¿Por qué a[0] terminó en 9?',
    options: [
      'Porque b y a apuntan al mismo arreglo (b = a copió la referencia, no el contenido).',
      'Porque los arreglos siempre valen 9.', 'Porque a es final.', 'Es un error de Java.'
    ],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Para tener una copia independiente habría que clonar el arreglo (a.clone() o copiar elemento a elemento).' },
    hints: ['b = a, ¿copia o comparte?'], good: 'Entendiste el alias de referencias.', confuse: 'Comparten el mismo arreglo.', steps: ['Misma referencia → mismo dato.'],
    remember: 'b = a comparte la referencia; para copiar de verdad, clónalo.'
  },
  {
    type: 'output', concept: 'Método que modifica todo el arreglo',
    code:
`public class Main {
    static void inc(int[] a) {
        for (int i = 0; i < a.length; i++) {
            a[i]++;
        }
    }
    public static void main(String[] args) {
        int[] x = {1, 2, 3};
        inc(x);
        System.out.print(x[0] + x[1] + x[2]);
    }
}`,
    question: '¿Qué imprime?',
    accept: ['9'], answer: '9',
    compare: { note: 'El método modifica el arreglo real (referencia).', langs: [{ id: 'c', code: `void inc(int *a, int n){ for(...) a[i]++; }   // C: puntero` }] },
    hints: ['Cada elemento sube 1.'], good: 'El método cambió el arreglo original.', confuse: '{2,3,4} → 9.', steps: ['2+3+4 = 9.'],
    remember: 'Un método puede llenar/modificar un arreglo porque lo recibe por referencia.'
  },
  {
    type: 'output', concept: 'Swap de primitivos NO funciona',
    code:
`public class Main {
    static void swap(int a, int b) {
        int t = a; a = b; b = t;
    }
    public static void main(String[] args) {
        int x = 1, y = 2;
        swap(x, y);
        System.out.print("" + x + y);
    }
}`,
    question: '¿Qué imprime?',
    accept: ['12'], answer: '12',
    compare: { note: 'Diferencia con C: allá un swap con punteros (int *a, int *b) SÍ funciona. En Java, con primitivos por valor, el swap no afecta a x e y.',
      langs: [{ id: 'c', code: `void swap(int *a, int *b){...}   // C: con punteros SÍ intercambia` }] },
    hints: ['swap recibe copias.'], good: 'Viste el límite del paso por valor.', confuse: 'x e y no cambian → "12".', steps: ['swap trabaja con copias.'],
    remember: 'No puedes intercambiar dos primitivos con un método (se pasan por valor).'
  },
  {
    type: 'mc', concept: '¿Cómo intercambiar de verdad en Java?',
    code:
`// Queremos intercambiar dos valores realmente`,
    question: '¿Cómo se logra un intercambio que sí persista en Java?',
    options: [
      'Usando un arreglo (referencia) o haciendo el swap directamente en main; no con un método sobre dos int.',
      'Con punteros como en C.', 'Es imposible en Java.', 'Declarando las variables como global.'
    ],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Como Java no tiene punteros, para que un método modifique datos se usan referencias (arreglos/objetos).' },
    hints: ['Los arreglos sí se pasan por referencia.'], good: 'Buscaste una referencia para que persista.', confuse: 'Con primitivos por valor no se puede.', steps: ['Usa un arreglo o hazlo en main.'],
    remember: 'Para modificar datos desde un método en Java, usa referencias (arreglos/objetos).'
  },
  {
    type: 'output', concept: 'Copia de un primitivo (independiente)',
    code:
`public class Main {
    public static void main(String[] args) {
        int a = 5;
        int b = a;
        b = 10;
        System.out.print(a);
    }
}`,
    question: '¿Qué imprime?',
    accept: ['5'], answer: '5',
    compare: { note: 'Contraste con los arreglos: con primitivos, b = a SÍ copia el valor; cambiar b no afecta a a.', langs: [{ id: 'c', code: `int b = a;   // C: igual, copia` }] },
    hints: ['¿b es copia o comparte?'], good: 'Los primitivos se copian (no se comparten).', confuse: 'a sigue en 5.', steps: ['b = a copia el valor.'],
    remember: 'Primitivos: b = a copia. Arreglos/objetos: b = a comparte la referencia.'
  },
  {
    type: 'output', concept: 'Modificar un arreglo dentro de un método persiste',
    code:
`public class Main {
    static void poner(int[] a) {
        a[1] = 99;
    }
    public static void main(String[] args) {
        int[] x = {0, 0, 0};
        poner(x);
        System.out.print(x[1]);
    }
}`,
    question: '¿Qué imprime?',
    accept: ['99'], answer: '99',
    compare: { note: 'El cambio persiste porque el arreglo se pasa por referencia.' },
    hints: ['a y x son el mismo arreglo.'], good: 'El cambio en el arreglo persiste.', confuse: 'x[1] = 99.', steps: ['poner cambia el arreglo real.'],
    remember: 'Los cambios a un arreglo dentro de un método se ven afuera.'
  },
  {
    type: 'mc', concept: 'Copiar un int vs "copiar" un arreglo',
    code:
`int a = 5;       int[] arr = {5};
int b = a;       int[] brr = arr;`,
    question: '¿Qué diferencia hay entre b = a y brr = arr?',
    options: [
      'b = a copia el valor (independiente); brr = arr comparte la MISMA referencia (mismo arreglo).',
      'Son exactamente iguales.', 'b = a falla.', 'brr = arr copia el arreglo.'
    ],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Esta distinción valor/referencia es central en Java; en C la controlas manualmente con punteros.' },
    hints: ['Uno copia, el otro comparte.'], good: 'Distinguiste valor de referencia.', confuse: 'Primitivo copia; arreglo comparte.', steps: ['b independiente; brr alias.'],
    remember: 'Primitivo = copia de valor; arreglo/objeto = copia de referencia.'
  },
  {
    type: 'mc', concept: 'Referencia nula (NullPointerException)',
    code:
`int[] a = null;
System.out.print(a.length);   // <-- ¿?`,
    question: '¿Qué ocurre?',
    options: [
      'Lanza NullPointerException: a no apunta a ningún arreglo.',
      'Imprime 0.', 'Imprime null.', 'No compila.'
    ],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Exclusivo de Java: una referencia puede ser null (no apunta a nada) y usarla lanza NullPointerException. En C sería un puntero nulo con comportamiento indefinido.' },
    hints: ['a no apunta a nada.'], good: 'Reconociste el NullPointerException.', confuse: 'Usar una referencia null falla en ejecución.', steps: ['a = null → a.length lanza excepción.'],
    remember: 'Usar una referencia null lanza NullPointerException.'
  },
  {
    type: 'fill', concept: 'Completar: pasar un arreglo (sin &)',
    code:
`int[] x = {5};
doble(___);   // en C sería doble(&x[0]); en Java basta el arreglo`,
    question: 'Escribe lo que va dentro de doble( ).',
    accept: ['x'], answer: 'x',
    compare: { note: 'En Java pasas el arreglo directamente (ya es una referencia). En C pasarías una dirección con &.',
      langs: [{ id: 'c', code: `doble(x);   // y la función recibe int *` }] },
    hints: ['El arreglo ya es una referencia.'], good: 'Pasaste el arreglo directo, sin &.', confuse: 'Solo el nombre: x.', steps: ['doble(x).'],
    remember: 'En Java se pasa el arreglo directamente; no hace falta &.'
  },
  {
    type: 'mc', concept: 'Pasar para modificar: C vs Java',
    code:
`// Objetivo: que un método modifique un dato`,
    question: 'Para que un método modifique un dato, ¿qué usa cada lenguaje?',
    options: [
      'C: un puntero (&n y int *). Java: una referencia (un arreglo u objeto).',
      'Ambos usan punteros.', 'Ambos usan referencias con &.', 'No se puede en ninguno.'
    ],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Mismo objetivo, distinto mecanismo: punteros (C) vs referencias (Java).' },
    hints: ['¿& en cuál?'], good: 'Relacionaste punteros (C) con referencias (Java).', confuse: 'C punteros; Java referencias.', steps: ['C: &/*. Java: arreglo/objeto.'],
    remember: 'C modifica con punteros; Java con referencias (arreglos/objetos).'
  },
  {
    type: 'output', concept: 'Devolver el valor (alternativa al puntero)',
    code:
`public class Main {
    static int doble(int x) {
        return x * 2;
    }
    public static void main(String[] args) {
        int n = 5;
        n = doble(n);
        System.out.print(n);
    }
}`,
    question: '¿Qué imprime?',
    accept: ['10'], answer: '10',
    compare: { note: 'Como los primitivos no se modifican por método, lo común en Java es DEVOLVER el valor y reasignar.' },
    hints: ['n = doble(n).'], good: 'Usaste el patrón "devolver y reasignar".', confuse: 'n = 10.', steps: ['doble(5)=10 → n=10.'],
    remember: 'Para "cambiar" un primitivo: devuelve el nuevo valor y reasígnalo.'
  },
  {
    type: 'output', concept: 'Arreglos distintos NO comparten',
    code:
`public class Main {
    public static void main(String[] args) {
        int[] a = {1};
        int[] b = {1};
        b[0] = 9;
        System.out.print(a[0]);
    }
}`,
    question: '¿Qué imprime?',
    accept: ['1'], answer: '1',
    compare: { note: 'Aquí a y b son arreglos DISTINTOS (cada {1} crea uno nuevo). Cambiar b no afecta a a. Distinto de b = a.' },
    hints: ['¿a y b son el mismo arreglo?'], good: 'Viste que dos arreglos creados aparte no se comparten.', confuse: 'Son distintos → a[0] = 1.', steps: ['{1} y {1} son dos arreglos.'],
    remember: 'Comparten referencia solo si una variable se asignó de la otra (b = a).'
  },
  {
    type: 'output', concept: 'Aliasing al pasar a método',
    code:
`public class Main {
    static void poner99(int[] a) {
        a[0] = 99;
    }
    public static void main(String[] args) {
        int[] datos = {1, 2};
        poner99(datos);
        System.out.print(datos[0]);
    }
}`,
    question: '¿Qué imprime?',
    accept: ['99'], answer: '99',
    compare: { note: 'El parámetro a y datos apuntan al mismo arreglo.' },
    hints: ['Mismo arreglo.'], good: 'El método modificó el arreglo de main.', confuse: 'datos[0] = 99.', steps: ['poner99 cambia el arreglo real.'],
    remember: 'Pasar un arreglo a un método comparte la referencia.'
  },
  {
    type: 'output', concept: 'Comparar arreglos con == (referencia)',
    code:
`public class Main {
    public static void main(String[] args) {
        int[] a = {1, 2};
        int[] b = {1, 2};
        System.out.print(a == b);
    }
}`,
    question: '¿Qué imprime? (true / false)',
    accept: ['false'], answer: 'false',
    compare: { note: 'Exclusivo de Java: == entre arreglos compara si son el MISMO objeto (referencia), no su contenido. a y b son arreglos distintos → false.' },
    hints: ['¿a y b son el mismo objeto?'], good: 'Viste que == compara referencias, no contenido.',
    confuse: 'Son dos arreglos distintos, aunque tengan los mismos valores → false.',
    steps: ['a y b son objetos distintos.', 'a == b compara referencias → false.'],
    remember: '== entre arreglos/objetos compara si son el mismo, no su contenido.'
  },
  {
    type: 'code', concept: 'Método que modifica un arreglo',
    code: '// (dentro de la clase)',
    question: 'Escribe en Java un método static que reciba int[] a y duplique su primer elemento (a[0]).',
    accept: [], answer:
`static void duplicaPrimero(int[] a) {
    a[0] = a[0] * 2;
}`,
    selfCheck: true,
    compare: { note: 'En Java basta recibir el arreglo (es referencia). En C recibirías un puntero int *.', langs: [{ id: 'c', code: `void duplicaPrimero(int *a){ a[0] *= 2; }   // C` }] },
    hints: ['Recibe int[] a y modifica a[0].'], good: 'Aprovechaste el paso por referencia.', confuse: 'No hace falta devolver nada.', steps: ['a[0] = a[0] * 2;'],
    remember: 'Recibir un arreglo permite modificarlo (referencia), sin punteros.'
  },
  {
    type: 'output', concept: 'Mini reto de juego (aplicar daño a un arreglo)',
    code:
`public class Main {
    static void dano(int[] vidas, int i, int d) {
        vidas[i] -= d;
    }
    public static void main(String[] args) {
        int[] vidas = {100, 100};
        dano(vidas, 0, 30);
        System.out.print(vidas[0]);
    }
}`,
    question: '¿Con cuánta vida queda el jugador 0?',
    accept: ['70'], answer: '70',
    compare: { note: 'El método modifica el arreglo de vidas porque es una referencia (en C: un puntero).', langs: [{ id: 'c', code: `void dano(int *vidas, int i, int d){ vidas[i] -= d; }   // C` }] },
    hints: ['100 - 30.'], good: 'Modificaste el estado del juego vía referencia.', confuse: 'vidas[0] = 70.', steps: ['100 - 30 = 70.'],
    remember: 'Un arreglo de estado (vidas) se modifica desde métodos por ser referencia.'
  },
];
