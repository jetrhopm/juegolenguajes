/* =========================================================================
   LA MAZMORRA DEL CÓDIGO · JavaScript · NIVEL 10 — Retos integradores
   Combina todo. Donde C/Java harían división entera, en JS se usa Math.floor.
   ========================================================================= */
CONTENT.js[10] = [
  {
    type: 'output', concept: 'Mini calculadora',
    code:
`let a = 6, b = 3;
console.log(a * b - a / b);`,
    question: '¿Qué imprime?',
    accept: ['16'], answer: '16',
    compare: { note: 'Aquí 6/3 = 2 es exacto, así que da igual en los tres.', langs: [{ id: 'c', code: `// C: 16` }, { id: 'java', code: `// Java: 16` }] },
    hints: ['18 - 2.'], good: 'Prioridad de operadores.', confuse: '16.', steps: ['18 - 2 = 16.'],
    remember: '* y / van antes que + y -.'
  },
  {
    type: 'output', concept: 'Array + condición',
    code:
`let a = [4, 7, 2, 9];
let s = 0;
for (let i = 0; i < a.length; i++) {
    if (a[i] > 3) s += a[i];
}
console.log(s);`,
    question: '¿Qué imprime?',
    accept: ['20'], answer: '20',
    compare: { note: 'Igual que en C y Java.', langs: [{ id: 'c', code: `// C: 20` }, { id: 'java', code: `// Java: 20` }] },
    hints: ['4+7+9.'], good: 'Recorriste y filtraste.', confuse: '20.', steps: ['Suma 20.'],
    remember: 'Recorrer + condición + acumular.'
  },
  {
    type: 'output', concept: 'Función con ciclo y condición',
    code:
`function sumaPares(n) {
    let s = 0;
    for (let i = 1; i <= n; i++) {
        if (i % 2 === 0) s += i;
    }
    return s;
}
console.log(sumaPares(6));`,
    question: '¿Qué imprime?',
    accept: ['12'], answer: '12',
    compare: { note: 'Igual que en C y Java.', langs: [{ id: 'c', code: `// C: 12` }, { id: 'java', code: `// Java: 12` }] },
    hints: ['2+4+6.'], good: 'Encapsulaste el algoritmo.', confuse: '12.', steps: ['Pares hasta 6.'],
    remember: 'Una función puede contener todo un algoritmo.'
  },
  {
    type: 'output', concept: 'Validador con dos condiciones',
    code:
`let edad = 16, dinero = 100;
if (edad >= 18 && dinero >= 50) console.log("entra");
else console.log("no");`,
    question: '¿Qué imprime?',
    accept: ['no'], answer: 'no',
    compare: { note: 'Igual que en C y Java.', langs: [{ id: 'c', code: `// C: "no"` }, { id: 'java', code: `// Java: "no"` }] },
    hints: ['¿16 >= 18?'], good: 'Evaluaste un && completo.', confuse: 'Falla la 1ª → "no".', steps: ['edad falla → "no".'],
    remember: 'Con &&, si una falla, todo es falso.'
  },
  {
    type: 'value', concept: 'Acumular puntos (cuadrados)',
    code:
`let p = 0;
for (let i = 1; i <= 3; i++) {
    p += i * i;
}`,
    question: '¿Cuánto vale p?',
    accept: ['14'], answer: '14',
    compare: { note: 'Igual que en C y Java.', langs: [{ id: 'c', code: `// C: 14` }, { id: 'java', code: `// Java: 14` }] },
    hints: ['1+4+9.'], good: 'Acumulaste cuadrados.', confuse: '14.', steps: ['1+4+9 = 14.'],
    remember: 'El acumulador suma cualquier fórmula.'
  },
  {
    type: 'output', concept: 'Máximo del inventario',
    code:
`let inv = [3, 8, 5, 8, 2];
let max = inv[0];
for (let i = 1; i < inv.length; i++) {
    if (inv[i] > max) max = inv[i];
}
console.log(max);`,
    question: '¿Qué imprime?',
    accept: ['8'], answer: '8',
    compare: { note: 'Patrón del máximo, igual que en C y Java.', langs: [{ id: 'c', code: `// C: 8` }, { id: 'java', code: `// Java: 8` }] },
    hints: ['Hay dos 8.'], good: 'Patrón del máximo.', confuse: '8.', steps: ['max → 8.'],
    remember: 'El máximo funciona con repetidos.'
  },
  {
    type: 'output', concept: 'Turnos hasta agotar (while)',
    code:
`let v = 30, t = 0;
while (v > 0) {
    v -= 7;
    t++;
}
console.log(t);`,
    question: '¿Cuántos turnos (t)?',
    accept: ['5'], answer: '5',
    compare: { note: 'Igual que en C y Java.', langs: [{ id: 'c', code: `// C: 5` }, { id: 'java', code: `// Java: 5` }] },
    hints: ['30,23,16,9,2,-5.'], good: 'Contaste pasos hasta agotar.', confuse: '5 vueltas.', steps: ['t = 5.'],
    remember: 'El while puede sobrepasar el límite en la última vuelta.'
  },
  {
    type: 'output', concept: 'Validador con función (fuera de rango)',
    code:
`function valida(n) {
    if (n >= 0 && n <= 100) return 1;
    return 0;
}
console.log(valida(150));`,
    question: '¿Qué imprime?',
    accept: ['0'], answer: '0',
    compare: { note: 'Igual que en C y Java.', langs: [{ id: 'c', code: `// C: 0` }, { id: 'java', code: `// Java: 0` }] },
    hints: ['¿150 entre 0 y 100?'], good: 'Validación de rango.', confuse: '150>100 → 0.', steps: ['Falla → 0.'],
    remember: 'Validar rango: n >= min && n <= max.'
  },
  {
    type: 'output', concept: 'Calculadora con Math.floor y %',
    code:
`let total = 23;
let billetes = Math.floor(total / 10);
let sueltos = total % 10;
console.log(billetes + " " + sueltos);`,
    question: '¿Qué imprime?',
    accept: ['2 3', '23'], answer: '2 3',
    compare: { note: 'En C/Java, total/10 con enteros ya da 2. En JS se usa Math.floor para la parte entera; el % funciona igual.',
      langs: [{ id: 'c', code: `total/10, total%10   // C: 2 y 3` }, { id: 'java', code: `// Java: 2 y 3` }] },
    explica: 'Math.floor(23/10) recorta 2.3 a 2 (los billetes completos), y 23 % 10 da 3 (lo que sobra). El resultado es "2 3".',
    hints: ['Math.floor(23/10) y 23%10.'], good: 'Usaste Math.floor + %.', confuse: '2 y 3.', steps: ['floor(2.3)=2, 23%10=3.'],
    remember: 'En JS: Math.floor(a/b) para el cociente entero; a%b para el resto.'
  },
  {
    type: 'output', concept: 'Contar múltiplos en un array',
    code:
`let a = [5, 10, 15, 20];
let c = 0;
for (let i = 0; i < a.length; i++) {
    if (a[i] % 10 === 0) c++;
}
console.log(c);`,
    question: '¿Qué imprime?',
    accept: ['2'], answer: '2',
    compare: { note: 'Igual que en C y Java.', langs: [{ id: 'c', code: `// C: 2` }, { id: 'java', code: `// Java: 2` }] },
    hints: ['10 y 20.'], good: 'Conteo por divisibilidad.', confuse: '2.', steps: ['10,20.'],
    remember: 'x % k === 0 indica múltiplo de k.'
  },
  {
    type: 'output', concept: 'Producto de un array',
    code:
`let a = [2, 4, 6];
let p = 1;
for (let i = 0; i < a.length; i++) {
    p *= a[i];
}
console.log(p);`,
    question: '¿Qué imprime?',
    accept: ['48'], answer: '48',
    compare: { note: 'Igual que en C y Java.', langs: [{ id: 'c', code: `// C: 48` }, { id: 'java', code: `// Java: 48` }] },
    hints: ['2·4·6.'], good: 'Acumulador de producto.', confuse: '48.', steps: ['2·4·6 = 48.'],
    remember: 'Producto: el acumulador inicia en 1.'
  },
  {
    type: 'output', concept: 'Mini combate (función + while)',
    code:
`function dano(f) { return f * 2; }
let vidaE = 20, turnos = 0;
while (vidaE > 0) {
    vidaE -= dano(3);
    turnos++;
}
console.log(turnos);`,
    question: '¿Cuántos turnos tarda en caer el enemigo?',
    accept: ['4'], answer: '4',
    compare: { note: 'Igual que en C y Java.', langs: [{ id: 'c', code: `// C: 4` }, { id: 'java', code: `// Java: 4` }] },
    hints: ['Daño 6 por turno.'], good: 'Función + ciclo + condición.', confuse: '20→14→8→2→-4 → 4.', steps: ['4 turnos.'],
    remember: 'Función de daño + while modela un combate.'
  },
  {
    type: 'output', concept: 'Calculadora con switch',
    code:
`let a = 8, b = 2, r;
let op = "/";
switch (op) {
    case "+": r = a + b; break;
    case "-": r = a - b; break;
    case "*": r = a * b; break;
    default: r = a / b;
}
console.log(r);`,
    question: '¿Qué imprime?',
    accept: ['4'], answer: '4',
    compare: { note: 'En JS el switch puede usar texto ("/"); aquí 8/2 = 4 es exacto.', langs: [{ id: 'c', code: `// C: con char '/' → 4` }, { id: 'java', code: `// Java: 4` }] },
    hints: ['op es la división.'], good: 'Cadena de decisiones por operador.', confuse: '8/2 = 4.', steps: ['default: 8/2 = 4.'],
    remember: 'switch elige la operación según el caso.'
  },
  {
    type: 'output', concept: 'Contar válidos en rango',
    code:
`let a = [50, 150, 80, 200];
let c = 0;
for (let i = 0; i < a.length; i++) {
    if (a[i] <= 100) c++;
}
console.log(c);`,
    question: '¿Qué imprime?',
    accept: ['2'], answer: '2',
    compare: { note: 'Igual que en C y Java.', langs: [{ id: 'c', code: `// C: 2` }, { id: 'java', code: `// Java: 2` }] },
    hints: ['50 y 80.'], good: 'Filtro por umbral.', confuse: '2.', steps: ['50,80.'],
    remember: 'Recorrer + umbral = contar válidos.'
  },
  {
    type: 'fill', concept: 'Completar: calcular el promedio',
    code:
`let s = 60;   // suma de 3 números
let n = 3;
console.log(s ___ n);   // promedio`,
    question: 'Escribe el operador que va en el espacio.',
    accept: ['/'], answer: '/',
    compare: { note: 'Aquí 60/3 = 20 es exacto. Igual que en C y Java.', langs: [{ id: 'c', code: `// C: s/n` }, { id: 'java', code: `// Java: s/n` }] },
    hints: ['Suma / cantidad.'], good: 'Recordaste el promedio.', confuse: '60/3 = 20.', steps: ['s / n.'],
    remember: 'Promedio = suma / cantidad.'
  },
  {
    type: 'output', concept: 'Mini sistema (puntos y vidas)',
    code:
`let score = 0, vidas = 3;
let monedas = [5, 10, 0, 15];
for (let i = 0; i < monedas.length; i++) {
    score += monedas[i];
    if (monedas[i] === 0) vidas--;
}
console.log(score + " " + vidas);`,
    question: '¿Qué imprime? (score y vidas)',
    accept: ['30 2', '302'], answer: '30 2',
    compare: { note: 'Igual que en C y Java.', langs: [{ id: 'c', code: `// C: "30 2"` }, { id: 'java', code: `// Java: "30 2"` }] },
    hints: ['Suma monedas; un 0 quita vida.'], good: 'Dos estados a la vez.', confuse: 'score 30, vidas 2.', steps: ['"30 2".'],
    remember: 'Un ciclo puede actualizar varios estados.'
  },
  {
    type: 'output', concept: 'Máximo y luego transformar',
    code:
`let a = [4, 1, 7, 3];
let max = a[0];
for (let i = 1; i < a.length; i++) {
    if (a[i] > max) max = a[i];
}
let doble = max * 2;
console.log(doble);`,
    question: '¿Qué imprime?',
    accept: ['14'], answer: '14',
    compare: { note: 'Igual que en C y Java.', langs: [{ id: 'c', code: `// C: 14` }, { id: 'java', code: `// Java: 14` }] },
    hints: ['Máximo · 2.'], good: 'Algoritmo y cálculo encadenados.', confuse: 'max=7, ·2 = 14.', steps: ['7·2 = 14.'],
    remember: 'Calcular algo y luego transformarlo.'
  },
  {
    type: 'output', concept: 'Mini juego de turnos (¿quién gana?)',
    code:
`let vJ = 30, vE = 25, dJ = 10, dE = 8, ganador = 0;
while (true) {
    vE -= dJ;
    if (vE <= 0) { ganador = 1; break; }
    vJ -= dE;
    if (vJ <= 0) { ganador = 2; break; }
}
console.log(ganador);`,
    question: '¿Quién gana? (1 jugador / 2 enemigo)',
    accept: ['1'], answer: '1',
    compare: { note: 'Igual que en C y Java.', langs: [{ id: 'c', code: `// C: 1` }, { id: 'java', code: `// Java: 1` }] },
    hints: ['El jugador ataca primero.'], good: 'Combate por turnos.', confuse: 'vE: 15,5,-5 → gana 1.', steps: ['Gana el jugador (1).'],
    remember: 'while(true) + break: el orden de ataque importa.'
  },
  {
    type: 'code', concept: 'Mini validador',
    code: '// (sin código previo)',
    question: 'Escribe en JavaScript una función esValido(n) que devuelva 1 si n está entre 1 y 10 (inclusive), 0 si no.',
    accept: [], answer:
`function esValido(n) {
    if (n >= 1 && n <= 10) return 1;
    return 0;
}`,
    selfCheck: true,
    compare: { note: 'Con function (sin tipos).', langs: [{ id: 'c', code: `int esValido(int n){...}   // C` }, { id: 'java', code: `static int esValido(int n){...}   // Java` }] },
    hints: ['&& con los dos bordes.'], good: 'Validación de rango completa.', confuse: 'Incluye bordes con >= y <=.', steps: ['if (n>=1 && n<=10) return 1;'],
    remember: 'Validar rango inclusivo: n >= min && n <= max.'
  },
  {
    type: 'output', concept: 'Reto final integrador (oleada)',
    code:
`let vida = 100;
let enemigos = [20, 15, 30, 10, 25];
let oro = 0, i;
for (i = 0; i < enemigos.length; i++) {
    vida -= enemigos[i];
    oro += 10;
    if (vida <= 0) break;
}
console.log(oro + " " + i);`,
    question: '¿Qué imprime? (oro e i)',
    accept: ['50 4', '504'], answer: '50 4',
    compare: { note: 'Igual que en C y Java.', langs: [{ id: 'c', code: `// C: "50 4"` }, { id: 'java', code: `// Java: "50 4"` }] },
    hints: ['Resta enemigos, +10 oro/ronda, rompe si vida<=0.'], good: '¡Integraste arreglo, acumuladores, condición y break!',
    confuse: 'vida: 80,65,35,25,0 → en i=4 cae. oro 50.', steps: ['"50 4".'],
    remember: 'Un reto real combina recorrido, acumuladores y salida.'
  },
];
