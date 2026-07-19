/* =========================================================================
   LA MAZMORRA DEL CÓDIGO · C · NIVEL 7 — Combinaciones básicas (20 ejercicios)
   Conceptos combinados: if+for, if+while, for+arrays, funciones+if,
   funciones+ciclos, acumuladores con condiciones.
   ========================================================================= */
CONTENT.c[7] = [
  {
    type: 'output', concept: 'for + if (sumar pares)',
    code:
`#include <stdio.h>

int main() {
    int s = 0;
    for (int i = 1; i <= 8; i++) {
        if (i % 2 == 0) s += i;
    }
    printf("%d", s);
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['20'], answer: '20',
    hints: ['Suma solo los pares de 1 a 8.', '2+4+6+8.'],
    good: 'Combinaste ciclo, condición y acumulador.',
    confuse: 'Solo entran los pares: 2+4+6+8 = 20.',
    steps: ['Pares: 2,4,6,8.', 's = 2,6,12,20.', 'Imprime 20.'],
    remember: 'for + if + acumulador = sumar solo lo que cumple una condición.'
  },
  {
    type: 'output', concept: 'for + if (contar mayores)',
    code:
`#include <stdio.h>

int main() {
    int c = 0;
    for (int i = 1; i <= 10; i++) {
        if (i > 5) c++;
    }
    printf("%d", c);
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['5'], answer: '5',
    hints: ['Cuenta los i mayores que 5.', '6,7,8,9,10.'],
    good: 'Contaste según una condición dentro del ciclo.',
    confuse: 'Mayores que 5 entre 1 y 10: 6,7,8,9,10 → 5.',
    steps: ['Mayores a 5: 6..10.', 'Son 5 valores.', 'c = 5.'],
    remember: 'Un contador dentro de un for cuenta cuántas veces se cumple algo.'
  },
  {
    type: 'output', concept: 'for + array (sumar positivos)',
    code:
`#include <stdio.h>

int main() {
    int a[] = {3, -2, 5, -1};
    int s = 0;
    for (int i = 0; i < 4; i++) {
        if (a[i] > 0) s += a[i];
    }
    printf("%d", s);
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['8'], answer: '8',
    hints: ['Suma solo los elementos positivos.', '3 + 5.'],
    good: 'Filtraste elementos de un array al recorrerlo.',
    confuse: 'Positivos: 3 y 5 → 8 (los negativos se ignoran).',
    steps: ['3>0 suma → 3.', '-2 no.', '5>0 suma → 8.', '-1 no.'],
    remember: 'Recorrer un array con un if permite procesar solo ciertos elementos.'
  },
  {
    type: 'output', concept: 'función + if (validar edad)',
    code:
`#include <stdio.h>

int esMayor(int edad) {
    if (edad >= 18) return 1;
    return 0;
}

int main() {
    printf("%d", esMayor(20));
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['1'], answer: '1',
    hints: ['¿20 >= 18?', 'Devuelve 1 si es mayor de edad.'],
    good: 'Encapsulaste una validación en una función.',
    confuse: '20 >= 18 es verdadero → devuelve 1.',
    steps: ['edad = 20.', '20 >= 18 verdadero → return 1.', 'Imprime 1.'],
    remember: 'Las funciones de validación devuelven 1/0 (verdadero/falso).'
  },
  {
    type: 'value', concept: 'Acumular con condición',
    code:
`int s = 0;
for (int i = 1; i <= 5; i++) {
    if (i != 3) s += i;
}`,
    question: '¿Cuánto vale s?',
    accept: ['12'], answer: '12',
    hints: ['Suma todos menos el 3.', '1+2+4+5.'],
    good: 'Excluiste un valor al acumular.',
    confuse: 'Se suma todo excepto el 3: 1+2+4+5 = 12.',
    steps: ['Suma 1,2.', 'Salta 3.', 'Suma 4,5 → 12.'],
    remember: 'La condición decide qué se acumula y qué se ignora.'
  },
  {
    type: 'output', concept: 'Recorrer hasta el primero que cumple',
    code:
`#include <stdio.h>

int main() {
    int a[] = {2, 4, 7, 8};
    for (int i = 0; i < 4; i++) {
        if (a[i] % 2 != 0) {
            printf("%d", a[i]);
            break;
        }
    }
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['7'], answer: '7',
    hints: ['Busca el primer impar y se detiene.', '¿Cuál es el primer impar?'],
    good: 'Combinaste recorrido, condición y break (búsqueda).',
    confuse: 'El primer impar es 7; al encontrarlo imprime y rompe.',
    steps: ['2,4 son pares.', '7 es impar → imprime y break.', 'Resultado: 7.'],
    remember: 'for + if + break = encontrar y detenerse en el primer elemento que cumple.'
  },
  {
    type: 'output', concept: 'Total con descuento',
    code:
`#include <stdio.h>

int main() {
    int total = 100;
    if (total > 50) {
        total -= 10;
    }
    printf("%d", total);
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['90'], answer: '90',
    hints: ['Si pasa de 50, se descuenta 10.', '100 - 10.'],
    good: 'Aplicaste una regla de descuento condicional.',
    confuse: 'Como 100 > 50, se restan 10 → 90.',
    steps: ['total = 100.', '100 > 50 verdadero.', 'total -= 10 → 90.'],
    remember: 'Un if puede aplicar reglas como descuentos solo cuando se cumplen.'
  },
  {
    type: 'output', concept: 'while + contador de pasos',
    code:
`#include <stdio.h>

int main() {
    int n = 20, pasos = 0;
    while (n > 1) {
        n /= 2;
        pasos++;
    }
    printf("%d", pasos);
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['4'], answer: '4',
    hints: ['n se divide entre 2 cada vuelta (división entera).', 'Cuenta cuántas veces hasta llegar a 1.'],
    good: 'Contaste iteraciones de un proceso que reduce n.',
    confuse: '20→10→5→2→1: son 4 divisiones (5/2=2 por división entera).',
    steps: ['20/2=10 (1).', '10/2=5 (2).', '5/2=2 (3).', '2/2=1 (4). pasos=4.'],
    remember: 'Un while puede contar cuántos pasos toma transformar un valor.'
  },
  {
    type: 'output', concept: 'función + ciclo (factorial)',
    code:
`#include <stdio.h>

int factorial(int n) {
    int f = 1;
    for (int i = 1; i <= n; i++) {
        f *= i;
    }
    return f;
}

int main() {
    printf("%d", factorial(3));
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['6'], answer: '6',
    hints: ['factorial(3) = 1·2·3.'],
    good: 'Encapsulaste un acumulador multiplicativo en una función.',
    confuse: '1·2·3 = 6.',
    steps: ['f=1.', 'f=1,2,6 al multiplicar por 1,2,3.', 'return 6.'],
    remember: 'Un ciclo dentro de una función permite reutilizar cálculos como el factorial.'
  },
  {
    type: 'output', concept: 'Contar elementos que cumplen',
    code:
`#include <stdio.h>

int main() {
    int a[] = {10, 3, 8, 1, 6};
    int c = 0;
    for (int i = 0; i < 5; i++) {
        if (a[i] >= 5) c++;
    }
    printf("%d", c);
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['3'], answer: '3',
    hints: ['Cuenta los >= 5.', '10, 8, 6.'],
    good: 'Aplicaste conteo condicional sobre un array.',
    confuse: '>= 5: 10,8,6 → 3.',
    steps: ['10,8,6 cumplen.', '3,1 no.', 'c = 3.'],
    remember: 'Recorrer + comparar + contar es una combinación muy común.'
  },
  {
    type: 'output', concept: 'Contar aprobados (umbral)',
    code:
`#include <stdio.h>

int main() {
    int notas[] = {70, 40, 90, 60};
    int aprobados = 0;
    for (int i = 0; i < 4; i++) {
        if (notas[i] >= 60) aprobados++;
    }
    printf("%d", aprobados);
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['3'], answer: '3',
    hints: ['Aprobado = nota >= 60.', '70, 90, 60.'],
    good: 'Modelaste una regla de aprobación sobre datos.',
    confuse: '>= 60: 70,90,60 → 3 (40 reprueba).',
    steps: ['70 aprueba.', '40 no.', '90 y 60 aprueban.', 'aprobados = 3.'],
    remember: 'Un umbral (>=) convierte datos en una decisión (aprobado/reprobado).'
  },
  {
    type: 'output', concept: 'Acumular con dos condiciones',
    code:
`#include <stdio.h>

int main() {
    int s = 0;
    for (int i = 1; i <= 10; i++) {
        if (i % 2 == 0 && i > 4) s += i;
    }
    printf("%d", s);
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['24'], answer: '24',
    hints: ['Pares Y mayores que 4.', '6 + 8 + 10.'],
    good: 'Filtraste con dos condiciones a la vez.',
    confuse: 'Pares >4: 6,8,10 → 24 (el 2 y 4 quedan fuera).',
    steps: ['Pares: 2,4,6,8,10.', 'Mayores a 4: 6,8,10.', 's = 24.'],
    remember: '&& exige cumplir AMBAS condiciones para entrar al acumulador.'
  },
  {
    type: 'output', concept: 'Función + tarifa por edad',
    code:
`#include <stdio.h>

int precio(int edad) {
    if (edad < 12) return 5;
    return 10;
}

int main() {
    printf("%d", precio(8) + precio(30));
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['15'], answer: '15',
    hints: ['Niño (<12) paga 5; el resto, 10.', 'precio(8) + precio(30).'],
    good: 'Reutilizaste una función con lógica de decisión.',
    confuse: 'precio(8)=5 y precio(30)=10 → 15.',
    steps: ['8 < 12 → 5.', '30 no < 12 → 10.', '5 + 10 = 15.'],
    remember: 'Una función con if centraliza reglas (tarifas) y se reutiliza.'
  },
  {
    type: 'fill', concept: 'Completar: sumar solo positivos',
    code:
`int a[] = {4, -3, 7};
int s = 0;
for (int i = 0; i < 3; i++) {
    if (a[i] ___ 0) s += a[i];   // sumar solo positivos
}`,
    question: 'Escribe el operador que va en el espacio.',
    accept: ['>'], answer: '>',
    hints: ['Positivo significa mayor que 0.', '¿Qué comparador?'],
    good: 'Definiste bien la condición de "positivo".',
    confuse: '"Positivo" es > 0 (el 0 no es positivo).',
    steps: ['Positivo = mayor que 0.', 'Operador: >.', 'if (a[i] > 0).'],
    remember: 'Mayor que 0 (>) filtra los valores positivos.'
  },
  {
    type: 'mc', concept: 'Bug: condición de paridad invertida',
    code:
`// Objetivo: contar PARES del 1 al 6
int c = 0;
for (int i = 1; i <= 6; i++) {
    if (i % 2 == 1) c++;   // <-- algo está mal
}`,
    question: '¿Por qué cuenta mal?',
    options: [
      'i % 2 == 1 detecta IMPARES, no pares; para pares debe ser i % 2 == 0.',
      'El for debería empezar en 0.',
      'c debería inicializarse en 1.',
      'No se puede usar % dentro de un if.'
    ],
    accept: ['a', '1'], answer: 'a',
    hints: ['¿Qué significa i % 2 == 1?', 'Resto 1 al dividir entre 2 = impar.'],
    good: 'Detectaste la condición de paridad invertida.',
    confuse: 'i%2==1 son impares; para pares se usa i%2==0.',
    steps: ['Se quería contar pares.', 'i%2==1 cuenta impares.', 'Debe ser i%2==0.'],
    remember: 'i % 2 == 0 → par; i % 2 == 1 → impar. ¡No los confundas!'
  },
  {
    type: 'output', concept: 'Máximo de un array (reto)',
    code:
`#include <stdio.h>

int main() {
    int a[] = {4, 9, 2, 9, 5};
    int max = a[0];
    for (int i = 1; i < 5; i++) {
        if (a[i] > max) max = a[i];
    }
    printf("%d", max);
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['9'], answer: '9',
    hints: ['max guarda el mayor visto.', 'Hay dos 9.'],
    good: 'Aplicaste el patrón del máximo aunque hubiera repetidos.',
    confuse: 'El mayor es 9 (aunque aparezca dos veces, el máximo es 9).',
    steps: ['max empieza en 4.', 'Sube a 9 al verlo.', 'Nada lo supera → 9.'],
    remember: 'El patrón del máximo funciona igual aunque haya valores repetidos.'
  },
  {
    type: 'output', concept: 'Descuento por cantidad',
    code:
`#include <stdio.h>

int main() {
    int precio = 20, cant = 5;
    int total = precio * cant;
    if (cant >= 3) {
        total -= total / 10;   // 10% de descuento
    }
    printf("%d", total);
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['90'], answer: '90',
    hints: ['Primero el total, luego el descuento si cant >= 3.', '100 menos el 10%.'],
    good: 'Aplicaste una regla de negocio (descuento por volumen).',
    confuse: 'total=100; como cant>=3, se resta 100/10=10 → 90.',
    steps: ['total = 20·5 = 100.', 'cant>=3 → descuento 100/10 = 10.', 'total = 90.'],
    remember: 'Combinar cálculo + condición modela reglas reales (descuentos, bonos).'
  },
  {
    type: 'output', concept: 'Monedas por nivel (par/impar)',
    code:
`#include <stdio.h>

int main() {
    int monedas = 0;
    for (int nivel = 1; nivel <= 5; nivel++) {
        if (nivel % 2 == 1) monedas += 10;
        else monedas += 20;
    }
    printf("%d", monedas);
    return 0;
}`,
    question: '¿Cuántas monedas junta?',
    accept: ['70'], answer: '70',
    hints: ['Niveles impares dan 10; pares dan 20.', '3 impares y 2 pares.'],
    good: 'Acumulaste con una decisión por cada iteración.',
    confuse: 'Impares 1,3,5 → 30; pares 2,4 → 40; total 70.',
    steps: ['Impares (1,3,5): 3·10 = 30.', 'Pares (2,4): 2·20 = 40.', 'Total: 70.'],
    remember: 'if/else dentro de un ciclo permite reglas distintas por iteración.'
  },
  {
    type: 'code', concept: 'Combinar for + if',
    code:
`int a[5] = {1, 2, 3, 4, 5};
int s = 0;
// Suma SOLO los pares del array en s:`,
    question: 'Escribe el for con if que suma solo los pares de a en s.',
    accept: [], answer:
`for (int i = 0; i < 5; i++) {
    if (a[i] % 2 == 0) s += a[i];
}`,
    selfCheck: true,
    hints: ['Recorre con for de 0 a 4.', 'Dentro, if de paridad y acumula.'],
    good: 'Uniste recorrido, condición y acumulador.',
    confuse: 'El acumulador suma solo cuando a[i]%2==0.',
    steps: ['for (i=0; i<5; i++).', 'if (a[i] % 2 == 0).', 's += a[i].'],
    remember: 'Patrón combinado: recorrer + condición + acumular.'
  },
  {
    type: 'output', concept: 'Mini reto de juego (daño total + bono)',
    code:
`#include <stdio.h>

int main() {
    int enemigos[] = {3, 5, 2};
    int dano = 0;
    for (int i = 0; i < 3; i++) {
        dano += enemigos[i];
    }
    if (dano > 8) dano += 5;   // bono por combo
    printf("%d", dano);
    return 0;
}`,
    question: '¿Cuál es el daño final?',
    accept: ['15'], answer: '15',
    hints: ['Suma el daño de cada enemigo.', 'Si pasa de 8, hay bono de 5.'],
    good: 'Combinaste recorrido, acumulador y una regla extra.',
    confuse: 'Suma 3+5+2=10; como 10>8, +5 → 15.',
    steps: ['daño = 3+5+2 = 10.', '10 > 8 → +5.', 'Daño final: 15.'],
    remember: 'Recorrer para acumular y luego un if para aplicar bonos: lógica de juego típica.'
  },
];
