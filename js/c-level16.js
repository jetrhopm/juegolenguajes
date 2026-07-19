/* =========================================================================
   LA MAZMORRA DEL CÓDIGO · C · NIVEL 16 — Structs (20 ejercicios)
   Conceptos: definir un struct, acceso a miembros con ., inicialización,
   modificar campos, struct como parámetro, arreglo de structs.
   ========================================================================= */
CONTENT.c[16] = [
  {
    type: 'output', concept: 'Definir un struct y acceder con .',
    code:
`#include <stdio.h>

struct Punto { int x; int y; };

int main() {
    struct Punto p;
    p.x = 3;
    p.y = 4;
    printf("%d", p.x);
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['3'], answer: '3',
    hints: ['p.x accede al campo x del struct.', 'Se le asignó 3.'],
    good: 'Accediste a un campo con el operador punto (.).',
    confuse: 'p.x guarda 3.',
    steps: ['p.x = 3.', 'printf("%d", p.x) → 3.'],
    remember: 'Un struct agrupa campos; se acceden con punto: variable.campo.'
  },
  {
    type: 'output', concept: 'Otro campo del struct',
    code:
`#include <stdio.h>

struct Punto { int x; int y; };

int main() {
    struct Punto p;
    p.x = 3;
    p.y = 4;
    printf("%d", p.y);
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['4'], answer: '4',
    hints: ['p.y es el segundo campo.'],
    good: 'Distinguiste un campo de otro.',
    confuse: 'p.y = 4.',
    steps: ['p.y = 4.', 'Imprime 4.'],
    remember: 'Cada campo del struct se accede por su nombre tras el punto.'
  },
  {
    type: 'output', concept: 'Operar con dos campos',
    code:
`#include <stdio.h>

struct Punto { int x; int y; };

int main() {
    struct Punto p;
    p.x = 3;
    p.y = 4;
    printf("%d", p.x + p.y);
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['7'], answer: '7',
    hints: ['Suma los dos campos.', '3 + 4.'],
    good: 'Usaste varios campos en una operación.',
    confuse: 'p.x + p.y = 3 + 4 = 7.',
    steps: ['p.x=3, p.y=4.', '3+4 = 7.'],
    remember: 'Los campos de un struct se usan como variables normales.'
  },
  {
    type: 'mc', concept: '¿Qué hace el operador punto (.)?',
    code:
`struct Jugador { int vida; };
struct Jugador j;
j.vida = 100;`,
    question: '¿Para qué sirve el punto en j.vida?',
    options: [
      'Para acceder a un campo (miembro) del struct.',
      'Para multiplicar j por vida.',
      'Para declarar una variable nueva.',
      'Para terminar la instrucción.'
    ],
    accept: ['a', '1'], answer: 'a',
    hints: ['j es el struct; vida es uno de sus campos.'],
    good: 'Identificaste el operador de acceso a miembros.',
    confuse: 'El punto entra al struct para leer/escribir uno de sus campos.',
    steps: ['j es un struct Jugador.', 'j.vida accede al campo vida.'],
    remember: 'El punto (.) accede a un campo de un struct.'
  },
  {
    type: 'output', concept: 'Inicializar un struct',
    code:
`#include <stdio.h>

struct Jugador { int vida; int nivel; };

int main() {
    struct Jugador j = {100, 5};
    printf("%d", j.vida);
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['100'], answer: '100',
    hints: ['{100, 5} asigna en orden: vida=100, nivel=5.'],
    good: 'Inicializaste un struct con llaves.',
    confuse: 'El primer valor va al primer campo: vida = 100.',
    steps: ['j = {100, 5}.', 'vida=100, nivel=5.', 'Imprime 100.'],
    remember: 'struct X v = {a, b}; asigna los campos en el orden en que se declararon.'
  },
  {
    type: 'output', concept: 'Segundo campo inicializado',
    code:
`#include <stdio.h>

struct Jugador { int vida; int nivel; };

int main() {
    struct Jugador j = {100, 5};
    printf("%d", j.nivel);
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['5'], answer: '5',
    hints: ['El segundo valor va a nivel.'],
    good: 'Leíste el segundo campo de la inicialización.',
    confuse: 'nivel = 5 (el segundo valor de {100, 5}).',
    steps: ['j = {100, 5}.', 'j.nivel = 5.'],
    remember: 'El orden de los valores entre llaves sigue el orden de los campos.'
  },
  {
    type: 'output', concept: 'Modificar un campo',
    code:
`#include <stdio.h>

struct Jugador { int vida; int nivel; };

int main() {
    struct Jugador j = {100, 5};
    j.vida -= 30;
    printf("%d", j.vida);
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['70'], answer: '70',
    hints: ['Se resta 30 al campo vida.', '100 - 30.'],
    good: 'Modificaste un campo del struct.',
    confuse: 'j.vida = 100 - 30 = 70.',
    steps: ['j.vida = 100.', 'j.vida -= 30 → 70.'],
    remember: 'Los campos se modifican como variables: j.vida -= 30;'
  },
  {
    type: 'mc', concept: '¿Qué es un struct?',
    code:
`struct Jugador {
    int vida;
    int nivel;
    int monedas;
};`,
    question: '¿Qué es un struct en C?',
    options: [
      'Un tipo que agrupa varios datos relacionados bajo un mismo nombre.',
      'Una función especial.',
      'Un tipo de ciclo.',
      'Una forma de imprimir.'
    ],
    accept: ['a', '1'], answer: 'a',
    hints: ['Junta vida, nivel y monedas en una sola "cosa".'],
    good: 'Entendiste para qué sirve un struct.',
    confuse: 'Un struct empaqueta datos relacionados (de un jugador, por ejemplo).',
    steps: ['Agrupa varios campos.', 'Bajo un mismo tipo (Jugador).', 'Es un "registro" de datos.'],
    remember: 'Un struct agrupa datos relacionados en un solo tipo.'
  },
  {
    type: 'output', concept: 'Calcular con campos (área)',
    code:
`#include <stdio.h>

struct Caja { int ancho; int alto; };

int main() {
    struct Caja c = {3, 4};
    printf("%d", c.ancho * c.alto);
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['12'], answer: '12',
    hints: ['ancho · alto.', '3 · 4.'],
    good: 'Combinaste campos en un cálculo.',
    confuse: '3 · 4 = 12.',
    steps: ['c.ancho=3, c.alto=4.', '3·4 = 12.'],
    remember: 'Los campos de un struct se combinan como cualquier variable.'
  },
  {
    type: 'output', concept: 'Incrementar un campo',
    code:
`#include <stdio.h>

struct Jugador { int vida; int nivel; };

int main() {
    struct Jugador j = {50, 1};
    j.nivel++;
    printf("%d", j.nivel);
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['2'], answer: '2',
    hints: ['nivel++ sube el campo en 1.'],
    good: 'Aplicaste ++ a un campo del struct.',
    confuse: 'j.nivel pasa de 1 a 2.',
    steps: ['j.nivel = 1.', 'j.nivel++ → 2.'],
    remember: 'Un campo admite las mismas operaciones que una variable (++, +=, etc.).'
  },
  {
    type: 'output', concept: 'Struct como parámetro',
    code:
`#include <stdio.h>

struct P { int x; int y; };

int suma(struct P p) {
    return p.x + p.y;
}

int main() {
    struct P a = {2, 3};
    printf("%d", suma(a));
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['5'], answer: '5',
    hints: ['La función recibe el struct y suma sus campos.', '2 + 3.'],
    good: 'Pasaste un struct completo a una función.',
    confuse: 'suma(a) = 2 + 3 = 5.',
    steps: ['a = {2,3}.', 'suma: 2+3 = 5.'],
    remember: 'Un struct se puede pasar a una función como cualquier otro dato.'
  },
  {
    type: 'output', concept: 'Arreglo de structs',
    code:
`#include <stdio.h>

struct Item { int valor; };

int main() {
    struct Item inv[2];
    inv[0].valor = 10;
    inv[1].valor = 20;
    printf("%d", inv[0].valor + inv[1].valor);
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['30'], answer: '30',
    hints: ['inv es un arreglo; cada elemento es un struct.', 'inv[0].valor + inv[1].valor.'],
    good: 'Combinaste arreglos con structs.',
    confuse: '10 + 20 = 30.',
    steps: ['inv[0].valor=10.', 'inv[1].valor=20.', '10+20 = 30.'],
    remember: 'Puedes tener arreglos de structs: inv[i].campo.'
  },
  {
    type: 'output', concept: 'Campo en una condición',
    code:
`#include <stdio.h>

struct Jugador { int vida; int nivel; };

int main() {
    struct Jugador j = {0, 3};
    if (j.vida <= 0) printf("muerto");
    else printf("vivo");
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['muerto'], answer: 'muerto',
    hints: ['¿Cuánto vale j.vida?'],
    good: 'Usaste un campo en una decisión.',
    confuse: 'j.vida es 0 → 0 <= 0 → "muerto".',
    steps: ['j.vida = 0.', '0 <= 0 verdadero.', '"muerto".'],
    remember: 'Los campos de un struct se usan en condiciones como variables normales.'
  },
  {
    type: 'fill', concept: 'Completar el acceso al campo',
    code:
`struct Punto p;
p___x = 5;   // asignar 5 al campo x`,
    question: 'Escribe el símbolo que va en el espacio.',
    accept: ['.'], answer: '.',
    hints: ['¿Cómo se accede a un campo de un struct (no puntero)?'],
    good: 'Usaste el operador de acceso a miembro.',
    confuse: 'Para un struct normal se usa el punto: p.x.',
    steps: ['p es un struct.', 'Acceso al campo: punto.', 'p.x = 5;'],
    remember: 'Struct normal → punto (.). (Con punteros a struct se usa ->).'
  },
  {
    type: 'mc', concept: 'Bug: falta ; tras la definición del struct',
    code:
`struct Punto {
    int x;
    int y;
}                 // <-- bug

int main() { return 0; }`,
    question: '¿Cuál es el error?',
    options: [
      'Falta el punto y coma (;) después de la llave que cierra el struct.',
      'Los campos deben ser float.',
      'main no puede devolver 0.',
      'El struct necesita una función dentro.'
    ],
    accept: ['a', '1'], answer: 'a',
    hints: ['Mira el cierre del struct: } …', 'La definición de un struct termina con ;'],
    good: 'Detectaste el error de sintaxis típico de los structs.',
    confuse: 'La definición de un struct debe cerrarse con "};".',
    steps: ['Tras la } de cierre.', 'Falta un ;', 'Correcto: };'],
    remember: 'La definición de un struct termina con punto y coma: };'
  },
  {
    type: 'output', concept: 'Struct por valor (la función no cambia el original)',
    code:
`#include <stdio.h>

struct P { int x; };

void cambia(struct P p) {
    p.x = 99;
}

int main() {
    struct P a = {5};
    cambia(a);
    printf("%d", a.x);
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['5'], answer: '5',
    hints: ['El struct se pasa por valor (una copia).', '¿Cambia la a original?'],
    good: 'Recordaste que pasar un struct copia sus datos.',
    confuse: 'cambia recibe una copia; la a real sigue con x = 5.',
    steps: ['a.x = 5.', 'cambia trabaja sobre una copia.', 'a.x sigue en 5.'],
    remember: 'Un struct se pasa por valor (copia); para modificar el original se usa un puntero.'
  },
  {
    type: 'output', concept: 'Sumar un arreglo de structs',
    code:
`#include <stdio.h>

struct Item { int oro; };

int main() {
    struct Item items[3] = {{5}, {10}, {15}};
    int t = 0;
    for (int i = 0; i < 3; i++) {
        t += items[i].oro;
    }
    printf("%d", t);
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['30'], answer: '30',
    hints: ['Recorre el arreglo sumando el campo oro.', '5+10+15.'],
    good: 'Recorriste un arreglo de structs acumulando un campo.',
    confuse: '5+10+15 = 30.',
    steps: ['items[i].oro: 5,10,15.', 'Suma 30.'],
    remember: 'Recorrer un arreglo de structs: items[i].campo en cada vuelta.'
  },
  {
    type: 'output', concept: 'Función con struct (área)',
    code:
`#include <stdio.h>

struct Rect { int b; int h; };

int area(struct Rect r) {
    return r.b * r.h;
}

int main() {
    struct Rect r = {4, 5};
    printf("%d", area(r));
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['20'], answer: '20',
    hints: ['area usa los campos b y h.', '4 · 5.'],
    good: 'Encapsulaste un cálculo sobre un struct en una función.',
    confuse: '4 · 5 = 20.',
    steps: ['r = {4,5}.', 'area: 4·5 = 20.'],
    remember: 'Las funciones pueden recibir structs y operar con sus campos.'
  },
  {
    type: 'code', concept: 'Definir un struct',
    code: '// (sin código previo)',
    question: 'Define en C un struct Jugador con dos campos enteros: vida y nivel.',
    accept: [], answer:
`struct Jugador {
    int vida;
    int nivel;
};`,
    selfCheck: true,
    hints: ['Usa la palabra struct y un nombre.', 'Dos campos int dentro de llaves; cierra con ;'],
    good: 'Definiste un struct con sus campos.',
    confuse: 'No olvides el ; tras la llave de cierre.',
    steps: ['struct Jugador { ... };', 'int vida;', 'int nivel;'],
    remember: 'struct Nombre { campos; }; — ¡con punto y coma al final!'
  },
  {
    type: 'output', concept: 'Mini reto de juego (héroe vs enemigo)',
    code:
`#include <stdio.h>

struct Heroe { int vida; int ataque; };

int main() {
    struct Heroe h = {100, 25};
    struct Heroe enemigo = {80, 20};
    enemigo.vida -= h.ataque;
    printf("%d", enemigo.vida);
    return 0;
}`,
    question: '¿Con cuánta vida queda el enemigo?',
    accept: ['55'], answer: '55',
    hints: ['El enemigo recibe el ataque del héroe.', '80 - 25.'],
    good: 'Modelaste personajes con structs y los hiciste interactuar.',
    confuse: 'enemigo.vida = 80 - h.ataque(25) = 55.',
    steps: ['h.ataque = 25.', 'enemigo.vida = 80 - 25 = 55.'],
    remember: 'Los structs modelan personajes (vida, ataque…) y sus interacciones.'
  },
];
