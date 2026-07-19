/* =========================================================================
   LA MAZMORRA DEL CÓDIGO · JavaScript · NIVEL 7 — Combinaciones básicas
   if+for, for+arrays, funciones+if/ciclos, acumuladores con condiciones.
   ========================================================================= */
CONTENT.js[7] = [
  {
    type: 'output', concept: 'for + if (sumar pares)',
    code:
`let s = 0;
for (let i = 1; i <= 8; i++) {
    if (i % 2 === 0) s += i;
}
console.log(s);`,
    question: '¿Qué imprime?',
    accept: ['20'], answer: '20',
    compare: { note: 'for + if + acumulador, igual que en C y Java.', langs: [{ id: 'c', code: `// C: 2+4+6+8 = 20` }, { id: 'java', code: `// Java: 20` }] },
    hints: ['2+4+6+8.'], good: 'Ciclo + condición + acumulador.', confuse: '20.', steps: ['Pares 2,4,6,8 → 20.'],
    remember: 'for + if + acumulador = sumar solo lo que cumple.'
  },
  {
    type: 'output', concept: 'for + if (contar mayores)',
    code:
`let c = 0;
for (let i = 1; i <= 10; i++) {
    if (i > 5) c++;
}
console.log(c);`,
    question: '¿Qué imprime?',
    accept: ['5'], answer: '5',
    compare: { note: 'Igual que en C y Java.', langs: [{ id: 'c', code: `// C: 5` }, { id: 'java', code: `// Java: 5` }] },
    hints: ['6..10.'], good: 'Contaste según una condición.', confuse: '5.', steps: ['Mayores a 5: 5.'],
    remember: 'Un contador en un for cuenta cuántas veces se cumple algo.'
  },
  {
    type: 'output', concept: 'for + array (sumar positivos)',
    code:
`let a = [3, -2, 5, -1];
let s = 0;
for (let i = 0; i < a.length; i++) {
    if (a[i] > 0) s += a[i];
}
console.log(s);`,
    question: '¿Qué imprime?',
    accept: ['8'], answer: '8',
    compare: { note: 'Igual que en C y Java.', langs: [{ id: 'c', code: `// C: 3+5 = 8` }, { id: 'java', code: `// Java: 8` }] },
    hints: ['3 + 5.'], good: 'Filtraste un arreglo.', confuse: '8.', steps: ['3,5 → 8.'],
    remember: 'Recorrer + if procesa solo ciertos elementos.'
  },
  {
    type: 'output', concept: 'función + if (validar edad)',
    code:
`function esMayor(edad) {
    if (edad >= 18) return 1;
    return 0;
}
console.log(esMayor(20));`,
    question: '¿Qué imprime?',
    accept: ['1'], answer: '1',
    compare: { note: 'Igual que en C y Java.', langs: [{ id: 'c', code: `// C: 1` }, { id: 'java', code: `// Java: 1` }] },
    hints: ['¿20 >= 18?'], good: 'Encapsulaste una validación.', confuse: '1.', steps: ['20>=18 → 1.'],
    remember: 'Las funciones de validación devuelven 1/0.'
  },
  {
    type: 'value', concept: 'Acumular con condición',
    code:
`let s = 0;
for (let i = 1; i <= 5; i++) {
    if (i !== 3) s += i;
}`,
    question: '¿Cuánto vale s?',
    accept: ['12'], answer: '12',
    compare: { note: 'Igual que en C/Java; en JS "distinto" es !==.', langs: [{ id: 'c', code: `if (i != 3) ...   // C` }, { id: 'java', code: `// Java: i != 3` }] },
    hints: ['Todos menos el 3.'], good: 'Excluiste un valor.', confuse: '1+2+4+5 = 12.', steps: ['Salta el 3.'],
    remember: 'En JS "distinto" se escribe !== (estricto).'
  },
  {
    type: 'output', concept: 'Recorrer hasta el primero que cumple',
    code:
`let a = [2, 4, 7, 8];
for (let i = 0; i < a.length; i++) {
    if (a[i] % 2 !== 0) {
        console.log(a[i]);
        break;
    }
}`,
    question: '¿Qué imprime?',
    accept: ['7'], answer: '7',
    compare: { note: 'Igual que en C y Java.', langs: [{ id: 'c', code: `// C: 7` }, { id: 'java', code: `// Java: 7` }] },
    hints: ['Primer impar.'], good: 'Recorrido + condición + break.', confuse: 'Primer impar: 7.', steps: ['2,4 pares.', '7 → break.'],
    remember: 'for + if + break = encontrar y detenerse en el primero que cumple.'
  },
  {
    type: 'output', concept: 'Total con descuento',
    code:
`let total = 100;
if (total > 50) {
    total -= 10;
}
console.log(total);`,
    question: '¿Qué imprime?',
    accept: ['90'], answer: '90',
    compare: { note: 'Igual que en C y Java.', langs: [{ id: 'c', code: `// C: 90` }, { id: 'java', code: `// Java: 90` }] },
    hints: ['100 - 10.'], good: 'Descuento condicional.', confuse: '90.', steps: ['100-10 = 90.'],
    remember: 'Un if aplica reglas solo cuando se cumplen.'
  },
  {
    type: 'output', concept: 'while + Math.floor (división entera)',
    code:
`let n = 20, pasos = 0;
while (n > 1) {
    n = Math.floor(n / 2);
    pasos++;
}
console.log(pasos);`,
    question: '¿Qué imprime?',
    accept: ['4'], answer: '4',
    compare: { note: 'En C/Java, n /= 2 con enteros ya hace la división entera. En JS la división da decimales, así que se usa Math.floor para imitarla.',
      langs: [{ id: 'c', code: `n /= 2;   // C: ya es entera` }, { id: 'java', code: `n /= 2;   // Java: ya es entera` }] },
    explica: 'En JS, 5/2 daría 2.5; con Math.floor lo dejamos en 2. Así n baja 20→10→5→2→1 en 4 pasos, igual que la división entera de C/Java.',
    hints: ['20,10,5,2,1.'], good: 'Usaste Math.floor para división entera.', confuse: '4 divisiones.', steps: ['20→10→5→2→1 → 4.'],
    remember: 'En JS, para división entera dentro de un ciclo usa Math.floor.'
  },
  {
    type: 'output', concept: 'función + ciclo (factorial)',
    code:
`function factorial(n) {
    let f = 1;
    for (let i = 1; i <= n; i++) f *= i;
    return f;
}
console.log(factorial(3));`,
    question: '¿Qué imprime?',
    accept: ['6'], answer: '6',
    compare: { note: 'Igual que en C y Java.', langs: [{ id: 'c', code: `// C: 6` }, { id: 'java', code: `// Java: 6` }] },
    hints: ['1·2·3.'], good: 'Acumulador multiplicativo en función.', confuse: '6.', steps: ['1·2·3 = 6.'],
    remember: 'Un ciclo en una función reutiliza cálculos como el factorial.'
  },
  {
    type: 'output', concept: 'Contar elementos que cumplen',
    code:
`let a = [10, 3, 8, 1, 6];
let c = 0;
for (let i = 0; i < a.length; i++) {
    if (a[i] >= 5) c++;
}
console.log(c);`,
    question: '¿Qué imprime?',
    accept: ['3'], answer: '3',
    compare: { note: 'Igual que en C y Java.', langs: [{ id: 'c', code: `// C: 3` }, { id: 'java', code: `// Java: 3` }] },
    hints: ['10,8,6.'], good: 'Conteo condicional sobre un arreglo.', confuse: '3.', steps: ['10,8,6.'],
    remember: 'Recorrer + comparar + contar.'
  },
  {
    type: 'output', concept: 'Contar aprobados (umbral)',
    code:
`let notas = [70, 40, 90, 60];
let aprobados = 0;
for (let i = 0; i < notas.length; i++) {
    if (notas[i] >= 60) aprobados++;
}
console.log(aprobados);`,
    question: '¿Qué imprime?',
    accept: ['3'], answer: '3',
    compare: { note: 'Igual que en C y Java.', langs: [{ id: 'c', code: `// C: 3` }, { id: 'java', code: `// Java: 3` }] },
    hints: ['70,90,60.'], good: 'Regla de aprobación.', confuse: '3.', steps: ['70,90,60 aprueban.'],
    remember: 'Un umbral convierte datos en una decisión.'
  },
  {
    type: 'output', concept: 'Acumular con dos condiciones',
    code:
`let s = 0;
for (let i = 1; i <= 10; i++) {
    if (i % 2 === 0 && i > 4) s += i;
}
console.log(s);`,
    question: '¿Qué imprime?',
    accept: ['24'], answer: '24',
    compare: { note: 'Igual que en C y Java.', langs: [{ id: 'c', code: `// C: 6+8+10 = 24` }, { id: 'java', code: `// Java: 24` }] },
    hints: ['6+8+10.'], good: 'Filtraste con dos condiciones.', confuse: '24.', steps: ['Pares >4: 6,8,10.'],
    remember: '&& exige cumplir AMBAS condiciones.'
  },
  {
    type: 'output', concept: 'Función + tarifa por edad',
    code:
`function precio(edad) {
    if (edad < 12) return 5;
    return 10;
}
console.log(precio(8) + precio(30));`,
    question: '¿Qué imprime?',
    accept: ['15'], answer: '15',
    compare: { note: 'Igual que en C y Java.', langs: [{ id: 'c', code: `// C: 5+10 = 15` }, { id: 'java', code: `// Java: 15` }] },
    hints: ['5 + 10.'], good: 'Reutilizaste una función con decisión.', confuse: '15.', steps: ['precio(8)=5, precio(30)=10.'],
    remember: 'Una función con if centraliza reglas (tarifas).'
  },
  {
    type: 'fill', concept: 'Completar: sumar solo positivos',
    code:
`let a = [4, -3, 7];
let s = 0;
for (let i = 0; i < a.length; i++) {
    if (a[i] ___ 0) s += a[i];   // solo positivos
}`,
    question: 'Escribe el operador que va en el espacio.',
    accept: ['>'], answer: '>',
    compare: { note: 'Igual que en C y Java.', langs: [{ id: 'c', code: `if (a[i] > 0) ...   // C` }, { id: 'java', code: `// Java: a[i] > 0` }] },
    hints: ['Positivo = mayor que 0.'], good: 'Definiste "positivo".', confuse: '> 0.', steps: ['Operador >.'],
    remember: '> 0 filtra los positivos.'
  },
  {
    type: 'mc', concept: 'Bug: condición de paridad invertida',
    code:
`// Objetivo: contar PARES del 1 al 6
let c = 0;
for (let i = 1; i <= 6; i++) {
    if (i % 2 === 1) c++;   // <-- bug
}`,
    question: '¿Por qué cuenta mal?',
    options: ['i % 2 === 1 detecta IMPARES, no pares; para pares debe ser i % 2 === 0.', 'El for debería empezar en 0.', 'c debería iniciar en 1.', 'No se puede usar % en un if.'],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Mismo bug que en C y Java.', langs: [{ id: 'c', code: `// C: mismo error` }, { id: 'java', code: `// Java: mismo error` }] },
    hints: ['¿Qué es i%2===1?'], good: 'Detectaste la paridad invertida.', confuse: 'i%2===1 son impares.', steps: ['Para pares: i%2===0.'],
    remember: 'i % 2 === 0 par; i % 2 === 1 impar.'
  },
  {
    type: 'output', concept: 'Máximo de un array',
    code:
`let a = [4, 9, 2, 9, 5];
let max = a[0];
for (let i = 1; i < a.length; i++) {
    if (a[i] > max) max = a[i];
}
console.log(max);`,
    question: '¿Qué imprime?',
    accept: ['9'], answer: '9',
    compare: { note: 'Igual que en C y Java.', langs: [{ id: 'c', code: `// C: 9` }, { id: 'java', code: `// Java: 9` }] },
    hints: ['Hay dos 9.'], good: 'Patrón del máximo con repetidos.', confuse: '9.', steps: ['max → 9.'],
    remember: 'El máximo funciona aunque haya repetidos.'
  },
  {
    type: 'output', concept: 'Descuento por cantidad',
    code:
`let precio = 20, cant = 5;
let total = precio * cant;
if (cant >= 3) {
    total -= total / 10;
}
console.log(total);`,
    question: '¿Qué imprime?',
    accept: ['90'], answer: '90',
    compare: { note: 'Aquí 100/10 = 10 es exacto, así que da igual en los tres.', langs: [{ id: 'c', code: `// C: 90` }, { id: 'java', code: `// Java: 90` }] },
    hints: ['100 menos 10%.'], good: 'Descuento por volumen.', confuse: '100-10 = 90.', steps: ['100/10=10 → 90.'],
    remember: 'Cálculo + condición modela reglas reales.'
  },
  {
    type: 'output', concept: 'Monedas por nivel (par/impar)',
    code:
`let monedas = 0;
for (let nivel = 1; nivel <= 5; nivel++) {
    if (nivel % 2 === 1) monedas += 10;
    else monedas += 20;
}
console.log(monedas);`,
    question: '¿Cuántas monedas junta?',
    accept: ['70'], answer: '70',
    compare: { note: 'Igual que en C y Java.', langs: [{ id: 'c', code: `// C: 30+40 = 70` }, { id: 'java', code: `// Java: 70` }] },
    hints: ['3 impares, 2 pares.'], good: 'Decisión por iteración.', confuse: '30+40 = 70.', steps: ['Impares 30, pares 40.'],
    remember: 'if/else en un ciclo aplica reglas distintas por vuelta.'
  },
  {
    type: 'code', concept: 'Combinar for + if',
    code:
`let a = [1, 2, 3, 4, 5];
let s = 0;
// Suma SOLO los pares de a en s:`,
    question: 'Escribe el for con if que suma solo los pares de a en s.',
    accept: [], answer:
`for (let i = 0; i < a.length; i++) {
    if (a[i] % 2 === 0) s += a[i];
}`,
    selfCheck: true,
    compare: { note: 'Como en C/Java, con a.length y ===.', langs: [{ id: 'c', code: `for (i=0;i<5;i++) if (a[i]%2==0) s+=a[i];   // C` }, { id: 'java', code: `// Java: i < a.length` }] },
    hints: ['for de 0 a length, if de paridad.'], good: 'Recorrido, condición y acumulador.', confuse: 'Suma cuando a[i]%2===0.', steps: ['for + if + s += a[i].'],
    remember: 'Patrón combinado: recorrer + condición + acumular.'
  },
  {
    type: 'output', concept: 'Mini reto de juego (daño total + bono)',
    code:
`let enemigos = [3, 5, 2];
let dano = 0;
for (let i = 0; i < enemigos.length; i++) {
    dano += enemigos[i];
}
if (dano > 8) dano += 5;
console.log(dano);`,
    question: '¿Cuál es el daño final?',
    accept: ['15'], answer: '15',
    compare: { note: 'Mismo reto que en C y Java.', langs: [{ id: 'c', code: `// C: 10 + bono 5 = 15` }, { id: 'java', code: `// Java: 15` }] },
    hints: ['3+5+2, luego +5.'], good: 'Recorrido + acumulador + regla extra.', confuse: '10>8 → +5 → 15.', steps: ['10 + 5 = 15.'],
    remember: 'Acumular y luego un if para bonos: lógica de juego típica.'
  },
];
