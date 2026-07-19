/* =========================================================================
   LA MAZMORRA DEL CÓDIGO · C · NIVEL 2 — Condicionales (20 ejercicios)
   -------------------------------------------------------------------------
   Conceptos: if, else, else if, comparadores (== != > < >= <=),
   operadores lógicos (&& || !), true/false.
   C es el lenguaje base, por eso no lleva "compare" con lenguajes previos.
   Se carga DESPUÉS de exercises.js.
   ========================================================================= */

CONTENT.c[2] = [
  {
    type: 'output', concept: 'if simple (verdadero)',
    code:
`#include <stdio.h>

int main() {
    int x = 5;
    if (x > 3) {
        printf("mayor");
    }
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['mayor'], answer: 'mayor',
    hints: ['¿La condición x > 3 es verdadera con x = 5?', 'Si es verdadera, se ejecuta lo de adentro del if.'],
    good: 'Evaluaste la condición y viste que se cumple.',
    confuse: 'El bloque del if solo corre si la condición es verdadera.',
    steps: ['x = 5.', '¿5 > 3? Sí, verdadero.', 'Entra al if e imprime "mayor".'],
    remember: 'El if ejecuta su bloque SOLO cuando la condición es verdadera.'
  },
  {
    type: 'output', concept: 'if simple (falso)',
    code:
`#include <stdio.h>

int main() {
    int x = 2;
    if (x > 5) {
        printf("hola");
    }
    return 0;
}`,
    question: '¿Qué imprime? (si no imprime nada, escribe "nada")',
    accept: ['nada', 'no imprime nada', 'no imprime', 'vacio', 'vacío'], answer: 'nada',
    hints: ['¿2 > 5 es verdadero o falso?', 'Si la condición es falsa, el if se salta.'],
    good: 'Reconociste que un if falso no ejecuta nada.',
    confuse: 'Sin else, si la condición es falsa simplemente no pasa nada.',
    steps: ['x = 2.', '¿2 > 5? No, falso.', 'No entra al if → no imprime nada.'],
    remember: 'Si la condición del if es falsa y no hay else, no se ejecuta nada.'
  },
  {
    type: 'output', concept: 'Comparación de igualdad ==',
    code:
`#include <stdio.h>

int main() {
    int a = 4;
    if (a == 4) {
        printf("igual");
    }
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['igual'], answer: 'igual',
    hints: ['== compara si dos valores son iguales.', '¿a vale 4?'],
    good: 'Usaste == para comparar igualdad.',
    confuse: '== compara (no asigna). a == 4 es verdadero.',
    steps: ['a = 4.', '¿a == 4? Sí.', 'Imprime "igual".'],
    remember: 'Para comparar igualdad se usa == (dos signos), no = (uno).'
  },
  {
    type: 'output', concept: 'if / else',
    code:
`#include <stdio.h>

int main() {
    int x = 1;
    if (x > 10) {
        printf("A");
    } else {
        printf("B");
    }
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['b'], answer: 'B',
    hints: ['¿1 > 10 es verdadero?', 'Si la condición falla, corre el else.'],
    good: 'Viste que al fallar el if se ejecuta el else.',
    confuse: 'El else corre justo cuando la condición del if es falsa.',
    steps: ['x = 1.', '¿1 > 10? No.', 'Entra al else e imprime "B".'],
    remember: 'El else se ejecuta cuando la condición del if es falsa.'
  },
  {
    type: 'output', concept: 'Comparación menor que <',
    code:
`#include <stdio.h>

int main() {
    int edad = 15;
    if (edad < 18) {
        printf("menor");
    } else {
        printf("mayor");
    }
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['menor'], answer: 'menor',
    hints: ['¿15 < 18?'],
    good: 'Comparaste con < correctamente.',
    confuse: '15 es menor que 18, así que entra al if.',
    steps: ['edad = 15.', '¿15 < 18? Sí.', 'Imprime "menor".'],
    remember: 'El operador < pregunta si el primero es estrictamente menor.'
  },
  {
    type: 'output', concept: 'Distinto !=',
    code:
`#include <stdio.h>

int main() {
    int x = 7;
    if (x != 7) {
        printf("distinto");
    } else {
        printf("igual");
    }
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['igual'], answer: 'igual',
    hints: ['!= significa "distinto de".', '¿x es distinto de 7?'],
    good: 'Interpretaste != como "no igual".',
    confuse: 'x vale 7, así que x != 7 es FALSO → entra al else.',
    steps: ['x = 7.', '¿7 != 7? No (sí son iguales).', 'Entra al else: "igual".'],
    remember: '!= es "distinto de"; es verdadero solo cuando los valores NO coinciden.'
  },
  {
    type: 'output', concept: 'Mayor o igual >=',
    code:
`#include <stdio.h>

int main() {
    int n = 10;
    if (n >= 10) {
        printf("ok");
    }
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['ok'], answer: 'ok',
    hints: ['>= incluye el caso de igualdad.', '¿10 >= 10?'],
    good: 'Recordaste que >= también es verdadero cuando son iguales.',
    confuse: '>= es verdadero si es mayor O igual; 10 >= 10 es verdadero.',
    steps: ['n = 10.', '¿10 >= 10? Sí (igual cuenta).', 'Imprime "ok".'],
    remember: '>= es verdadero cuando el valor es mayor O igual.'
  },
  {
    type: 'fill', concept: 'Completar: operador menor o igual',
    code:
`int v = 5;
if (v ___ 5) {          // queremos "si" cuando v es 5 o MENOS
    printf("si");
}`,
    question: 'Escribe el operador que va en el espacio.',
    accept: ['<=', '=<'], answer: '<=',
    hints: ['Necesitas "menor o igual".', 'Combina < con =.'],
    good: 'Elegiste el comparador que incluye el caso igual.',
    confuse: 'Solo "<" dejaría fuera el 5; necesitas <= para incluirlo.',
    steps: ['Queremos verdadero con 5 o menos.', 'Ese operador es <=.', 'if (v <= 5) imprime "si".'],
    remember: '<= significa "menor o igual": incluye el valor del borde.'
  },
  {
    type: 'output', concept: 'else if (cadena)',
    code:
`#include <stdio.h>

int main() {
    int x = 2;
    if (x == 1) {
        printf("uno");
    } else if (x == 2) {
        printf("dos");
    } else {
        printf("otro");
    }
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['dos'], answer: 'dos',
    hints: ['Se revisan las condiciones en orden.', '¿Cuál es la primera verdadera?'],
    good: 'Seguiste la cadena else if hasta la condición que se cumple.',
    confuse: 'Se ejecuta SOLO la primera rama verdadera; las demás se ignoran.',
    steps: ['¿x == 1? No.', '¿x == 2? Sí → "dos".', 'No revisa el else.'],
    remember: 'En una cadena if/else if, solo corre la PRIMERA condición verdadera.'
  },
  {
    type: 'output', concept: 'else if que cae en else',
    code:
`#include <stdio.h>

int main() {
    int x = 9;
    if (x == 1) {
        printf("uno");
    } else if (x == 2) {
        printf("dos");
    } else {
        printf("otro");
    }
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['otro'], answer: 'otro',
    hints: ['Ninguna de las dos primeras condiciones se cumple.', '¿Qué pasa entonces?'],
    good: 'Viste que si ninguna condición se cumple, corre el else final.',
    confuse: 'El else es la "red de seguridad" cuando ninguna condición se cumple.',
    steps: ['¿x == 1? No.', '¿x == 2? No.', 'Cae al else → "otro".'],
    remember: 'El else final atrapa todos los casos que ninguna condición cubrió.'
  },
  {
    type: 'output', concept: 'Operador lógico Y (&&)',
    code:
`#include <stdio.h>

int main() {
    int edad = 20;
    if (edad >= 18 && edad < 65) {
        printf("adulto");
    } else {
        printf("otro");
    }
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['adulto'], answer: 'adulto',
    hints: ['&& exige que AMBAS condiciones sean verdaderas.', '¿20 >= 18? ¿20 < 65?'],
    good: 'Verificaste que las dos partes del && se cumplen.',
    confuse: 'Con &&, basta que UNA parte sea falsa para que todo sea falso.',
    steps: ['¿20 >= 18? Sí.', '¿20 < 65? Sí.', 'Sí Y Sí → verdadero → "adulto".'],
    remember: '&& (Y) es verdadero solo si AMBAS condiciones son verdaderas.'
  },
  {
    type: 'output', concept: 'Operador lógico O (||)',
    code:
`#include <stdio.h>

int main() {
    int dia = 6;   // 0 = domingo, 6 = sábado
    if (dia == 0 || dia == 6) {
        printf("finde");
    } else {
        printf("laboral");
    }
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['finde'], answer: 'finde',
    hints: ['|| es verdadero si AL MENOS UNA parte es verdadera.', '¿dia == 6?'],
    good: 'Con || te bastó una condición verdadera.',
    confuse: '|| (O) solo es falso cuando AMBAS partes son falsas.',
    steps: ['¿dia == 0? No.', '¿dia == 6? Sí.', 'No O Sí → verdadero → "finde".'],
    remember: '|| (O) es verdadero si al menos una de las condiciones lo es.'
  },
  {
    type: 'output', concept: 'Negación (!)',
    code:
`#include <stdio.h>

int main() {
    int llueve = 0;   // 0 = falso
    if (!llueve) {
        printf("salir");
    } else {
        printf("quedarse");
    }
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['salir'], answer: 'salir',
    hints: ['! invierte el valor: !falso = verdadero.', 'llueve es 0 (falso).'],
    good: 'Aplicaste la negación: !falso se vuelve verdadero.',
    confuse: 'En C, 0 es falso y cualquier otro número es verdadero; ! lo invierte.',
    steps: ['llueve = 0 (falso).', '!llueve → verdadero.', 'Entra al if → "salir".'],
    remember: 'El ! invierte: !verdadero=falso y !falso=verdadero. En C, 0 es falso.'
  },
  {
    type: 'fill', concept: 'Completar: condición de aprobado',
    code:
`int nota = 70;
if (nota ___ 70) {       // aprobado si la nota es 70 o MÁS
    printf("aprobado");
} else {
    printf("reprobado");
}`,
    question: 'Escribe el operador que va en el espacio.',
    accept: ['>=', '=>'], answer: '>=',
    hints: ['"70 o más" incluye el 70.', 'Necesitas "mayor o igual".'],
    good: 'Incluiste el borde (70) usando >=.',
    confuse: 'Con solo ">" un 70 exacto reprobaría; usa >= para incluirlo.',
    steps: ['"70 o más" incluye el 70.', 'Operador: >=.', 'if (nota >= 70) → "aprobado".'],
    remember: '"X o más" se traduce como >= X (incluye el valor del borde).'
  },
  {
    type: 'mc', concept: 'Error clásico: = en vez de ==',
    code:
`#include <stdio.h>

int main() {
    int x = 3;
    if (x = 5) {            // <-- algo está mal
        printf("cinco");
    }
    return 0;
}`,
    question: '¿Cuál es el error?',
    options: [
      'Falta un punto y coma.',
      'Se usó = (asignar) en vez de == (comparar); la condición termina siendo siempre verdadera.',
      'printf está mal escrito.',
      'No se pueden comparar enteros con if.',
      'El número 5 debe ir entre comillas.'
    ],
    accept: ['b', '2'], answer: 'b',
    hints: ['Mira bien: ¿cuántos signos = hay en la condición?', '= asigna; == compara.'],
    good: 'Detectaste la confusión entre asignar (=) y comparar (==).',
    confuse: 'x = 5 mete 5 en x y la condición evalúa 5 (verdadero) SIEMPRE; lo correcto es ==.',
    steps: ['if (x = 5) asigna 5 a x.', 'La condición vale 5 → verdadero siempre.', 'Lo correcto: if (x == 5).'],
    remember: 'Dentro de un if, comparar es == (dos signos). Un solo = asigna y casi siempre es un bug.'
  },
  {
    type: 'output', concept: 'Cadena con rangos (else if)',
    code:
`#include <stdio.h>

int main() {
    int temp = 30;
    if (temp < 10) {
        printf("frio");
    } else if (temp < 25) {
        printf("templado");
    } else {
        printf("calor");
    }
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['calor'], answer: 'calor',
    hints: ['Revisa cada condición en orden con temp = 30.', '¿30 < 10? ¿30 < 25?'],
    good: 'Recorriste el rango hasta caer en el else.',
    confuse: 'Como ninguna condición se cumple, termina en el else.',
    steps: ['¿30 < 10? No.', '¿30 < 25? No.', 'Cae al else → "calor".'],
    remember: 'Las cadenas else if dividen rangos; el orden importa.'
  },
  {
    type: 'output', concept: 'Combinar && y || con paréntesis',
    code:
`#include <stdio.h>

int main() {
    int x = 5;
    if (x > 0 && (x < 3 || x > 4)) {
        printf("si");
    } else {
        printf("no");
    }
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['si'], answer: 'si',
    hints: ['Resuelve primero lo del paréntesis.', '¿x > 0? Y luego ¿(x < 3 || x > 4)?'],
    good: 'Respetaste el paréntesis antes de aplicar el &&.',
    confuse: 'Los paréntesis agrupan: primero (x<3 || x>4), luego se combina con x>0.',
    steps: ['¿x > 0? Sí (5).', '(¿5 < 3? No || ¿5 > 4? Sí) → Sí.', 'Sí && Sí → "si".'],
    remember: 'Los paréntesis controlan el orden al mezclar && y ||.'
  },
  {
    type: 'output', concept: 'if anidado',
    code:
`#include <stdio.h>

int main() {
    int edad = 20;
    int dinero = 100;
    if (edad >= 18) {
        if (dinero >= 50) {
            printf("entra");
        } else {
            printf("sin dinero");
        }
    } else {
        printf("menor");
    }
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['entra'], answer: 'entra',
    hints: ['Primero se evalúa el if de afuera.', 'Si entra, recién ahí se evalúa el de adentro.'],
    good: 'Seguiste la lógica de un if dentro de otro.',
    confuse: 'El if interno solo se evalúa si el externo (edad >= 18) fue verdadero.',
    steps: ['¿edad >= 18? Sí.', 'Dentro: ¿dinero >= 50? Sí.', 'Imprime "entra".'],
    remember: 'Un if anidado solo se evalúa si el if que lo contiene fue verdadero.'
  },
  {
    type: 'code', concept: 'Convertir lógica a código',
    code: '// (sin código previo)',
    question: 'Escribe en C: si la variable "vidas" vale 0, imprime "Game Over".',
    accept: [], answer:
`if (vidas == 0) {
    printf("Game Over");
}`,
    selfCheck: true,
    hints: ['Usa == para comparar (no =).', 'La condición va entre paréntesis y el bloque entre llaves.'],
    good: 'Tradujiste la condición a un if con == correcto.',
    confuse: 'Recuerda == (comparar) y no = (asignar) dentro del if.',
    steps: ['Comparar: vidas == 0.', 'Acción: printf("Game Over");', 'Resultado: if (vidas == 0) { printf("Game Over"); }'],
    remember: 'Patrón: if (condición) { acción; }  — usando == para comparar.'
  },
  {
    type: 'output', concept: 'Mini reto de juego (estado del jugador)',
    code:
`#include <stdio.h>

int main() {
    int hp = 15;
    int enemigo = 20;
    if (hp <= 0) {
        printf("derrota");
    } else if (hp < enemigo) {
        printf("en peligro");
    } else {
        printf("ganando");
    }
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['en peligro'], answer: 'en peligro',
    hints: ['Evalúa en orden con hp = 15 y enemigo = 20.', '¿hp <= 0? ¿hp < enemigo?'],
    good: 'Modelaste el estado del jugador con una cadena de condiciones.',
    confuse: 'Se elige la primera rama verdadera: 15 no es <= 0, pero 15 < 20.',
    steps: ['¿hp <= 0? No.', '¿hp < enemigo (15 < 20)? Sí.', 'Imprime "en peligro".'],
    remember: 'Una cadena if/else if/else clasifica el estado en categorías excluyentes.'
  },
];
