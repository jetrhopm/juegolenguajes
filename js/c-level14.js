/* =========================================================================
   LA MAZMORRA DEL CÓDIGO · C · NIVEL 14 — Punteros y paso por referencia
   (20 ejercicios)
   Conceptos: & (dirección de), * (valor en la dirección), modificar a través
   de un puntero, pasar variables por referencia para que la función las cambie.
   ========================================================================= */
CONTENT.c[14] = [
  {
    type: 'output', concept: 'Leer el valor con * (dereferencia)',
    code:
`#include <stdio.h>

int main() {
    int x = 5;
    int *p = &x;
    printf("%d", *p);
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['5'], answer: '5',
    hints: ['p guarda la dirección de x (&x).', '*p lee el valor que hay en esa dirección.'],
    good: 'Entendiste que *p te da el valor al que apunta p.',
    confuse: 'p apunta a x; *p es el valor de x, o sea 5.',
    steps: ['p = &x (dirección de x).', '*p = valor en esa dirección = 5.'],
    remember: '& obtiene la dirección; * lee el valor en esa dirección.'
  },
  {
    type: 'output', concept: 'Modificar a través del puntero',
    code:
`#include <stdio.h>

int main() {
    int x = 5;
    int *p = &x;
    *p = 10;
    printf("%d", x);
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['10'], answer: '10',
    hints: ['*p = 10 escribe en la dirección de x.', '¿Qué le pasa a x?'],
    good: 'Viste que escribir en *p cambia la variable original.',
    confuse: 'Como p apunta a x, *p = 10 cambia x a 10.',
    steps: ['p apunta a x.', '*p = 10 escribe en x.', 'x ahora vale 10.'],
    remember: 'Escribir en *p modifica la variable a la que apunta p.'
  },
  {
    type: 'mc', concept: '¿Qué significa &?',
    code:
`int x = 7;
int *p = &x;`,
    question: '¿Qué representa &x?',
    options: [
      'La dirección de memoria donde vive x.',
      'El doble de x.',
      'Una copia de x.',
      'El valor 7 convertido a texto.'
    ],
    accept: ['a', '1'], answer: 'a',
    hints: ['& se lee "dirección de".', 'Es lo que se guarda en un puntero.'],
    good: 'Identificaste el operador de dirección.',
    confuse: '&x no es el valor de x, sino DÓNDE está guardado.',
    steps: ['& = "dirección de".', '&x = ubicación de x en memoria.', 'Se guarda en el puntero p.'],
    remember: '&x significa "la dirección de x".'
  },
  {
    type: 'mc', concept: '¿Qué significa * en *p?',
    code:
`int x = 7;
int *p = &x;
printf("%d", *p);`,
    question: '¿Qué hace *p al leerlo?',
    options: [
      'Entrega el valor guardado en la dirección a la que apunta p.',
      'Multiplica p por sí mismo.',
      'Devuelve la dirección de p.',
      'Convierte p en texto.'
    ],
    accept: ['a', '1'], answer: 'a',
    hints: ['* "sigue" la flecha del puntero.', 'p tiene la dirección; *p tiene el valor.'],
    good: 'Distinguiste el puntero (p) del valor apuntado (*p).',
    confuse: 'p es una dirección; *p es el contenido de esa dirección.',
    steps: ['p guarda &x.', '*p sigue la dirección.', 'Devuelve el valor (7).'],
    remember: '*p (dereferencia) accede al valor guardado donde apunta p.'
  },
  {
    type: 'output', concept: 'El puntero refleja los cambios',
    code:
`#include <stdio.h>

int main() {
    int x = 3;
    int *p = &x;
    x = 8;
    printf("%d", *p);
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['8'], answer: '8',
    hints: ['p sigue apuntando a x.', 'Si x cambia, *p también lo refleja.'],
    good: 'Viste que el puntero no copia: apunta al original.',
    confuse: 'p apunta a x; al cambiar x a 8, *p también es 8.',
    steps: ['p = &x.', 'x = 8.', '*p lee x = 8.'],
    remember: 'Un puntero ve siempre el valor actual de la variable a la que apunta.'
  },
  {
    type: 'output', concept: 'Incrementar a través del puntero',
    code:
`#include <stdio.h>

int main() {
    int x = 4;
    int *p = &x;
    (*p)++;
    printf("%d", x);
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['5'], answer: '5',
    hints: ['(*p)++ incrementa el VALOR apuntado.', '4 + 1.'],
    good: 'Incrementaste la variable original vía puntero.',
    confuse: '(*p)++ suma 1 a x → 5.',
    steps: ['*p es x = 4.', '(*p)++ → x = 5.'],
    remember: '(*p)++ incrementa el valor apuntado (ojo con los paréntesis).'
  },
  {
    type: 'output', concept: 'Operar con el valor apuntado',
    code:
`#include <stdio.h>

int main() {
    int a = 1;
    int *p = &a;
    *p = *p + 5;
    printf("%d", a);
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['6'], answer: '6',
    hints: ['*p + 5 usa el valor de a y le suma 5.', 'Se guarda de nuevo en a.'],
    good: 'Leíste y escribiste a través del puntero.',
    confuse: '*p = *p + 5 → a = 1 + 5 = 6.',
    steps: ['*p = a = 1.', '*p = 1 + 5 = 6.', 'a = 6.'],
    remember: 'Puedes leer y escribir la misma variable mediante su puntero.'
  },
  {
    type: 'mc', concept: 'Diferencia entre p y *p',
    code:
`int x = 9;
int *p = &x;`,
    question: '¿Qué guarda p y qué guarda *p?',
    options: [
      'p guarda una dirección; *p es el valor (9) en esa dirección.',
      'Ambos guardan 9.',
      'p guarda 9 y *p guarda una dirección.',
      'Ambos guardan una dirección.'
    ],
    accept: ['a', '1'], answer: 'a',
    hints: ['Uno es la "flecha"; el otro, lo que hay al final de la flecha.'],
    good: 'Tienes clara la diferencia clave de los punteros.',
    confuse: 'p = dónde está x; *p = qué hay en x (9).',
    steps: ['p = &x (dirección).', '*p = valor en esa dirección = 9.'],
    remember: 'p es la dirección; *p es el valor que vive en esa dirección.'
  },
  {
    type: 'output', concept: 'Duplicar el valor apuntado',
    code:
`#include <stdio.h>

int main() {
    int n = 10;
    int *ptr = &n;
    *ptr = *ptr * 2;
    printf("%d", n);
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['20'], answer: '20',
    hints: ['*ptr * 2 duplica el valor de n.'],
    good: 'Modificaste n al doble vía puntero.',
    confuse: '*ptr = 10·2 = 20 → n = 20.',
    steps: ['*ptr = n = 10.', '*ptr = 20.', 'n = 20.'],
    remember: 'Operar sobre *p equivale a operar sobre la variable original.'
  },
  {
    type: 'output', concept: 'Paso por referencia (sí cambia)',
    code:
`#include <stdio.h>

void duplica(int *x) {
    *x = *x * 2;
}

int main() {
    int n = 5;
    duplica(&n);
    printf("%d", n);
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['10'], answer: '10',
    hints: ['Se pasa &n (la dirección).', 'La función modifica *x, que es n.'],
    good: 'Entendiste el paso por referencia: la función SÍ cambia el original.',
    confuse: 'Al pasar &n, la función trabaja sobre la verdadera n → 10.',
    steps: ['duplica(&n): x apunta a n.', '*x = 5·2 = 10.', 'n queda en 10.'],
    remember: 'Pasando la dirección (&n), la función puede modificar la variable original.'
  },
  {
    type: 'output', concept: 'Contraste: paso por valor (no cambia)',
    code:
`#include <stdio.h>

void noCambia(int x) {
    x = 100;
}

int main() {
    int n = 5;
    noCambia(n);
    printf("%d", n);
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['5'], answer: '5',
    hints: ['Aquí se pasa n (una copia), no &n.', '¿La función toca la n real?'],
    good: 'Distinguiste paso por valor de paso por referencia.',
    confuse: 'Sin punteros, la función recibe una copia; la n real sigue en 5.',
    steps: ['noCambia(n) recibe una copia.', 'x = 100 cambia la copia.', 'n sigue en 5.'],
    remember: 'Sin punteros (paso por valor), la función no cambia el original.'
  },
  {
    type: 'output', concept: 'Intercambiar con punteros (swap)',
    code:
`#include <stdio.h>

void swap(int *a, int *b) {
    int t = *a;
    *a = *b;
    *b = t;
}

int main() {
    int x = 1, y = 2;
    swap(&x, &y);
    printf("%d%d", x, y);
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['21'], answer: '21',
    hints: ['swap usa una variable temporal t.', 'x y y se intercambian.'],
    good: 'Lograste el intercambio real con punteros.',
    confuse: 'Tras swap: x=2, y=1 → "21".',
    steps: ['t = *a = 1.', '*a = *b = 2 → x=2.', '*b = t = 1 → y=1. "21".'],
    remember: 'Intercambiar valores entre funciones requiere pasar las direcciones.'
  },
  {
    type: 'output', concept: 'Incrementar dos veces vía función',
    code:
`#include <stdio.h>

void inc(int *n) {
    (*n)++;
}

int main() {
    int v = 7;
    inc(&v);
    inc(&v);
    printf("%d", v);
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['9'], answer: '9',
    hints: ['Cada inc suma 1 a v.', 'Se llama dos veces.'],
    good: 'La función modificó v de verdad, dos veces.',
    confuse: '7 → 8 → 9.',
    steps: ['inc(&v): v=8.', 'inc(&v): v=9.'],
    remember: 'Por referencia, los cambios de la función persisten entre llamadas.'
  },
  {
    type: 'fill', concept: 'Completar: obtener la dirección',
    code:
`int x = 5;
int *p = ___ x;   // p debe apuntar a x`,
    question: 'Escribe el operador que va en el espacio.',
    accept: ['&'], answer: '&',
    hints: ['Necesitas la DIRECCIÓN de x.', '¿Qué operador la obtiene?'],
    good: 'Asignaste correctamente la dirección al puntero.',
    confuse: 'Un puntero guarda una dirección: &x.',
    steps: ['p debe guardar dónde está x.', 'Eso es &x.', 'int *p = &x;'],
    remember: 'Para que p apunte a x: int *p = &x;'
  },
  {
    type: 'mc', concept: 'Bug: olvidar el & al pasar la dirección',
    code:
`void duplica(int *x) { *x = *x * 2; }

int main() {
    int n = 5;
    duplica(n);   // <-- bug
    printf("%d", n);
}`,
    question: '¿Cuál es el problema?',
    options: [
      'duplica espera una dirección (int *); hay que llamarla con duplica(&n), no duplica(n).',
      'Falta declarar n.',
      'duplica debería devolver un valor.',
      'printf usa el especificador equivocado.'
    ],
    accept: ['a', '1'], answer: 'a',
    hints: ['El parámetro es int *x (un puntero).', '¿Qué hay que pasarle?'],
    good: 'Detectaste el desajuste entre el parámetro puntero y el argumento.',
    confuse: 'La función pide una dirección; se debe pasar &n, no n.',
    steps: ['duplica(int *x) espera una dirección.', 'duplica(n) pasa un valor.', 'Correcto: duplica(&n).'],
    remember: 'Si el parámetro es int *, pásale una dirección con &.'
  },
  {
    type: 'output', concept: 'Aplicar daño por referencia',
    code:
`#include <stdio.h>

void aplicarDano(int *vida, int dano) {
    *vida -= dano;
}

int main() {
    int vida = 100;
    aplicarDano(&vida, 30);
    printf("%d", vida);
    return 0;
}`,
    question: '¿Con cuánta vida queda?',
    accept: ['70'], answer: '70',
    hints: ['La función resta el daño a la vida real.', '100 - 30.'],
    good: 'Usaste un puntero para que la función modifique la vida.',
    confuse: 'aplicarDano(&vida,30) → vida = 70.',
    steps: ['vida apunta a la variable real.', '*vida -= 30 → 70.'],
    remember: 'Pasar &vida deja que la función actualice la vida del jugador.'
  },
  {
    type: 'output', concept: 'Acumular vía referencia (dos llamadas)',
    code:
`#include <stdio.h>

void sumaA(int *a, int b) {
    *a += b;
}

int main() {
    int total = 10;
    sumaA(&total, 5);
    sumaA(&total, 20);
    printf("%d", total);
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['35'], answer: '35',
    hints: ['Cada llamada suma a total.', '10 + 5 + 20.'],
    good: 'Acumulaste sobre la variable original con varias llamadas.',
    confuse: '10 → 15 → 35.',
    steps: ['sumaA(&total,5): 15.', 'sumaA(&total,20): 35.'],
    remember: 'Por referencia, varias funciones pueden ir acumulando sobre la misma variable.'
  },
  {
    type: 'output', concept: 'Elevar al cuadrado vía puntero',
    code:
`#include <stdio.h>

int main() {
    int x = 2;
    int *p = &x;
    *p = *p * *p;
    printf("%d", x);
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['4'], answer: '4',
    hints: ['*p * *p es el valor por sí mismo.', '2 · 2.'],
    good: 'Combinaste dereferencias en una operación.',
    confuse: '*p * *p = 2·2 = 4 → x = 4.',
    steps: ['*p = x = 2.', '*p = 2·2 = 4.', 'x = 4.'],
    remember: 'Puedes usar *p varias veces en una misma expresión.'
  },
  {
    type: 'code', concept: 'Escribir una función con puntero',
    code: '// (sin código previo)',
    question: 'Escribe en C una función void duplica(int *x) que duplique el valor apuntado.',
    accept: [], answer:
`void duplica(int *x) {
    *x = *x * 2;
}`,
    selfCheck: true,
    hints: ['El parámetro es un puntero: int *x.', 'Modifica *x.'],
    good: 'Definiste un parámetro puntero y modificaste el valor apuntado.',
    confuse: 'Trabaja sobre *x (el valor), no sobre x (la dirección).',
    steps: ['Cabecera: void duplica(int *x).', 'Cuerpo: *x = *x * 2;'],
    remember: 'Para modificar el original, recibe un puntero y opera sobre *x.'
  },
  {
    type: 'output', concept: 'Mini reto de juego (curar por referencia)',
    code:
`#include <stdio.h>

void curar(int *vida, int cant) {
    *vida += cant;
}

int main() {
    int vida = 40;
    curar(&vida, 30);
    printf("%d", vida);
    return 0;
}`,
    question: '¿Con cuánta vida queda?',
    accept: ['70'], answer: '70',
    hints: ['La función suma a la vida real.', '40 + 30.'],
    good: 'Aplicaste paso por referencia a una mecánica de curación.',
    confuse: 'curar(&vida,30) → vida = 70.',
    steps: ['vida apunta a la variable real.', '*vida += 30 → 70.'],
    remember: 'Funciones como curar() o dañar() usan punteros para tocar la vida real del jugador.'
  },
];
