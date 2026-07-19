/* =========================================================================
   LA MAZMORRA DEL CÓDIGO · JavaScript · NIVEL 9 — Depuración
   Bugs típicos, resaltando lo propio de JS: una variable sin valor es
   undefined (y en una operación da NaN), == convierte tipos, la división
   da decimales.
   ========================================================================= */
CONTENT.js[9] = [
  {
    type: 'mc', concept: '= en vez de === en un if',
    code:
`let x = 3;
if (x = 5) {        // <-- bug
    console.log("cinco");
}`,
    question: '¿Cuál es el bug?',
    options: ['Usa = (asigna) en vez de === (compara): mete 5 en x y, como 5 es "verdadero", SIEMPRE entra.', 'Falta declarar x.', 'console.log mal escrito.', 'No se puede usar if con números.'],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Como en C (compila y siempre entra); a diferencia de Java (no compila). En JS compara con ===.',
      langs: [{ id: 'c', code: `if (x = 5) ...   // C: igual` }, { id: 'java', code: `if (x = 5) ...   // Java: ERROR` }] },
    hints: ['¿Cuántos = hay?'], good: 'Detectaste el = en la condición.', confuse: 'Usa === para comparar.', steps: ['x = 5 asigna (truthy).', 'Correcto: x === 5.'],
    remember: 'Dentro de un if, compara con === (no =).'
  },
  {
    type: 'output', concept: 'Variable sin inicializar (undefined → NaN)',
    code:
`let suma;
for (let i = 1; i <= 3; i++) {
    suma += i;
}
console.log(suma);`,
    question: '¿Qué imprime?',
    accept: ['NaN', 'nan'], answer: 'NaN',
    compare: { note: 'En JS una variable sin valor es undefined; undefined + número da NaN ("no es un número"). En C daría basura y en Java NO compilaría.',
      langs: [{ id: 'c', code: `int suma;   // C: basura` }, { id: 'java', code: `int suma;   // Java: error de compilación` }] },
    explica: 'suma se declaró pero no se le dio valor, así que vale "undefined". Al sumarle números, JS no sabe qué hacer y devuelve NaN, que significa "esto no es un número". Faltó iniciar suma en 0.',
    hints: ['¿Con qué valor empieza suma?'], good: 'Viste el NaN por no inicializar.', confuse: 'undefined + número = NaN. Inicia suma = 0.', steps: ['suma = undefined.', 'undefined + i = NaN.'],
    remember: 'En JS, una variable sin valor es undefined; úsala en una cuenta y obtienes NaN. Inicia los acumuladores en 0.'
  },
  {
    type: 'mc', concept: 'Ciclo infinito (no avanza)',
    code:
`let i = 0;
while (i < 3) {
    console.log(i);
    // falta algo
}`,
    question: '¿Por qué nunca termina?',
    options: ['i nunca cambia; falta i++ para que i < 3 deje de cumplirse.', 'console.log es lento.', 'Falta declarar i.', 'while no admite console.log.'],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Mismo bug que en C y Java.', langs: [{ id: 'c', code: `// C: igual` }, { id: 'java', code: `// Java: igual` }] },
    hints: ['¿Quién modifica a i?'], good: 'Identificaste el ciclo infinito.', confuse: 'Falta i++.', steps: ['i no cambia → infinito.'],
    remember: 'Todo while necesita acercar su condición a falso.'
  },
  {
    type: 'mc', concept: 'Índice fuera de rango (undefined)',
    code:
`let a = [1, 2, 3];
for (let i = 0; i <= a.length; i++) {   // <-- bug
    console.log(a[i]);
}`,
    question: '¿Qué pasa con i = 3?',
    options: ['a[3] no existe: imprime undefined. Debe ser i < a.length.', 'Lanza una excepción.', 'Imprime 0.', 'Se salta esa vuelta.'],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'JS devuelve undefined; Java lanzaría excepción y C leería basura.',
      langs: [{ id: 'c', code: `// C: basura` }, { id: 'java', code: `// Java: excepción` }] },
    hints: ['¿Hasta qué índice llega?'], good: 'Off-by-one: JS da undefined.', confuse: 'i <= a.length llega a a[3].', steps: ['Correcto: i < a.length.'],
    remember: 'Recorrer: i < a.length. Fuera de rango en JS = undefined.'
  },
  {
    type: 'output', concept: 'NaN al operar con texto no numérico',
    code:
`console.log("abc" * 2);`,
    question: '¿Qué imprime?',
    accept: ['NaN', 'nan'], answer: 'NaN',
    compare: { note: 'Exclusivo de JS: multiplicar algo que no es número da NaN ("not a number"). En C/Java ni siquiera compilaría.' },
    explica: '"abc" no es un número, así que JS no puede multiplicarlo y responde NaN, que significa "esto no es un número válido".',
    hints: ['¿"abc" es un número?'], good: 'Conociste NaN.', confuse: 'Texto no numérico · número = NaN.', steps: ['"abc"*2 = NaN.'],
    remember: 'NaN aparece cuando una operación numérica no tiene sentido (texto, undefined...).'
  },
  {
    type: 'mc', concept: 'Condición imposible',
    code:
`let x = 10;
if (x > 5 && x < 3) {   // <-- bug
    console.log("entra");
}`,
    question: '¿Por qué nunca imprime "entra"?',
    options: ['Ningún número es a la vez > 5 y < 3: la condición es imposible.', 'Porque x es 10.', '&& no existe.', 'Falta else.'],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Mismo error lógico que en C y Java.', langs: [{ id: 'c', code: `// C: igual` }, { id: 'java', code: `// Java: igual` }] },
    hints: ['¿Existe un número >5 y <3?'], good: 'Condición imposible.', confuse: 'Nunca ambas verdaderas.', steps: ['Siempre falsa.'],
    remember: 'Revisa que tus condiciones con && sean posibles.'
  },
  {
    type: 'mc', concept: 'Acumulador de producto mal inicializado',
    code:
`let p = 0;                     // <-- bug
for (let i = 1; i <= 4; i++) {
    p *= i;
}`,
    question: '¿Por qué p termina en 0?',
    options: ['p empieza en 0 y 0 por cualquier cosa es 0; un producto debe iniciar en 1.', 'El for va de 1 a 4.', 'Falta return.', 'i no se inicializa.'],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Mismo error que en C y Java.', langs: [{ id: 'c', code: `// C: igual` }, { id: 'java', code: `// Java: igual` }] },
    hints: ['0 por algo es...'], good: 'El valor inicial depende de la operación.', confuse: 'Producto inicia en 1.', steps: ['Correcto: let p = 1;'],
    remember: 'Acumulador de suma: 0. De producto: 1.'
  },
  {
    type: 'mc', concept: 'Comparar con == (convierte tipos)',
    code:
`console.log(5 == "5");    // true
console.log(5 === "5");   // false`,
    question: '¿Por qué 5 == "5" da true pero 5 === "5" da false?',
    options: ['== convierte tipos antes de comparar (así "5" se vuelve 5); === exige el mismo tipo, y número ≠ texto.', '== es un error.', 'Son iguales.', '=== no existe.'],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Exclusivo de JS. Por eso se recomienda usar === casi siempre.' },
    explica: 'El == "flexible" convierte el texto "5" a número antes de comparar, por eso da true. El === "estricto" no convierte: como uno es número y otro texto, da false. Usa === para evitar sorpresas.',
    hints: ['Uno convierte tipos, el otro no.'], good: 'Entendiste el == vs ===.', confuse: 'Usa === para comparar de verdad.', steps: ['== convierte.', '=== exige mismo tipo.'],
    remember: 'Prefiere === (estricto); == convierte tipos y causa bugs.'
  },
  {
    type: 'mc', concept: '|| donde debía ir &&',
    code:
`// "adulto" solo si 18 <= edad <= 65
let edad = 100;
if (edad >= 18 || edad <= 65) {   // <-- bug
    console.log("adulto");
}`,
    question: '¿Por qué imprime "adulto" con edad 100?',
    options: ['Usa || (basta una parte); para un rango debe ser &&.', 'Porque 100 es par.', 'Falta else.', 'edad debe ser texto.'],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Mismo error que en C y Java.', langs: [{ id: 'c', code: `// C: igual` }, { id: 'java', code: `// Java: igual` }] },
    hints: ['100 >= 18 ya es verdadero con ||.'], good: 'Operador lógico equivocado.', confuse: 'Un rango usa &&.', steps: ['Correcto: &&.'],
    remember: 'Un rango "entre A y B" se escribe con &&.'
  },
  {
    type: 'mc', concept: 'Off-by-one que omite el último',
    code:
`// sumar los 3 elementos
let a = [5, 10, 15];
let s = 0;
for (let i = 0; i < 2; i++) {   // <-- bug
    s += a[i];
}`,
    question: '¿Por qué la suma sale 15 y no 30?',
    options: ['i < 2 solo recorre a[0] y a[1]; falta a[2]. Debe ser i < a.length.', 'El array empieza en 1.', 's debe iniciar en 1.', 'No se puede sumar.'],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Mismo error que en C y Java.', langs: [{ id: 'c', code: `// C: i<3` }, { id: 'java', code: `// Java: i < a.length` }] },
    hints: ['¿Cuántas vueltas da i<2?'], good: 'Límite demasiado corto.', confuse: 'Correcto: i < a.length.', steps: ['i<2 suma 5+10.'],
    remember: 'Para n elementos, el límite es i < a.length.'
  },
  {
    type: 'code', concept: 'Corregir = por ===',
    code:
`// Debe imprimir "igual" cuando x es 5
let x = 5;
if (x = 5) {
    console.log("igual");
}`,
    question: 'Reescribe el if correctamente.',
    accept: [], answer:
`if (x === 5) {
    console.log("igual");
}`,
    selfCheck: true,
    compare: { note: 'Comparar es === (estricto) en JS.', langs: [{ id: 'c', code: `if (x == 5) ...   // C` }, { id: 'java', code: `if (x == 5) ...   // Java` }] },
    hints: ['Comparar usa ===.'], good: 'Cambiaste asignación por comparación.', confuse: 'Usa x === 5.', steps: ['if (x === 5) { ... }'],
    remember: 'Dentro de un if se compara con === (o ==).'
  },
  {
    type: 'code', concept: 'Corregir el ciclo infinito',
    code:
`// Debe imprimir 0 1 2 y terminar
let i = 0;
while (i < 3) {
    console.log(i);
}`,
    question: 'Reescribe el while para que termine.',
    accept: [], answer:
`let i = 0;
while (i < 3) {
    console.log(i);
    i++;
}`,
    selfCheck: true,
    compare: { note: 'Igual que en C y Java: falta i++.', langs: [{ id: 'c', code: `// C: agregar i++;` }, { id: 'java', code: `// Java: i++;` }] },
    hints: ['Agrega i++ dentro.'], good: 'Agregaste el avance que faltaba.', confuse: 'Sin i++ no termina.', steps: ['Agrega i++ tras el log.'],
    remember: 'Asegura que la variable del while avance.'
  },
  {
    type: 'fill', concept: 'Corregir el límite del recorrido',
    code:
`let a = [1, 2, 3];
for (let i = 0; i ___ a.length; i++) {
    console.log(a[i]);
}`,
    question: 'Escribe el operador correcto.',
    accept: ['<'], answer: '<',
    compare: { note: 'Igual que en C/Java: i < a.length.', langs: [{ id: 'c', code: `// C: i<3` }, { id: 'java', code: `// Java: i < a.length` }] },
    hints: ['Índices 0,1,2.'], good: 'Límite que evita salirse.', confuse: 'i <= a.length da undefined al final.', steps: ['i < a.length.'],
    remember: 'i < a.length recorre justo los elementos.'
  },
  {
    type: 'code', concept: 'Corregir índice fuera de rango',
    code:
`// Debe imprimir 1 2 3 sin salirse
let a = [1, 2, 3];
for (let i = 0; i <= a.length; i++) {
    console.log(a[i]);
}`,
    question: 'Reescribe el for correctamente.',
    accept: [], answer:
`for (let i = 0; i < a.length; i++) {
    console.log(a[i]);
}`,
    selfCheck: true,
    compare: { note: 'Igual que en C/Java: i < a.length. En JS, i <= a.length imprime un undefined extra al final.', langs: [{ id: 'c', code: `for (i=0;i<3;i++) ...   // C` }, { id: 'java', code: `// Java: i < a.length` }] },
    hints: ['El bug está en la condición.', 'No debe acceder a a[a.length].'],
    good: 'Ajustaste el límite para no salirte.',
    confuse: 'i <= a.length da undefined en la última vuelta; usa i < a.length.',
    steps: ['Bug: i <= a.length.', 'Correcto: i < a.length.'],
    remember: 'Recorrer un arreglo: for (let i = 0; i < a.length; i++).'
  },
  {
    type: 'output', concept: 'Predecir el resultado (con bug)',
    code:
`let s = 0;
for (let i = 1; i < 5; i++) {   // se quería sumar 1..5
    s += i;
}
console.log(s);`,
    question: '¿Qué imprime realmente (con el bug)?',
    accept: ['10'], answer: '10',
    compare: { note: 'Igual que en C y Java: i<5 suma 1..4.', langs: [{ id: 'c', code: `// C: 10` }, { id: 'java', code: `// Java: 10` }] },
    hints: ['i < 5 no incluye el 5.'], good: 'Predijiste lo que HACE.', confuse: 'Suma 1+2+3+4 = 10; faltó el 5.', steps: ['i=1,2,3,4 → 10.'],
    remember: 'Depurar = predecir lo que el código hace, no lo que querías.'
  },
  {
    type: 'code', concept: 'Reescribir el factorial',
    code:
`// Factorial de 4 mal (p inicia en 0). Reescríbelo:
let p = 0;
for (let i = 1; i <= 4; i++) {
    p *= i;
}`,
    question: 'Reescribe para que p termine en 24.',
    accept: [], answer:
`let p = 1;
for (let i = 1; i <= 4; i++) {
    p *= i;
}`,
    selfCheck: true,
    compare: { note: 'Igual que en C y Java: el producto inicia en 1.', langs: [{ id: 'c', code: `// C: int p = 1;` }, { id: 'java', code: `// Java: int p = 1;` }] },
    hints: ['Un producto no empieza en 0.'], good: 'Corregiste el valor inicial.', confuse: 'p = 1 da 24.', steps: ['let p = 1;'],
    remember: 'El acumulador de producto inicia en 1.'
  },
  {
    type: 'mc', concept: 'Intercambio sin variable temporal',
    code:
`// Intercambiar a y b
let a = 1, b = 2;
a = b;        // <-- bug
b = a;`,
    question: '¿Por qué a y b quedan ambos en 2?',
    options: ['a = b pierde el valor original de a; luego b = a copia ese 2. Falta una temporal.', 'Son del mismo tipo.', 'Falta ;.', 'No se puede asignar.'],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Mismo error que en C y Java. (Curiosidad: JS permite [a, b] = [b, a] para intercambiar sin temporal.)', langs: [{ id: 'c', code: `// C: falta int t = a;` }, { id: 'java', code: `// Java: igual` }] },
    hints: ['Tras a = b, ¿cuánto vale a?'], good: 'Detectaste la pérdida de dato.', confuse: 'Necesitas: let t = a; a = b; b = t;', steps: ['a = b → a vale 2.'],
    remember: 'Para intercambiar necesitas una temporal (o en JS: [a, b] = [b, a]).'
  },
  {
    type: 'mc', concept: 'Mini reto: bucle de oleada roto',
    code:
`// Restar 10 de vida 3 veces; no termina:
let vida = 100;
for (let i = 0; i < 3; i--) {   // <-- bug
    vida -= 10;
}`,
    question: '¿Cuál es el bug?',
    options: ['El paso es i-- (decrece): i nunca llega a 3, así que i < 3 siempre se cumple. Debe ser i++.', 'vida debe ser texto.', 'Faltan llaves.', 'No se puede restar.'],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Mismo error que en C y Java.', langs: [{ id: 'c', code: `// C: igual` }, { id: 'java', code: `// Java: igual` }] },
    hints: ['¿i sube o baja?'], good: 'Paso en dirección equivocada.', confuse: 'i-- → infinito. Debe ser i++.', steps: ['i baja: -1,-2,...'],
    remember: 'Verifica que el paso avance HACIA el final de la condición.'
  },
  {
    type: 'output', concept: 'División decimal donde se esperaba entero',
    code:
`let mitad = 7 / 2;
console.log(mitad);`,
    question: '¿Qué imprime?',
    accept: ['3.5', '3,5'], answer: '3.5',
    compare: { note: 'En JS la división da decimales; si querías un entero (3), faltó Math.floor. En C/Java con enteros ya daría 3.',
      langs: [{ id: 'c', code: `int mitad = 7/2;   // C: 3` }, { id: 'java', code: `int mitad = 7/2;   // Java: 3` }] },
    explica: 'Un bug común en JS: esperar que 7/2 dé 3 (como en C/Java) cuando en realidad da 3.5. Si quieres la parte entera, usa Math.floor(7/2).',
    hints: ['7/2 en JS.'], good: 'Recordaste que JS no corta decimales.', confuse: 'Da 3.5; usa Math.floor para 3.', steps: ['7/2 = 3.5.'],
    remember: 'En JS la división da decimales; usa Math.floor si quieres entero.'
  },
  {
    type: 'mc', concept: 'Olvidar return (devuelve undefined)',
    code:
`function doble(x) {
    x * 2;       // <-- bug
}
console.log(doble(5));`,
    question: '¿Qué imprime y por qué?',
    options: ['undefined: la función calcula x*2 pero no lo devuelve. Falta return.', '10', 'Da error.', '5'],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'En JS una función sin return da undefined; en Java sería error de compilación.', langs: [{ id: 'c', code: `// C: tampoco devuelve` }, { id: 'java', code: `// Java: error de compilación` }] },
    hints: ['¿Hay return?'], good: 'Sin return → undefined.', confuse: 'Falta return x * 2;', steps: ['x*2 se descarta.', 'Falta return.'],
    remember: 'En JS, una función sin return devuelve undefined.'
  },
];
