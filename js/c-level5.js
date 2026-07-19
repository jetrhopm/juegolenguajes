/* =========================================================================
   LA MAZMORRA DEL CÓDIGO · C · NIVEL 5 — Arrays y recorridos (20 ejercicios)
   Conceptos: arrays, índices (empiezan en 0), longitud, recorrido con for,
   suma, búsqueda, máximo, mínimo, conteo, posiciones.
   ========================================================================= */
CONTENT.c[5] = [
  {
    type: 'output', concept: 'Acceso por índice (empieza en 0)',
    code:
`#include <stdio.h>

int main() {
    int a[] = {10, 20, 30};
    printf("%d", a[0]);
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['10'], answer: '10',
    hints: ['El índice 0 es el PRIMER elemento.', '¿Cuál es a[0]?'],
    good: 'Recordaste que los arrays empiezan en el índice 0.',
    confuse: 'a[0] es el primero (10), no el segundo.',
    steps: ['a = {10, 20, 30}.', 'a[0] = 10.', 'Imprime 10.'],
    remember: 'El primer elemento de un array está en el índice 0.'
  },
  {
    type: 'output', concept: 'Índice del último elemento',
    code:
`#include <stdio.h>

int main() {
    int a[] = {10, 20, 30};
    printf("%d", a[2]);
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['30'], answer: '30',
    hints: ['Con 3 elementos, los índices son 0, 1 y 2.', 'a[2] es el último.'],
    good: 'Ubicaste el último elemento por su índice.',
    confuse: 'En un array de 3, el último índice es 2 (no 3).',
    steps: ['Índices: 0→10, 1→20, 2→30.', 'a[2] = 30.'],
    remember: 'En un array de n elementos, el último índice es n-1.'
  },
  {
    type: 'value', concept: 'Longitud vs último índice',
    code:
`int a[] = {5, 6, 7, 8};`,
    question: '¿Cuál es el índice del ÚLTIMO elemento?',
    accept: ['3'], answer: '3',
    hints: ['Hay 4 elementos.', 'El primero es índice 0.'],
    good: 'Distinguiste cantidad de elementos del índice final.',
    confuse: '4 elementos → índices 0,1,2,3; el último es 3, no 4.',
    steps: ['Elementos: 4.', 'Índices: 0..3.', 'Último índice: 3.'],
    remember: 'Longitud n → índices de 0 a n-1.'
  },
  {
    type: 'output', concept: 'Sumar todos los elementos',
    code:
`#include <stdio.h>

int main() {
    int a[] = {1, 2, 3};
    int s = 0;
    for (int i = 0; i < 3; i++) {
        s += a[i];
    }
    printf("%d", s);
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['6'], answer: '6',
    hints: ['Recorre el array sumando cada a[i].', '1 + 2 + 3.'],
    good: 'Recorriste el array con un for y acumulaste.',
    confuse: 'Se suman a[0]+a[1]+a[2] = 1+2+3 = 6.',
    steps: ['i=0: s=1.', 'i=1: s=3.', 'i=2: s=6.'],
    remember: 'Patrón clásico: for que recorre el array y un acumulador que suma a[i].'
  },
  {
    type: 'output', concept: 'Modificar un elemento',
    code:
`#include <stdio.h>

int main() {
    int a[] = {1, 2, 3};
    a[1] = 9;
    printf("%d", a[1]);
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['9'], answer: '9',
    hints: ['Se cambia el elemento en el índice 1.', 'Luego se imprime ese mismo.'],
    good: 'Asignaste un nuevo valor a una posición del array.',
    confuse: 'a[1] pasa de 2 a 9; se imprime 9.',
    steps: ['a[1] valía 2.', 'a[1] = 9 lo reemplaza.', 'Imprime 9.'],
    remember: 'Puedes leer y también escribir en una posición: a[i] = valor.'
  },
  {
    type: 'value', concept: 'Contar elementos',
    code:
`int a[] = {4, 8, 15, 16, 23, 42};`,
    question: '¿Cuántos elementos tiene el array?',
    accept: ['6'], answer: '6',
    hints: ['Solo cuéntalos.'],
    good: 'Contaste la cantidad de elementos.',
    confuse: 'Son 6 valores entre las llaves.',
    steps: ['Elementos: 4,8,15,16,23,42.', 'Total: 6.'],
    remember: 'La longitud es cuántos valores hay; los índices van de 0 a longitud-1.'
  },
  {
    type: 'output', concept: 'Suma con elementos iguales',
    code:
`#include <stdio.h>

int main() {
    int a[] = {5, 5, 5, 5};
    int s = 0;
    for (int i = 0; i < 4; i++) {
        s += a[i];
    }
    printf("%d", s);
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['20'], answer: '20',
    hints: ['Cuatro veces 5.'],
    good: 'Aplicaste el recorrido y la suma.',
    confuse: '5+5+5+5 = 20.',
    steps: ['4 elementos de valor 5.', 'Suma: 20.'],
    remember: 'Recorrer y acumular funciona igual sin importar los valores.'
  },
  {
    type: 'output', concept: 'Encontrar el máximo',
    code:
`#include <stdio.h>

int main() {
    int a[] = {3, 9, 2, 7};
    int max = a[0];
    for (int i = 1; i < 4; i++) {
        if (a[i] > max) max = a[i];
    }
    printf("%d", max);
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['9'], answer: '9',
    hints: ['max guarda el mayor visto hasta ahora.', 'Se actualiza si encuentra algo mayor.'],
    good: 'Aplicaste el patrón de búsqueda del máximo.',
    confuse: 'max empieza en a[0]=3 y se queda con el mayor: 9.',
    steps: ['max=3.', 'a[1]=9 > 3 → max=9.', '2 y 7 no superan 9.', 'max=9.'],
    remember: 'Para el máximo: empieza con el primer elemento y actualiza si ves algo mayor.'
  },
  {
    type: 'output', concept: 'Encontrar el mínimo',
    code:
`#include <stdio.h>

int main() {
    int a[] = {3, 9, 2, 7};
    int min = a[0];
    for (int i = 1; i < 4; i++) {
        if (a[i] < min) min = a[i];
    }
    printf("%d", min);
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['2'], answer: '2',
    hints: ['min guarda el menor visto.', 'Se actualiza si encuentra algo menor.'],
    good: 'Aplicaste el patrón de búsqueda del mínimo.',
    confuse: 'min empieza en 3 y baja a 2 cuando lo encuentra.',
    steps: ['min=3.', 'a[2]=2 < 3 → min=2.', 'min=2.'],
    remember: 'Para el mínimo: empieza con el primero y actualiza si ves algo menor.'
  },
  {
    type: 'output', concept: 'Contar pares en el array',
    code:
`#include <stdio.h>

int main() {
    int a[] = {1, 2, 3, 4, 5, 6};
    int c = 0;
    for (int i = 0; i < 6; i++) {
        if (a[i] % 2 == 0) c++;
    }
    printf("%d", c);
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['3'], answer: '3',
    hints: ['Cuenta los elementos pares.', '2, 4, 6.'],
    good: 'Combinaste recorrido + condición para contar.',
    confuse: 'Pares en el array: 2,4,6 → 3.',
    steps: ['Revisa cada a[i] con %2.', 'Pares: 2,4,6.', 'c = 3.'],
    remember: 'Recorrer + if = contar cuántos elementos cumplen una condición.'
  },
  {
    type: 'output', concept: 'Buscar si existe un valor',
    code:
`#include <stdio.h>

int main() {
    int a[] = {4, 8, 15};
    int existe = 0;
    for (int i = 0; i < 3; i++) {
        if (a[i] == 15) existe = 1;
    }
    printf("%d", existe);
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['1'], answer: '1',
    hints: ['existe es una bandera (0/1).', '¿Está el 15 en el array?'],
    good: 'Usaste una bandera para registrar una búsqueda.',
    confuse: 'Como 15 sí está, existe pasa a 1.',
    steps: ['Recorre el array buscando 15.', 'a[2]==15 → existe=1.', 'Imprime 1.'],
    remember: 'Una bandera (0/1) sirve para recordar si algo se encontró.'
  },
  {
    type: 'output', concept: 'Suma de posiciones pares (índices 0,2,...)',
    code:
`#include <stdio.h>

int main() {
    int a[] = {10, 20, 30, 40};
    int s = 0;
    for (int i = 0; i < 4; i += 2) {
        s += a[i];
    }
    printf("%d", s);
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['40'], answer: '40',
    hints: ['El índice avanza de 2 en 2: 0 y 2.', 'a[0] + a[2].'],
    good: 'Recorriste solo ciertas posiciones con un paso distinto.',
    confuse: 'Toma índices 0 y 2: a[0]+a[2] = 10+30 = 40.',
    steps: ['i=0: s=10.', 'i=2: s=40.', 'i=4 termina.'],
    remember: 'El paso del for también controla QUÉ índices del array visitas.'
  },
  {
    type: 'output', concept: 'Posición (índice) de un valor',
    code:
`#include <stdio.h>

int main() {
    int a[] = {7, 3, 9, 1};
    int pos = -1;
    for (int i = 0; i < 4; i++) {
        if (a[i] == 9) pos = i;
    }
    printf("%d", pos);
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['2'], answer: '2',
    hints: ['Guarda el índice donde aparece el 9.', '¿En qué posición está el 9?'],
    good: 'Recuperaste el índice, no el valor.',
    confuse: 'El 9 está en el índice 2 (recuerda: se cuenta desde 0).',
    steps: ['Índices: 0→7,1→3,2→9,3→1.', 'a[2]==9 → pos=2.', 'Imprime 2.'],
    remember: 'Para encontrar una posición, guarda el índice i, no el valor a[i].'
  },
  {
    type: 'fill', concept: 'Completar el límite del recorrido',
    code:
`int a[] = {1, 2, 3, 4, 5};
for (int i = 0; i ___ 5; i++) {   // recorrer los 5 (índices 0..4)
    printf("%d", a[i]);
}`,
    question: 'Escribe el operador que va en el espacio.',
    accept: ['<'], answer: '<',
    hints: ['Los índices válidos son 0,1,2,3,4.', 'Quieres llegar hasta 4, no hasta 5.'],
    good: 'Pusiste el límite correcto para no salirte del array.',
    confuse: 'Con "i < 5" recorres 0..4; "i <= 5" se saldría a a[5] (no existe).',
    steps: ['5 elementos → índices 0..4.', 'i < 5 los cubre todos.', 'i <= 5 leería fuera de rango.'],
    remember: 'Para recorrer un array de n elementos: for (i = 0; i < n; i++).'
  },
  {
    type: 'mc', concept: 'Índice fuera de rango',
    code:
`int a[] = {1, 2, 3};   // 3 elementos
printf("%d", a[3]);    // <-- algo está mal`,
    question: '¿Cuál es el problema?',
    options: [
      'a[3] no existe: con 3 elementos los índices válidos son 0, 1 y 2.',
      'Falta inicializar el array.',
      'printf no puede imprimir arrays.',
      'El array debería empezar en 1.'
    ],
    accept: ['a', '1'], answer: 'a',
    hints: ['¿Cuántos índices válidos hay?', 'Con 3 elementos: 0, 1, 2.'],
    good: 'Detectaste el acceso fuera de los límites del array.',
    confuse: 'a[3] está fuera de rango; el último válido es a[2].',
    steps: ['3 elementos → índices 0,1,2.', 'a[3] no existe.', 'Es un acceso fuera de rango.'],
    remember: 'Acceder a a[n] en un array de n elementos es salirse del rango (índices 0..n-1).'
  },
  {
    type: 'output', concept: 'Promedio (suma / cantidad)',
    code:
`#include <stdio.h>

int main() {
    int a[] = {2, 4, 6, 8};
    int s = 0;
    for (int i = 0; i < 4; i++) s += a[i];
    printf("%d", s / 4);
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['5'], answer: '5',
    hints: ['Primero suma todo, luego divide entre la cantidad.', '20 / 4.'],
    good: 'Calculaste un promedio a partir del recorrido.',
    confuse: 'Suma = 20; 20 / 4 = 5.',
    steps: ['Suma: 2+4+6+8 = 20.', '20 / 4 = 5.', 'Imprime 5.'],
    remember: 'Promedio = suma de elementos / cantidad de elementos.'
  },
  {
    type: 'output', concept: 'Contar mayores que un valor',
    code:
`#include <stdio.h>

int main() {
    int a[] = {5, 12, 7, 20, 3};
    int c = 0;
    for (int i = 0; i < 5; i++) {
        if (a[i] > 10) c++;
    }
    printf("%d", c);
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['2'], answer: '2',
    hints: ['Cuenta cuántos superan 10.', '12 y 20.'],
    good: 'Contaste elementos según un umbral.',
    confuse: 'Mayores que 10: 12 y 20 → 2.',
    steps: ['5>10? no. 12>10? sí.', '7? no. 20? sí. 3? no.', 'c = 2.'],
    remember: 'Recorrer + comparar con un umbral = conteo condicional.'
  },
  {
    type: 'output', concept: 'Recorrer al revés',
    code:
`#include <stdio.h>

int main() {
    int a[] = {1, 2, 3};
    for (int i = 2; i >= 0; i--) {
        printf("%d", a[i]);
    }
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['321'], answer: '321',
    hints: ['Empieza por el último índice (2) y baja.', 'a[2], a[1], a[0].'],
    good: 'Recorriste el array en orden inverso.',
    confuse: 'De a[2] a a[0] imprime 3,2,1.',
    steps: ['i=2 → a[2]=3.', 'i=1 → a[1]=2.', 'i=0 → a[0]=1.', 'Resultado: "321".'],
    remember: 'Para recorrer al revés: empieza en n-1 y baja con i-- hasta 0.'
  },
  {
    type: 'code', concept: 'Escribir un recorrido',
    code:
`int a[3] = {7, 8, 9};
// Recorre el array e imprime cada elemento:`,
    question: 'Escribe en C el for que imprime cada elemento de a (3 elementos).',
    accept: [], answer:
`for (int i = 0; i < 3; i++) {
    printf("%d", a[i]);
}`,
    selfCheck: true,
    hints: ['Empieza el índice en 0.', 'Condición i < 3 e imprime a[i].'],
    good: 'Escribiste el recorrido estándar de un array.',
    confuse: 'Usa i < 3 (no <=) para no salir del rango.',
    steps: ['for (i=0; i<3; i++).', 'printf de a[i].', 'Imprime 7,8,9.'],
    remember: 'El recorrido base de un array es for (i=0; i<n; i++) usando a[i].'
  },
  {
    type: 'output', concept: 'Mini reto de juego (inventario)',
    code:
`#include <stdio.h>

int main() {
    int inventario[] = {2, 0, 5, 1};   // cantidad de cada objeto
    int total = 0;
    for (int i = 0; i < 4; i++) {
        total += inventario[i];
    }
    printf("%d", total);
    return 0;
}`,
    question: '¿Cuántos objetos hay en total?',
    accept: ['8'], answer: '8',
    hints: ['Suma las cantidades de cada casilla.', '2 + 0 + 5 + 1.'],
    good: 'Modelaste un inventario como un array y lo sumaste.',
    confuse: 'Total de objetos: 2+0+5+1 = 8.',
    steps: ['Recorre el inventario.', 'Suma 2,0,5,1.', 'total = 8.'],
    remember: 'Un array es ideal para un inventario; recorrerlo da totales y conteos.'
  },
];
