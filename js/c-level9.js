/* =========================================================================
   LA MAZMORRA DEL CÓDIGO · C · NIVEL 9 — Depuración (20 ejercicios)
   Conceptos: errores de sintaxis y lógicos, ciclos infinitos, = vs ==,
   índices fuera de rango, variables no inicializadas, condiciones imposibles.
   ========================================================================= */
CONTENT.c[9] = [
  {
    type: 'mc', concept: '= en vez de == en un if',
    code:
`int x = 3;
if (x = 0) {        // <-- bug
    printf("cero");
}`,
    question: '¿Cuál es el bug?',
    options: [
      'Usa = (asignar) en vez de == (comparar): pone x en 0 y la condición da falso.',
      'Falta declarar x.',
      'printf necesita dos argumentos.',
      'El if no admite números.'
    ],
    accept: ['a', '1'], answer: 'a',
    hints: ['Cuenta los signos = en la condición.', '= asigna; == compara.'],
    good: 'Detectaste la asignación accidental dentro del if.',
    confuse: 'x = 0 asigna y la condición vale 0 (falso); además destruye el valor de x.',
    steps: ['if (x = 0) asigna 0 a x.', 'La condición es 0 → falso.', 'Debe ser if (x == 0).'],
    remember: 'En condiciones, comparar es == (dos signos).'
  },
  {
    type: 'mc', concept: 'Falta el punto y coma',
    code:
`int x = 5      // <-- bug
printf("%d", x);`,
    question: '¿Cuál es el error?',
    options: [
      'Falta el punto y coma (;) al final de int x = 5.',
      'x debería ser float.',
      'printf está mal escrito.',
      'No se puede asignar 5 a x.'
    ],
    accept: ['a', '1'], answer: 'a',
    hints: ['Mira el final de la primera línea.', 'Cada instrucción termina con algo.'],
    good: 'Detectaste el error de sintaxis más común.',
    confuse: 'Sin el ; el compilador no sabe dónde termina la instrucción.',
    steps: ['int x = 5 no cierra con ;', 'El compilador marca error.', 'Correcto: int x = 5;'],
    remember: 'Toda instrucción en C termina con punto y coma (;).'
  },
  {
    type: 'mc', concept: 'Ciclo infinito (no avanza)',
    code:
`int i = 0;
while (i < 3) {
    printf("%d", i);
    // <-- bug: falta algo
}`,
    question: '¿Por qué nunca termina?',
    options: [
      'Porque i nunca cambia; falta i++ (o similar) para que i < 3 deje de cumplirse.',
      'Porque printf es lento.',
      'Porque i empieza en 0.',
      'Porque while no admite printf.'
    ],
    accept: ['a', '1'], answer: 'a',
    hints: ['¿Quién modifica a i?', 'Si i sigue en 0, i < 3 siempre es verdadero.'],
    good: 'Identificaste la falta de avance del contador.',
    confuse: 'Sin i++, i se queda en 0 y el while no termina nunca.',
    steps: ['i vale 0 y nadie lo cambia.', 'i < 3 siempre verdadero.', 'Falta i++ dentro del ciclo.'],
    remember: 'Un while necesita que algo acerque su condición a falso (p. ej. i++).'
  },
  {
    type: 'mc', concept: 'Índice fuera de rango',
    code:
`int a[3] = {1, 2, 3};
for (int i = 0; i <= 3; i++) {   // <-- bug
    printf("%d", a[i]);
}`,
    question: '¿Cuál es el bug?',
    options: [
      'i <= 3 hace que se lea a[3], que no existe (índices válidos: 0,1,2). Debe ser i < 3.',
      'El array debería tener 4 elementos siempre.',
      'printf no funciona con arrays.',
      'i debería empezar en 1.'
    ],
    accept: ['a', '1'], answer: 'a',
    hints: ['¿Hasta qué índice llega el for?', 'Con 3 elementos, el último índice es 2.'],
    good: 'Viste el clásico error de "uno de más" (off-by-one).',
    confuse: 'i <= 3 incluye a[3], fuera de rango; debe ser i < 3.',
    steps: ['Índices válidos: 0,1,2.', 'i<=3 también accede a a[3].', 'Correcto: i < 3.'],
    remember: 'Para un array de n elementos: for (i = 0; i < n; i++).'
  },
  {
    type: 'mc', concept: 'Variable no inicializada',
    code:
`int suma;                      // <-- bug
for (int i = 1; i <= 3; i++) {
    suma += i;
}`,
    question: '¿Cuál es el problema?',
    options: [
      'suma no se inicializó: arranca con un valor basura, así que el total es impredecible. Debe ser int suma = 0;',
      'El for debería ir de 0 a 3.',
      'No se puede sumar dentro de un for.',
      'Falta declarar i.'
    ],
    accept: ['a', '1'], answer: 'a',
    hints: ['¿Con qué valor empieza suma?', 'Un acumulador debe partir de un valor conocido.'],
    good: 'Detectaste el uso de una variable sin inicializar.',
    confuse: 'suma += i parte de basura; hay que inicializarla en 0.',
    steps: ['suma se declara pero no se asigna.', 'suma += i usa basura.', 'Correcto: int suma = 0;'],
    remember: 'Inicializa los acumuladores (normalmente en 0) antes de usarlos.'
  },
  {
    type: 'mc', concept: 'Condición imposible',
    code:
`int x = 10;
if (x > 5 && x < 3) {   // <-- bug
    printf("entra");
}`,
    question: '¿Por qué nunca imprime "entra"?',
    options: [
      'Ningún número puede ser a la vez mayor que 5 y menor que 3: la condición es imposible.',
      'Porque x vale 10.',
      'Porque && no existe en C.',
      'Porque falta un else.'
    ],
    accept: ['a', '1'], answer: 'a',
    hints: ['¿Existe un número > 5 y < 3 al mismo tiempo?', 'Piensa en la recta numérica.'],
    good: 'Detectaste una condición lógicamente imposible.',
    confuse: 'No hay valor que cumpla x>5 Y x<3 a la vez; quizá se quería || u otro rango.',
    steps: ['x > 5 y x < 3 no pueden ser ambas verdaderas.', 'La condición siempre es falsa.', 'Nunca imprime.'],
    remember: 'Revisa que tus condiciones con && sean posibles de cumplir.'
  },
  {
    type: 'mc', concept: 'Acumulador de producto mal inicializado',
    code:
`int p = 0;                     // <-- bug
for (int i = 1; i <= 4; i++) {
    p *= i;
}`,
    question: '¿Por qué p termina en 0?',
    options: [
      'Porque p empieza en 0 y 0 por cualquier cosa es 0; un producto debe iniciar en 1.',
      'Porque el for va de 1 a 4.',
      'Porque falta un return.',
      'Porque i no se inicializa.'
    ],
    accept: ['a', '1'], answer: 'a',
    hints: ['¿Cuánto da 0 multiplicado por algo?', '¿Con qué valor debe arrancar un producto?'],
    good: 'Viste que el valor inicial de un acumulador depende de la operación.',
    confuse: 'Para sumar se inicia en 0; para multiplicar, en 1.',
    steps: ['p = 0.', '0 * i = 0 siempre.', 'Correcto: int p = 1;'],
    remember: 'Acumulador de suma: inicia en 0. De producto: inicia en 1.'
  },
  {
    type: 'mc', concept: '== en una declaración',
    code:
`int x == 5;   // <-- bug
printf("%d", x);`,
    question: '¿Cuál es el error?',
    options: [
      'Para asignar se usa un solo = ; "int x == 5;" es incorrecto, debe ser "int x = 5;".',
      'Falta declarar printf.',
      'x debería ser char.',
      'No se puede imprimir x.'
    ],
    accept: ['a', '1'], answer: 'a',
    hints: ['== compara; = asigna.', 'Al declarar e inicializar, ¿cuál se usa?'],
    good: 'Distinguiste asignar de comparar en una declaración.',
    confuse: 'Aquí queremos asignar 5 a x: es un solo =.',
    steps: ['int x == 5; intenta comparar (sin sentido aquí).', 'Para dar valor inicial se usa =.', 'Correcto: int x = 5;'],
    remember: 'Asignar es =; comparar es ==. En una declaración va =.'
  },
  {
    type: 'mc', concept: 'Especificador de formato equivocado',
    code:
`float promedio = 4.5;
printf("%d", promedio);   // <-- bug`,
    question: '¿Cuál es el error?',
    options: [
      'Se usa %d (entero) para un float; debe ser %f.',
      'promedio debería ser int.',
      'Falta inicializar promedio.',
      'printf no acepta decimales nunca.'
    ],
    accept: ['a', '1'], answer: 'a',
    hints: ['¿Qué tipo es promedio?', '¿Qué especificador va con float?'],
    good: 'Relacionaste el tipo con su especificador.',
    confuse: '%d es para int; para float/double se usa %f.',
    steps: ['promedio es float.', '%d no corresponde.', 'Correcto: printf("%f", promedio);'],
    remember: '%d = int, %f = float/double, %c = char.'
  },
  {
    type: 'mc', concept: '|| donde debía ir &&',
    code:
`// Objetivo: "adulto" solo si la edad está entre 18 y 65
int edad = 100;
if (edad >= 18 || edad <= 65) {   // <-- bug
    printf("adulto");
}`,
    question: '¿Por qué imprime "adulto" incluso con edad 100?',
    options: [
      'Usa || (o): casi cualquier edad cumple al menos una parte. Debe ser && (y) para exigir ambas.',
      'Porque 100 es par.',
      'Porque falta un else.',
      'Porque edad debería ser float.'
    ],
    accept: ['a', '1'], answer: 'a',
    hints: ['Con ||, basta cumplir UNA de las dos.', '100 <= 65 es falso, pero 100 >= 18 es verdadero.'],
    good: 'Detectaste el operador lógico equivocado.',
    confuse: 'Con || entra casi todo; para un rango "entre X e Y" se usa &&.',
    steps: ['100 >= 18 verdadero → con || ya entra.', 'Se quería 18<=edad<=65.', 'Correcto: && en vez de ||.'],
    remember: 'Un rango "entre A y B" se escribe con && (ambas condiciones).'
  },
  {
    type: 'mc', concept: 'Off-by-one que omite el último',
    code:
`// Objetivo: sumar los 3 elementos
int a[] = {5, 10, 15};
int s = 0;
for (int i = 0; i < 2; i++) {   // <-- bug
    s += a[i];
}`,
    question: '¿Por qué la suma sale mal (15 en vez de 30)?',
    options: [
      'i < 2 solo recorre a[0] y a[1]; falta a[2]. Debe ser i < 3.',
      'El array debería empezar en 1.',
      's debería iniciar en 1.',
      'No se puede sumar arrays.'
    ],
    accept: ['a', '1'], answer: 'a',
    hints: ['¿Cuántas vueltas da i < 2?', 'Quedan elementos sin sumar.'],
    good: 'Detectaste un límite de ciclo demasiado corto.',
    confuse: 'i<2 suma solo 5+10; falta el 15. Debe ser i<3.',
    steps: ['i toma 0 y 1.', 'Suma 5+10 = 15.', 'Falta a[2]; usar i < 3.'],
    remember: 'Para recorrer n elementos, el límite es i < n.'
  },
  {
    type: 'code', concept: 'Corregir = por ==',
    code:
`// Debe imprimir "igual" cuando x es 5. Corrige el bug:
int x = 5;
if (x = 5) {
    printf("igual");
}`,
    question: 'Reescribe el if correctamente.',
    accept: [], answer:
`if (x == 5) {
    printf("igual");
}`,
    selfCheck: true,
    hints: ['El problema está en la condición.', 'Comparar usa ==.'],
    good: 'Cambiaste la asignación por una comparación.',
    confuse: 'x = 5 asigna; para comparar usa x == 5.',
    steps: ['El bug: if (x = 5).', 'Comparar: x == 5.', 'if (x == 5) { ... }'],
    remember: 'Dentro de un if, para comparar se usa == (dos signos).'
  },
  {
    type: 'code', concept: 'Corregir el ciclo infinito',
    code:
`// Debe imprimir 0 1 2 y terminar. Corrige el bug:
int i = 0;
while (i < 3) {
    printf("%d", i);
}`,
    question: 'Reescribe el while para que termine.',
    accept: [], answer:
`int i = 0;
while (i < 3) {
    printf("%d", i);
    i++;
}`,
    selfCheck: true,
    hints: ['Falta hacer avanzar a i.', 'Agrega i++ dentro del ciclo.'],
    good: 'Agregaste el avance que faltaba para terminar el ciclo.',
    confuse: 'Sin i++ la condición nunca se vuelve falsa.',
    steps: ['Dentro del while, tras el printf.', 'Agrega i++.', 'Ahora i llega a 3 y termina.'],
    remember: 'Asegura siempre que la variable del while avance hacia la salida.'
  },
  {
    type: 'fill', concept: 'Corregir el límite del recorrido',
    code:
`int a[3] = {1, 2, 3};
for (int i = 0; i ___ 3; i++) {   // sin salirse del array
    printf("%d", a[i]);
}`,
    question: 'Escribe el operador correcto para el límite.',
    accept: ['<'], answer: '<',
    hints: ['Los índices válidos son 0, 1, 2.', 'No debe llegar a 3.'],
    good: 'Pusiste el límite que evita salirse del array.',
    confuse: 'Con <= llegaría a a[3] (no existe); usa <.',
    steps: ['3 elementos → índices 0..2.', 'i < 3 los cubre.', 'i <= 3 se saldría.'],
    remember: 'i < n recorre justo los n elementos (índices 0..n-1).'
  },
  {
    type: 'mc', concept: '= dentro de un while (siempre verdadero)',
    code:
`int x = 0;
while (x = 1) {   // <-- bug
    printf("loop");
}`,
    question: '¿Por qué se repite para siempre?',
    options: [
      'x = 1 asigna y la condición vale 1 (siempre verdadero); se quería x == 1.',
      'Porque x empieza en 0.',
      'Porque printf no termina.',
      'Porque falta declarar x.'
    ],
    accept: ['a', '1'], answer: 'a',
    hints: ['¿Qué valor toma la condición x = 1?', '= asigna; == compara.'],
    good: 'Detectaste la asignación que vuelve la condición siempre verdadera.',
    confuse: 'x = 1 deja la condición en 1 (verdadero) en cada vuelta → infinito.',
    steps: ['x = 1 asigna 1 y vale 1.', '1 es verdadero siempre.', 'Se quería x == 1.'],
    remember: 'Un = en la condición casi siempre es un bug: querías ==.'
  },
  {
    type: 'code', concept: 'Corregir índice fuera de rango',
    code:
`// Debe imprimir 1 2 3 sin salirse. Corrige el bug:
int a[3] = {1, 2, 3};
for (int i = 0; i <= 3; i++) {
    printf("%d", a[i]);
}`,
    question: 'Reescribe el for correctamente.',
    accept: [], answer:
`for (int i = 0; i < 3; i++) {
    printf("%d", a[i]);
}`,
    selfCheck: true,
    hints: ['El bug está en la condición del for.', 'No debe acceder a a[3].'],
    good: 'Ajustaste el límite para no salir del array.',
    confuse: 'i <= 3 lee a[3]; cámbialo a i < 3.',
    steps: ['Bug: i <= 3.', 'Correcto: i < 3.', 'Recorre solo 0,1,2.'],
    remember: 'Recorrer un array de n: for (i = 0; i < n; i++).'
  },
  {
    type: 'output', concept: 'Predecir el resultado (con bug)',
    code:
`#include <stdio.h>

int main() {
    int s = 0;
    for (int i = 1; i < 5; i++) {   // se quería sumar 1..5
        s += i;
    }
    printf("%d", s);
    return 0;
}`,
    question: '¿Qué imprime realmente (con el bug)?',
    accept: ['10'], answer: '10',
    hints: ['i < 5 NO incluye el 5.', 'Suma 1+2+3+4.'],
    good: 'Predijiste el efecto del bug, no lo que "debería" dar.',
    confuse: 'Como i<5, suma 1+2+3+4 = 10 (faltó el 5; debía ser i<=5 para 15).',
    steps: ['i toma 1,2,3,4.', 'Suma = 10.', 'El objetivo (15) requeriría i <= 5.'],
    remember: 'Depurar es predecir lo que el código HACE, no lo que quisiste que hiciera.'
  },
  {
    type: 'code', concept: 'Reescribir el factorial correctamente',
    code:
`// Este factorial de 4 está mal (p inicia en 0). Reescríbelo bien:
int p = 0;
for (int i = 1; i <= 4; i++) {
    p *= i;
}`,
    question: 'Reescribe el código para que p termine en 24.',
    accept: [], answer:
`int p = 1;
for (int i = 1; i <= 4; i++) {
    p *= i;
}`,
    selfCheck: true,
    hints: ['Un producto no puede empezar en 0.', 'Inicia p en 1.'],
    good: 'Corregiste el valor inicial del acumulador.',
    confuse: 'Con p=0 todo da 0; con p=1 sale 1·2·3·4 = 24.',
    steps: ['Bug: int p = 0.', 'Correcto: int p = 1.', 'Resultado: 24.'],
    remember: 'El acumulador de producto debe iniciar en 1.'
  },
  {
    type: 'mc', concept: 'Intercambio sin variable temporal',
    code:
`// Objetivo: intercambiar los valores de a y b
int a = 1, b = 2;
a = b;        // <-- bug
b = a;`,
    question: '¿Por qué a y b terminan ambos en 2?',
    options: [
      'Al hacer a = b se pierde el valor original de a; luego b = a copia ese mismo 2. Falta una variable temporal.',
      'Porque a y b son del mismo tipo.',
      'Porque falta un punto y coma.',
      'Porque no se puede asignar entre variables.'
    ],
    accept: ['a', '1'], answer: 'a',
    hints: ['Tras a = b, ¿cuánto vale a?', 'El valor original de a (1) se perdió.'],
    good: 'Detectaste la pérdida de datos al sobrescribir antes de guardar.',
    confuse: 'a = b deja a en 2 y borra el 1; luego b = a vuelve a poner 2. Hace falta: int tmp = a; a = b; b = tmp;',
    steps: ['a = b → a vale 2 (se pierde el 1).', 'b = a → b vale 2.', 'Solución: guardar a en una temporal antes.'],
    remember: 'Para intercambiar dos valores necesitas una variable temporal: tmp = a; a = b; b = tmp;'
  },
  {
    type: 'mc', concept: 'Mini reto de juego: bucle de oleada roto',
    code:
`// Restar 10 de vida 3 veces. Pero no termina:
int vida = 100;
for (int i = 0; i < 3; i--) {   // <-- bug
    vida -= 10;
}`,
    question: '¿Cuál es el bug?',
    options: [
      'El paso es i-- (decrece): i nunca llega a 3, así que i < 3 siempre se cumple. Debe ser i++.',
      'vida debería ser float.',
      'Faltan llaves en el for.',
      'No se puede restar de vida.'
    ],
    accept: ['a', '1'], answer: 'a',
    hints: ['Mira el paso del for: ¿i sube o baja?', 'Si i baja, ¿alcanzará 3?'],
    good: 'Detectaste un paso de ciclo en la dirección equivocada.',
    confuse: 'i-- aleja a i de 3; el for nunca termina. Debe ser i++.',
    steps: ['i empieza en 0 y baja (-1, -2, ...).', 'i < 3 siempre verdadero.', 'Correcto: i++.'],
    remember: 'Verifica que el paso del for avance HACIA el final de la condición.'
  },
];
