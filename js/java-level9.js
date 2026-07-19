/* =========================================================================
   LA MAZMORRA DEL CÓDIGO · Java · NIVEL 9 — Depuración (20 ejercicios)
   Espejo de C Nivel 9, resaltando diferencias reales con C (Java es más
   estricto: muchos bugs de C son errores de compilación en Java).
   ========================================================================= */
CONTENT.java[9] = [
  {
    type: 'mc', concept: '= en vez de == en un if',
    code:
`int x = 3;
if (x = 0) {        // <-- bug
    System.out.print("cero");
}`,
    question: '¿Qué pasa en Java?',
    options: [
      'No compila: x = 0 da un int y el if exige un boolean (en C esto compilaría y sería un bug silencioso).',
      'Imprime "cero".', 'Imprime siempre.', 'No hay problema.'
    ],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'En C, if (x = 0) compila y es bug silencioso; en Java es ERROR de compilación.',
      langs: [{ id: 'c', code: `if (x = 0) printf("cero");   // C: compila (bug oculto)` }] },
    hints: ['¿Qué tipo exige el if en Java?'],
    good: 'Java atrapa el = vs == en compilación.',
    confuse: 'x = 0 produce int, no boolean; Java no lo acepta.',
    steps: ['x = 0 asigna y vale 0 (int).', 'Java exige boolean → error.', 'Correcto: x == 0.'],
    remember: 'Java exige boolean en el if, así detecta el bug de = vs == que C no ve.'
  },
  {
    type: 'mc', concept: 'Falta el punto y coma',
    code:
`int x = 5      // <-- bug
System.out.print(x);`,
    question: '¿Cuál es el error?',
    options: ['Falta el punto y coma (;) tras int x = 5.', 'x debe ser double.', 'print mal escrito.', 'No se puede asignar 5.'],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Igual que en C: toda instrucción termina en ;.', langs: [{ id: 'c', code: `int x = 5   // C: mismo error` }] },
    hints: ['Mira el final de la línea.'],
    good: 'Detectaste el error de sintaxis.',
    confuse: 'Sin ; no se sabe dónde termina la instrucción.',
    steps: ['Falta ;', 'Correcto: int x = 5;'],
    remember: 'Toda instrucción termina con ; (en C y Java).'
  },
  {
    type: 'mc', concept: 'Ciclo infinito (no avanza)',
    code:
`int i = 0;
while (i < 3) {
    System.out.print(i);
    // falta algo
}`,
    question: '¿Por qué nunca termina?',
    options: ['i nunca cambia; falta i++ para que i < 3 deje de cumplirse.', 'print es lento.', 'i empieza en 0.', 'while no admite print.'],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Mismo bug que en C.', langs: [{ id: 'c', code: `while (i<3){ printf("%d", i); }   // C: igual` }] },
    hints: ['¿Quién modifica a i?'],
    good: 'Identificaste el ciclo infinito.',
    confuse: 'Sin i++, i se queda en 0.',
    steps: ['Falta i++ dentro del while.'],
    remember: 'Todo while necesita acercar su condición a falso.'
  },
  {
    type: 'mc', concept: 'Índice fuera de rango',
    code:
`int[] a = {1, 2, 3};
for (int i = 0; i <= a.length; i++) {   // <-- bug
    System.out.print(a[i]);
}`,
    question: '¿Qué ocurre en Java?',
    options: [
      'Lanza ArrayIndexOutOfBoundsException al llegar a a[3]; debe ser i < a.length.',
      'Imprime un 0 extra.', 'No compila.', 'Funciona bien.'
    ],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Java AVISA con excepción; en C es comportamiento indefinido (no avisa).',
      langs: [{ id: 'c', code: `for (i=0;i<=2;i++) ...   // C: i<=3 leería basura sin avisar` }] },
    hints: ['¿Hasta qué índice llega?', 'Con 3 elementos, válidos 0,1,2.'],
    good: 'Viste el off-by-one y que Java lanza excepción.',
    confuse: 'i <= a.length accede a a[3] (no existe).',
    steps: ['Válidos 0,1,2.', 'i <= length llega a 3.', 'Correcto: i < a.length.'],
    remember: 'Recorrer: i < a.length. Java verifica límites (excepción); C no.'
  },
  {
    type: 'mc', concept: 'Variable local sin inicializar',
    code:
`int suma;                          // <-- bug
for (int i = 1; i <= 3; i++) {
    suma += i;
}`,
    question: '¿Qué pasa en Java?',
    options: [
      'No compila: Java no deja usar una variable local sin inicializar (en C tendría basura). Debe ser int suma = 0;',
      'suma vale 0 por defecto.', 'Imprime basura.', 'Funciona bien.'
    ],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Diferencia clave: C usaría un valor BASURA; Java directamente NO compila.',
      langs: [{ id: 'c', code: `int suma;        // C: arranca con basura (bug silencioso)\nsuma += i;` }] },
    hints: ['¿Con qué valor empieza suma?'],
    good: 'Java obliga a inicializar las variables locales.',
    confuse: 'Java exige inicializarla; C la dejaría con basura.',
    steps: ['suma sin valor inicial.', 'Java: error de compilación.', 'Correcto: int suma = 0;'],
    remember: 'Java NO permite usar variables locales sin inicializar; C sí (con basura).'
  },
  {
    type: 'mc', concept: 'Condición imposible',
    code:
`int x = 10;
if (x > 5 && x < 3) {   // <-- bug
    System.out.print("entra");
}`,
    question: '¿Por qué nunca imprime "entra"?',
    options: ['Ningún número es a la vez > 5 y < 3: la condición es imposible.', 'Porque x es 10.', '&& no existe.', 'Falta else.'],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Mismo error lógico que en C.', langs: [{ id: 'c', code: `// C: misma condición imposible` }] },
    hints: ['¿Existe un número >5 y <3?'],
    good: 'Detectaste una condición imposible.',
    confuse: 'x>5 y x<3 nunca son ambas verdaderas.',
    steps: ['No hay valor que cumpla ambas.', 'Siempre falsa.'],
    remember: 'Revisa que tus condiciones con && sean posibles.'
  },
  {
    type: 'mc', concept: 'Acumulador de producto mal inicializado',
    code:
`int p = 0;                     // <-- bug
for (int i = 1; i <= 4; i++) {
    p *= i;
}`,
    question: '¿Por qué p termina en 0?',
    options: ['p empieza en 0 y 0 por cualquier cosa es 0; un producto debe iniciar en 1.', 'El for va de 1 a 4.', 'Falta return.', 'i no se inicializa.'],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Mismo error que en C.', langs: [{ id: 'c', code: `int p = 0;  // C: igual, todo da 0` }] },
    hints: ['0 por algo es...'],
    good: 'El valor inicial depende de la operación.',
    confuse: 'Suma inicia en 0; producto en 1.',
    steps: ['0 * i = 0.', 'Correcto: int p = 1;'],
    remember: 'Acumulador de suma: 0. De producto: 1.'
  },
  {
    type: 'mc', concept: '== en una declaración',
    code:
`int x == 5;   // <-- bug
System.out.print(x);`,
    question: '¿Cuál es el error?',
    options: ['Al declarar e inicializar se usa un solo = ; debe ser int x = 5;', 'Falta print.', 'x debe ser char.', 'No imprime.'],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `int x == 5;   // C: mismo error` }] },
    hints: ['== compara; = asigna.'],
    good: 'Distinguiste asignar de comparar.',
    confuse: 'Para dar valor inicial va =.',
    steps: ['Correcto: int x = 5;'],
    remember: 'Asignar es =; comparar es ==.'
  },
  {
    type: 'output', concept: 'Trampa: concatenación con +',
    code:
`public class Main {
    public static void main(String[] args) {
        System.out.print(1 + 2 + "x" + 1 + 2);
    }
}`,
    question: '¿Qué imprime?',
    accept: ['3x12'], answer: '3x12',
    compare: { note: 'Exclusivo de Java: el + mezcla suma y concatenación de texto según el orden (izquierda a derecha). C no concatena así.' },
    hints: ['Antes del texto suma; después concatena.', '1+2=3, luego "x", luego "1","2".'],
    good: 'Entendiste cómo + cambia de significado al toparse con texto.',
    confuse: '1+2 = 3 (números); al llegar a "x" todo lo siguiente se concatena: "3x" + "1" + "2".',
    steps: ['1 + 2 = 3.', '3 + "x" = "3x".', '"3x" + 1 = "3x1".', '+ 2 = "3x12".'],
    remember: 'En Java, + suma números pero concatena en cuanto aparece un String (de izquierda a derecha).'
  },
  {
    type: 'mc', concept: '|| donde debía ir &&',
    code:
`// "adulto" solo si 18 <= edad <= 65
int edad = 100;
if (edad >= 18 || edad <= 65) {   // <-- bug
    System.out.print("adulto");
}`,
    question: '¿Por qué imprime "adulto" con edad 100?',
    options: ['Usa || (basta una parte); para un rango debe ser &&.', 'Porque 100 es par.', 'Falta else.', 'edad debe ser double.'],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Mismo error que en C.', langs: [{ id: 'c', code: `// C: mismo bug || vs &&` }] },
    hints: ['100 >= 18 ya es verdadero con ||.'],
    good: 'Detectaste el operador lógico equivocado.',
    confuse: 'Un rango "entre A y B" usa &&.',
    steps: ['Con || basta una parte.', 'Correcto: &&.'],
    remember: 'Un rango "entre A y B" se escribe con &&.'
  },
  {
    type: 'mc', concept: 'Off-by-one que omite el último',
    code:
`// sumar los 3 elementos
int[] a = {5, 10, 15};
int s = 0;
for (int i = 0; i < 2; i++) {   // <-- bug
    s += a[i];
}`,
    question: '¿Por qué la suma sale 15 y no 30?',
    options: ['i < 2 solo recorre a[0] y a[1]; falta a[2]. Debe ser i < a.length.', 'El array empieza en 1.', 's debe iniciar en 1.', 'No se puede sumar.'],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Mismo error; en Java conviene usar a.length.', langs: [{ id: 'c', code: `for (i=0;i<2;i++) ...   // C: i<3` }] },
    hints: ['¿Cuántas vueltas da i<2?'],
    good: 'Detectaste el límite demasiado corto.',
    confuse: 'i<2 suma 5+10; falta 15.',
    steps: ['Correcto: i < a.length (3).'],
    remember: 'Para n elementos, el límite es i < a.length.'
  },
  {
    type: 'code', concept: 'Corregir = por ==',
    code:
`// Debe imprimir "igual" cuando x es 5
int x = 5;
if (x = 5) {
    System.out.print("igual");
}`,
    question: 'Reescribe el if correctamente.',
    accept: [], answer:
`if (x == 5) {
    System.out.print("igual");
}`,
    selfCheck: true,
    compare: { note: 'En Java el bug ni siquiera compila; comparar es ==.', langs: [{ id: 'c', code: `if (x == 5) ...   // C` }] },
    hints: ['Comparar usa ==.'],
    good: 'Cambiaste asignación por comparación.',
    confuse: 'x = 5 asigna; usa x == 5.',
    steps: ['if (x == 5) { ... }'],
    remember: 'Dentro de un if se compara con ==.'
  },
  {
    type: 'code', concept: 'Corregir el ciclo infinito',
    code:
`// Debe imprimir 0 1 2 y terminar
int i = 0;
while (i < 3) {
    System.out.print(i);
}`,
    question: 'Reescribe el while para que termine.',
    accept: [], answer:
`int i = 0;
while (i < 3) {
    System.out.print(i);
    i++;
}`,
    selfCheck: true,
    compare: { note: 'Igual que en C: falta i++.', langs: [{ id: 'c', code: `// C: agregar i++;` }] },
    hints: ['Agrega i++ dentro.'],
    good: 'Agregaste el avance que faltaba.',
    confuse: 'Sin i++ no termina.',
    steps: ['Agrega i++ tras el print.'],
    remember: 'Asegura que la variable del while avance.'
  },
  {
    type: 'fill', concept: 'Corregir el límite del recorrido',
    code:
`int[] a = {1, 2, 3};
for (int i = 0; i ___ a.length; i++) {
    System.out.print(a[i]);
}`,
    question: 'Escribe el operador correcto.',
    accept: ['<'], answer: '<',
    compare: { note: 'Igual que en C: i < tamaño (en Java, a.length).', langs: [{ id: 'c', code: `for (i=0;i<3;i++) ...   // C` }] },
    hints: ['Índices 0,1,2.'],
    good: 'Pusiste el límite que evita salirse.',
    confuse: 'i <= a.length se saldría.',
    steps: ['i < a.length cubre 0..2.'],
    remember: 'i < a.length recorre justo los elementos.'
  },
  {
    type: 'mc', concept: '= dentro de un while',
    code:
`int x = 0;
while (x = 1) {   // <-- bug
    System.out.print("loop");
}`,
    question: '¿Qué pasa en Java?',
    options: ['No compila: x = 1 da un int y el while exige boolean (en C sería infinito).', 'Se repite para siempre.', 'No imprime nada.', 'Imprime una vez.'],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'En C, while (x = 1) compila y es infinito; en Java es error de compilación.',
      langs: [{ id: 'c', code: `while (x = 1) {...}   // C: infinito (bug oculto)` }] },
    hints: ['¿Qué tipo exige el while?'],
    good: 'Java atrapa el = en la condición.',
    confuse: 'Se quería x == 1.',
    steps: ['x = 1 da int.', 'Java exige boolean → error.'],
    remember: 'Un = en la condición casi siempre es bug; Java lo rechaza.'
  },
  {
    type: 'code', concept: 'Corregir índice fuera de rango',
    code:
`// Debe imprimir 1 2 3 sin salirse
int[] a = {1, 2, 3};
for (int i = 0; i <= a.length; i++) {
    System.out.print(a[i]);
}`,
    question: 'Reescribe el for correctamente.',
    accept: [], answer:
`for (int i = 0; i < a.length; i++) {
    System.out.print(a[i]);
}`,
    selfCheck: true,
    compare: { note: 'Igual que en C: i < tamaño. En Java, i <= a.length lanza una excepción.', langs: [{ id: 'c', code: `for (i=0;i<3;i++) ...   // C` }] },
    hints: ['El bug está en la condición.', 'No debe acceder a a[a.length].'],
    good: 'Ajustaste el límite para no salirte.',
    confuse: 'i <= a.length accede a a[3]; cámbialo a i < a.length.',
    steps: ['Bug: i <= a.length.', 'Correcto: i < a.length.'],
    remember: 'Recorrer un array: for (i = 0; i < a.length; i++).'
  },
  {
    type: 'output', concept: 'Predecir el resultado (con bug)',
    code:
`public class Main {
    public static void main(String[] args) {
        int s = 0;
        for (int i = 1; i < 5; i++) {   // se quería sumar 1..5
            s += i;
        }
        System.out.print(s);
    }
}`,
    question: '¿Qué imprime realmente (con el bug)?',
    accept: ['10'], answer: '10',
    compare: { note: 'Igual que en C: i<5 suma 1..4.', langs: [{ id: 'c', code: `for (i=1;i<5;i++) ...   // C: 10` }] },
    hints: ['i < 5 no incluye el 5.'],
    good: 'Predijiste lo que HACE, no lo que se quería.',
    confuse: 'Suma 1+2+3+4 = 10; faltó el 5 (debía ser i<=5).',
    steps: ['i = 1,2,3,4.', 's = 10.'],
    remember: 'Depurar = predecir lo que el código hace, no lo que querías.'
  },
  {
    type: 'code', concept: 'Reescribir el factorial',
    code:
`// Factorial de 4 mal (p inicia en 0). Reescríbelo:
int p = 0;
for (int i = 1; i <= 4; i++) {
    p *= i;
}`,
    question: 'Reescribe para que p termine en 24.',
    accept: [], answer:
`int p = 1;
for (int i = 1; i <= 4; i++) {
    p *= i;
}`,
    selfCheck: true,
    compare: { note: 'Igual que en C: el producto inicia en 1.', langs: [{ id: 'c', code: `int p = 1;   // C` }] },
    hints: ['Un producto no empieza en 0.'],
    good: 'Corregiste el valor inicial.',
    confuse: 'p = 1 da 24.',
    steps: ['int p = 1.'],
    remember: 'El acumulador de producto inicia en 1.'
  },
  {
    type: 'mc', concept: 'Intercambio sin variable temporal',
    code:
`// Intercambiar a y b
int a = 1, b = 2;
a = b;        // <-- bug
b = a;`,
    question: '¿Por qué a y b quedan ambos en 2?',
    options: ['a = b pierde el valor original de a; luego b = a copia ese 2. Falta una temporal.', 'Son del mismo tipo.', 'Falta ;.', 'No se puede asignar.'],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Mismo error que en C.', langs: [{ id: 'c', code: `// C: igual; falta int t = a;` }] },
    hints: ['Tras a = b, ¿cuánto vale a?'],
    good: 'Detectaste la pérdida de dato al sobrescribir.',
    confuse: 'Necesitas: int t = a; a = b; b = t;',
    steps: ['a = b → a vale 2 (se pierde 1).', 'b = a → 2.'],
    remember: 'Para intercambiar necesitas una variable temporal.'
  },
  {
    type: 'mc', concept: 'Mini reto: bucle de oleada roto',
    code:
`// Restar 10 de vida 3 veces; no termina:
int vida = 100;
for (int i = 0; i < 3; i--) {   // <-- bug
    vida -= 10;
}`,
    question: '¿Cuál es el bug?',
    options: ['El paso es i-- (decrece): i nunca llega a 3, así que i < 3 siempre se cumple. Debe ser i++.', 'vida debe ser double.', 'Faltan llaves.', 'No se puede restar.'],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Mismo error que en C.', langs: [{ id: 'c', code: `for (i=0;i<3;i--) ...   // C: igual` }] },
    hints: ['¿i sube o baja?'],
    good: 'Detectaste el paso en dirección equivocada.',
    confuse: 'i-- aleja a i de 3 → infinito. Debe ser i++.',
    steps: ['i baja: -1,-2,...', 'i < 3 siempre verdadero.'],
    remember: 'Verifica que el paso avance HACIA el final de la condición.'
  },
];
