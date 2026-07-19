/* =========================================================================
   LA MAZMORRA DEL CÓDIGO · C · NIVEL 10 — Retos integradores (20 ejercicios)
   Conceptos combinados: variables, if, for, while, arrays, funciones, break,
   continue, return, operadores lógicos, validaciones y pequeños algoritmos.
   ========================================================================= */
CONTENT.c[10] = [
  {
    type: 'output', concept: 'Mini calculadora',
    code:
`#include <stdio.h>

int main() {
    int a = 6, b = 3;
    printf("%d", a * b - a / b);
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['16'], answer: '16',
    hints: ['Primero las multiplicaciones y divisiones.', '6·3 y 6/3.'],
    good: 'Respetaste la prioridad de operadores.',
    confuse: 'a*b=18, a/b=2; 18-2 = 16.',
    steps: ['a*b = 18.', 'a/b = 2.', '18 - 2 = 16.'],
    remember: '* y / van antes que + y - (prioridad de operadores).'
  },
  {
    type: 'output', concept: 'Array + condición',
    code:
`#include <stdio.h>

int main() {
    int a[] = {4, 7, 2, 9};
    int s = 0;
    for (int i = 0; i < 4; i++) {
        if (a[i] > 3) s += a[i];
    }
    printf("%d", s);
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['20'], answer: '20',
    hints: ['Suma solo los mayores que 3.', '4 + 7 + 9.'],
    good: 'Recorriste y filtraste un array.',
    confuse: '>3: 4,7,9 → 20 (el 2 queda fuera).',
    steps: ['4>3 suma → 4.', '7>3 → 11.', '2 no.', '9>3 → 20.'],
    remember: 'Recorrer + condición + acumular: el patrón estrella.'
  },
  {
    type: 'output', concept: 'Función con ciclo y condición',
    code:
`#include <stdio.h>

int sumaPares(int n) {
    int s = 0;
    for (int i = 1; i <= n; i++) {
        if (i % 2 == 0) s += i;
    }
    return s;
}

int main() {
    printf("%d", sumaPares(6));
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['12'], answer: '12',
    hints: ['Suma los pares de 1 a 6.', '2+4+6.'],
    good: 'Encapsulaste recorrido + condición en una función.',
    confuse: 'Pares hasta 6: 2,4,6 → 12.',
    steps: ['n=6.', 'Pares: 2,4,6.', 'return 12.'],
    remember: 'Una función puede contener todo un algoritmo y devolver el resultado.'
  },
  {
    type: 'output', concept: 'Validador con dos condiciones',
    code:
`#include <stdio.h>

int main() {
    int edad = 16, dinero = 100;
    if (edad >= 18 && dinero >= 50) {
        printf("entra");
    } else {
        printf("no");
    }
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['no'], answer: 'no',
    hints: ['Deben cumplirse AMBAS condiciones.', '¿16 >= 18?'],
    good: 'Evaluaste una validación con &&.',
    confuse: 'Como 16 < 18, falla el && y va al else → "no".',
    steps: ['¿edad>=18? No.', '&& exige ambas, ya falla.', 'else → "no".'],
    remember: 'Con &&, si una condición falla, todo el conjunto es falso.'
  },
  {
    type: 'value', concept: 'Acumular puntos (cuadrados)',
    code:
`int p = 0;
for (int i = 1; i <= 3; i++) {
    p += i * i;
}`,
    question: '¿Cuánto vale p?',
    accept: ['14'], answer: '14',
    hints: ['Suma 1² + 2² + 3².', '1 + 4 + 9.'],
    good: 'Acumulaste el cuadrado de cada número.',
    confuse: '1+4+9 = 14.',
    steps: ['i=1:+1.', 'i=2:+4.', 'i=3:+9.', 'p = 14.'],
    remember: 'El acumulador puede sumar resultados de cualquier fórmula.'
  },
  {
    type: 'output', concept: 'Máximo del inventario',
    code:
`#include <stdio.h>

int main() {
    int inv[] = {3, 8, 5, 8, 2};
    int max = inv[0];
    for (int i = 1; i < 5; i++) {
        if (inv[i] > max) max = inv[i];
    }
    printf("%d", max);
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['8'], answer: '8',
    hints: ['Busca el valor más grande.', 'Hay dos 8.'],
    good: 'Aplicaste el patrón del máximo sobre un inventario.',
    confuse: 'El mayor es 8.',
    steps: ['max parte en 3.', 'Sube a 8.', 'Nada lo supera → 8.'],
    remember: 'El máximo se mantiene aunque el valor se repita.'
  },
  {
    type: 'output', concept: 'Turnos hasta agotar (while)',
    code:
`#include <stdio.h>

int main() {
    int v = 30, t = 0;
    while (v > 0) {
        v -= 7;
        t++;
    }
    printf("%d", t);
    return 0;
}`,
    question: '¿Cuántos turnos (t) ocurren?',
    accept: ['5'], answer: '5',
    hints: ['Resta 7 hasta que v deje de ser > 0.', '30, 23, 16, 9, 2, -5.'],
    good: 'Contaste los pasos hasta agotar el recurso.',
    confuse: 'v: 23,16,9,2,-5 → 5 vueltas (la última deja v negativa).',
    steps: ['30→23 (1).', '23→16 (2).', '16→9 (3).', '9→2 (4).', '2→-5 (5). t=5.'],
    remember: 'Un while puede sobrepasar el límite en la última vuelta.'
  },
  {
    type: 'output', concept: 'Validador con función (fuera de rango)',
    code:
`#include <stdio.h>

int valida(int n) {
    if (n >= 0 && n <= 100) return 1;
    return 0;
}

int main() {
    printf("%d", valida(150));
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['0'], answer: '0',
    hints: ['¿150 está entre 0 y 100?', 'Si no, devuelve 0.'],
    good: 'Usaste una función validadora de rango.',
    confuse: '150 > 100, así que no cumple → devuelve 0.',
    steps: ['¿150 <= 100? No.', 'El && falla.', 'return 0.'],
    remember: 'Una función de validación de rango usa && con los dos bordes.'
  },
  {
    type: 'output', concept: 'Calculadora con / y %',
    code:
`#include <stdio.h>

int main() {
    int total = 23;
    int billetes = total / 10;
    int sueltos = total % 10;
    printf("%d %d", billetes, sueltos);
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['2 3', '23'], answer: '2 3',
    hints: ['/ da cuántas decenas completas.', '% da lo que sobra.'],
    good: 'Usaste / y % juntos para descomponer un número.',
    confuse: '23/10 = 2 (billetes), 23%10 = 3 (sueltos).',
    steps: ['23 / 10 = 2.', '23 % 10 = 3.', 'Imprime "2 3".'],
    remember: '/ y % juntos descomponen un número en grupos y resto.'
  },
  {
    type: 'output', concept: 'Contar múltiplos en un array',
    code:
`#include <stdio.h>

int main() {
    int a[] = {5, 10, 15, 20};
    int c = 0;
    for (int i = 0; i < 4; i++) {
        if (a[i] % 10 == 0) c++;
    }
    printf("%d", c);
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['2'], answer: '2',
    hints: ['Cuenta los múltiplos de 10.', '10 y 20.'],
    good: 'Contaste según divisibilidad.',
    confuse: 'Múltiplos de 10: 10 y 20 → 2.',
    steps: ['5%10≠0.', '10%10=0 ✓.', '15 no.', '20%10=0 ✓. c=2.'],
    remember: 'x % k == 0 indica que x es múltiplo de k.'
  },
  {
    type: 'output', concept: 'Producto de un array',
    code:
`#include <stdio.h>

int main() {
    int a[] = {2, 4, 6};
    int p = 1;
    for (int i = 0; i < 3; i++) {
        p *= a[i];
    }
    printf("%d", p);
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['48'], answer: '48',
    hints: ['Multiplica todos los elementos.', '2·4·6.'],
    good: 'Aplicaste un acumulador de producto sobre un array.',
    confuse: '2·4·6 = 48 (recuerda iniciar p en 1).',
    steps: ['p=1.', 'p=2, 8, 48.', 'Imprime 48.'],
    remember: 'Para multiplicar elementos, el acumulador inicia en 1.'
  },
  {
    type: 'output', concept: 'Mini combate (función de daño + while)',
    code:
`#include <stdio.h>

int dano(int f) {
    return f * 2;
}

int main() {
    int vidaE = 20, turnos = 0;
    while (vidaE > 0) {
        vidaE -= dano(3);
        turnos++;
    }
    printf("%d", turnos);
    return 0;
}`,
    question: '¿Cuántos turnos tarda en caer el enemigo?',
    accept: ['4'], answer: '4',
    hints: ['Cada golpe hace dano(3) = 6.', '20, 14, 8, 2, -4.'],
    good: 'Integraste función, ciclo y condición de fin.',
    confuse: 'Daño 6 por turno: 20→14→8→2→-4, son 4 turnos.',
    steps: ['t1: 14.', 't2: 8.', 't3: 2.', 't4: -4 (cae). turnos=4.'],
    remember: 'Combinar función de daño + while modela un combate completo.'
  },
  {
    type: 'output', concept: 'Calculadora con operador elegido',
    code:
`#include <stdio.h>

int main() {
    int a = 8, b = 2, r;
    char op = '/';
    if (op == '+') r = a + b;
    else if (op == '-') r = a - b;
    else if (op == '*') r = a * b;
    else r = a / b;
    printf("%d", r);
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['4'], answer: '4',
    hints: ['op es la división.', '8 / 2.'],
    good: 'Seguiste una cadena de decisiones según el operador.',
    confuse: "op=='/' cae en el else final: 8/2 = 4.",
    steps: ["op no es +, -, ni *.", 'Cae en else: a/b.', '8/2 = 4.'],
    remember: 'Una cadena if/else if elige la operación según el caso.'
  },
  {
    type: 'output', concept: 'Contar válidos en rango',
    code:
`#include <stdio.h>

int main() {
    int a[] = {50, 150, 80, 200};
    int c = 0;
    for (int i = 0; i < 4; i++) {
        if (a[i] <= 100) c++;
    }
    printf("%d", c);
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['2'], answer: '2',
    hints: ['Cuenta los <= 100.', '50 y 80.'],
    good: 'Filtraste por un umbral al recorrer.',
    confuse: '<=100: 50 y 80 → 2 (150 y 200 quedan fuera).',
    steps: ['50 ✓.', '150 ✗.', '80 ✓.', '200 ✗. c=2.'],
    remember: 'Recorrer + umbral = contar cuántos datos son válidos.'
  },
  {
    type: 'fill', concept: 'Completar: calcular el promedio',
    code:
`int s = 60;   // suma de 3 números
int n = 3;
printf("%d", s ___ n);   // promedio`,
    question: 'Escribe el operador que va en el espacio.',
    accept: ['/'], answer: '/',
    hints: ['Promedio = suma dividida entre la cantidad.', '¿Qué operador divide?'],
    good: 'Recordaste la fórmula del promedio.',
    confuse: 'Promedio = suma / cantidad → 60 / 3 = 20.',
    steps: ['s = 60, n = 3.', 'Promedio = s / n.', '60 / 3 = 20.'],
    remember: 'Promedio = suma / cantidad.'
  },
  {
    type: 'output', concept: 'Mini sistema (puntos y vidas)',
    code:
`#include <stdio.h>

int main() {
    int score = 0, vidas = 3;
    int monedas[] = {5, 10, 0, 15};
    for (int i = 0; i < 4; i++) {
        score += monedas[i];
        if (monedas[i] == 0) vidas--;
    }
    printf("%d %d", score, vidas);
    return 0;
}`,
    question: '¿Qué imprime? (score y vidas)',
    accept: ['30 2', '302'], answer: '30 2',
    hints: ['Suma todas las monedas.', 'Pierdes una vida por cada casilla en 0.'],
    good: 'Manejaste dos variables de estado a la vez.',
    confuse: 'score = 5+10+0+15 = 30; hubo un 0 → vidas 3-1 = 2.',
    steps: ['score: 5,15,15,30.', 'Un cero → vidas baja a 2.', 'Imprime "30 2".'],
    remember: 'Un ciclo puede actualizar varios estados (puntaje y vidas) a la vez.'
  },
  {
    type: 'output', concept: 'Máximo y luego transformar',
    code:
`#include <stdio.h>

int main() {
    int a[] = {4, 1, 7, 3};
    int max = a[0];
    for (int i = 1; i < 4; i++) {
        if (a[i] > max) max = a[i];
    }
    int doble = max * 2;
    printf("%d", doble);
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['14'], answer: '14',
    hints: ['Primero halla el máximo.', 'Luego multiplícalo por 2.'],
    good: 'Encadenaste un algoritmo (máximo) con un cálculo posterior.',
    confuse: 'max=7, doble=14.',
    steps: ['Máximo: 7.', '7·2 = 14.', 'Imprime 14.'],
    remember: 'Muchos algoritmos: primero calculan algo y luego lo transforman.'
  },
  {
    type: 'output', concept: 'Mini juego de turnos (¿quién gana?)',
    code:
`#include <stdio.h>

int main() {
    int vJ = 30, vE = 25;
    int dJ = 10, dE = 8;
    int ganador = 0;   // 1 = jugador, 2 = enemigo
    while (1) {
        vE -= dJ;
        if (vE <= 0) { ganador = 1; break; }
        vJ -= dE;
        if (vJ <= 0) { ganador = 2; break; }
    }
    printf("%d", ganador);
    return 0;
}`,
    question: '¿Quién gana? (1 jugador / 2 enemigo)',
    accept: ['1'], answer: '1',
    hints: ['El jugador ataca primero cada ronda.', 'Sigue las vidas ronda por ronda.'],
    good: 'Simulaste un combate por turnos con salida por break.',
    confuse: 'vE: 15, 5, -5 → cae primero; el jugador (1) gana.',
    steps: ['R1: vE=15, vJ=22.', 'R2: vE=5, vJ=14.', 'R3: vE=-5 → ganador=1.'],
    remember: 'while(1) + break define combates por turnos donde el orden de ataque importa.'
  },
  {
    type: 'code', concept: 'Mini validador',
    code: '// (sin código previo)',
    question: 'Escribe en C: una función esValido(int n) que devuelva 1 si n está entre 1 y 10 (inclusive), y 0 si no.',
    accept: [], answer:
`int esValido(int n) {
    if (n >= 1 && n <= 10) return 1;
    return 0;
}`,
    selfCheck: true,
    hints: ['Usa && con los dos bordes (1 y 10).', 'Devuelve 1 o 0.'],
    good: 'Construiste una validación de rango completa.',
    confuse: 'Incluye los bordes con >= y <=.',
    steps: ['Cabecera: int esValido(int n).', 'if (n >= 1 && n <= 10) return 1;', 'return 0;'],
    remember: 'Validar un rango inclusivo: n >= min && n <= max.'
  },
  {
    type: 'output', concept: 'Reto final integrador (oleada)',
    code:
`#include <stdio.h>

int main() {
    int vida = 100;
    int enemigos[] = {20, 15, 30, 10, 25};
    int oro = 0, i;
    for (i = 0; i < 5; i++) {
        vida -= enemigos[i];
        oro += 10;
        if (vida <= 0) break;
    }
    printf("%d %d", oro, i);
    return 0;
}`,
    question: '¿Qué imprime? (oro e i)',
    accept: ['50 4', '504'], answer: '50 4',
    hints: ['Resta cada enemigo y suma 10 de oro por ronda.', 'Rompe si la vida cae a 0 o menos.'],
    good: '¡Integraste array, acumuladores, condición y break en un reto final!',
    confuse: 'vida: 80,65,35,25,0 → en i=4 cae (<=0). oro sumó 5 veces = 50.',
    steps: ['i0: vida80, oro10.', 'i1: vida65, oro20.', 'i2: vida35, oro30.', 'i3: vida25, oro40.', 'i4: vida0, oro50 → break. "50 4".'],
    remember: 'Un reto real combina recorrido, varios acumuladores y una condición de salida.'
  },
];
