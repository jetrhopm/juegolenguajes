/* =========================================================================
   LA MAZMORRA DEL CÓDIGO · JavaScript · NIVEL 6 — Funciones
   En JS se declaran con function (sin tipo). Exclusivo de JS: funciones
   flecha (=>) y que una función sin return devuelve undefined.
   ========================================================================= */
CONTENT.js[6] = [
  {
    type: 'output', concept: 'Función que devuelve un valor',
    code:
`function doble(x) {
    return x * 2;
}
console.log(doble(4));`,
    question: '¿Qué imprime?',
    accept: ['8'], answer: '8',
    compare: { note: 'Igual que en C/Java, pero se declara con function (sin tipo de retorno).',
      langs: [{ id: 'c', code: `int doble(int x){ return x*2; }   // C` }, { id: 'java', code: `static int doble(int x){ return x*2; }   // Java` }] },
    hints: ['doble(4) = 8.'], good: 'Seguiste el valor devuelto.', confuse: '8.', steps: ['return 8.'],
    remember: 'En JS las funciones se declaran con function (sin tipos).'
  },
  {
    type: 'output', concept: 'Función con dos parámetros',
    code:
`function suma(a, b) {
    return a + b;
}
console.log(suma(3, 5));`,
    question: '¿Qué imprime?',
    accept: ['8'], answer: '8',
    compare: { note: 'Igual que en C y Java.', langs: [{ id: 'c', code: `// C: 8` }, { id: 'java', code: `// Java: 8` }] },
    hints: ['a=3, b=5.'], good: 'Dos argumentos en orden.', confuse: '8.', steps: ['3+5 = 8.'],
    remember: 'Los argumentos se asignan a los parámetros en orden.'
  },
  {
    type: 'output', concept: 'Función sin valor (solo imprime)',
    code:
`function saluda() {
    console.log("hola");
}
saluda();`,
    question: '¿Qué imprime?',
    accept: ['hola'], answer: 'hola',
    compare: { note: 'En C/Java sería void; en JS basta no usar return.', langs: [{ id: 'c', code: `void saluda(){ printf("hola"); }   // C` }, { id: 'java', code: `static void saluda(){...}   // Java` }] },
    hints: ['saluda() imprime.'], good: 'Una función puede solo actuar.', confuse: '"hola".', steps: ['Imprime "hola".'],
    remember: 'Una función puede solo hacer algo (imprimir) sin devolver valor.'
  },
  {
    type: 'output', concept: 'Usar el retorno en una expresión',
    code:
`function cuadrado(x) {
    return x * x;
}
console.log(cuadrado(3) + 1);`,
    question: '¿Qué imprime?',
    accept: ['10'], answer: '10',
    compare: { note: 'Igual que en C y Java.', langs: [{ id: 'c', code: `// C: 10` }, { id: 'java', code: `// Java: 10` }] },
    hints: ['9 + 1.'], good: 'Usaste el retorno en una operación.', confuse: '10.', steps: ['9+1 = 10.'],
    remember: 'El valor devuelto se puede usar en operaciones.'
  },
  {
    type: 'value', concept: 'Guardar el resultado',
    code:
`function triple(x) {
    return x * 3;
}
let r = triple(2);`,
    question: '¿Cuánto vale r?',
    accept: ['6'], answer: '6',
    compare: { note: 'Igual que en C y Java.', langs: [{ id: 'c', code: `// C: 6` }, { id: 'java', code: `// Java: 6` }] },
    hints: ['triple(2) = 6.'], good: 'Guardaste el retorno.', confuse: 'r = 6.', steps: ['triple(2) = 6.'],
    remember: 'Puedes almacenar lo que devuelve una función.'
  },
  {
    type: 'output', concept: 'Reutilizar la misma función',
    code:
`function doble(x) { return x * 2; }
console.log(doble(2) + doble(5));`,
    question: '¿Qué imprime?',
    accept: ['14'], answer: '14',
    compare: { note: 'Igual que en C y Java.', langs: [{ id: 'c', code: `// C: 4+10 = 14` }, { id: 'java', code: `// Java: 14` }] },
    hints: ['4 + 10.'], good: 'Reutilizaste una función.', confuse: '14.', steps: ['doble(2)=4, doble(5)=10.'],
    remember: 'Una función se puede llamar tantas veces como quieras.'
  },
  {
    type: 'output', concept: 'Resta con parámetros',
    code:
`function resta(a, b) { return a - b; }
console.log(resta(10, 4));`,
    question: '¿Qué imprime?',
    accept: ['6'], answer: '6',
    compare: { note: 'Igual que en C y Java.', langs: [{ id: 'c', code: `// C: 6` }, { id: 'java', code: `// Java: 6` }] },
    hints: ['10 - 4.'], good: 'Respetaste el orden.', confuse: '6.', steps: ['10-4 = 6.'],
    remember: 'En la resta el orden importa.'
  },
  {
    type: 'output', concept: 'Función dentro de función',
    code:
`function inc(x) { return x + 1; }
console.log(inc(inc(3)));`,
    question: '¿Qué imprime?',
    accept: ['5'], answer: '5',
    compare: { note: 'Igual que en C y Java.', langs: [{ id: 'c', code: `// C: 5` }, { id: 'java', code: `// Java: 5` }] },
    hints: ['Primero el interno.'], good: 'Resolviste de adentro hacia afuera.', confuse: 'inc(3)=4, inc(4)=5.', steps: ['4 → 5.'],
    remember: 'En llamadas anidadas, primero la de adentro.'
  },
  {
    type: 'output', concept: 'Imprimir vs retornar (orden)',
    code:
`function f(x) {
    console.log(x);
    return x + 1;
}
console.log(f(2));`,
    question: '¿Qué imprime, en orden?',
    accept: ['23', '2 3'], answer: '23',
    compare: { note: 'Igual que en C y Java.', langs: [{ id: 'c', code: `// C: 23` }, { id: 'java', code: `// Java: 23` }] },
    hints: ['f imprime su x antes de devolver.'], good: 'Distinguiste imprimir de retornar.', confuse: 'f(2) imprime 2 y devuelve 3.', steps: ['2 luego 3.'],
    remember: 'console.log muestra en pantalla; return entrega un valor.'
  },
  {
    type: 'output', concept: 'Variable local',
    code:
`function g() {
    let x = 5;
    x++;
    return x;
}
console.log(g());`,
    question: '¿Qué imprime?',
    accept: ['6'], answer: '6',
    compare: { note: 'Igual que en C y Java.', langs: [{ id: 'c', code: `// C: 6` }, { id: 'java', code: `// Java: 6` }] },
    hints: ['x nace en 5, sube a 6.'], good: 'Seguiste una variable local.', confuse: '6.', steps: ['x = 5 → 6.'],
    remember: 'Una variable local existe solo dentro de su función.'
  },
  {
    type: 'output', concept: 'Función con if (máximo)',
    code:
`function maximo(a, b) {
    if (a > b) return a;
    return b;
}
console.log(maximo(3, 7));`,
    question: '¿Qué imprime?',
    accept: ['7'], answer: '7',
    compare: { note: 'Igual que en C y Java.', langs: [{ id: 'c', code: `// C: 7` }, { id: 'java', code: `// Java: 7` }] },
    hints: ['¿3 o 7?'], good: 'Condición y return.', confuse: '7.', steps: ['3>7 falso → 7.'],
    remember: 'Una función puede tener varios return.'
  },
  {
    type: 'output', concept: 'Función con ciclo',
    code:
`function sumaHasta(n) {
    let s = 0;
    for (let i = 1; i <= n; i++) s += i;
    return s;
}
console.log(sumaHasta(3));`,
    question: '¿Qué imprime?',
    accept: ['6'], answer: '6',
    compare: { note: 'Igual que en C y Java.', langs: [{ id: 'c', code: `// C: 6` }, { id: 'java', code: `// Java: 6` }] },
    hints: ['1+2+3.'], good: 'Encapsulaste un ciclo.', confuse: '6.', steps: ['1+2+3 = 6.'],
    remember: 'Las funciones pueden contener ciclos y devolver su resultado.'
  },
  {
    type: 'output', concept: 'Paso por valor (no cambia el original)',
    code:
`function duplica(x) {
    x = x * 2;
    return x;
}
let n = 5;
duplica(n);
console.log(n);`,
    question: '¿Qué imprime?',
    accept: ['5'], answer: '5',
    compare: { note: 'Igual que en C/Java: los números se pasan por valor (copia).', langs: [{ id: 'c', code: `// C: n sigue 5` }, { id: 'java', code: `// Java: n sigue 5` }] },
    hints: ['No se guarda lo devuelto.'], good: 'Los números se pasan por valor.', confuse: 'n sigue en 5.', steps: ['duplica usa una copia.'],
    remember: 'En JS los números se pasan por valor (copia), como en C/Java.'
  },
  {
    type: 'fill', concept: 'Completar: devolver el resultado',
    code:
`function doble(x) {
    ___ x * 2;   // entregar el resultado
}`,
    question: 'Escribe la palabra clave que va en el espacio.',
    accept: ['return'], answer: 'return',
    compare: { note: 'return es igual en los tres.', langs: [{ id: 'c', code: `return x*2;   // C` }, { id: 'java', code: `return x*2;   // Java` }] },
    hints: ['No es console.log.'], good: 'Recordaste cómo devolver.', confuse: 'return x * 2;', steps: ['return x * 2;'],
    remember: 'return entrega el valor de la función.'
  },
  {
    type: 'mc', concept: 'Función sin return (devuelve undefined)',
    code:
`function suma(a, b) {
    a + b;        // <-- falta return
}
console.log(suma(3, 5));`,
    question: '¿Qué imprime en JavaScript?',
    options: [
      'undefined: la función calcula a+b pero no lo devuelve, así que entrega undefined. Faltó return.',
      '8', 'No compila.', '0'
    ],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Diferencia: en JS una función sin return devuelve undefined (silencioso). En Java sería ERROR de compilación; en C también falta el return.',
      langs: [{ id: 'c', code: `int suma(int a,int b){ a+b; }   // C: tampoco devuelve` }, { id: 'java', code: `// Java: error de compilación` }] },
    explica: 'Si una función no usa return, JS no se queja: simplemente entrega "undefined" (nada). Por eso suma(3,5) sin return da undefined en vez de 8.',
    hints: ['¿La función devuelve algo?'], good: 'Viste que sin return da undefined.', confuse: 'a+b se descarta; falta return.', steps: ['Sin return → undefined.'],
    remember: 'En JS, una función sin return devuelve undefined.'
  },
  {
    type: 'output', concept: 'Función flecha (=>) (exclusivo de JS)',
    code:
`const doble = (x) => x * 2;
console.log(doble(4));`,
    question: '¿Qué imprime?',
    accept: ['8'], answer: '8',
    compare: { note: 'Exclusivo de JS: la función flecha (=>) es una forma corta de escribir funciones. "(x) => x * 2" significa: recibe x y devuelve x*2. No existe en C ni en Java básico.' },
    explica: 'La flecha => es una manera abreviada de escribir una función. "(x) => x * 2" es lo mismo que function(x){ return x*2; }, pero más corto. doble(4) sigue dando 8.',
    hints: ['=> es una función corta.'], good: 'Usaste una función flecha de JS.', confuse: '(x) => x*2 devuelve el doble.', steps: ['doble(4) = 8.'],
    remember: 'En JS, (x) => x*2 es una función corta (función flecha).'
  },
  {
    type: 'output', concept: 'Encadenar funciones distintas',
    code:
`function doble(x) { return x * 2; }
function mas3(x) { return x + 3; }
console.log(doble(mas3(2)));`,
    question: '¿Qué imprime?',
    accept: ['10'], answer: '10',
    compare: { note: 'Igual que en C y Java.', langs: [{ id: 'c', code: `// C: 10` }, { id: 'java', code: `// Java: 10` }] },
    hints: ['mas3(2) primero.'], good: 'Compusiste dos funciones.', confuse: 'mas3(2)=5, doble(5)=10.', steps: ['5 → 10.'],
    remember: 'El resultado de una función puede ser argumento de otra.'
  },
  {
    type: 'output', concept: 'Función que cuenta',
    code:
`function contarPares(n) {
    let c = 0;
    for (let i = 1; i <= n; i++) {
        if (i % 2 === 0) c++;
    }
    return c;
}
console.log(contarPares(6));`,
    question: '¿Qué imprime?',
    accept: ['3'], answer: '3',
    compare: { note: 'Igual que en C y Java.', langs: [{ id: 'c', code: `// C: 3` }, { id: 'java', code: `// Java: 3` }] },
    hints: ['2,4,6.'], good: 'Encapsulaste un conteo.', confuse: '3.', steps: ['Pares: 2,4,6.'],
    remember: 'Encapsular lógica en funciones la vuelve reutilizable.'
  },
  {
    type: 'code', concept: 'Escribir una función',
    code: '// (sin código previo)',
    question: 'Escribe en JavaScript una función que reciba un número y devuelva su triple.',
    accept: [], answer:
`function triple(x) {
    return x * 3;
}`,
    selfCheck: true,
    compare: { note: 'Con function (sin tipos). En C/Java declararías int.', langs: [{ id: 'c', code: `int triple(int x){ return x*3; }   // C` }, { id: 'java', code: `static int triple(int x){ return x*3; }   // Java` }] },
    hints: ['function triple(x) { return x * 3; }'], good: 'Definiste parámetro y return.', confuse: 'En JS no se declara el tipo.', steps: ['function triple(x){ return x*3; }'],
    remember: 'En JS: function nombre(parámetros) { return resultado; }'
  },
  {
    type: 'output', concept: 'Mini reto de juego (función de ataque)',
    code:
`function ataque(fuerza, arma) {
    return fuerza + arma * 2;
}
console.log(ataque(5, 3));`,
    question: '¿Cuánto daño hace el ataque?',
    accept: ['11'], answer: '11',
    compare: { note: 'Misma fórmula que en C y Java.', langs: [{ id: 'c', code: `// C: 5 + 3·2 = 11` }, { id: 'java', code: `// Java: 11` }] },
    hints: ['fuerza + arma·2.'], good: 'Modelaste el daño con una función.', confuse: '5+6 = 11.', steps: ['5 + 6 = 11.'],
    remember: 'Una función de ataque centraliza la fórmula de daño.'
  },
];
