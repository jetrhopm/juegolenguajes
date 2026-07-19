/* =========================================================================
   LA MAZMORRA DEL CÓDIGO · C · NIVEL 6 — Funciones (20 ejercicios)
   Conceptos: funciones, parámetros, argumentos, return, void, alcance,
   variables locales, reutilización de código.
   ========================================================================= */
CONTENT.c[6] = [
  {
    type: 'output', concept: 'Función que devuelve un valor',
    code:
`#include <stdio.h>

int doble(int x) {
    return x * 2;
}

int main() {
    printf("%d", doble(4));
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['8'], answer: '8',
    hints: ['La función multiplica su parámetro por 2.', 'Se llama con 4.'],
    good: 'Seguiste el valor que devuelve la función.',
    confuse: 'doble(4) devuelve 4·2 = 8, que es lo que imprime main.',
    steps: ['Se llama doble(4).', 'x = 4, return 4·2 = 8.', 'main imprime 8.'],
    remember: 'Una función recibe argumentos y devuelve un resultado con return.'
  },
  {
    type: 'output', concept: 'Función con dos parámetros',
    code:
`#include <stdio.h>

int suma(int a, int b) {
    return a + b;
}

int main() {
    printf("%d", suma(3, 5));
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['8'], answer: '8',
    hints: ['a toma 3 y b toma 5.', 'Devuelve a + b.'],
    good: 'Pasaste dos argumentos en el orden correcto.',
    confuse: 'a=3, b=5 → 3+5 = 8.',
    steps: ['suma(3,5): a=3, b=5.', 'return 3+5 = 8.', 'Imprime 8.'],
    remember: 'Los argumentos se asignan a los parámetros en el mismo orden.'
  },
  {
    type: 'output', concept: 'Función void (no devuelve)',
    code:
`#include <stdio.h>

void saluda() {
    printf("hola");
}

int main() {
    saluda();
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['hola'], answer: 'hola',
    hints: ['void no devuelve nada, pero sí puede imprimir.', '¿Qué hace saluda()?'],
    good: 'Entendiste que una función void actúa sin devolver valor.',
    confuse: 'saluda() no retorna nada, pero ejecuta el printf.',
    steps: ['main llama saluda().', 'saluda imprime "hola".', 'No hay return de valor.'],
    remember: 'void significa "no devuelve valor"; aun así puede hacer cosas (como imprimir).'
  },
  {
    type: 'output', concept: 'Usar el retorno en una expresión',
    code:
`#include <stdio.h>

int cuadrado(int x) {
    return x * x;
}

int main() {
    printf("%d", cuadrado(3) + 1);
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['10'], answer: '10',
    hints: ['Primero se calcula cuadrado(3).', 'Luego se le suma 1.'],
    good: 'Usaste el valor devuelto dentro de una operación.',
    confuse: 'cuadrado(3)=9, y 9+1 = 10.',
    steps: ['cuadrado(3) = 9.', '9 + 1 = 10.', 'Imprime 10.'],
    remember: 'El valor que devuelve una función se puede usar en operaciones.'
  },
  {
    type: 'value', concept: 'Guardar el resultado',
    code:
`int triple(int x) {
    return x * 3;
}
// en main:
int r = triple(2);`,
    question: '¿Cuánto vale r?',
    accept: ['6'], answer: '6',
    hints: ['triple(2) devuelve 2·3.', 'Ese valor se guarda en r.'],
    good: 'Guardaste el retorno de una función en una variable.',
    confuse: 'triple(2) = 6, así que r = 6.',
    steps: ['triple(2): x=2, return 6.', 'r = 6.'],
    remember: 'Puedes almacenar lo que devuelve una función en una variable.'
  },
  {
    type: 'output', concept: 'Reutilizar la misma función',
    code:
`#include <stdio.h>

int doble(int x) {
    return x * 2;
}

int main() {
    printf("%d", doble(2) + doble(5));
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['14'], answer: '14',
    hints: ['Se llama doble dos veces.', 'doble(2) + doble(5).'],
    good: 'Reutilizaste una función varias veces.',
    confuse: 'doble(2)=4 y doble(5)=10 → 4+10 = 14.',
    steps: ['doble(2) = 4.', 'doble(5) = 10.', '4 + 10 = 14.'],
    remember: 'Una función se puede llamar tantas veces como quieras (reutilización).'
  },
  {
    type: 'output', concept: 'Resta con parámetros',
    code:
`#include <stdio.h>

int resta(int a, int b) {
    return a - b;
}

int main() {
    printf("%d", resta(10, 4));
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['6'], answer: '6',
    hints: ['a=10, b=4.', 'Devuelve a - b.'],
    good: 'Respetaste el orden de los argumentos en una resta.',
    confuse: 'El orden importa: resta(10,4) = 10-4 = 6 (no 4-10).',
    steps: ['a=10, b=4.', 'return 10-4 = 6.'],
    remember: 'En operaciones no conmutativas (resta, división) el orden de argumentos importa.'
  },
  {
    type: 'output', concept: 'Función dentro de función',
    code:
`#include <stdio.h>

int inc(int x) {
    return x + 1;
}

int main() {
    printf("%d", inc(inc(3)));
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['5'], answer: '5',
    hints: ['Primero se evalúa la llamada interna.', 'inc(3) y luego inc de ese resultado.'],
    good: 'Resolviste llamadas anidadas de adentro hacia afuera.',
    confuse: 'inc(3)=4, luego inc(4)=5.',
    steps: ['inc(3) = 4.', 'inc(4) = 5.', 'Imprime 5.'],
    remember: 'En llamadas anidadas, primero se resuelve la de adentro.'
  },
  {
    type: 'output', concept: 'Imprimir vs retornar (orden)',
    code:
`#include <stdio.h>

int f(int x) {
    printf("%d", x);
    return x + 1;
}

int main() {
    printf("%d", f(2));
    return 0;
}`,
    question: '¿Qué imprime? (en orden)',
    accept: ['23'], answer: '23',
    hints: ['f imprime su x ANTES de devolver.', '¿Qué sale primero, el printf de f o el de main?'],
    good: 'Distinguiste el efecto de imprimir (dentro de f) del de retornar.',
    confuse: 'f(2) imprime "2" y devuelve 3; luego main imprime "3" → "23".',
    steps: ['f(2): imprime 2, return 3.', 'main imprime ese 3.', 'Resultado: "23".'],
    remember: 'printf muestra algo en pantalla; return entrega un valor a quien llamó. Son cosas distintas.'
  },
  {
    type: 'output', concept: 'Variable local',
    code:
`#include <stdio.h>

int g() {
    int x = 5;
    x++;
    return x;
}

int main() {
    printf("%d", g());
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['6'], answer: '6',
    hints: ['x vive solo dentro de g.', 'Se crea en 5 y sube a 6.'],
    good: 'Seguiste el valor de una variable local.',
    confuse: 'x es local: nace en 5, x++ la deja en 6, y eso devuelve.',
    steps: ['x = 5 dentro de g.', 'x++ → 6.', 'return 6.'],
    remember: 'Una variable local existe solo dentro de su función.'
  },
  {
    type: 'output', concept: 'Función con if (máximo)',
    code:
`#include <stdio.h>

int maximo(int a, int b) {
    if (a > b) return a;
    return b;
}

int main() {
    printf("%d", maximo(3, 7));
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['7'], answer: '7',
    hints: ['Devuelve el mayor de los dos.', '¿3 o 7?'],
    good: 'Combinaste condición y return para decidir.',
    confuse: '3 > 7 es falso, así que devuelve b = 7.',
    steps: ['¿3 > 7? No.', 'Se salta return a.', 'return b = 7.'],
    remember: 'Una función puede tener varios return; se ejecuta el primero que se alcanza.'
  },
  {
    type: 'output', concept: 'Función con ciclo',
    code:
`#include <stdio.h>

int sumaHasta(int n) {
    int s = 0;
    for (int i = 1; i <= n; i++) {
        s += i;
    }
    return s;
}

int main() {
    printf("%d", sumaHasta(3));
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['6'], answer: '6',
    hints: ['Suma 1..n.', 'n = 3 → 1+2+3.'],
    good: 'Encapsulaste un ciclo dentro de una función.',
    confuse: 'sumaHasta(3) = 1+2+3 = 6.',
    steps: ['n=3.', 's = 1+2+3 = 6.', 'return 6.'],
    remember: 'Las funciones pueden contener ciclos y devolver su resultado.'
  },
  {
    type: 'output', concept: 'Paso por valor (no cambia el original)',
    code:
`#include <stdio.h>

int duplica(int x) {
    x = x * 2;
    return x;
}

int main() {
    int n = 5;
    duplica(n);
    printf("%d", n);
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['5'], answer: '5',
    hints: ['Fíjate: no se guarda lo que devuelve duplica.', '¿La función cambia la n de main?'],
    good: 'Entendiste que el argumento se pasa por valor (una copia).',
    confuse: 'duplica recibe una COPIA de n; cambiar x no afecta a n, que sigue en 5.',
    steps: ['n = 5.', 'duplica(n) trabaja con una copia.', 'n en main sigue siendo 5.'],
    remember: 'En C, los argumentos se pasan por valor: la función recibe una copia.'
  },
  {
    type: 'fill', concept: 'Completar: devolver el resultado',
    code:
`int doble(int x) {
    ___ x * 2;   // entregar el resultado a quien llama
}`,
    question: 'Escribe la palabra clave que va en el espacio.',
    accept: ['return'], answer: 'return',
    hints: ['¿Cómo entrega una función su resultado?', 'No es printf.'],
    good: 'Recordaste cómo una función devuelve su valor.',
    confuse: 'printf mostraría en pantalla; aquí queremos DEVOLVER el valor con return.',
    steps: ['La función debe entregar x*2.', 'Eso se hace con return.', 'return x * 2;'],
    remember: 'return entrega el valor de la función a quien la llamó.'
  },
  {
    type: 'mc', concept: 'Falta el return',
    code:
`int suma(int a, int b) {
    a + b;        // <-- algo está mal
}`,
    question: '¿Cuál es el problema?',
    options: [
      'Faltan los paréntesis en suma.',
      'Calcula a + b pero no lo devuelve: falta "return a + b;".',
      'Los parámetros deben llamarse igual.',
      'Una función no puede sumar.'
    ],
    accept: ['b', '2'], answer: 'b',
    hints: ['La función dice que devuelve int… ¿lo hace?', 'a + b se calcula pero, ¿se entrega?'],
    good: 'Viste que calcular no es lo mismo que devolver.',
    confuse: 'a + b se evalúa y se descarta; sin return, la función no entrega nada útil.',
    steps: ['La función es int (debe devolver int).', 'a+b se calcula pero no se retorna.', 'Falta: return a + b;'],
    remember: 'Una función que promete devolver un valor debe usar return.'
  },
  {
    type: 'output', concept: 'Encadenar funciones distintas',
    code:
`#include <stdio.h>

int doble(int x) { return x * 2; }
int mas3(int x) { return x + 3; }

int main() {
    printf("%d", doble(mas3(2)));
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['10'], answer: '10',
    hints: ['Resuelve mas3(2) primero.', 'Luego aplica doble a ese resultado.'],
    good: 'Compusiste dos funciones distintas.',
    confuse: 'mas3(2)=5, doble(5)=10.',
    steps: ['mas3(2) = 5.', 'doble(5) = 10.', 'Imprime 10.'],
    remember: 'Puedes pasar el resultado de una función como argumento de otra.'
  },
  {
    type: 'output', concept: 'Función que cuenta',
    code:
`#include <stdio.h>

int contarPares(int n) {
    int c = 0;
    for (int i = 1; i <= n; i++) {
        if (i % 2 == 0) c++;
    }
    return c;
}

int main() {
    printf("%d", contarPares(6));
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['3'], answer: '3',
    hints: ['Cuenta pares de 1 a n.', 'n = 6 → 2,4,6.'],
    good: 'Encapsulaste un conteo en una función reutilizable.',
    confuse: 'Pares de 1 a 6: 2,4,6 → 3.',
    steps: ['n=6.', 'Pares: 2,4,6.', 'return 3.'],
    remember: 'Encapsular lógica en funciones la vuelve reutilizable y clara.'
  },
  {
    type: 'output', concept: 'Reutilizar para construir un total',
    code:
`#include <stdio.h>

int area(int b, int h) {
    return b * h;
}

int main() {
    printf("%d", area(2, 3) + area(4, 1));
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['10'], answer: '10',
    hints: ['Calcula dos áreas y súmalas.', '2·3 y 4·1.'],
    good: 'Reutilizaste una función para combinar resultados.',
    confuse: 'area(2,3)=6 y area(4,1)=4 → 6+4 = 10.',
    steps: ['area(2,3) = 6.', 'area(4,1) = 4.', '6 + 4 = 10.'],
    remember: 'Reutilizar una función evita repetir el mismo cálculo escrito a mano.'
  },
  {
    type: 'code', concept: 'Escribir una función',
    code: '// (sin código previo)',
    question: 'Escribe en C una función que reciba un int y devuelva su triple.',
    accept: [], answer:
`int triple(int x) {
    return x * 3;
}`,
    selfCheck: true,
    hints: ['Tipo de retorno int, un parámetro int.', 'Devuelve x multiplicado por 3.'],
    good: 'Definiste tipo de retorno, parámetro y return.',
    confuse: 'No olvides el tipo de retorno (int) ni el return.',
    steps: ['Cabecera: int triple(int x).', 'Cuerpo: return x * 3;', 'Listo.'],
    remember: 'Estructura: tipo nombre(parámetros) { return resultado; }'
  },
  {
    type: 'output', concept: 'Mini reto de juego (función de ataque)',
    code:
`#include <stdio.h>

int ataque(int fuerza, int arma) {
    return fuerza + arma * 2;
}

int main() {
    printf("%d", ataque(5, 3));
    return 0;
}`,
    question: '¿Cuánto daño hace el ataque?',
    accept: ['11'], answer: '11',
    hints: ['El arma cuenta doble.', 'fuerza + arma·2.'],
    good: 'Modelaste una mecánica de daño con una función.',
    confuse: 'fuerza=5, arma=3 → 5 + 3·2 = 5 + 6 = 11.',
    steps: ['arma·2 = 6.', '5 + 6 = 11.', 'Daño: 11.'],
    remember: 'Una función de "ataque" centraliza la fórmula de daño y se reutiliza por todo el juego.'
  },
];
