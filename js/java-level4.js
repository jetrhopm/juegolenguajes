/* =========================================================================
   LA MAZMORRA DEL CÓDIGO · Java · NIVEL 4 — Control de flujo (20 ejercicios)
   Espejo de C Nivel 4. break/continue/return idénticos a C.
   ========================================================================= */
CONTENT.java[4] = [
  {
    type: 'output', concept: 'break (salir del ciclo)',
    code:
`public class Main {
    public static void main(String[] args) {
        for (int i = 0; i < 10; i++) {
            if (i == 3) break;
            System.out.print(i);
        }
    }
}`,
    question: '¿Qué imprime?',
    accept: ['012'], answer: '012',
    compare: { note: 'break es idéntico a C.', langs: [{ id: 'c', code: `if (i == 3) break;   // C: igual → "012"` }] },
    hints: ['break corta el ciclo.'],
    good: 'break detiene el ciclo por completo.',
    confuse: 'En i==3 rompe antes de imprimir.',
    steps: ['0,1,2 imprimen.', 'i=3 break.'],
    remember: 'break termina el ciclo de inmediato.'
  },
  {
    type: 'output', concept: 'continue (saltar una iteración)',
    code:
`public class Main {
    public static void main(String[] args) {
        for (int i = 0; i < 5; i++) {
            if (i == 2) continue;
            System.out.print(i);
        }
    }
}`,
    question: '¿Qué imprime?',
    accept: ['0134'], answer: '0134',
    compare: { note: 'continue idéntico a C.', langs: [{ id: 'c', code: `if (i == 2) continue;   // C: "0134"` }] },
    hints: ['Salta el 2.'],
    good: 'continue salta solo esa vuelta.',
    confuse: 'Se omite el 2, sigue con 3 y 4.',
    steps: ['0,1 imprimen.', '2 salta.', '3,4 imprimen.'],
    remember: 'continue salta el resto de ESA vuelta.'
  },
  {
    type: 'output', concept: 'break al final del cuerpo',
    code:
`public class Main {
    public static void main(String[] args) {
        for (int i = 1; i <= 5; i++) {
            System.out.print(i);
            if (i == 2) break;
        }
    }
}`,
    question: '¿Qué imprime?',
    accept: ['12'], answer: '12',
    compare: { note: 'El orden print/break importa, igual que en C.', langs: [{ id: 'c', code: `// C: "12"` }] },
    hints: ['Imprime antes de romper.'],
    good: 'El orden printf/break importa.',
    confuse: 'El 2 sí sale, luego break.',
    steps: ['i=1:1.', 'i=2:2, luego break.'],
    remember: 'El efecto de break depende de su posición.'
  },
  {
    type: 'value', concept: '¿Dónde se detiene?',
    code:
`int i;
for (i = 0; i < 100; i++) {
    if (i == 7) break;
}`,
    question: '¿Cuánto vale i al salir?',
    accept: ['7'], answer: '7',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `// C: i = 7` }] },
    hints: ['Rompe en i==7.'],
    good: 'i conserva el valor del break.',
    confuse: 'i se queda en 7.',
    steps: ['i sube a 7.', 'break.'],
    remember: 'Tras break, el contador conserva su valor.'
  },
  {
    type: 'output', concept: 'continue para saltar pares',
    code:
`public class Main {
    public static void main(String[] args) {
        for (int i = 1; i <= 5; i++) {
            if (i % 2 == 0) continue;
            System.out.print(i);
        }
    }
}`,
    question: '¿Qué imprime?',
    accept: ['135'], answer: '135',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `// C: "135"` }] },
    hints: ['Quedan los impares.'],
    good: 'Filtraste con continue.',
    confuse: 'Salta 2 y 4.',
    steps: ['1,3,5 imprimen.'],
    remember: 'continue + condición = procesar solo algunos.'
  },
  {
    type: 'output', concept: 'return termina el método',
    code:
`public class Main {
    static int valor() {
        return 5;
        // lo de abajo nunca corre
    }
    public static void main(String[] args) {
        System.out.print(valor());
    }
}`,
    question: '¿Qué imprime?',
    accept: ['5'], answer: '5',
    compare: { note: 'return corta la función igual que en C; en Java los métodos van en una clase (static).',
      langs: [{ id: 'c', code: `int valor(){ return 5; }   // C: función libre` }] },
    hints: ['return entrega y sale.'],
    good: 'return corta la ejecución del método.',
    confuse: 'Lo posterior a return no corre.',
    steps: ['valor() devuelve 5.'],
    remember: 'return entrega un valor y termina el método al instante.'
  },
  {
    type: 'output', concept: 'break en while(true)',
    code:
`public class Main {
    public static void main(String[] args) {
        int i = 0;
        while (true) {
            if (i >= 3) break;
            System.out.print(i);
            i++;
        }
    }
}`,
    question: '¿Qué imprime?',
    accept: ['012'], answer: '012',
    compare: { note: 'En C se escribe while(1); en Java, while(true).',
      langs: [{ id: 'c', code: `while (1) { ... break; }   // C usa 1` }] },
    hints: ['¿Cuándo rompe?'],
    good: 'Controlaste un while "infinito" con break.',
    confuse: 'Imprime 0,1,2 y rompe en i>=3.',
    steps: ['0,1,2 imprimen.', 'i=3 break.'],
    remember: 'Java usa while(true); C usa while(1). El break define la salida.'
  },
  {
    type: 'value', concept: 'Acumular hasta romper',
    code:
`int s = 0;
for (int i = 1; i <= 10; i++) {
    s += i;
    if (s >= 10) break;
}`,
    question: '¿Cuánto vale s al salir?',
    accept: ['10'], answer: '10',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `// C: s = 10` }] },
    hints: ['1,3,6,10.'],
    good: 'Detuviste la acumulación al llegar a la meta.',
    confuse: 'Rompe al llegar a 10.',
    steps: ['s=1,3,6,10 → break.'],
    remember: 'break detiene en cuanto se alcanza una meta.'
  },
  {
    type: 'output', concept: 'continue antes de acumular',
    code:
`public class Main {
    public static void main(String[] args) {
        int s = 0;
        for (int i = 1; i <= 5; i++) {
            if (i == 3) continue;
            s += i;
        }
        System.out.print(s);
    }
}`,
    question: '¿Qué imprime?',
    accept: ['12'], answer: '12',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `// C: 1+2+4+5 → 12` }] },
    hints: ['Salta el 3.'],
    good: 'Combinaste continue con un acumulador.',
    confuse: 'El 3 no se suma: 12.',
    steps: ['Suma 1,2,4,5.'],
    remember: 'continue salta el acumulador en esa vuelta.'
  },
  {
    type: 'output', concept: 'return de un contador',
    code:
`public class Main {
    static int contar() {
        int c = 0;
        for (int i = 0; i < 4; i++) c++;
        return c;
    }
    public static void main(String[] args) {
        System.out.print(contar());
    }
}`,
    question: '¿Qué imprime?',
    accept: ['4'], answer: '4',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `// C: cuenta 4 vueltas → 4` }] },
    hints: ['4 vueltas.'],
    good: 'Devolviste un valor calculado en un método.',
    confuse: 'c llega a 4.',
    steps: ['4 vueltas → return 4.'],
    remember: 'Un método puede calcular en un ciclo y devolver el resultado.'
  },
  {
    type: 'output', concept: 'continue con varios valores',
    code:
`public class Main {
    public static void main(String[] args) {
        for (int i = 1; i <= 6; i++) {
            if (i == 2 || i == 4) continue;
            System.out.print(i);
        }
    }
}`,
    question: '¿Qué imprime?',
    accept: ['1356'], answer: '1356',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `// C: "1356"` }] },
    hints: ['Salta 2 y 4.'],
    good: 'Saltaste varios valores con una condición.',
    confuse: 'Quedan 1,3,5,6.',
    steps: ['Omite 2 y 4.'],
    remember: 'continue puede combinar casos con ||.'
  },
  {
    type: 'output', concept: 'return temprano (método booleano)',
    code:
`public class Main {
    static int esPar(int n) {
        if (n % 2 == 0) return 1;
        return 0;
    }
    public static void main(String[] args) {
        System.out.print(esPar(7));
    }
}`,
    question: '¿Qué imprime?',
    accept: ['0'], answer: '0',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `// C: esPar(7) → 0` }] },
    hints: ['7 no es par.'],
    good: 'Seguiste el camino de los return.',
    confuse: '7%2 ≠ 0 → return 0.',
    steps: ['¿7%2==0? No.', 'return 0.'],
    remember: 'Un return temprano sale en cuanto se conoce la respuesta.'
  },
  {
    type: 'value', concept: 'Romper en el primero que cumple',
    code:
`int i;
for (i = 1; i <= 20; i++) {
    if (i * i >= 30) break;
}`,
    question: '¿Cuánto vale i al salir?',
    accept: ['6'], answer: '6',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `// C: i = 6 (6²=36)` }] },
    hints: ['5²=25, 6²=36.'],
    good: 'Usaste break como búsqueda.',
    confuse: '6²=36 ≥ 30 → i=6.',
    steps: ['i=5: 25<30.', 'i=6: 36≥30 break.'],
    remember: 'break encuentra el "primero que cumple".'
  },
  {
    type: 'fill', concept: 'Completar: saltar múltiplos de 3',
    code:
`for (int i = 1; i <= 9; i++) {
    if (i % 3 == 0) ___;   // saltar 3, 6, 9
    System.out.print(i);
}`,
    question: 'Escribe la palabra clave que va en el espacio.',
    accept: ['continue'], answer: 'continue',
    compare: { note: 'Misma palabra clave que en C.', langs: [{ id: 'c', code: `if (i % 3 == 0) continue;   // C` }] },
    hints: ['Saltar esa vuelta, no cortar.'],
    good: 'Elegiste saltar sin terminar el ciclo.',
    confuse: 'break cortaría todo.',
    steps: ['Omitir 3,6,9 pero seguir → continue.'],
    remember: 'continue = saltar esta vuelta; break = terminar.'
  },
  {
    type: 'mc', concept: 'break vs continue (confusión)',
    code:
`// Objetivo: imprimir los impares 1 3 5
for (int i = 1; i <= 5; i++) {
    if (i % 2 == 0) break;   // <-- bug
    System.out.print(i);
}`,
    question: '¿Por qué NO imprime 1 3 5?',
    options: [
      'Usa break: en el primer par (2) corta el ciclo y nunca llega a 3 y 5; debería ser continue.',
      'print solo imprime una vez.',
      'El for empieza en 1.',
      'Falta declarar i.'
    ],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Mismo bug que en C.', langs: [{ id: 'c', code: `if (i%2==0) break;   // C: mismo error` }] },
    hints: ['¿Qué pasa en i=2?'],
    good: 'Distinguiste break de continue.',
    confuse: 'break aborta; continue saltaría.',
    steps: ['i=1 imprime.', 'i=2 break.', 'Debió usar continue.'],
    remember: 'Para saltar y seguir, usa continue; break aborta todo.'
  },
  {
    type: 'output', concept: 'continue y break juntos',
    code:
`public class Main {
    public static void main(String[] args) {
        int s = 0;
        for (int i = 1; i <= 10; i++) {
            if (i % 2 == 0) continue;
            if (i > 7) break;
            s += i;
        }
        System.out.print(s);
    }
}`,
    question: '¿Qué imprime?',
    accept: ['16'], answer: '16',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `// C: impares 1,3,5,7 → 16` }] },
    hints: ['Impares 1,3,5,7.'],
    good: 'Coordinaste continue y break.',
    confuse: 'En i=9 (impar, >7) rompe antes de sumar.',
    steps: ['Suma 1,3,5,7 → 16.', 'i=9 break.'],
    remember: 'continue filtra, break define la salida.'
  },
  {
    type: 'output', concept: 'return de una suma',
    code:
`public class Main {
    static int suma(int n) {
        int s = 0;
        for (int i = 1; i <= n; i++) s += i;
        return s;
    }
    public static void main(String[] args) {
        System.out.print(suma(4));
    }
}`,
    question: '¿Qué imprime?',
    accept: ['10'], answer: '10',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `// C: 1+2+3+4 → 10` }] },
    hints: ['1+2+3+4.'],
    good: 'Combinaste ciclo, acumulador y return.',
    confuse: 'suma(4)=10.',
    steps: ['1+2+3+4 = 10.'],
    remember: 'Un método encapsula un ciclo y devuelve su resultado.'
  },
  {
    type: 'output', concept: 'break en ciclos anidados',
    code:
`public class Main {
    public static void main(String[] args) {
        int c = 0;
        for (int i = 0; i < 5; i++) {
            for (int j = 0; j < 5; j++) {
                if (i + j == 3) break;
                c++;
            }
        }
        System.out.print(c);
    }
}`,
    question: '¿Qué imprime?',
    accept: ['11'], answer: '11',
    compare: { note: 'break afecta solo al for interno, igual que en C.', langs: [{ id: 'c', code: `// C: 3+2+1+0+5 → 11` }] },
    hints: ['break corta solo el interno.'],
    good: 'break afecta solo el ciclo más interno.',
    confuse: 'Por fila: 3,2,1,0,5.',
    steps: ['Suma 3+2+1+0+5 = 11.'],
    remember: 'break solo sale del ciclo más interno.'
  },
  {
    type: 'code', concept: 'Escribir un break',
    code: '// (dentro de main)',
    question: 'Escribe en Java: un for de i = 0 a 9 que se detenga (break) cuando i sea 5.',
    accept: [], answer:
`for (int i = 0; i < 10; i++) {
    if (i == 5) break;
    System.out.print(i);
}`,
    selfCheck: true,
    compare: { note: 'Mismo patrón que en C.', langs: [{ id: 'c', code: `if (i == 5) break;   // C` }] },
    hints: ['if con break cuando i==5.'],
    good: 'Pusiste la condición de corte en el ciclo.',
    confuse: 'El break va dentro de un if.',
    steps: ['for (i=0;i<10;i++).', 'if (i==5) break;'],
    remember: 'Patrón: if (condición) break; dentro del ciclo.'
  },
  {
    type: 'output', concept: 'Mini reto de juego (vidas y turnos)',
    code:
`public class Main {
    public static void main(String[] args) {
        int vidas = 3, turno;
        for (turno = 1; turno <= 10; turno++) {
            vidas--;
            if (vidas == 0) break;
        }
        System.out.print(turno);
    }
}`,
    question: '¿En qué turno termina?',
    accept: ['3'], answer: '3',
    compare: { note: 'Mismo mini-juego que en C.', langs: [{ id: 'c', code: `// C: turno = 3` }] },
    hints: ['Cada turno pierde una vida.'],
    good: 'Modelaste el fin de la partida con break.',
    confuse: 'vidas 3→2→1→0 en el turno 3.',
    steps: ['t1:2, t2:1, t3:0 break.'],
    remember: 'break termina la partida al cumplir la derrota.'
  },
];
