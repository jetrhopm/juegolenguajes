/* =========================================================================
   LA MAZMORRA DEL CÓDIGO · Java · NIVEL 12 — switch / case (20 ejercicios)
   Espejo de C Nivel 12 + una característica EXCLUSIVA de Java: switch sobre String.
   ========================================================================= */
CONTENT.java[12] = [
  {
    type: 'output', concept: 'switch básico',
    code:
`public class Main {
    public static void main(String[] args) {
        int x = 2;
        switch (x) {
            case 1: System.out.print("uno"); break;
            case 2: System.out.print("dos"); break;
            default: System.out.print("otro");
        }
    }
}`,
    question: '¿Qué imprime?',
    accept: ['dos'], answer: 'dos',
    compare: { note: 'switch idéntico a C.', langs: [{ id: 'c', code: `switch (x) { case 2: printf("dos"); break; }   // C` }] },
    hints: ['x = 2.'], good: 'switch elige el case igual.', confuse: 'case 2 → "dos".', steps: ['x=2 → "dos".'],
    remember: 'switch compara contra cada case (valor exacto).'
  },
  {
    type: 'output', concept: 'Sin coincidencia ni default',
    code:
`public class Main {
    public static void main(String[] args) {
        int x = 5;
        switch (x) {
            case 1: System.out.print("a"); break;
            case 2: System.out.print("b"); break;
        }
    }
}`,
    question: '¿Qué imprime? (si nada, escribe "nada")',
    accept: ['nada', 'no imprime nada', 'no imprime'], answer: 'nada',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `// C: sin case ni default → nada` }] },
    hints: ['¿Hay case 5 o default?'], good: 'Sin coincidencia ni default no pasa nada.', confuse: 'Ninguno coincide.', steps: ['No imprime nada.'],
    remember: 'Sin case que coincida y sin default, el switch no hace nada.'
  },
  {
    type: 'output', concept: 'default (ningún case coincide)',
    code:
`public class Main {
    public static void main(String[] args) {
        int x = 9;
        switch (x) {
            case 1: System.out.print("uno"); break;
            default: System.out.print("otro");
        }
    }
}`,
    question: '¿Qué imprime?',
    accept: ['otro'], answer: 'otro',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `// C: default → "otro"` }] },
    hints: ['¿Hay case 9?'], good: 'default es el "else" del switch.', confuse: 'No hay case 9 → default.', steps: ['default → "otro".'],
    remember: 'default corre si ningún case coincide.'
  },
  {
    type: 'output', concept: 'fall-through (sin break)',
    code:
`public class Main {
    public static void main(String[] args) {
        int x = 1;
        switch (x) {
            case 1: System.out.print("a");
            case 2: System.out.print("b"); break;
            case 3: System.out.print("c");
        }
    }
}`,
    question: '¿Qué imprime?',
    accept: ['ab'], answer: 'ab',
    compare: { note: 'Igual que en C: sin break, cae al siguiente case.', langs: [{ id: 'c', code: `// C: "ab"` }] },
    hints: ['case 1 no tiene break.'], good: 'Detectaste el fall-through.', confuse: 'case 1 cae a case 2.', steps: ['"a" + "b" → "ab".'],
    remember: 'Sin break, la ejecución cae al siguiente case.'
  },
  {
    type: 'output', concept: 'switch con char',
    code:
`public class Main {
    public static void main(String[] args) {
        char c = 'b';
        switch (c) {
            case 'a': System.out.print("alfa"); break;
            case 'b': System.out.print("beta"); break;
        }
    }
}`,
    question: '¿Qué imprime?',
    accept: ['beta'], answer: 'beta',
    compare: { note: 'switch con char, igual que en C.', langs: [{ id: 'c', code: `// C: case 'b' → "beta"` }] },
    hints: ["c = 'b'."], good: 'switch con caracteres.', confuse: "case 'b' → \"beta\".", steps: ["'b' → \"beta\"."],
    remember: 'switch funciona con int y char.'
  },
  {
    type: 'mc', concept: '¿Para qué sirve break?',
    code:
`switch (x) {
    case 1: System.out.print("uno"); break;
    case 2: System.out.print("dos"); break;
}`,
    question: '¿Qué hace break en un switch?',
    options: ['Evita caer al siguiente case; corta el switch ahí.', 'Reinicia el switch.', 'Es obligatorio siempre.', 'Lo vuelve un for.'],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `// C: break corta el switch` }] },
    hints: ['¿Y si lo quitas?'], good: 'Entendiste el break.', confuse: 'Sin break cae al siguiente.', steps: ['break corta.'],
    remember: 'break separa los casos; sin él, se encadenan.'
  },
  {
    type: 'output', concept: 'Menú con switch',
    code:
`public class Main {
    public static void main(String[] args) {
        int op = 3;
        switch (op) {
            case 1: System.out.print("jugar"); break;
            case 2: System.out.print("opciones"); break;
            case 3: System.out.print("salir"); break;
        }
    }
}`,
    question: '¿Qué imprime?',
    accept: ['salir'], answer: 'salir',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `// C: op=3 → "salir"` }] },
    hints: ['op = 3.'], good: 'Menú con switch.', confuse: 'case 3 → "salir".', steps: ['op=3 → "salir".'],
    remember: 'switch es ideal para menús.'
  },
  {
    type: 'output', concept: 'Agrupar varios case',
    code:
`public class Main {
    public static void main(String[] args) {
        int n = 2;
        switch (n) {
            case 1:
            case 2:
            case 3: System.out.print("bajo"); break;
            default: System.out.print("alto");
        }
    }
}`,
    question: '¿Qué imprime?',
    accept: ['bajo'], answer: 'bajo',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `// C: case 1,2,3 → "bajo"` }] },
    hints: ['1,2,3 comparten bloque.'], good: 'Agrupaste casos.', confuse: 'n=2 → "bajo".', steps: ['cae al printf compartido.'],
    remember: 'Varios case juntos comparten el mismo bloque.'
  },
  {
    type: 'output', concept: 'Olvidar break (cae a todos)',
    code:
`public class Main {
    public static void main(String[] args) {
        int x = 1;
        switch (x) {
            case 1: System.out.print("1");
            case 2: System.out.print("2");
            default: System.out.print("3");
        }
    }
}`,
    question: '¿Qué imprime?',
    accept: ['123'], answer: '123',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `// C: sin breaks → "123"` }] },
    hints: ['No hay break.'], good: 'Fall-through completo.', confuse: 'Cae por todos: "123".', steps: ['"1"+"2"+"3".'],
    remember: 'Sin breaks, un case arrastra a los siguientes.'
  },
  {
    type: 'output', concept: 'switch sobre String (exclusivo de Java)',
    code:
`public class Main {
    public static void main(String[] args) {
        String dia = "lunes";
        switch (dia) {
            case "lunes": System.out.print("inicio"); break;
            case "viernes": System.out.print("casi"); break;
        }
    }
}`,
    question: '¿Qué imprime?',
    accept: ['inicio'], answer: 'inicio',
    compare: { note: 'Exclusivo de Java: el switch acepta String. En C el switch SOLO admite int o char, nunca cadenas (habría que usar if/else con strcmp).' },
    hints: ['dia es "lunes".'], good: 'Usaste una característica que C no tiene: switch sobre texto.',
    confuse: 'Java compara la cadena con cada case; "lunes" → "inicio". En C esto no compila.',
    steps: ['dia = "lunes".', 'case "lunes" coincide.', 'Imprime "inicio".'],
    remember: 'Java permite switch sobre String; C no (solo int/char).'
  },
  {
    type: 'mc', concept: 'Bug: falta break',
    code:
`// Imprimir solo "uno" cuando x es 1
int x = 1;
switch (x) {
    case 1: System.out.print("uno");   // <-- bug
    case 2: System.out.print("dos"); break;
}`,
    question: '¿Por qué imprime "unodos"?',
    options: ['Falta break tras case 1: cae en case 2 e imprime "dos".', 'x debe ser char.', 'case 2 va primero.', 'switch no admite print.'],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Mismo bug que en C.', langs: [{ id: 'c', code: `// C: mismo fall-through accidental` }] },
    hints: ['¿Qué separa los case?'], good: 'Detectaste el fall-through accidental.', confuse: 'Falta break tras case 1.', steps: ['Agrega break.'],
    remember: 'Olvidar break es el bug clásico del switch.'
  },
  {
    type: 'output', concept: 'Fin de semana con case agrupados',
    code:
`public class Main {
    public static void main(String[] args) {
        int dia = 6;
        switch (dia) {
            case 6:
            case 7: System.out.print("finde"); break;
            default: System.out.print("laboral");
        }
    }
}`,
    question: '¿Qué imprime?',
    accept: ['finde'], answer: 'finde',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `// C: 6,7 → "finde"` }] },
    hints: ['6 y 7 comparten.'], good: 'Agrupaste casos equivalentes.', confuse: 'dia=6 → "finde".', steps: ['cae a "finde".'],
    remember: 'Agrupar case evita repetir código.'
  },
  {
    type: 'output', concept: 'Acumular con fall-through',
    code:
`public class Main {
    public static void main(String[] args) {
        int x = 2, y = 0;
        switch (x) {
            case 2: y += 10;
            case 3: y += 5; break;
            case 4: y += 1;
        }
        System.out.print(y);
    }
}`,
    question: '¿Qué imprime?',
    accept: ['15'], answer: '15',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `// C: 10+5 → 15` }] },
    hints: ['case 2 sin break.'], good: 'Caída intencional acumulando.', confuse: 'y+=10, cae +5 → 15.', steps: ['10 → 15.'],
    remember: 'A veces el fall-through se usa a propósito.'
  },
  {
    type: 'fill', concept: 'Completar: cortar el case',
    code:
`switch (x) {
    case 1: System.out.print("uno"); ___    // que NO caiga
    case 2: System.out.print("dos"); break;
}`,
    question: 'Escribe la palabra clave (con ;).',
    accept: ['break;', 'break'], answer: 'break;',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `case 1: printf("uno"); break;   // C` }] },
    hints: ['¿Qué evita la caída?'], good: 'Cerraste el case.', confuse: 'Sin break cae a case 2.', steps: ['Agrega break;'],
    remember: 'Cierra cada case con break; salvo que quieras fall-through.'
  },
  {
    type: 'output', concept: 'Calificación con char',
    code:
`public class Main {
    public static void main(String[] args) {
        char g = 'B';
        switch (g) {
            case 'A': System.out.print("excelente"); break;
            case 'B': System.out.print("bien"); break;
            case 'C': System.out.print("regular"); break;
        }
    }
}`,
    question: '¿Qué imprime?',
    accept: ['bien'], answer: 'bien',
    compare: { note: 'switch con char, igual que en C.', langs: [{ id: 'c', code: `// C: case 'B' → "bien"` }] },
    hints: ["g es 'B'."], good: 'switch aplicado a calificaciones.', confuse: "case 'B' → \"bien\".", steps: ["'B' → \"bien\"."],
    remember: 'switch con char sirve para menús de letras y calificaciones.'
  },
  {
    type: 'output', concept: 'Calculadora con switch',
    code:
`public class Main {
    public static void main(String[] args) {
        int a = 8, b = 2, r;
        char op = '*';
        switch (op) {
            case '+': r = a + b; break;
            case '-': r = a - b; break;
            case '*': r = a * b; break;
            default: r = 0;
        }
        System.out.print(r);
    }
}`,
    question: '¿Qué imprime?',
    accept: ['16'], answer: '16',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `// C: op='*' → 16` }] },
    hints: ["op = '*'."], good: 'Calculadora con switch.', confuse: '8·2 = 16.', steps: ['8·2 = 16.'],
    remember: 'switch sobre un operador char es una calculadora limpia.'
  },
  {
    type: 'output', concept: 'Bono acumulado por nivel',
    code:
`public class Main {
    public static void main(String[] args) {
        int nivel = 2, puntos = 0;
        switch (nivel) {
            case 3: puntos += 30;
            case 2: puntos += 20;
            case 1: puntos += 10;
        }
        System.out.print(puntos);
    }
}`,
    question: '¿Qué imprime?',
    accept: ['30'], answer: '30',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `// C: nivel 2 → 20+10 → 30` }] },
    hints: ['nivel 2 cae a case 1.'], good: 'Fall-through para bonos.', confuse: '20+10 = 30.', steps: ['case 2 +20, cae +10.'],
    remember: 'El fall-through puede sumar premios de niveles anteriores.'
  },
  {
    type: 'output', concept: 'Opción inválida → default',
    code:
`public class Main {
    public static void main(String[] args) {
        int op = 5;
        switch (op) {
            case 1:
            case 2:
            case 3: System.out.print("valido"); break;
            default: System.out.print("invalido");
        }
    }
}`,
    question: '¿Qué imprime?',
    accept: ['invalido'], answer: 'invalido',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `// C: 5 → default → "invalido"` }] },
    hints: ['¿5 entre 1 y 3?'], good: 'default valida opciones.', confuse: '5 no es 1-3 → default.', steps: ['default → "invalido".'],
    remember: 'default detecta entradas fuera de las opciones válidas.'
  },
  {
    type: 'code', concept: 'Escribir un switch',
    code:
`int op = 1;
// 1 → "A", 2 → "B", cualquier otro → "X".`,
    question: 'Escribe el switch (con break) para op: 1→"A", 2→"B", default→"X".',
    accept: [], answer:
`switch (op) {
    case 1: System.out.print("A"); break;
    case 2: System.out.print("B"); break;
    default: System.out.print("X");
}`,
    selfCheck: true,
    compare: { note: 'Misma estructura que en C (cambia printf por System.out.print).', langs: [{ id: 'c', code: `switch (op){ case 1: printf("A"); break; ... }   // C` }] },
    hints: ['Un case por opción, con break, y default.'], good: 'Estructura completa del switch.', confuse: 'No olvides break ni default.', steps: ['case 1/2 + default.'],
    remember: 'switch (v) { case k: ...; break; default: ...; }'
  },
  {
    type: 'output', concept: 'Mini reto de juego (usar un objeto)',
    code:
`public class Main {
    public static void main(String[] args) {
        int item = 2, vida = 50;
        switch (item) {
            case 1: vida += 20; break;
            case 2: vida += 50; break;
            case 3: vida -= 10; break;
        }
        System.out.print(vida);
    }
}`,
    question: '¿Con cuánta vida queda?',
    accept: ['100'], answer: '100',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `// C: item 2 → +50 → 100` }] },
    hints: ['item 2 = +50.'], good: 'Efecto de objetos con switch.', confuse: '50+50 = 100.', steps: ['+50 → 100.'],
    remember: 'switch resuelve qué efecto aplica cada objeto/acción.'
  },
];
