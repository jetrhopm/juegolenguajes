/* =========================================================================
   LA MAZMORRA DEL CÓDIGO · Java · NIVEL 2 — Condicionales (20 ejercicios)
   Espejo de C Nivel 2. Cada ejercicio compara con C (misma lógica, otra sintaxis).
   Diferencias Java: System.out.print, tipo boolean (no int) en condiciones.
   ========================================================================= */
CONTENT.java[2] = [
  {
    type: 'output', concept: 'if simple (verdadero)',
    code:
`public class Main {
    public static void main(String[] args) {
        int x = 5;
        if (x > 3) {
            System.out.print("mayor");
        }
    }
}`,
    question: '¿Qué imprime?',
    accept: ['mayor'], answer: 'mayor',
    compare: { note: 'El if es idéntico a C; solo cambia System.out.print por printf.',
      langs: [{ id: 'c', code: `int x = 5;\nif (x > 3) printf("mayor");   // C` }] },
    hints: ['¿5 > 3 es verdadero?', 'Si lo es, entra al if.'],
    good: 'Evaluaste la condición igual que en C.',
    confuse: 'El bloque del if corre solo si la condición es verdadera.',
    steps: ['x=5.', '5>3 verdadero.', 'Imprime "mayor".'],
    remember: 'El if funciona igual que en C; en Java imprimes con System.out.print.'
  },
  {
    type: 'output', concept: 'if falso (no imprime)',
    code:
`public class Main {
    public static void main(String[] args) {
        int x = 2;
        if (x > 5) {
            System.out.print("hola");
        }
    }
}`,
    question: '¿Qué imprime? (si no imprime nada, escribe "nada")',
    accept: ['nada', 'no imprime nada', 'no imprime'], answer: 'nada',
    compare: { note: 'Igual que en C: sin else, un if falso no hace nada.',
      langs: [{ id: 'c', code: `int x = 2;\nif (x > 5) printf("hola");   // C: no imprime` }] },
    hints: ['¿2 > 5?', 'Sin else, ¿qué pasa si es falso?'],
    good: 'Reconociste que un if falso no ejecuta nada.',
    confuse: '2 > 5 es falso y no hay else → nada.',
    steps: ['x=2.', '2>5 falso.', 'No imprime nada.'],
    remember: 'Sin else, un if falso simplemente se salta (igual que en C).'
  },
  {
    type: 'output', concept: 'Igualdad ==',
    code:
`public class Main {
    public static void main(String[] args) {
        int a = 4;
        if (a == 4) {
            System.out.print("igual");
        }
    }
}`,
    question: '¿Qué imprime?',
    accept: ['igual'], answer: 'igual',
    compare: { note: 'El == compara igual en C y Java (para números).',
      langs: [{ id: 'c', code: `int a = 4;\nif (a == 4) printf("igual");   // C` }] },
    hints: ['== compara igualdad.'],
    good: 'Usaste == para comparar.',
    confuse: '== compara (no asigna).',
    steps: ['a=4.', 'a==4 verdadero.', '"igual".'],
    remember: 'Para comparar números se usa == en C y en Java.'
  },
  {
    type: 'output', concept: 'if / else',
    code:
`public class Main {
    public static void main(String[] args) {
        int x = 1;
        if (x > 10) {
            System.out.print("A");
        } else {
            System.out.print("B");
        }
    }
}`,
    question: '¿Qué imprime?',
    accept: ['b'], answer: 'B',
    compare: { note: 'if/else idéntico a C.',
      langs: [{ id: 'c', code: `if (x > 10) printf("A");\nelse printf("B");   // C` }] },
    hints: ['¿1 > 10?', 'Si falla, corre el else.'],
    good: 'El else corre al fallar el if.',
    confuse: '1>10 falso → else → "B".',
    steps: ['x=1.', '1>10 falso.', 'else → "B".'],
    remember: 'El else se ejecuta cuando la condición del if es falsa.'
  },
  {
    type: 'output', concept: 'Menor que <',
    code:
`public class Main {
    public static void main(String[] args) {
        int edad = 15;
        if (edad < 18) {
            System.out.print("menor");
        } else {
            System.out.print("mayor");
        }
    }
}`,
    question: '¿Qué imprime?',
    accept: ['menor'], answer: 'menor',
    compare: { note: 'El operador < es igual en C y Java.',
      langs: [{ id: 'c', code: `if (edad < 18) printf("menor");\nelse printf("mayor");   // C` }] },
    hints: ['¿15 < 18?'],
    good: 'Comparaste con < correctamente.',
    confuse: '15 < 18 verdadero.',
    steps: ['edad=15.', '15<18 verdadero.', '"menor".'],
    remember: '< pregunta si el primero es estrictamente menor.'
  },
  {
    type: 'output', concept: 'Distinto !=',
    code:
`public class Main {
    public static void main(String[] args) {
        int x = 7;
        if (x != 7) {
            System.out.print("distinto");
        } else {
            System.out.print("igual");
        }
    }
}`,
    question: '¿Qué imprime?',
    accept: ['igual'], answer: 'igual',
    compare: { note: '!= ("distinto de") es igual en ambos.',
      langs: [{ id: 'c', code: `if (x != 7) printf("distinto");\nelse printf("igual");   // C` }] },
    hints: ['¿7 es distinto de 7?'],
    good: 'Interpretaste != como "no igual".',
    confuse: '7 != 7 es falso → else.',
    steps: ['x=7.', '7!=7 falso.', '"igual".'],
    remember: '!= es verdadero solo cuando los valores NO coinciden.'
  },
  {
    type: 'output', concept: 'Mayor o igual >=',
    code:
`public class Main {
    public static void main(String[] args) {
        int n = 10;
        if (n >= 10) {
            System.out.print("ok");
        }
    }
}`,
    question: '¿Qué imprime?',
    accept: ['ok'], answer: 'ok',
    compare: { note: '>= incluye la igualdad, igual que en C.',
      langs: [{ id: 'c', code: `if (n >= 10) printf("ok");   // C` }] },
    hints: ['¿10 >= 10?'],
    good: 'Recordaste que >= también es verdadero al ser iguales.',
    confuse: '10>=10 verdadero.',
    steps: ['n=10.', '10>=10 verdadero.', '"ok".'],
    remember: '>= es verdadero si es mayor O igual.'
  },
  {
    type: 'fill', concept: 'Completar: menor o igual',
    code:
`int v = 5;
if (v ___ 5) {           // "si" cuando v es 5 o MENOS
    System.out.print("si");
}`,
    question: 'Escribe el operador que va en el espacio.',
    accept: ['<=', '=<'], answer: '<=',
    compare: { note: 'El operador <= es el mismo en C y Java.',
      langs: [{ id: 'c', code: `if (v <= 5) printf("si");   // C` }] },
    hints: ['"5 o menos" incluye el 5.'],
    good: 'Incluiste el borde con <=.',
    confuse: 'Solo "<" dejaría fuera el 5.',
    steps: ['Queremos 5 o menos.', 'Operador <=.'],
    remember: '<= incluye el valor del borde.'
  },
  {
    type: 'output', concept: 'else if (cadena)',
    code:
`public class Main {
    public static void main(String[] args) {
        int x = 2;
        if (x == 1) System.out.print("uno");
        else if (x == 2) System.out.print("dos");
        else System.out.print("otro");
    }
}`,
    question: '¿Qué imprime?',
    accept: ['dos'], answer: 'dos',
    compare: { note: 'La cadena if/else if es idéntica a C.',
      langs: [{ id: 'c', code: `if (x==1) printf("uno");\nelse if (x==2) printf("dos");\nelse printf("otro");   // C` }] },
    hints: ['Se revisan en orden.', '¿Cuál es verdadera?'],
    good: 'Seguiste la cadena hasta la primera verdadera.',
    confuse: 'Solo corre la primera rama verdadera.',
    steps: ['¿x==1? No.', '¿x==2? Sí → "dos".'],
    remember: 'En if/else if solo corre la PRIMERA condición verdadera.'
  },
  {
    type: 'output', concept: 'else if que cae en else',
    code:
`public class Main {
    public static void main(String[] args) {
        int x = 9;
        if (x == 1) System.out.print("uno");
        else if (x == 2) System.out.print("dos");
        else System.out.print("otro");
    }
}`,
    question: '¿Qué imprime?',
    accept: ['otro'], answer: 'otro',
    compare: { note: 'Igual que en C: si nada coincide, corre el else.',
      langs: [{ id: 'c', code: `// C: misma cadena → "otro"` }] },
    hints: ['¿Alguna de las dos primeras se cumple?'],
    good: 'El else final atrapa lo no cubierto.',
    confuse: 'x=9 no es 1 ni 2 → else.',
    steps: ['¿x==1? No.', '¿x==2? No.', 'else → "otro".'],
    remember: 'El else final cubre todos los casos restantes.'
  },
  {
    type: 'output', concept: 'Operador Y (&&)',
    code:
`public class Main {
    public static void main(String[] args) {
        int edad = 20;
        if (edad >= 18 && edad < 65) {
            System.out.print("adulto");
        } else {
            System.out.print("otro");
        }
    }
}`,
    question: '¿Qué imprime?',
    accept: ['adulto'], answer: 'adulto',
    compare: { note: '&& funciona igual en C y Java.',
      langs: [{ id: 'c', code: `if (edad >= 18 && edad < 65) printf("adulto");   // C` }] },
    hints: ['&& exige AMBAS verdaderas.', '¿20>=18 y 20<65?'],
    good: 'Verificaste las dos partes del &&.',
    confuse: 'Si una falla, todo es falso.',
    steps: ['20>=18 sí.', '20<65 sí.', '→ "adulto".'],
    remember: '&& es verdadero solo si AMBAS condiciones lo son.'
  },
  {
    type: 'output', concept: 'Operador O (||)',
    code:
`public class Main {
    public static void main(String[] args) {
        int dia = 6;   // 6 = sábado
        if (dia == 0 || dia == 6) {
            System.out.print("finde");
        } else {
            System.out.print("laboral");
        }
    }
}`,
    question: '¿Qué imprime?',
    accept: ['finde'], answer: 'finde',
    compare: { note: '|| funciona igual en C y Java.',
      langs: [{ id: 'c', code: `if (dia == 0 || dia == 6) printf("finde");   // C` }] },
    hints: ['|| basta con UNA verdadera.', '¿dia==6?'],
    good: 'Con || te bastó una condición.',
    confuse: '|| solo es falso si AMBAS son falsas.',
    steps: ['¿dia==0? No.', '¿dia==6? Sí.', '→ "finde".'],
    remember: '|| es verdadero si al menos una condición lo es.'
  },
  {
    type: 'output', concept: 'Negación (!) con boolean',
    code:
`public class Main {
    public static void main(String[] args) {
        boolean llueve = false;
        if (!llueve) {
            System.out.print("salir");
        } else {
            System.out.print("quedarse");
        }
    }
}`,
    question: '¿Qué imprime?',
    accept: ['salir'], answer: 'salir',
    compare: { note: 'Diferencia: Java usa el tipo boolean (true/false); en C se suele usar int (0 = falso).',
      langs: [{ id: 'c', code: `int llueve = 0;        // C: 0 = falso\nif (!llueve) printf("salir");` }] },
    hints: ['!false = true.', 'llueve es false.'],
    good: 'Aplicaste la negación con un boolean de Java.',
    confuse: 'En Java la condición debe ser boolean (no un número como en C).',
    steps: ['llueve = false.', '!llueve = true.', '→ "salir".'],
    remember: 'Java usa boolean true/false; C suele usar int (0 = falso). El ! invierte igual.'
  },
  {
    type: 'fill', concept: 'Completar: condición de aprobado',
    code:
`int nota = 70;
if (nota ___ 70) {        // aprobado si es 70 o MÁS
    System.out.print("aprobado");
} else {
    System.out.print("reprobado");
}`,
    question: 'Escribe el operador que va en el espacio.',
    accept: ['>=', '=>'], answer: '>=',
    compare: { note: '>= es el mismo en C y Java.',
      langs: [{ id: 'c', code: `if (nota >= 70) printf("aprobado");   // C` }] },
    hints: ['"70 o más" incluye el 70.'],
    good: 'Incluiste el borde con >=.',
    confuse: 'Con ">" un 70 exacto reprobaría.',
    steps: ['"70 o más" → >=.'],
    remember: '"X o más" se traduce como >= X.'
  },
  {
    type: 'mc', concept: 'Diferencia con C: = vs == en el if',
    code:
`int x = 3;
if (x = 5) {            // <-- algo está mal
    System.out.print("cinco");
}`,
    question: '¿Qué pasa con este código en Java?',
    options: [
      'No compila: x = 5 da un int, y Java exige un boolean en el if (en C sí compilaría y sería siempre verdadero).',
      'Imprime "cinco" siempre.',
      'Imprime "cinco" solo si x era 5.',
      'No hay ningún problema.'
    ],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Contraste clave: en C, if (x = 5) compila y es SIEMPRE verdadero; en Java es ERROR de compilación.',
      langs: [{ id: 'c', code: `int x = 3;\nif (x = 5) printf("cinco");   // C: compila, siempre entra (bug silencioso)` }] },
    hints: ['¿Qué tipo exige Java dentro de un if?', 'x = 5 produce un int, no un boolean.'],
    good: 'Notaste que Java es más estricto que C con las condiciones.',
    confuse: 'Java solo acepta boolean en el if; por eso x = 5 (int) no compila. En C el mismo bug pasa desapercibido.',
    steps: ['x = 5 asigna y vale 5 (int).', 'Java exige boolean → error de compilación.', 'Lo correcto: x == 5.'],
    remember: 'Java exige boolean en el if, así que atrapa el bug de = vs ==; C no.'
  },
  {
    type: 'output', concept: 'Cadena con rangos',
    code:
`public class Main {
    public static void main(String[] args) {
        int temp = 30;
        if (temp < 10) System.out.print("frio");
        else if (temp < 25) System.out.print("templado");
        else System.out.print("calor");
    }
}`,
    question: '¿Qué imprime?',
    accept: ['calor'], answer: 'calor',
    compare: { note: 'Misma cadena de rangos que en C.',
      langs: [{ id: 'c', code: `// C: misma estructura → "calor"` }] },
    hints: ['¿30<10? ¿30<25?'],
    good: 'Recorriste el rango hasta el else.',
    confuse: 'Nada se cumple → else.',
    steps: ['30<10 no.', '30<25 no.', 'else → "calor".'],
    remember: 'Las cadenas else if dividen rangos; el orden importa.'
  },
  {
    type: 'output', concept: 'Combinar && y || con paréntesis',
    code:
`public class Main {
    public static void main(String[] args) {
        int x = 5;
        if (x > 0 && (x < 3 || x > 4)) {
            System.out.print("si");
        } else {
            System.out.print("no");
        }
    }
}`,
    question: '¿Qué imprime?',
    accept: ['si'], answer: 'si',
    compare: { note: 'La precedencia y los paréntesis funcionan igual que en C.',
      langs: [{ id: 'c', code: `if (x > 0 && (x < 3 || x > 4)) printf("si");   // C` }] },
    hints: ['Resuelve primero el paréntesis.'],
    good: 'Respetaste el paréntesis antes del &&.',
    confuse: 'Primero (x<3 || x>4), luego && con x>0.',
    steps: ['x>0 sí.', '(5<3 no || 5>4 sí) → sí.', 'sí && sí → "si".'],
    remember: 'Los paréntesis controlan el orden al mezclar && y ||.'
  },
  {
    type: 'output', concept: 'if anidado',
    code:
`public class Main {
    public static void main(String[] args) {
        int edad = 20, dinero = 100;
        if (edad >= 18) {
            if (dinero >= 50) System.out.print("entra");
            else System.out.print("sin dinero");
        } else {
            System.out.print("menor");
        }
    }
}`,
    question: '¿Qué imprime?',
    accept: ['entra'], answer: 'entra',
    compare: { note: 'Los if anidados se comportan igual que en C.',
      langs: [{ id: 'c', code: `// C: misma estructura anidada → "entra"` }] },
    hints: ['Primero el if externo, luego el interno.'],
    good: 'Seguiste la lógica de un if dentro de otro.',
    confuse: 'El interno solo se evalúa si el externo fue verdadero.',
    steps: ['edad>=18 sí.', 'dinero>=50 sí.', '→ "entra".'],
    remember: 'Un if anidado solo se evalúa si el if que lo contiene fue verdadero.'
  },
  {
    type: 'code', concept: 'Convertir lógica a código',
    code: '// (dentro de main)',
    question: 'Escribe en Java: si la variable "vidas" vale 0, imprime "Game Over".',
    accept: [], answer:
`if (vidas == 0) {
    System.out.print("Game Over");
}`,
    selfCheck: true,
    compare: { note: 'Igual que en C, pero con System.out.print.',
      langs: [{ id: 'c', code: `if (vidas == 0) printf("Game Over");   // C` }] },
    hints: ['Usa == para comparar.', 'System.out.print para imprimir.'],
    good: 'Tradujiste la condición con == correcto.',
    confuse: 'Recuerda == (comparar), no = (asignar).',
    steps: ['Comparar: vidas == 0.', 'Acción: System.out.print("Game Over").'],
    remember: 'Patrón: if (condición) { acción; } con == para comparar.'
  },
  {
    type: 'output', concept: 'Mini reto de juego (estado del jugador)',
    code:
`public class Main {
    public static void main(String[] args) {
        int hp = 15, enemigo = 20;
        if (hp <= 0) System.out.print("derrota");
        else if (hp < enemigo) System.out.print("en peligro");
        else System.out.print("ganando");
    }
}`,
    question: '¿Qué imprime?',
    accept: ['en peligro'], answer: 'en peligro',
    compare: { note: 'Mismo mini-juego que en C.',
      langs: [{ id: 'c', code: `// C: misma cadena → "en peligro"` }] },
    hints: ['¿hp<=0? ¿hp<enemigo?'],
    good: 'Clasificaste el estado con una cadena de condiciones.',
    confuse: '15 no es <=0, pero 15<20.',
    steps: ['hp<=0 no.', 'hp<enemigo (15<20) sí.', '→ "en peligro".'],
    remember: 'Una cadena if/else if clasifica el estado en categorías.'
  },
];
