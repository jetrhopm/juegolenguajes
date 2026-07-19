/* =========================================================================
   LA MAZMORRA DEL CÓDIGO · C · NIVEL 3 — Ciclos básicos (20 ejercicios)
   Conceptos: for, while, do while, contador, acumulador, iteración,
   condición de salida, ciclos infinitos.
   ========================================================================= */
CONTENT.c[3] = [
  {
    type: 'output', concept: 'for básico (contador)',
    code:
`#include <stdio.h>

int main() {
    for (int i = 0; i < 3; i++) {
        printf("%d", i);
    }
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['012'], answer: '012',
    hints: ['i empieza en 0 y sube de 1 en 1.', 'Se repite mientras i < 3.'],
    good: 'Seguiste el contador del for vuelta por vuelta.',
    confuse: 'El for imprime 0, 1 y 2; se detiene en 3 (3 < 3 es falso).',
    steps: ['i=0 imprime 0.', 'i=1 imprime 1.', 'i=2 imprime 2.', 'i=3: 3<3 falso, termina.'],
    remember: 'for (inicio; condición; paso): repite mientras la condición sea verdadera.'
  },
  {
    type: 'output', concept: 'for con acumulador',
    code:
`#include <stdio.h>

int main() {
    int suma = 0;
    for (int i = 1; i <= 3; i++) {
        suma += i;
    }
    printf("%d", suma);
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['6'], answer: '6',
    hints: ['suma va acumulando i en cada vuelta.', '1 + 2 + 3.'],
    good: 'Usaste una variable acumuladora dentro del ciclo.',
    confuse: 'suma arranca en 0 y va creciendo: 1, luego 3, luego 6.',
    steps: ['i=1: suma=1.', 'i=2: suma=3.', 'i=3: suma=6.'],
    remember: 'Un acumulador suma valores a lo largo de las vueltas del ciclo.'
  },
  {
    type: 'output', concept: 'while (contar repeticiones)',
    code:
`#include <stdio.h>

int main() {
    int i = 0;
    while (i < 4) {
        printf("*");
        i++;
    }
    return 0;
}`,
    question: '¿Cuántos asteriscos imprime?',
    accept: ['4'], answer: '4',
    hints: ['¿Cuántas veces se cumple i < 4 empezando en 0?', 'i toma 0, 1, 2, 3.'],
    good: 'Contaste correctamente las vueltas del while.',
    confuse: 'El while repite mientras i < 4: son 4 vueltas (0,1,2,3).',
    steps: ['i=0,1,2,3 → 4 vueltas.', 'En cada una imprime un *.', 'Total: 4 asteriscos.'],
    remember: 'El while repite mientras su condición sea verdadera; ¡recuerda actualizar la variable!'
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
    hints: ['El ciclo baja n hasta que deje de ser > 0.', '¿Cuándo se detiene?'],
    good: 'Viste hasta dónde baja el contador.',
    confuse: 'Se detiene cuando n llega a 0 (0 > 0 es falso).',
    steps: ['n baja 5,4,3,2,1,0.', 'Con n=0, 0>0 es falso.', 'n termina en 0.'],
    remember: 'La condición de salida define el valor final del contador.'
  },
  {
    type: 'output', concept: 'do while (corre al menos una vez)',
    code:
`#include <stdio.h>

int main() {
    int i = 10;
    do {
        printf("hola");
    } while (i < 5);
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['hola'], answer: 'hola',
    hints: ['do while ejecuta el bloque ANTES de revisar la condición.', '¿Cuántas veces corre como mínimo?'],
    good: 'Recordaste que do while siempre corre al menos una vez.',
    confuse: 'Aunque i < 5 es falso, el bloque ya se ejecutó una vez antes de comprobarlo.',
    steps: ['Ejecuta el bloque: imprime "hola".', 'Revisa i<5 (10<5) → falso.', 'Termina. Imprime "hola" una vez.'],
    remember: 'do while comprueba la condición AL FINAL: el cuerpo corre mínimo una vez.'
  },
  {
    type: 'output', concept: 'for con paso de 2',
    code:
`#include <stdio.h>

int main() {
    for (int i = 0; i < 6; i += 2) {
        printf("%d ", i);
    }
    return 0;
}`,
    question: '¿Qué números imprime?',
    accept: ['0 2 4', '024'], answer: '0 2 4',
    hints: ['El paso es i += 2.', 'Empieza en 0 y avanza de 2 en 2 mientras i < 6.'],
    good: 'Seguiste un contador con paso distinto de 1.',
    confuse: 'i toma 0, 2, 4; el 6 ya no cumple 6 < 6.',
    steps: ['i=0 → 0.', 'i=2 → 2.', 'i=4 → 4.', 'i=6: 6<6 falso, termina.'],
    remember: 'El paso del for no tiene que ser ++: puede ser i += 2, i -= 1, etc.'
  },
  {
    type: 'output', concept: 'Contar iteraciones',
    code:
`int total = 0;
for (int i = 1; i <= 10; i++) {
    total++;
}`,
    question: '¿Cuánto vale total al final?',
    accept: ['10'], answer: '10',
    hints: ['total sube 1 por cada vuelta.', '¿Cuántas vueltas da de 1 a 10?'],
    good: 'Contaste las vueltas del ciclo.',
    confuse: 'De i=1 a i=10 inclusive hay 10 vueltas.',
    steps: ['i va de 1 a 10 → 10 vueltas.', 'total sube 1 cada vuelta.', 'total = 10.'],
    remember: 'for (i=1; i<=n; i++) da exactamente n vueltas.'
  },
  {
    type: 'output', concept: 'while con acumulador',
    code:
`#include <stdio.h>

int main() {
    int s = 0, i = 1;
    while (i <= 5) {
        s += i;
        i++;
    }
    printf("%d", s);
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['15'], answer: '15',
    hints: ['Suma 1+2+3+4+5.', 'i sube hasta 5.'],
    good: 'Acumulaste dentro de un while controlando el contador.',
    confuse: 'Asegúrate de incluir el 5: 1+2+3+4+5 = 15.',
    steps: ['s=1, 3, 6, 10, 15 conforme i va de 1 a 5.', 'Imprime 15.'],
    remember: 'La suma 1..n se obtiene acumulando en cada vuelta.'
  },
  {
    type: 'value', concept: 'Acumulador por producto (factorial)',
    code:
`int p = 1;
for (int i = 1; i <= 4; i++) {
    p *= i;
}`,
    question: '¿Cuánto vale p al final?',
    accept: ['24'], answer: '24',
    hints: ['p se multiplica por cada i.', '1·2·3·4.'],
    good: 'Usaste un acumulador multiplicativo (¡un factorial!).',
    confuse: 'p empieza en 1 (no en 0, o todo sería 0): 1·2·3·4 = 24.',
    steps: ['p=1·1=1.', 'p=1·2=2.', 'p=2·3=6.', 'p=6·4=24.'],
    remember: 'Para acumular productos, el acumulador empieza en 1, no en 0.'
  },
  {
    type: 'output', concept: 'Cuenta regresiva',
    code:
`#include <stdio.h>

int main() {
    for (int i = 3; i >= 1; i--) {
        printf("%d", i);
    }
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['321'], answer: '321',
    hints: ['Empieza en 3 y baja.', 'Se detiene cuando i < 1.'],
    good: 'Manejaste un for descendente.',
    confuse: 'i-- baja el contador; imprime 3, 2, 1.',
    steps: ['i=3 → 3.', 'i=2 → 2.', 'i=1 → 1.', 'i=0: 0>=1 falso, termina.'],
    remember: 'Un for puede contar hacia atrás con i-- y condición i >= límite.'
  },
  {
    type: 'output', concept: 'Contar pares en un rango',
    code:
`#include <stdio.h>

int main() {
    int c = 0;
    for (int i = 1; i <= 10; i++) {
        if (i % 2 == 0) {
            c++;
        }
    }
    printf("%d", c);
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['5'], answer: '5',
    hints: ['Cuenta cuántos i son pares entre 1 y 10.', 'i%2==0 detecta pares.'],
    good: 'Combinaste un ciclo con una condición para contar.',
    confuse: 'Los pares de 1 a 10 son 2,4,6,8,10 → 5.',
    steps: ['Pares: 2,4,6,8,10.', 'c sube una vez por cada uno.', 'c = 5.'],
    remember: 'if dentro de un for permite contar solo los que cumplen una condición.'
  },
  {
    type: 'output', concept: 'Sumar solo los pares',
    code:
`#include <stdio.h>

int main() {
    int s = 0;
    for (int i = 1; i <= 6; i++) {
        if (i % 2 == 0) {
            s += i;
        }
    }
    printf("%d", s);
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['12'], answer: '12',
    hints: ['Suma solo los i pares de 1 a 6.', '2 + 4 + 6.'],
    good: 'Acumulaste de forma condicional.',
    confuse: 'Solo entran los pares: 2+4+6 = 12 (los impares se ignoran).',
    steps: ['Pares: 2, 4, 6.', 's = 2, 6, 12.', 'Imprime 12.'],
    remember: 'Acumulador + condición = sumar solo lo que cumple la regla.'
  },
  {
    type: 'output', concept: 'while con condición compuesta',
    code:
`#include <stdio.h>

int main() {
    int total = 0, i = 1;
    while (i <= 4) {
        total += i * 2;
        i++;
    }
    printf("%d", total);
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['20'], answer: '20',
    hints: ['Cada vuelta suma i·2.', '2 + 4 + 6 + 8.'],
    good: 'Acumulaste una expresión, no solo el contador.',
    confuse: 'Se suma i·2 para i de 1 a 4: 2+4+6+8 = 20.',
    steps: ['i=1: +2 → 2.', 'i=2: +4 → 6.', 'i=3: +6 → 12.', 'i=4: +8 → 20.'],
    remember: 'Dentro del ciclo puedes acumular cualquier expresión, no solo i.'
  },
  {
    type: 'fill', concept: 'Completar la condición del for',
    code:
`for (int i = 1; i ___ 5; i++) {   // queremos imprimir 1,2,3,4,5
    printf("%d", i);
}`,
    question: 'Escribe el operador que va en el espacio.',
    accept: ['<=', '=<'], answer: '<=',
    hints: ['Queremos INCLUIR el 5.', '¿Mayor/menor que… o "o igual"?'],
    good: 'Elegiste la condición que incluye el último valor.',
    confuse: 'Con "<" se detendría en 4; necesitas "<=" para llegar al 5.',
    steps: ['Queremos 1..5 incluyendo el 5.', 'Operador: <=.', 'for (i=1; i<=5; i++).'],
    remember: 'i <= n incluye el valor n; i < n se detiene en n-1.'
  },
  {
    type: 'mc', concept: 'Detectar el ciclo infinito',
    code:
`int i = 0;
while (i < 5) {
    printf("x");
    // falta algo aquí
}`,
    question: '¿Por qué este ciclo nunca termina?',
    options: [
      'Porque printf consume mucha memoria.',
      'Porque i nunca cambia: siempre vale 0, así que i < 5 es eternamente verdadero.',
      'Porque falta declarar i.',
      'Porque el while no admite printf.'
    ],
    accept: ['b', '2'], answer: 'b',
    hints: ['¿Quién modifica a i dentro del ciclo?', 'Si i no cambia, la condición nunca se vuelve falsa.'],
    good: 'Identificaste la causa típica del ciclo infinito.',
    confuse: 'Sin un i++ (o similar), i se queda en 0 y i < 5 nunca falla.',
    steps: ['i vale 0 y nadie lo cambia.', 'i < 5 siempre es verdadero.', 'Falta i++ para que avance.'],
    remember: 'Todo while necesita que algo acerque la condición a volverse falsa (p. ej. i++).'
  },
  {
    type: 'output', concept: 'Ciclos anidados (contar)',
    code:
`#include <stdio.h>

int main() {
    int c = 0;
    for (int i = 1; i <= 2; i++) {
        for (int j = 1; j <= 3; j++) {
            c++;
        }
    }
    printf("%d", c);
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['6'], answer: '6',
    hints: ['Por cada vuelta del for externo, el interno da varias.', '2 × 3.'],
    good: 'Multiplicaste las vueltas de los ciclos anidados.',
    confuse: 'El interno corre 3 veces por cada una de las 2 del externo: 2·3 = 6.',
    steps: ['Externo: 2 vueltas.', 'Interno: 3 vueltas cada vez.', 'Total: 2·3 = 6.'],
    remember: 'En ciclos anidados, las vueltas se multiplican.'
  },
  {
    type: 'output', concept: 'Suma de cuadrados',
    code:
`#include <stdio.h>

int main() {
    int s = 0;
    for (int i = 1; i <= 5; i++) {
        s += i * i;
    }
    printf("%d", s);
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['55'], answer: '55',
    hints: ['Suma 1² + 2² + 3² + 4² + 5².', '1 + 4 + 9 + 16 + 25.'],
    good: 'Acumulaste el cuadrado de cada número.',
    confuse: '1+4+9+16+25 = 55.',
    steps: ['s = 1, 5, 14, 30, 55.', 'Imprime 55.'],
    remember: 'El acumulador puede sumar resultados de operaciones (como i*i).'
  },
  {
    type: 'output', concept: 'do while que acumula',
    code:
`#include <stdio.h>

int main() {
    int n = 1, f = 1;
    do {
        f *= n;
        n++;
    } while (n <= 5);
    printf("%d", f);
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['120'], answer: '120',
    hints: ['Es un factorial: 1·2·3·4·5.', 'Sigue n y f vuelta a vuelta.'],
    good: 'Llevaste el rastro de un acumulador en un do while.',
    confuse: 'f se multiplica por n=1,2,3,4,5 → 120.',
    steps: ['n=1: f=1.', 'n=2: f=2.', 'n=3: f=6.', 'n=4: f=24.', 'n=5: f=120, luego n=6 detiene.'],
    remember: '5! = 1·2·3·4·5 = 120; el do while corrió 5 veces.'
  },
  {
    type: 'code', concept: 'Escribir un ciclo',
    code: '// (sin código previo)',
    question: 'Escribe en C: un for que imprima los números del 1 al 5.',
    accept: [], answer:
`for (int i = 1; i <= 5; i++) {
    printf("%d", i);
}`,
    selfCheck: true,
    hints: ['Inicia i en 1.', 'Condición i <= 5 y paso i++.'],
    good: 'Armaste las tres partes del for: inicio, condición y paso.',
    confuse: 'Para llegar al 5 usa i <= 5 (no i < 5).',
    steps: ['Inicio: int i = 1.', 'Condición: i <= 5.', 'Paso: i++.'],
    remember: 'for (inicio; condición; paso) { cuerpo } — las tres partes separadas por ;'
  },
  {
    type: 'output', concept: 'Mini reto de juego (puntos por ronda)',
    code:
`#include <stdio.h>

int main() {
    int score = 0;
    for (int ronda = 1; ronda <= 3; ronda++) {
        score += ronda * 10;
    }
    printf("%d", score);
    return 0;
}`,
    question: '¿Cuántos puntos tiene al final?',
    accept: ['60'], answer: '60',
    hints: ['Cada ronda da ronda·10 puntos.', '10 + 20 + 30.'],
    good: 'Modelaste un marcador que crece por rondas.',
    confuse: 'Ronda 1 da 10, ronda 2 da 20, ronda 3 da 30 → 60.',
    steps: ['ronda=1: +10 → 10.', 'ronda=2: +20 → 30.', 'ronda=3: +30 → 60.'],
    remember: 'Un ciclo es ideal para acumular puntaje a lo largo de turnos/rondas.'
  },
];
