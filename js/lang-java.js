/* =========================================================================
   LA MAZMORRA DEL CÓDIGO · Java · NIVEL 1 — Variables, tipos y asignaciones (20 ejercicios)
   -------------------------------------------------------------------------
   Refleja los MISMOS conceptos del Nivel 1 de C. Cada ejercicio incluye
   "compare": la misma lógica en el/los lenguaje(s) ya aprendido(s), para
   reforzar la idea: misma implementación, distinta sintaxis.
   Se carga DESPUÉS de exercises.js (que define CONTENT).
   ========================================================================= */

CONTENT.java[1] = [
  {
    type: 'output', concept: 'Variables y suma',
    code:
`public class Main {
    public static void main(String[] args) {
        int monedas = 5;
        monedas = monedas + 3;
        System.out.print(monedas);
    }
}`,
    question: '¿Qué imprime el programa?',
    accept: ['8'], answer: '8',
    compare: {
      note: 'Misma lógica que en C. Cambia la envoltura (clase + main) y se usa System.out.print en lugar de printf.',
      langs: [{ id: 'c', code:
`int monedas = 5;
monedas = monedas + 3;
printf("%d", monedas);   // C` }]
    },
    hints: ['Mira el valor inicial de "monedas".', 'Súmale 3 a ese valor.'],
    good: 'La asignación guarda el resultado de la suma, igual que en C.',
    confuse: 'El lado derecho usa el valor ANTERIOR de la variable.',
    steps: ['monedas = 5.', 'monedas = 5 + 3 → 8.', 'System.out.print imprime 8.'],
    remember: 'La asignación = es idéntica a C; en Java imprimes con System.out.print().'
  },
  {
    type: 'value', concept: 'Reasignación',
    code:
`int x = 10;
x = 4;`,
    question: '¿Cuánto vale x al final?',
    accept: ['4'], answer: '4',
    compare: {
      note: 'Idéntico a C: una nueva asignación reemplaza el valor anterior.',
      langs: [{ id: 'c', code:
`int x = 10;
x = 4;   // C: exactamente igual` }]
    },
    hints: ['La segunda línea reasigna x.', 'El 10 se pierde.'],
    good: 'Viste que asignar reemplaza, no acumula.',
    confuse: 'x = 4 borra el 10 anterior.',
    steps: ['x = 10.', 'x = 4 reemplaza.', 'x vale 4.'],
    remember: 'Cada asignación sobrescribe el valor previo (igual que en C).'
  },
  {
    type: 'output', concept: 'Resta',
    code:
`public class Main {
    public static void main(String[] args) {
        int vida = 20;
        vida = vida - 7;
        System.out.print(vida);
    }
}`,
    question: '¿Qué imprime?',
    accept: ['13'], answer: '13',
    compare: {
      note: 'La resta es igual en ambos; solo cambia cómo se imprime.',
      langs: [{ id: 'c', code:
`int vida = 20;
vida = vida - 7;
printf("%d", vida);   // C` }]
    },
    hints: ['Valor de vida antes de restar.', '20 - 7.'],
    good: 'Restaste sobre el valor actual.',
    confuse: 'Usa el valor de vida (20) antes de restar.',
    steps: ['vida = 20.', 'vida = 20 - 7 → 13.', 'Imprime 13.'],
    remember: 'vida = vida - 7: toma el valor, resta y vuelve a guardar.'
  },
  {
    type: 'output', concept: 'Multiplicación',
    code:
`public class Main {
    public static void main(String[] args) {
        int poder = 6;
        poder = poder * 2;
        System.out.print(poder);
    }
}`,
    question: '¿Qué imprime?',
    accept: ['12'], answer: '12',
    compare: {
      note: 'El operador * es idéntico en C y Java.',
      langs: [{ id: 'c', code:
`int poder = 6;
poder = poder * 2;
printf("%d", poder);   // C` }]
    },
    hints: ['6 por 2.'],
    good: 'Multiplicaste el valor actual.',
    confuse: '* es multiplicación.',
    steps: ['poder = 6.', 'poder = 6 * 2 → 12.', 'Imprime 12.'],
    remember: 'El operador * multiplica igual en todos estos lenguajes.'
  },
  {
    type: 'output', concept: 'División entera (int)',
    code:
`public class Main {
    public static void main(String[] args) {
        int r = 10 / 3;
        System.out.print(r);
    }
}`,
    question: '¿Qué imprime?',
    accept: ['3'], answer: '3',
    compare: {
      note: 'Misma regla que en C: dividir dos enteros descarta los decimales.',
      langs: [{ id: 'c', code:
`int r = 10 / 3;
printf("%d", r);   // C: también imprime 3` }]
    },
    hints: ['10 entre 3 no es exacto.', 'Con int se descarta el decimal.'],
    good: 'Recordaste la división entera, igual que en C.',
    confuse: '10/3 NO es 3.33: con int se queda en 3.',
    steps: ['10 / 3 = 3.33...', 'Como r es int, se queda con 3.', 'Imprime 3.'],
    remember: 'Java y C comparten la división entera: int / int trunca el decimal.'
  },
  {
    type: 'output', concept: 'Módulo %',
    code:
`public class Main {
    public static void main(String[] args) {
        int r = 10 % 3;
        System.out.print(r);
    }
}`,
    question: '¿Qué imprime?',
    accept: ['1'], answer: '1',
    compare: {
      note: 'El operador % (residuo) funciona igual en C y Java.',
      langs: [{ id: 'c', code:
`int r = 10 % 3;
printf("%d", r);   // C: imprime 1` }]
    },
    hints: ['% da el resto, no el cociente.', '10 entre 3 sobra...'],
    good: 'Usaste el módulo como resto, igual que en C.',
    confuse: '% es residuo, no porcentaje.',
    steps: ['10 / 3 = 3 y sobra 1.', '10 % 3 = 1.', 'Imprime 1.'],
    remember: 'El % devuelve el residuo, idéntico en C y Java.'
  },
  {
    type: 'output', concept: 'Incremento ++',
    code:
`public class Main {
    public static void main(String[] args) {
        int n = 5;
        n++;
        System.out.print(n);
    }
}`,
    question: '¿Qué imprime?',
    accept: ['6'], answer: '6',
    compare: {
      note: 'n++ existe igual en C y Java.',
      langs: [{ id: 'c', code:
`int n = 5;
n++;
printf("%d", n);   // C: imprime 6` }]
    },
    hints: ['n++ suma 1.'],
    good: '++ aumenta en 1, igual que en C.',
    confuse: 'n++ es n = n + 1.',
    steps: ['n = 5.', 'n++ → 6.', 'Imprime 6.'],
    remember: 'El incremento ++ es idéntico en C y Java.'
  },
  {
    type: 'value', concept: 'Decremento --',
    code:
`int energia = 8;
energia--;
energia--;`,
    question: '¿Cuánto vale energia al final?',
    accept: ['6'], answer: '6',
    compare: {
      note: 'Mismo operador -- que en C.',
      langs: [{ id: 'c', code:
`int energia = 8;
energia--;
energia--;   // C: igual` }]
    },
    hints: ['Cada -- resta 1.', 'Se ejecuta dos veces.'],
    good: 'Aplicaste el decremento dos veces.',
    confuse: 'Hay dos "--": se resta 2 en total.',
    steps: ['energia = 8.', 'energia-- → 7.', 'energia-- → 6.'],
    remember: 'n-- resta 1, igual que en C.'
  },
  {
    type: 'output', concept: 'Operador +=',
    code:
`public class Main {
    public static void main(String[] args) {
        int score = 4;
        score += 6;
        System.out.print(score);
    }
}`,
    question: '¿Qué imprime?',
    accept: ['10'], answer: '10',
    compare: {
      note: 'Los operadores compuestos (+=) son iguales en C y Java.',
      langs: [{ id: 'c', code:
`int score = 4;
score += 6;
printf("%d", score);   // C: imprime 10` }]
    },
    hints: ['score += 6 es score = score + 6.'],
    good: 'Tradujiste += como acumular, igual que en C.',
    confuse: '+= acumula, no reemplaza.',
    steps: ['score = 4.', 'score += 6 → 10.', 'Imprime 10.'],
    remember: 'x += a equivale a x = x + a, en C y en Java.'
  },
  {
    type: 'value', concept: 'Combinar -= y *=',
    code:
`int x = 20;
x -= 5;
x *= 2;`,
    question: '¿Cuánto vale x al final?',
    accept: ['30'], answer: '30',
    compare: {
      note: 'Idéntico a C: cada línea usa el valor más reciente.',
      langs: [{ id: 'c', code:
`int x = 20;
x -= 5;
x *= 2;   // C: igual, x = 30` }]
    },
    hints: ['Resuelve línea por línea.', 'El *= usa el nuevo valor (15).'],
    good: 'Respetaste el orden, igual que en C.',
    confuse: '*= usa 15, no el 20 original.',
    steps: ['x = 20.', 'x -= 5 → 15.', 'x *= 2 → 30.'],
    remember: 'Las instrucciones se ejecutan en orden; cada una usa el valor más reciente.'
  },
  {
    type: 'output', concept: 'División y módulo juntos',
    code:
`public class Main {
    public static void main(String[] args) {
        int t = 17;
        System.out.print(t / 5 + " " + t % 5);
    }
}`,
    question: '¿Qué imprime? (escribe los dos números)',
    accept: ['3 2', '32'], answer: '3 2',
    compare: {
      note: 'Misma lógica. En C se imprime con printf y dos %d; en Java se concatena con +.',
      langs: [{ id: 'c', code:
`int t = 17;
printf("%d %d", t / 5, t % 5);   // C: "3 2"` }]
    },
    hints: ['t / 5 es el cociente.', 't % 5 es el resto.'],
    good: 'Distinguiste cociente y resto, igual que en C.',
    confuse: 'En Java, " " concatena texto; el resultado es "3 2".',
    steps: ['17 / 5 = 3.', '17 % 5 = 2.', 'Imprime "3 2".'],
    remember: 'Con enteros: / da cociente y % da residuo (en C y Java).'
  },
  {
    type: 'output', concept: 'Trampa: división entera guardada en double',
    code:
`public class Main {
    public static void main(String[] args) {
        double promedio = 7 / 2;
        System.out.print(promedio);
    }
}`,
    question: '¿Qué imprime?',
    accept: ['3.0', '3,0'], answer: '3.0',
    compare: {
      note: 'La MISMA trampa que en C: 7 y 2 son enteros, así que 7/2 = 3 antes de guardarse en el double.',
      langs: [{ id: 'c', code:
`float promedio = 7 / 2;
printf("%.1f", promedio);   // C: también 3.0` }]
    },
    hints: ['7 y 2 son enteros.', '7/2 = 3 (entera) antes de guardarse.'],
    good: 'Detectaste que mandan los operandos, no el tipo destino.',
    confuse: 'Aunque promedio sea double, 7/2 = 3 → 3.0. Usa 7.0/2 para 3.5.',
    steps: ['7 y 2 son int → 7/2 = 3.', 'Ese 3 se guarda como double → 3.0.', 'Imprime 3.0.'],
    remember: 'El tipo de la operación depende de los operandos, no de dónde se guarda (igual que en C).'
  },
  {
    type: 'output', concept: 'char es un número (ASCII/Unicode)',
    code:
`public class Main {
    public static void main(String[] args) {
        char c = 'A';
        System.out.print((int) c);
    }
}`,
    question: '¿Qué imprime? (pista: A es 65)',
    accept: ['65'], answer: '65',
    compare: {
      note: 'Mismo concepto que en C. En C basta %d; en Java se convierte con (int).',
      langs: [{ id: 'c', code:
`char c = 'A';
printf("%d", c);   // C: imprime 65` }]
    },
    hints: ['Un char guarda un número.', '(int) c muestra ese número.'],
    good: 'Entendiste que un char por dentro es un número, igual que en C.',
    confuse: 'Con (int) ves el código numérico, no la letra.',
    steps: ["c = 'A' guarda el código 65.", '(int) c → 65.', 'Imprime 65.'],
    remember: 'Un char es un número (ASCII/Unicode); en Java conviértelo con (int).'
  },
  {
    type: 'fill', concept: 'Completar: elegir el operador',
    code:
`int total = 10;
total ___ 5;   // queremos que total quede en 15`,
    question: 'Escribe el operador que va en el espacio (solo el símbolo).',
    accept: ['+=', '=+'], answer: '+=',
    compare: {
      note: 'El operador += es el mismo en C y Java.',
      langs: [{ id: 'c', code:
`int total = 10;
total += 5;   // C: igual` }]
    },
    hints: ['Necesitas SUMAR 5 a lo que ya hay.', 'Operador compacto de acumulación.'],
    good: 'Elegiste el operador de acumulación correcto.',
    confuse: 'Con "=" borrarías el 10; usa += para acumular.',
    steps: ['total = 10.', 'total += 5 → 15.', 'El operador es +=.'],
    remember: 'Usa += para sumar sobre el valor actual (igual en C y Java).'
  },
  {
    type: 'mc', concept: 'Tipado fuerte: encontrar el error',
    code:
`public class Main {
    public static void main(String[] args) {
        int x = 5.5;   // <-- algo está mal
        System.out.print(x);
    }
}`,
    question: '¿Cuál es el error?',
    options: [
      'Falta declarar x.',
      'Un int no acepta un decimal: debe ser double x = 5.5; o int x = (int) 5.5;',
      'System.out.print no existe.',
      'Falta el punto y coma.'
    ],
    accept: ['b', '2'], answer: 'b',
    compare: {
      note: 'Diferencia clave: Java es MÁS estricto. En C esto compila y trunca a 5; en Java NO compila sin conversión.',
      langs: [{ id: 'c', code:
`int x = 5.5;   // C: compila (con aviso) y x = 5
printf("%d", x);` }]
    },
    hints: ['5.5 es un decimal (double).', 'Java no deja meter un double en un int sin convertir.'],
    good: 'Notaste que Java es estricto con los tipos.',
    confuse: 'En Java esto es error de compilación; en C solo trunca a 5.',
    steps: ['5.5 es double.', 'int no acepta double sin (int).', 'Solución: double x = 5.5; o int x = (int) 5.5;'],
    remember: 'Java tiene tipado más estricto que C: no convierte double→int automáticamente.'
  },
  {
    type: 'output', concept: 'Cadena de operaciones compuestas',
    code:
`public class Main {
    public static void main(String[] args) {
        int x = 4;
        x += 2;
        x *= 3;
        x -= 1;
        System.out.print(x);
    }
}`,
    question: '¿Qué imprime?',
    accept: ['17'], answer: '17',
    compare: {
      note: 'Misma secuencia que en C; solo cambia la forma de imprimir.',
      langs: [{ id: 'c', code:
`int x = 4;
x += 2; x *= 3; x -= 1;
printf("%d", x);   // C: 17` }]
    },
    hints: ['Línea por línea.', 'Tras x += 2, x vale 6.'],
    good: 'Seguiste el valor a través de varias operaciones.',
    confuse: 'Cada paso usa el resultado del anterior.',
    steps: ['x = 4.', 'x += 2 → 6.', 'x *= 3 → 18.', 'x -= 1 → 17.'],
    remember: 'Lleva una "cuenta viva" del valor en cada línea (vale para C y Java).'
  },
  {
    type: 'output', concept: 'Módulo para paridad',
    code:
`public class Main {
    public static void main(String[] args) {
        int n = 9;
        System.out.print(n % 2);
    }
}`,
    question: '¿Qué imprime?',
    accept: ['1'], answer: '1',
    compare: {
      note: 'n % 2 como prueba par/impar es igual en C y Java.',
      langs: [{ id: 'c', code:
`int n = 9;
printf("%d", n % 2);   // C: 1 (impar)` }]
    },
    hints: ['% 2 da el resto al dividir entre 2.', 'Impar → 1, par → 0.'],
    good: 'Usaste % 2 para paridad, igual que en C.',
    confuse: '9 es impar → 1.',
    steps: ['9 / 2 = 4 y sobra 1.', '9 % 2 = 1.', 'Imprime 1.'],
    remember: 'n % 2 == 0 es par; == 1 es impar (en C y Java).'
  },
  {
    type: 'output', concept: 'División real (double)',
    code:
`public class Main {
    public static void main(String[] args) {
        double r = 9.0 / 2;
        System.out.print(r);
    }
}`,
    question: '¿Qué imprime?',
    accept: ['4.5', '4,5'], answer: '4.5',
    compare: {
      note: 'Igual que en C: basta un operando decimal (9.0) para que la división sea real.',
      langs: [{ id: 'c', code:
`double r = 9.0 / 2;
printf("%.1f", r);   // C: 4.5` }]
    },
    hints: ['9.0 es decimal (double).', 'Un operando decimal hace la división real.'],
    good: 'Notaste que 9.0 fuerza división real, igual que en C.',
    confuse: 'A diferencia de 7/2, aquí 9.0 da 4.5.',
    steps: ['9.0 es double.', '9.0 / 2 = 4.5.', 'Imprime 4.5.'],
    remember: 'Con un operando decimal, la división conserva decimales (C y Java).'
  },
  {
    type: 'code', concept: 'Convertir lógica a código',
    code: '// (sin código previo)',
    question: 'Escribe en Java: declara un entero llamado "puntos" con valor 0 y luego súmale 50.',
    accept: [], answer:
`int puntos = 0;
puntos += 50;   // también: puntos = puntos + 50;`,
    selfCheck: true,
    compare: {
      note: 'La declaración y la suma son iguales que en C; en Java irían dentro de un main.',
      langs: [{ id: 'c', code:
`int puntos = 0;
puntos += 50;   // C: idéntico` }]
    },
    hints: ['Declara: tipo, nombre y valor.', 'Acumula con += o puntos = puntos + 50.'],
    good: 'Declaraste el tipo y acumulaste.',
    confuse: 'Cada instrucción termina en ; y se declara el tipo (int).',
    steps: ['int puntos = 0;', 'puntos += 50;', 'puntos = 50.'],
    remember: 'Patrón base: declarar (tipo nombre = valor;) y luego modificar. Igual en C y Java.'
  },
  {
    type: 'output', concept: 'Mini reto de juego (acumulador)',
    code:
`public class Main {
    public static void main(String[] args) {
        int vida = 100;
        int dano = 30;
        vida -= dano;       // golpe
        vida -= dano;       // otro golpe
        int pocion = 20;
        vida += pocion;     // se cura
        System.out.print(vida);
    }
}`,
    question: '¿Con cuánta vida termina el jugador?',
    accept: ['60'], answer: '60',
    compare: {
      note: 'El mismo mini-juego que en C: la vida es un acumulador que sube y baja por eventos.',
      langs: [{ id: 'c', code:
`int vida = 100, dano = 30;
vida -= dano; vida -= dano;
int pocion = 20; vida += pocion;
printf("%d", vida);   // C: 60` }]
    },
    hints: ['Aplica los golpes y luego la poción.', '100 - 30 - 30 + 20.'],
    good: 'Modelaste la vida como acumulador, igual que en C.',
    confuse: 'Respeta el orden: dos -=30 y luego +=20.',
    steps: ['vida = 100.', 'vida -= 30 → 70.', 'vida -= 30 → 40.', 'vida += 20 → 60.'],
    remember: 'En juegos, la vida es un acumulador modificado por eventos en orden (C y Java).'
  },
];
