/* =========================================================================
   LA MAZMORRA DEL CÓDIGO · C · NIVEL 4 — Control de flujo (20 ejercicios)
   Conceptos: break, continue, return, salir de un ciclo, saltar iteración,
   terminar una función.
   ========================================================================= */
CONTENT.c[4] = [
  {
    type: 'output', concept: 'break (salir del ciclo)',
    code:
`#include <stdio.h>

int main() {
    for (int i = 0; i < 10; i++) {
        if (i == 3) break;
        printf("%d", i);
    }
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['012'], answer: '012',
    hints: ['break corta el ciclo de golpe.', '¿Qué se imprime antes de que i llegue a 3?'],
    good: 'Viste que break detiene el ciclo por completo.',
    confuse: 'En i==3 se rompe ANTES de imprimir; alcanza a mostrar 0,1,2.',
    steps: ['i=0,1,2 imprimen.', 'i=3: break corta el for.', 'Imprime "012".'],
    remember: 'break termina el ciclo inmediatamente y sigue después de él.'
  },
  {
    type: 'output', concept: 'continue (saltar una iteración)',
    code:
`#include <stdio.h>

int main() {
    for (int i = 0; i < 5; i++) {
        if (i == 2) continue;
        printf("%d", i);
    }
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['0134'], answer: '0134',
    hints: ['continue salta SOLO esa vuelta.', '¿Qué número se omite?'],
    good: 'Entendiste que continue se salta una iteración, no todo el ciclo.',
    confuse: 'Cuando i==2 se salta el printf, pero el ciclo continúa con 3 y 4.',
    steps: ['i=0,1 imprimen.', 'i=2: continue, salta.', 'i=3,4 imprimen.', 'Resultado: "0134".'],
    remember: 'continue salta el resto de ESA vuelta y pasa a la siguiente.'
  },
  {
    type: 'output', concept: 'break al final del cuerpo',
    code:
`#include <stdio.h>

int main() {
    for (int i = 1; i <= 5; i++) {
        printf("%d", i);
        if (i == 2) break;
    }
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['12'], answer: '12',
    hints: ['Aquí el printf va ANTES del break.', '¿Hasta qué número alcanza a imprimir?'],
    good: 'Notaste que el orden printf/break importa.',
    confuse: 'Como imprime antes de romper, el 2 sí sale; luego break.',
    steps: ['i=1 imprime 1.', 'i=2 imprime 2, luego break.', 'Resultado: "12".'],
    remember: 'El efecto de break depende de dónde esté respecto a las demás instrucciones.'
  },
  {
    type: 'value', concept: '¿Dónde se detiene?',
    code:
`int i;
for (i = 0; i < 100; i++) {
    if (i == 7) break;
}`,
    question: '¿Cuánto vale i al salir del ciclo?',
    accept: ['7'], answer: '7',
    hints: ['break corta justo cuando i==7.', 'i no sigue subiendo después.'],
    good: 'Viste el valor del contador en el momento del break.',
    confuse: 'i se queda en 7 porque ahí se rompió (no llega a 100).',
    steps: ['i sube 0..7.', 'En i==7 se rompe.', 'i vale 7 al salir.'],
    remember: 'Tras un break, el contador conserva el valor que tenía al romper.'
  },
  {
    type: 'output', concept: 'continue para saltar pares',
    code:
`#include <stdio.h>

int main() {
    for (int i = 1; i <= 5; i++) {
        if (i % 2 == 0) continue;
        printf("%d", i);
    }
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['135'], answer: '135',
    hints: ['Salta los pares.', 'Quedan los impares de 1 a 5.'],
    good: 'Usaste continue para filtrar valores.',
    confuse: 'Los pares (2,4) se saltan; imprime 1,3,5.',
    steps: ['i=1 imprime.', 'i=2 continue.', 'i=3 imprime.', 'i=4 continue.', 'i=5 imprime → "135".'],
    remember: 'continue + condición = imprimir/procesar solo algunos valores.'
  },
  {
    type: 'output', concept: 'return termina la función',
    code:
`#include <stdio.h>

int valor() {
    return 5;
    printf("no se ve");
}

int main() {
    printf("%d", valor());
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['5'], answer: '5',
    hints: ['return entrega el valor y SALE de la función.', '¿Se ejecuta algo después de return?'],
    good: 'Entendiste que return corta la ejecución de la función.',
    confuse: 'El printf tras return nunca corre: la función ya terminó.',
    steps: ['valor() devuelve 5.', 'El printf interno es inalcanzable.', 'main imprime 5.'],
    remember: 'return entrega un valor y termina la función al instante.'
  },
  {
    type: 'output', concept: 'break en while(1)',
    code:
`#include <stdio.h>

int main() {
    int i = 0;
    while (1) {
        if (i >= 3) break;
        printf("%d", i);
        i++;
    }
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['012'], answer: '012',
    hints: ['while(1) sería infinito… pero hay un break.', '¿Cuándo se rompe?'],
    good: 'Controlaste un ciclo "infinito" con una salida por break.',
    confuse: 'Se imprime 0,1,2 y al llegar a i>=3 se rompe.',
    steps: ['i=0,1,2 imprimen.', 'i=3: i>=3 → break.', 'Resultado: "012".'],
    remember: 'while(1) + break es un patrón válido: el break define la salida.'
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
    hints: ['Suma 1,2,3,4… y vigila cuándo s llega a 10.', 'Rompe en cuanto s >= 10.'],
    good: 'Detuviste la acumulación al cumplir una meta.',
    confuse: 's = 1,3,6,10; al llegar a 10 (>=10) se rompe.',
    steps: ['i=1 s=1.', 'i=2 s=3.', 'i=3 s=6.', 'i=4 s=10 → break.'],
    remember: 'break sirve para detenerse en cuanto se alcanza una condición objetivo.'
  },
  {
    type: 'output', concept: 'continue antes de acumular',
    code:
`#include <stdio.h>

int main() {
    int s = 0;
    for (int i = 1; i <= 5; i++) {
        if (i == 3) continue;
        s += i;
    }
    printf("%d", s);
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['12'], answer: '12',
    hints: ['El 3 se salta y NO se suma.', '1+2+4+5.'],
    good: 'Combinaste continue con un acumulador.',
    confuse: 'Como i==3 hace continue, no llega a s += i: 1+2+4+5 = 12.',
    steps: ['Suma 1,2 → 3.', 'i=3 continue (no suma).', 'Suma 4,5 → 12.'],
    remember: 'continue salta TODO lo que viene después en esa vuelta, incluido el acumulador.'
  },
  {
    type: 'output', concept: 'return de un contador',
    code:
`#include <stdio.h>

int contar() {
    int c = 0;
    for (int i = 0; i < 4; i++) {
        c++;
    }
    return c;
}

int main() {
    printf("%d", contar());
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['4'], answer: '4',
    hints: ['La función cuenta las vueltas y devuelve c.', '¿Cuántas vueltas da el for?'],
    good: 'Seguiste un valor calculado en una función hasta su return.',
    confuse: 'El for da 4 vueltas, c llega a 4 y eso devuelve la función.',
    steps: ['c sube en 4 vueltas.', 'return c → 4.', 'main imprime 4.'],
    remember: 'Una función puede calcular algo en un ciclo y devolver el resultado.'
  },
  {
    type: 'output', concept: 'continue con varios valores',
    code:
`#include <stdio.h>

int main() {
    for (int i = 1; i <= 6; i++) {
        if (i == 2 || i == 4) continue;
        printf("%d", i);
    }
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['1356'], answer: '1356',
    hints: ['Se saltan el 2 y el 4.', 'Quedan 1,3,5,6.'],
    good: 'Saltaste múltiples valores con una sola condición.',
    confuse: 'Solo se omiten 2 y 4; el resto (1,3,5,6) se imprime.',
    steps: ['1 imprime.', '2 salta.', '3 imprime.', '4 salta.', '5,6 imprimen → "1356".'],
    remember: 'La condición de continue puede combinar casos con || (o).'
  },
  {
    type: 'output', concept: 'return temprano (función booleana)',
    code:
`#include <stdio.h>

int esPar(int n) {
    if (n % 2 == 0) return 1;
    return 0;
}

int main() {
    printf("%d", esPar(7));
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['0'], answer: '0',
    hints: ['7 no es par.', '¿Cuál return se ejecuta?'],
    good: 'Seguiste el camino de los return según la condición.',
    confuse: '7 % 2 no es 0, así que no entra al primer return; devuelve 0.',
    steps: ['¿7 % 2 == 0? No.', 'Se salta el return 1.', 'Llega a return 0.'],
    remember: 'Un return temprano permite salir en cuanto se conoce la respuesta.'
  },
  {
    type: 'value', concept: 'Romper en la primera condición que se cumple',
    code:
`int i;
for (i = 1; i <= 20; i++) {
    if (i * i >= 30) break;
}`,
    question: '¿Cuánto vale i al salir?',
    accept: ['6'], answer: '6',
    hints: ['Busca el primer i cuyo cuadrado llegue a 30.', '5²=25, 6²=36.'],
    good: 'Usaste break como búsqueda del primer valor que cumple.',
    confuse: '5²=25 (<30) no rompe; 6²=36 (>=30) sí → i=6.',
    steps: ['i=5: 25>=30 falso.', 'i=6: 36>=30 verdadero → break.', 'i vale 6.'],
    remember: 'break encuentra el "primero que cumple" sin recorrer de más.'
  },
  {
    type: 'fill', concept: 'Completar: saltar múltiplos de 3',
    code:
`for (int i = 1; i <= 9; i++) {
    if (i % 3 == 0) ___;   // saltar 3, 6, 9 (sin imprimirlos)
    printf("%d", i);
}`,
    question: 'Escribe la palabra clave que va en el espacio.',
    accept: ['continue'], answer: 'continue',
    hints: ['Queremos saltar SOLO esa vuelta, no cortar el ciclo.', '¿break o continue?'],
    good: 'Elegiste la instrucción que salta una iteración sin terminar el ciclo.',
    confuse: 'break cortaría todo; continue solo salta esa vuelta.',
    steps: ['Queremos omitir 3,6,9 pero seguir.', 'Eso es continue.', 'break terminaría el ciclo entero.'],
    remember: 'continue = saltar esta vuelta; break = terminar el ciclo.'
  },
  {
    type: 'mc', concept: 'break vs continue (confusión)',
    code:
`// Objetivo: imprimir TODOS los impares del 1 al 5 (1 3 5)
for (int i = 1; i <= 5; i++) {
    if (i % 2 == 0) break;   // <-- algo está mal
    printf("%d", i);
}`,
    question: '¿Por qué NO logra imprimir 1 3 5?',
    options: [
      'Porque printf solo imprime una vez.',
      'Porque usa break: al llegar al primer par (2) corta el ciclo y nunca llega a 3 y 5; debería ser continue.',
      'Porque el for empieza en 1.',
      'Porque falta declarar i.'
    ],
    accept: ['b', '2'], answer: 'b',
    hints: ['¿Qué pasa cuando i llega a 2?', 'break termina el ciclo entero.'],
    good: 'Distinguiste el efecto destructivo de break frente a continue.',
    confuse: 'En i==2, break corta todo y solo se imprime el 1; con continue se saltaría el par y seguiría.',
    steps: ['i=1 imprime.', 'i=2 par → break corta el ciclo.', 'Nunca llega a 3 ni 5. Debió usar continue.'],
    remember: 'Si quieres saltar y seguir, usa continue; break aborta el ciclo completo.'
  },
  {
    type: 'output', concept: 'continue y break juntos',
    code:
`#include <stdio.h>

int main() {
    int s = 0;
    for (int i = 1; i <= 10; i++) {
        if (i % 2 == 0) continue;
        if (i > 7) break;
        s += i;
    }
    printf("%d", s);
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['16'], answer: '16',
    hints: ['Salta pares (continue) y se detiene si i>7 (break).', 'Suma impares 1,3,5,7.'],
    good: 'Coordinaste continue y break en el mismo ciclo.',
    confuse: 'Suma impares hasta el 7; en i=9 (impar, >7) hace break antes de sumar.',
    steps: ['Impares y ≤7: 1,3,5,7 → s=16.', 'i=9 impar pero >7 → break.', 'Imprime 16.'],
    remember: 'continue y break pueden convivir: uno filtra, el otro define la salida.'
  },
  {
    type: 'output', concept: 'return de una suma',
    code:
`#include <stdio.h>

int suma(int n) {
    int s = 0;
    for (int i = 1; i <= n; i++) {
        s += i;
    }
    return s;
}

int main() {
    printf("%d", suma(4));
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['10'], answer: '10',
    hints: ['La función suma 1..n.', 'Con n=4: 1+2+3+4.'],
    good: 'Combinaste ciclo, acumulador y return.',
    confuse: 'suma(4) calcula 1+2+3+4 = 10 y lo devuelve.',
    steps: ['n=4.', 's = 1+2+3+4 = 10.', 'return 10 → imprime 10.'],
    remember: 'Una función puede encapsular un ciclo y devolver su resultado acumulado.'
  },
  {
    type: 'output', concept: 'break en ciclos anidados',
    code:
`#include <stdio.h>

int main() {
    int c = 0;
    for (int i = 0; i < 5; i++) {
        for (int j = 0; j < 5; j++) {
            if (i + j == 3) break;
            c++;
        }
    }
    printf("%d", c);
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['11'], answer: '11',
    hints: ['El break solo corta el for INTERNO.', 'Cuenta cuántas veces se ejecuta c++ antes de cada break.'],
    good: 'Viste que break afecta solo al ciclo más interno.',
    confuse: 'Por fila i: cuentas 3,2,1,0 y luego 5 (cuando i=4, i+j nunca es 3).',
    steps: ['i=0: j=0,1,2 (c+=3), j=3 break.', 'i=1: 2.', 'i=2: 1.', 'i=3: 0.', 'i=4: 5 (nunca rompe). Total 3+2+1+0+5 = 11.'],
    remember: 'break solo sale del ciclo que lo contiene directamente (el más interno).'
  },
  {
    type: 'code', concept: 'Escribir un break',
    code: '// (sin código previo)',
    question: 'Escribe en C: un for de i = 0 a 9 que se detenga (break) cuando i sea 5.',
    accept: [], answer:
`for (int i = 0; i < 10; i++) {
    if (i == 5) break;
    printf("%d", i);
}`,
    selfCheck: true,
    hints: ['Recorre con un for normal de 0 a 9.', 'Dentro, un if con break cuando i == 5.'],
    good: 'Pusiste la condición de corte dentro del ciclo.',
    confuse: 'El break va dentro de un if; si no, cortaría en la primera vuelta.',
    steps: ['for (i=0; i<10; i++).', 'if (i == 5) break;', 'Imprime 0,1,2,3,4 y se detiene.'],
    remember: 'Patrón: dentro del ciclo, if (condición) break; para una salida anticipada.'
  },
  {
    type: 'output', concept: 'Mini reto de juego (vidas y turnos)',
    code:
`#include <stdio.h>

int main() {
    int vidas = 3, turno;
    for (turno = 1; turno <= 10; turno++) {
        vidas--;
        if (vidas == 0) break;
    }
    printf("%d", turno);
    return 0;
}`,
    question: '¿En qué turno termina (valor de turno)?',
    accept: ['3'], answer: '3',
    hints: ['Cada turno pierde una vida.', '¿En qué turno llega vidas a 0?'],
    good: 'Modelaste el fin de la partida con un break.',
    confuse: 'vidas: 3→2 (t1), →1 (t2), →0 (t3) y rompe; turno = 3.',
    steps: ['turno 1: vidas 2.', 'turno 2: vidas 1.', 'turno 3: vidas 0 → break.', 'turno = 3.'],
    remember: 'break es perfecto para terminar la partida en cuanto se cumple una condición de derrota.'
  },
];
