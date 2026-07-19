/* =========================================================================
   LA MAZMORRA DEL CÓDIGO · C · NIVEL 12 — switch / case (20 ejercicios)
   Conceptos: switch, case, break, default, "fall-through" (caída sin break).
   ========================================================================= */
CONTENT.c[12] = [
  {
    type: 'output', concept: 'switch básico',
    code:
`#include <stdio.h>

int main() {
    int x = 2;
    switch (x) {
        case 1: printf("uno"); break;
        case 2: printf("dos"); break;
        default: printf("otro");
    }
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['dos'], answer: 'dos',
    hints: ['switch salta al case que coincide con x.', 'x vale 2.'],
    good: 'Entendiste que switch elige el case igual al valor.',
    confuse: 'x==2 → entra a case 2 e imprime "dos"; break corta ahí.',
    steps: ['x = 2.', 'Coincide case 2.', 'Imprime "dos" y break.'],
    remember: 'switch compara una variable contra cada case (valor exacto).'
  },
  {
    type: 'output', concept: 'default (ningún case coincide)',
    code:
`#include <stdio.h>

int main() {
    int x = 9;
    switch (x) {
        case 1: printf("uno"); break;
        default: printf("otro");
    }
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['otro'], answer: 'otro',
    hints: ['¿Hay un case para 9?', 'Si no, ¿qué se ejecuta?'],
    good: 'Reconociste el papel de default.',
    confuse: 'Como ningún case vale 9, entra a default.',
    steps: ['x = 9.', 'No hay case 9.', 'Se ejecuta default → "otro".'],
    remember: 'default es el "else" del switch: corre si ningún case coincide.'
  },
  {
    type: 'output', concept: 'Sin coincidencia ni default',
    code:
`#include <stdio.h>

int main() {
    int x = 5;
    switch (x) {
        case 1: printf("a"); break;
        case 2: printf("b"); break;
    }
    return 0;
}`,
    question: '¿Qué imprime? (si no imprime nada, escribe "nada")',
    accept: ['nada', 'no imprime nada', 'no imprime', 'vacio', 'vacío'], answer: 'nada',
    hints: ['¿Hay un case para 5?', '¿Hay default?'],
    good: 'Viste que sin coincidencia ni default no pasa nada.',
    confuse: 'Ningún case vale 5 y no hay default, así que no se ejecuta nada.',
    steps: ['x = 5.', 'No hay case 5 ni default.', 'No imprime nada.'],
    remember: 'Sin un case que coincida y sin default, el switch no hace nada.'
  },
  {
    type: 'output', concept: 'fall-through (sin break)',
    code:
`#include <stdio.h>

int main() {
    int x = 1;
    switch (x) {
        case 1: printf("a");
        case 2: printf("b"); break;
        case 3: printf("c");
    }
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['ab'], answer: 'ab',
    hints: ['case 1 no tiene break.', 'Sin break, sigue al siguiente case.'],
    good: 'Detectaste la "caída" (fall-through) por falta de break.',
    confuse: 'case 1 imprime "a" y, sin break, CAE en case 2 e imprime "b", ahí sí break.',
    steps: ['x=1: imprime "a".', 'Sin break, cae a case 2: imprime "b".', 'break corta. → "ab".'],
    remember: 'Sin break, la ejecución cae al siguiente case (fall-through).'
  },
  {
    type: 'output', concept: 'switch con char',
    code:
`#include <stdio.h>

int main() {
    char c = 'b';
    switch (c) {
        case 'a': printf("alfa"); break;
        case 'b': printf("beta"); break;
    }
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['beta'], answer: 'beta',
    hints: ['Un switch también funciona con char.', "c es 'b'."],
    good: 'Usaste switch con caracteres.',
    confuse: "case 'b' coincide → imprime \"beta\".",
    steps: ["c = 'b'.", "Coincide case 'b'.", 'Imprime "beta".'],
    remember: 'switch funciona con int y con char (valores exactos).'
  },
  {
    type: 'mc', concept: '¿Para qué sirve break en switch?',
    code:
`switch (x) {
    case 1: printf("uno"); break;   // <- ¿este break?
    case 2: printf("dos"); break;
}`,
    question: '¿Qué hace el break dentro de un switch?',
    options: [
      'Evita que la ejecución caiga al siguiente case; corta el switch ahí.',
      'Reinicia el switch desde el principio.',
      'Es obligatorio en todos los lenguajes.',
      'Convierte el switch en un for.'
    ],
    accept: ['a', '1'], answer: 'a',
    hints: ['¿Qué pasa si quitas el break?', 'Piensa en el fall-through.'],
    good: 'Entendiste por qué casi siempre se pone break.',
    confuse: 'Sin break, tras un case se ejecutan también los siguientes hasta encontrar uno.',
    steps: ['break corta el switch.', 'Sin él, cae al siguiente case.', 'Por eso suele ir en cada case.'],
    remember: 'break separa los casos; sin él, los case se encadenan.'
  },
  {
    type: 'output', concept: 'Menú con switch',
    code:
`#include <stdio.h>

int main() {
    int op = 3;
    switch (op) {
        case 1: printf("jugar"); break;
        case 2: printf("opciones"); break;
        case 3: printf("salir"); break;
    }
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['salir'], answer: 'salir',
    hints: ['op = 3.'],
    good: 'Modelaste un menú con switch.',
    confuse: 'op==3 → "salir".',
    steps: ['op = 3.', 'case 3 → "salir".'],
    remember: 'switch es ideal para menús: una opción por case.'
  },
  {
    type: 'output', concept: 'Agrupar varios case',
    code:
`#include <stdio.h>

int main() {
    int n = 2;
    switch (n) {
        case 1:
        case 2:
        case 3: printf("bajo"); break;
        default: printf("alto");
    }
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['bajo'], answer: 'bajo',
    hints: ['Los case 1, 2 y 3 comparten el mismo bloque.', 'n vale 2.'],
    good: 'Viste cómo agrupar valores con case encadenados.',
    confuse: 'case 1, 2 y 3 caen al mismo printf; n=2 imprime "bajo".',
    steps: ['n=2 entra en case 2.', 'Cae directo al printf de case 3.', 'Imprime "bajo".'],
    remember: 'Varios case juntos (sin código entre ellos) comparten el mismo bloque.'
  },
  {
    type: 'output', concept: 'Olvidar break (cae a todos)',
    code:
`#include <stdio.h>

int main() {
    int x = 1;
    switch (x) {
        case 1: printf("1");
        case 2: printf("2");
        default: printf("3");
    }
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['123'], answer: '123',
    hints: ['No hay ningún break.', '¿Hasta dónde llega la caída?'],
    good: 'Trazaste un fall-through completo.',
    confuse: 'Sin breaks, desde case 1 cae por case 2 y default: "123".',
    steps: ['case 1: "1".', 'Cae case 2: "2".', 'Cae default: "3". → "123".'],
    remember: 'Sin breaks, un case arrastra a todos los siguientes.'
  },
  {
    type: 'output', concept: 'Operación según opción',
    code:
`#include <stdio.h>

int main() {
    int op = 2, a = 6, b = 2, r = 0;
    switch (op) {
        case 1: r = a + b; break;
        case 2: r = a - b; break;
    }
    printf("%d", r);
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['4'], answer: '4',
    hints: ['op=2 → resta.', '6 - 2.'],
    good: 'Calculaste un resultado eligiendo la operación con switch.',
    confuse: 'op==2 → r = 6-2 = 4.',
    steps: ['op = 2.', 'r = a - b = 4.', 'Imprime 4.'],
    remember: 'switch puede elegir qué cálculo hacer según una opción.'
  },
  {
    type: 'mc', concept: 'Bug: falta break',
    code:
`// Objetivo: imprimir solo "uno" cuando x es 1
int x = 1;
switch (x) {
    case 1: printf("uno");   // <-- bug
    case 2: printf("dos"); break;
}`,
    question: '¿Por qué imprime "unodos"?',
    options: [
      'Falta break tras case 1: la ejecución cae en case 2 y también imprime "dos".',
      'Porque x debería ser char.',
      'Porque case 2 va primero.',
      'Porque switch no admite printf.'
    ],
    accept: ['a', '1'], answer: 'a',
    hints: ['¿Qué separa un case del siguiente?', 'Sin break, ¿qué pasa?'],
    good: 'Detectaste el fall-through accidental.',
    confuse: 'case 1 imprime "uno" y, sin break, cae en case 2 imprimiendo "dos".',
    steps: ['case 1 sin break.', 'Cae a case 2.', 'Falta: break; tras case 1.'],
    remember: 'Olvidar break es el bug clásico del switch.'
  },
  {
    type: 'output', concept: 'Fin de semana con case agrupados',
    code:
`#include <stdio.h>

int main() {
    int dia = 6;   // 6 = sábado, 7 = domingo
    switch (dia) {
        case 6:
        case 7: printf("finde"); break;
        default: printf("laboral");
    }
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['finde'], answer: 'finde',
    hints: ['6 y 7 comparten bloque.'],
    good: 'Agrupaste casos equivalentes.',
    confuse: 'dia=6 cae al bloque de "finde".',
    steps: ['dia=6 entra case 6.', 'Cae al printf de case 7.', '"finde".'],
    remember: 'Agrupar case evita repetir el mismo código.'
  },
  {
    type: 'output', concept: 'Acumular con fall-through controlado',
    code:
`#include <stdio.h>

int main() {
    int x = 2, y = 0;
    switch (x) {
        case 2: y += 10;
        case 3: y += 5; break;
        case 4: y += 1;
    }
    printf("%d", y);
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['15'], answer: '15',
    hints: ['case 2 no tiene break.', 'Suma 10 y luego cae a case 3 (+5).'],
    good: 'Seguiste una caída intencional acumulando.',
    confuse: 'case 2: y+=10 (10), cae a case 3: y+=5 (15), break.',
    steps: ['x=2: y+=10 → 10.', 'Cae case 3: y+=5 → 15.', 'break. → 15.'],
    remember: 'A veces el fall-through se usa a propósito para encadenar acciones.'
  },
  {
    type: 'fill', concept: 'Completar: cortar el case',
    code:
`switch (x) {
    case 1: printf("uno"); ___    // que NO caiga al siguiente
    case 2: printf("dos"); break;
}`,
    question: 'Escribe la palabra clave (con ;) que va en el espacio.',
    accept: ['break;', 'break'], answer: 'break;',
    hints: ['¿Qué evita la caída al siguiente case?'],
    good: 'Cerraste el case correctamente.',
    confuse: 'Sin break, case 1 caería en case 2.',
    steps: ['Tras imprimir "uno".', 'Agrega break;', 'Así no cae a case 2.'],
    remember: 'Cierra cada case con break; salvo que quieras el fall-through.'
  },
  {
    type: 'output', concept: 'Calificación con char',
    code:
`#include <stdio.h>

int main() {
    char g = 'B';
    switch (g) {
        case 'A': printf("excelente"); break;
        case 'B': printf("bien"); break;
        case 'C': printf("regular"); break;
    }
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['bien'], answer: 'bien',
    hints: ["g es 'B'."],
    good: 'Aplicaste switch a calificaciones.',
    confuse: "case 'B' → \"bien\".",
    steps: ["g = 'B'.", "case 'B' coincide.", '"bien".'],
    remember: 'switch con char sirve para menús de letras y calificaciones.'
  },
  {
    type: 'output', concept: 'Calculadora con switch',
    code:
`#include <stdio.h>

int main() {
    int a = 8, b = 2, r;
    char op = '*';
    switch (op) {
        case '+': r = a + b; break;
        case '-': r = a - b; break;
        case '*': r = a * b; break;
        default: r = 0;
    }
    printf("%d", r);
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['16'], answer: '16',
    hints: ["op es '*'.", '8 · 2.'],
    good: 'Construiste una mini calculadora con switch.',
    confuse: "op=='*' → r = 8·2 = 16.",
    steps: ["op = '*'.", 'r = 8 · 2 = 16.'],
    remember: 'switch sobre un char operador es una calculadora limpia.'
  },
  {
    type: 'output', concept: 'Bono acumulado por nivel (fall-through)',
    code:
`#include <stdio.h>

int main() {
    int nivel = 2, puntos = 0;
    switch (nivel) {
        case 3: puntos += 30;
        case 2: puntos += 20;
        case 1: puntos += 10;
    }
    printf("%d", puntos);
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['30'], answer: '30',
    hints: ['nivel 2 entra en case 2 y cae hacia case 1.', '20 + 10.'],
    good: 'Usaste la caída para acumular bonos de niveles inferiores.',
    confuse: 'case 2: +20, cae a case 1: +10 → 30 (case 3 no se ejecuta).',
    steps: ['nivel=2 entra case 2: +20.', 'Cae case 1: +10.', 'Total 30.'],
    remember: 'El fall-through puede sumar premios de los niveles anteriores.'
  },
  {
    type: 'output', concept: 'Opción inválida → default',
    code:
`#include <stdio.h>

int main() {
    int op = 5;
    switch (op) {
        case 1:
        case 2:
        case 3: printf("valido"); break;
        default: printf("invalido");
    }
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['invalido'], answer: 'invalido',
    hints: ['¿op=5 está entre 1 y 3?'],
    good: 'Usaste default para validar opciones.',
    confuse: '5 no es 1, 2 ni 3 → default "invalido".',
    steps: ['op=5.', 'No coincide con 1-3.', 'default → "invalido".'],
    remember: 'default sirve para detectar entradas fuera de las opciones válidas.'
  },
  {
    type: 'code', concept: 'Escribir un switch',
    code:
`int op = 1;
// Según op: 1 imprime "A", 2 imprime "B", cualquier otro imprime "X".`,
    question: 'Escribe el switch (con break) para op: 1→"A", 2→"B", default→"X".',
    accept: [], answer:
`switch (op) {
    case 1: printf("A"); break;
    case 2: printf("B"); break;
    default: printf("X");
}`,
    selfCheck: true,
    hints: ['Un case por opción, con break.', 'default para los demás.'],
    good: 'Armaste la estructura completa del switch.',
    confuse: 'No olvides break en cada case ni el default.',
    steps: ['case 1: "A"; break;', 'case 2: "B"; break;', 'default: "X";'],
    remember: 'Estructura: switch (v) { case k: ...; break; default: ...; }'
  },
  {
    type: 'output', concept: 'Mini reto de juego (usar un objeto)',
    code:
`#include <stdio.h>

int main() {
    int item = 2, vida = 50;
    switch (item) {
        case 1: vida += 20; break;   // poción chica
        case 2: vida += 50; break;   // poción grande
        case 3: vida -= 10; break;   // trampa
    }
    printf("%d", vida);
    return 0;
}`,
    question: '¿Con cuánta vida queda?',
    accept: ['100'], answer: '100',
    hints: ['item 2 = poción grande (+50).', '50 + 50.'],
    good: 'Modelaste el efecto de objetos con un switch.',
    confuse: 'item==2 → vida += 50 → 100.',
    steps: ['item=2.', 'vida = 50 + 50 = 100.'],
    remember: 'switch resuelve "qué efecto aplica cada objeto/acción".'
  },
];
