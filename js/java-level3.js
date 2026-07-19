/* =========================================================================
   LA MAZMORRA DEL CÓDIGO · Java · NIVEL 3 — Ciclos básicos (20 ejercicios)
   Espejo de C Nivel 3. for/while/do-while son idénticos a C; cambia print.
   ========================================================================= */
CONTENT.java[3] = [
  {
    type: 'output', concept: 'for básico (contador)',
    code:
`public class Main {
    public static void main(String[] args) {
        for (int i = 0; i < 3; i++) {
            System.out.print(i);
        }
    }
}`,
    question: '¿Qué imprime?',
    accept: ['012'], answer: '012',
    compare: { note: 'El for es idéntico a C; solo cambia cómo se imprime.',
      langs: [{ id: 'c', code: `for (int i = 0; i < 3; i++) printf("%d", i);   // C` }] },
    hints: ['i va 0,1,2.'],
    good: 'Seguiste el contador del for.',
    confuse: 'Imprime 0,1,2 y para en 3.',
    steps: ['i=0→0.', 'i=1→1.', 'i=2→2.'],
    remember: 'for (inicio; condición; paso): igual en C y Java.'
  },
  {
    type: 'output', concept: 'for con acumulador',
    code:
`public class Main {
    public static void main(String[] args) {
        int suma = 0;
        for (int i = 1; i <= 3; i++) {
            suma += i;
        }
        System.out.print(suma);
    }
}`,
    question: '¿Qué imprime?',
    accept: ['6'], answer: '6',
    compare: { note: 'El acumulador funciona igual que en C.',
      langs: [{ id: 'c', code: `int suma = 0;\nfor (int i=1;i<=3;i++) suma += i;   // C: 6` }] },
    hints: ['1+2+3.'],
    good: 'Usaste un acumulador.',
    confuse: 'suma crece 1,3,6.',
    steps: ['i=1:1.', 'i=2:3.', 'i=3:6.'],
    remember: 'Un acumulador suma valores a lo largo del ciclo.'
  },
  {
    type: 'output', concept: 'while (contar repeticiones)',
    code:
`public class Main {
    public static void main(String[] args) {
        int i = 0;
        while (i < 4) {
            System.out.print("*");
            i++;
        }
    }
}`,
    question: '¿Cuántos asteriscos imprime?',
    accept: ['4'], answer: '4',
    compare: { note: 'while idéntico a C.',
      langs: [{ id: 'c', code: `int i=0;\nwhile (i<4){ printf("*"); i++; }   // C: 4` }] },
    hints: ['i toma 0,1,2,3.'],
    good: 'Contaste las vueltas del while.',
    confuse: '4 vueltas (0,1,2,3).',
    steps: ['i=0,1,2,3 → 4 vueltas.'],
    remember: 'El while repite mientras su condición sea verdadera.'
  },
  {
    type: 'value', concept: 'while que decrementa',
    code:
`int n = 5;
while (n > 0) {
    n--;
}`,
    question: '¿Cuánto vale n al final?',
    accept: ['0'], answer: '0',
    compare: { note: 'Mismo comportamiento que en C.',
      langs: [{ id: 'c', code: `int n=5;\nwhile (n>0) n--;   // C: n=0` }] },
    hints: ['¿Cuándo deja de ser > 0?'],
    good: 'Viste hasta dónde baja el contador.',
    confuse: 'Para en 0 (0>0 falso).',
    steps: ['n baja a 0.', '0>0 falso.'],
    remember: 'La condición de salida define el valor final.'
  },
  {
    type: 'output', concept: 'do while (corre al menos una vez)',
    code:
`public class Main {
    public static void main(String[] args) {
        int i = 10;
        do {
            System.out.print("hola");
        } while (i < 5);
    }
}`,
    question: '¿Qué imprime?',
    accept: ['hola'], answer: 'hola',
    compare: { note: 'do-while idéntico a C: el cuerpo corre antes de revisar.',
      langs: [{ id: 'c', code: `do { printf("hola"); } while (i < 5);   // C` }] },
    hints: ['do-while revisa AL FINAL.'],
    good: 'Recordaste que do-while corre al menos una vez.',
    confuse: 'i<5 es falso, pero ya imprimió una vez.',
    steps: ['Imprime "hola".', 'i<5 falso.', 'Termina.'],
    remember: 'do-while ejecuta el cuerpo mínimo una vez.'
  },
  {
    type: 'output', concept: 'for con paso de 2',
    code:
`public class Main {
    public static void main(String[] args) {
        for (int i = 0; i < 6; i += 2) {
            System.out.print(i + " ");
        }
    }
}`,
    question: '¿Qué números imprime?',
    accept: ['0 2 4', '024'], answer: '0 2 4',
    compare: { note: 'El paso i += 2 es igual; en Java se concatena con +.',
      langs: [{ id: 'c', code: `for (int i=0;i<6;i+=2) printf("%d ", i);   // C: 0 2 4` }] },
    hints: ['0,2,4 (para en 6).'],
    good: 'Usaste un paso distinto de 1.',
    confuse: 'i toma 0,2,4.',
    steps: ['i=0,2,4.', '6 no cumple <6.'],
    remember: 'El paso del for puede ser i += 2.'
  },
  {
    type: 'value', concept: 'Contar iteraciones',
    code:
`int total = 0;
for (int i = 1; i <= 10; i++) {
    total++;
}`,
    question: '¿Cuánto vale total?',
    accept: ['10'], answer: '10',
    compare: { note: 'Mismo conteo que en C.',
      langs: [{ id: 'c', code: `for (int i=1;i<=10;i++) total++;   // C: 10` }] },
    hints: ['De 1 a 10.'],
    good: 'Contaste las vueltas.',
    confuse: '10 vueltas.',
    steps: ['i de 1 a 10 → 10.'],
    remember: 'for (i=1; i<=n; i++) da n vueltas.'
  },
  {
    type: 'output', concept: 'while con acumulador',
    code:
`public class Main {
    public static void main(String[] args) {
        int s = 0, i = 1;
        while (i <= 5) {
            s += i;
            i++;
        }
        System.out.print(s);
    }
}`,
    question: '¿Qué imprime?',
    accept: ['15'], answer: '15',
    compare: { note: 'Igual que en C.',
      langs: [{ id: 'c', code: `// C: suma 1..5 → 15` }] },
    hints: ['1+2+3+4+5.'],
    good: 'Acumulaste en un while.',
    confuse: 'Incluye el 5: 15.',
    steps: ['s=1,3,6,10,15.'],
    remember: 'La suma 1..n acumula en cada vuelta.'
  },
  {
    type: 'value', concept: 'Acumulador por producto (factorial)',
    code:
`int p = 1;
for (int i = 1; i <= 4; i++) {
    p *= i;
}`,
    question: '¿Cuánto vale p?',
    accept: ['24'], answer: '24',
    compare: { note: 'Igual que en C: el producto inicia en 1.',
      langs: [{ id: 'c', code: `int p=1;\nfor (int i=1;i<=4;i++) p *= i;   // C: 24` }] },
    hints: ['1·2·3·4.'],
    good: 'Usaste un acumulador multiplicativo.',
    confuse: 'Empieza en 1: 24.',
    steps: ['p=1,2,6,24.'],
    remember: 'El acumulador de producto empieza en 1.'
  },
  {
    type: 'output', concept: 'Cuenta regresiva',
    code:
`public class Main {
    public static void main(String[] args) {
        for (int i = 3; i >= 1; i--) {
            System.out.print(i);
        }
    }
}`,
    question: '¿Qué imprime?',
    accept: ['321'], answer: '321',
    compare: { note: 'for descendente, igual que en C.',
      langs: [{ id: 'c', code: `for (int i=3;i>=1;i--) printf("%d", i);   // C: 321` }] },
    hints: ['3,2,1.'],
    good: 'Manejaste un for descendente.',
    confuse: 'Imprime 3,2,1.',
    steps: ['i=3,2,1.'],
    remember: 'Un for puede contar hacia atrás con i--.'
  },
  {
    type: 'output', concept: 'Contar pares en un rango',
    code:
`public class Main {
    public static void main(String[] args) {
        int c = 0;
        for (int i = 1; i <= 10; i++) {
            if (i % 2 == 0) c++;
        }
        System.out.print(c);
    }
}`,
    question: '¿Qué imprime?',
    accept: ['5'], answer: '5',
    compare: { note: 'for + if idéntico a C.',
      langs: [{ id: 'c', code: `// C: cuenta pares 1..10 → 5` }] },
    hints: ['2,4,6,8,10.'],
    good: 'Combinaste ciclo y condición.',
    confuse: '5 pares.',
    steps: ['Pares: 2,4,6,8,10.'],
    remember: 'if dentro de un for cuenta los que cumplen.'
  },
  {
    type: 'output', concept: 'Sumar solo los pares',
    code:
`public class Main {
    public static void main(String[] args) {
        int s = 0;
        for (int i = 1; i <= 6; i++) {
            if (i % 2 == 0) s += i;
        }
        System.out.print(s);
    }
}`,
    question: '¿Qué imprime?',
    accept: ['12'], answer: '12',
    compare: { note: 'Igual que en C.',
      langs: [{ id: 'c', code: `// C: 2+4+6 → 12` }] },
    hints: ['2+4+6.'],
    good: 'Acumulaste de forma condicional.',
    confuse: 'Solo pares: 12.',
    steps: ['s=2,6,12.'],
    remember: 'Acumulador + condición = sumar solo lo que cumple.'
  },
  {
    type: 'output', concept: 'while con expresión acumulada',
    code:
`public class Main {
    public static void main(String[] args) {
        int total = 0, i = 1;
        while (i <= 4) {
            total += i * 2;
            i++;
        }
        System.out.print(total);
    }
}`,
    question: '¿Qué imprime?',
    accept: ['20'], answer: '20',
    compare: { note: 'Igual que en C.',
      langs: [{ id: 'c', code: `// C: 2+4+6+8 → 20` }] },
    hints: ['2+4+6+8.'],
    good: 'Acumulaste una expresión, no solo i.',
    confuse: 'Suma i·2: 20.',
    steps: ['2,4,6,8 → 20.'],
    remember: 'Puedes acumular cualquier expresión en el ciclo.'
  },
  {
    type: 'fill', concept: 'Completar la condición del for',
    code:
`for (int i = 1; i ___ 5; i++) {   // imprimir 1,2,3,4,5
    System.out.print(i);
}`,
    question: 'Escribe el operador que va en el espacio.',
    accept: ['<=', '=<'], answer: '<=',
    compare: { note: 'Mismo operador que en C.',
      langs: [{ id: 'c', code: `for (int i=1;i<=5;i++) ...   // C` }] },
    hints: ['Incluir el 5.'],
    good: 'Incluiste el último valor.',
    confuse: 'Con "<" pararía en 4.',
    steps: ['Para llegar al 5: <=.'],
    remember: 'i <= n incluye n.'
  },
  {
    type: 'mc', concept: 'Detectar el ciclo infinito',
    code:
`int i = 0;
while (i < 5) {
    System.out.print("x");
    // falta algo
}`,
    question: '¿Por qué nunca termina?',
    options: [
      'i nunca cambia: siempre vale 0, así que i < 5 es eternamente verdadero.',
      'System.out.print consume memoria.',
      'Falta declarar i.',
      'while no admite print.'
    ],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Mismo bug que en C: falta i++.',
      langs: [{ id: 'c', code: `while (i<5){ printf("x"); }   // C: igual, infinito` }] },
    hints: ['¿Quién modifica a i?'],
    good: 'Identificaste el ciclo infinito.',
    confuse: 'Sin i++, i sigue en 0.',
    steps: ['i no cambia.', 'i<5 siempre verdadero.'],
    remember: 'Todo while necesita que algo acerque la condición a falso.'
  },
  {
    type: 'output', concept: 'Ciclos anidados (contar)',
    code:
`public class Main {
    public static void main(String[] args) {
        int c = 0;
        for (int i = 1; i <= 2; i++) {
            for (int j = 1; j <= 3; j++) {
                c++;
            }
        }
        System.out.print(c);
    }
}`,
    question: '¿Qué imprime?',
    accept: ['6'], answer: '6',
    compare: { note: 'Ciclos anidados igual que en C.',
      langs: [{ id: 'c', code: `// C: 2×3 → 6` }] },
    hints: ['2 × 3.'],
    good: 'Multiplicaste las vueltas.',
    confuse: '2·3 = 6.',
    steps: ['Externo 2, interno 3.', '2·3 = 6.'],
    remember: 'En ciclos anidados, las vueltas se multiplican.'
  },
  {
    type: 'output', concept: 'Suma de cuadrados',
    code:
`public class Main {
    public static void main(String[] args) {
        int s = 0;
        for (int i = 1; i <= 5; i++) {
            s += i * i;
        }
        System.out.print(s);
    }
}`,
    question: '¿Qué imprime?',
    accept: ['55'], answer: '55',
    compare: { note: 'Igual que en C.',
      langs: [{ id: 'c', code: `// C: 1+4+9+16+25 → 55` }] },
    hints: ['1+4+9+16+25.'],
    good: 'Acumulaste cuadrados.',
    confuse: '55.',
    steps: ['s=1,5,14,30,55.'],
    remember: 'El acumulador puede sumar i*i.'
  },
  {
    type: 'output', concept: 'do while que acumula',
    code:
`public class Main {
    public static void main(String[] args) {
        int n = 1, f = 1;
        do {
            f *= n;
            n++;
        } while (n <= 5);
        System.out.print(f);
    }
}`,
    question: '¿Qué imprime?',
    accept: ['120'], answer: '120',
    compare: { note: 'Igual que en C: 5! con do-while.',
      langs: [{ id: 'c', code: `// C: 1·2·3·4·5 → 120` }] },
    hints: ['1·2·3·4·5.'],
    good: 'Seguiste un acumulador en do-while.',
    confuse: '120.',
    steps: ['f=1,2,6,24,120.'],
    remember: '5! = 120.'
  },
  {
    type: 'code', concept: 'Escribir un ciclo',
    code: '// (dentro de main)',
    question: 'Escribe en Java: un for que imprima los números del 1 al 5.',
    accept: [], answer:
`for (int i = 1; i <= 5; i++) {
    System.out.print(i);
}`,
    selfCheck: true,
    compare: { note: 'Mismo for que en C; cambia print.',
      langs: [{ id: 'c', code: `for (int i=1;i<=5;i++) printf("%d", i);   // C` }] },
    hints: ['Inicia en 1, condición <=5, paso i++.'],
    good: 'Armaste las tres partes del for.',
    confuse: 'Usa i <= 5 para llegar al 5.',
    steps: ['for (i=1; i<=5; i++).'],
    remember: 'for (inicio; condición; paso) { cuerpo }.'
  },
  {
    type: 'output', concept: 'Mini reto de juego (puntos por ronda)',
    code:
`public class Main {
    public static void main(String[] args) {
        int score = 0;
        for (int ronda = 1; ronda <= 3; ronda++) {
            score += ronda * 10;
        }
        System.out.print(score);
    }
}`,
    question: '¿Cuántos puntos tiene al final?',
    accept: ['60'], answer: '60',
    compare: { note: 'Mismo mini-juego que en C.',
      langs: [{ id: 'c', code: `// C: 10+20+30 → 60` }] },
    hints: ['10+20+30.'],
    good: 'Acumulaste puntaje por rondas.',
    confuse: '60.',
    steps: ['+10,+20,+30 → 60.'],
    remember: 'Un ciclo acumula puntaje a lo largo de turnos.'
  },
];
