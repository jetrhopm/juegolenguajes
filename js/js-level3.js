/* =========================================================================
   LA MAZMORRA DEL CÓDIGO · JavaScript · NIVEL 3 — Ciclos básicos
   for/while/do-while son iguales a C y Java. Exclusivo de JS: for...of,
   que recorre directamente los valores de un arreglo.
   Nota: console.log imprime cada valor en su propia línea.
   ========================================================================= */
CONTENT.js[3] = [
  {
    type: 'output', concept: 'for básico (contador)',
    code:
`for (let i = 0; i < 3; i++) {
    console.log(i);
}`,
    question: '¿Qué números imprime, en orden?',
    accept: ['012', '0 1 2'], answer: '012',
    compare: { note: 'El for es igual en C, Java y JS; cambia console.log.',
      langs: [{ id: 'c', code: `for (int i=0;i<3;i++) printf("%d", i);   // C` }, { id: 'java', code: `for (int i=0;i<3;i++) System.out.print(i);   // Java` }] },
    explica: 'console.log imprime cada valor en una línea distinta: primero 0, luego 1, luego 2. La secuencia es 0, 1, 2.',
    hints: ['i va 0, 1, 2.'], good: 'Seguiste el contador.', confuse: '0, 1, 2.', steps: ['i=0,1,2.'],
    remember: 'for (inicio; condición; paso): igual en los tres lenguajes.'
  },
  {
    type: 'output', concept: 'for con acumulador',
    code:
`let suma = 0;
for (let i = 1; i <= 3; i++) {
    suma += i;
}
console.log(suma);`,
    question: '¿Qué imprime?',
    accept: ['6'], answer: '6',
    compare: { note: 'El acumulador funciona igual que en C y Java.',
      langs: [{ id: 'c', code: `// C: 1+2+3 = 6` }, { id: 'java', code: `// Java: 6` }] },
    hints: ['1+2+3.'], good: 'Usaste un acumulador.', confuse: '6.', steps: ['suma = 1,3,6.'],
    remember: 'Un acumulador suma valores a lo largo del ciclo.'
  },
  {
    type: 'output', concept: 'while (contar repeticiones)',
    code:
`let i = 0;
while (i < 4) {
    console.log("*");
    i++;
}`,
    question: '¿Cuántos asteriscos imprime?',
    accept: ['4'], answer: '4',
    compare: { note: 'while idéntico a C y Java.',
      langs: [{ id: 'c', code: `// C: 4` }, { id: 'java', code: `// Java: 4` }] },
    hints: ['i toma 0,1,2,3.'], good: 'Contaste las vueltas.', confuse: '4.', steps: ['4 vueltas.'],
    remember: 'El while repite mientras su condición sea verdadera.'
  },
  {
    type: 'value', concept: 'while que decrementa',
    code:
`let n = 5;
while (n > 0) {
    n--;
}`,
    question: '¿Cuánto vale n al final?',
    accept: ['0'], answer: '0',
    compare: { note: 'Igual que en C y Java.',
      langs: [{ id: 'c', code: `// C: n = 0` }, { id: 'java', code: `// Java: 0` }] },
    hints: ['Baja hasta 0.'], good: 'Hasta dónde baja.', confuse: '0.', steps: ['n → 0.'],
    remember: 'La condición de salida define el valor final.'
  },
  {
    type: 'output', concept: 'do while (corre al menos una vez)',
    code:
`let i = 10;
do {
    console.log("hola");
} while (i < 5);`,
    question: '¿Qué imprime?',
    accept: ['hola'], answer: 'hola',
    compare: { note: 'do-while idéntico: el cuerpo corre antes de revisar.',
      langs: [{ id: 'c', code: `// C: "hola"` }, { id: 'java', code: `// Java: "hola"` }] },
    hints: ['Revisa al final.'], good: 'do-while corre al menos una vez.', confuse: '"hola".', steps: ['Imprime, luego i<5 falso.'],
    remember: 'do-while ejecuta el cuerpo mínimo una vez.'
  },
  {
    type: 'output', concept: 'for con paso de 2',
    code:
`for (let i = 0; i < 6; i += 2) {
    console.log(i);
}`,
    question: '¿Qué números imprime, en orden?',
    accept: ['0 2 4', '024'], answer: '0 2 4',
    compare: { note: 'El paso i += 2 es igual en los tres.',
      langs: [{ id: 'c', code: `// C: 0 2 4` }, { id: 'java', code: `// Java: 0 2 4` }] },
    hints: ['0, 2, 4 (para en 6).'], good: 'Paso distinto de 1.', confuse: '0, 2, 4.', steps: ['i=0,2,4.'],
    remember: 'El paso del for puede ser i += 2.'
  },
  {
    type: 'value', concept: 'Contar iteraciones',
    code:
`let total = 0;
for (let i = 1; i <= 10; i++) {
    total++;
}`,
    question: '¿Cuánto vale total?',
    accept: ['10'], answer: '10',
    compare: { note: 'Mismo conteo que en C y Java.',
      langs: [{ id: 'c', code: `// C: 10` }, { id: 'java', code: `// Java: 10` }] },
    hints: ['De 1 a 10.'], good: 'Contaste las vueltas.', confuse: '10.', steps: ['10 vueltas.'],
    remember: 'for (i=1; i<=n; i++) da n vueltas.'
  },
  {
    type: 'output', concept: 'while con acumulador',
    code:
`let s = 0, i = 1;
while (i <= 5) {
    s += i;
    i++;
}
console.log(s);`,
    question: '¿Qué imprime?',
    accept: ['15'], answer: '15',
    compare: { note: 'Igual que en C y Java.',
      langs: [{ id: 'c', code: `// C: 15` }, { id: 'java', code: `// Java: 15` }] },
    hints: ['1+2+3+4+5.'], good: 'Acumulaste en un while.', confuse: '15.', steps: ['suma 1..5 = 15.'],
    remember: 'La suma 1..n acumula en cada vuelta.'
  },
  {
    type: 'value', concept: 'Acumulador por producto (factorial)',
    code:
`let p = 1;
for (let i = 1; i <= 4; i++) {
    p *= i;
}`,
    question: '¿Cuánto vale p al final?',
    accept: ['24'], answer: '24',
    compare: { note: 'Igual que en C y Java: el producto inicia en 1.',
      langs: [{ id: 'c', code: `// C: 24` }, { id: 'java', code: `// Java: 24` }] },
    hints: ['1·2·3·4.'], good: 'Acumulador multiplicativo.', confuse: '24.', steps: ['p = 1,2,6,24.'],
    remember: 'El producto inicia en 1.'
  },
  {
    type: 'output', concept: 'Cuenta regresiva',
    code:
`for (let i = 3; i >= 1; i--) {
    console.log(i);
}`,
    question: '¿Qué números imprime, en orden?',
    accept: ['321', '3 2 1'], answer: '321',
    compare: { note: 'for descendente, igual que en C y Java.',
      langs: [{ id: 'c', code: `// C: 3 2 1` }, { id: 'java', code: `// Java: 3 2 1` }] },
    hints: ['3, 2, 1.'], good: 'for descendente.', confuse: '3, 2, 1.', steps: ['i=3,2,1.'],
    remember: 'Un for puede contar hacia atrás con i--.'
  },
  {
    type: 'output', concept: 'Contar pares en un rango',
    code:
`let c = 0;
for (let i = 1; i <= 10; i++) {
    if (i % 2 === 0) c++;
}
console.log(c);`,
    question: '¿Qué imprime?',
    accept: ['5'], answer: '5',
    compare: { note: 'for + if igual que en C y Java (en JS con ===).',
      langs: [{ id: 'c', code: `// C: 5` }, { id: 'java', code: `// Java: 5` }] },
    hints: ['2,4,6,8,10.'], good: 'Combinaste ciclo y condición.', confuse: '5.', steps: ['5 pares.'],
    remember: 'if dentro de un for cuenta los que cumplen.'
  },
  {
    type: 'output', concept: 'Sumar solo los pares',
    code:
`let s = 0;
for (let i = 1; i <= 6; i++) {
    if (i % 2 === 0) s += i;
}
console.log(s);`,
    question: '¿Qué imprime?',
    accept: ['12'], answer: '12',
    compare: { note: 'Igual que en C y Java.',
      langs: [{ id: 'c', code: `// C: 2+4+6 = 12` }, { id: 'java', code: `// Java: 12` }] },
    hints: ['2+4+6.'], good: 'Acumulaste de forma condicional.', confuse: '12.', steps: ['2+4+6 = 12.'],
    remember: 'Acumulador + condición = sumar solo lo que cumple.'
  },
  {
    type: 'output', concept: 'for...of (recorrer un arreglo, exclusivo de JS)',
    code:
`let suma = 0;
for (let n of [10, 20, 30]) {
    suma += n;
}
console.log(suma);`,
    question: '¿Qué imprime?',
    accept: ['60'], answer: '60',
    compare: { note: 'Exclusivo de JS: for...of recorre directamente los VALORES de un arreglo, sin índice. En C y Java usarías un for con índice (i) y a[i].' },
    explica: 'for...of toma uno por uno los valores del arreglo (10, luego 20, luego 30) sin necesidad de un índice. Los vamos sumando: 10+20+30 = 60.',
    hints: ['n toma 10, 20, 30.'], good: 'Usaste for...of, exclusivo de JS.', confuse: '10+20+30 = 60.', steps: ['n=10,20,30.', 'suma = 60.'],
    remember: 'for (let x of arreglo) recorre los valores directamente (solo en JS).'
  },
  {
    type: 'fill', concept: 'Completar la condición del for',
    code:
`for (let i = 1; i ___ 5; i++) {   // imprimir 1..5
    console.log(i);
}`,
    question: 'Escribe el operador que va en el espacio.',
    accept: ['<=', '=<'], answer: '<=',
    compare: { note: 'Mismo operador que en C y Java.',
      langs: [{ id: 'c', code: `for (i=1;i<=5;i++) ...   // C` }, { id: 'java', code: `for (i=1;i<=5;i++) ...   // Java` }] },
    hints: ['Incluir el 5.'], good: 'Incluiste el último valor.', confuse: '<=.', steps: ['i <= 5.'],
    remember: 'i <= n incluye n.'
  },
  {
    type: 'mc', concept: 'Detectar el ciclo infinito',
    code:
`let i = 0;
while (i < 5) {
    console.log("x");
    // falta algo
}`,
    question: '¿Por qué nunca termina?',
    options: ['i nunca cambia: siempre vale 0, así que i < 5 es eternamente verdadero.', 'console.log es lento.', 'Falta declarar i.', 'while no admite console.log.'],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Mismo bug que en C y Java: falta i++.',
      langs: [{ id: 'c', code: `// C: igual, infinito` }, { id: 'java', code: `// Java: igual` }] },
    hints: ['¿Quién modifica a i?'], good: 'Identificaste el ciclo infinito.', confuse: 'Falta i++.', steps: ['i no cambia → infinito.'],
    remember: 'Todo while necesita acercar su condición a falso.'
  },
  {
    type: 'output', concept: 'Ciclos anidados (contar)',
    code:
`let c = 0;
for (let i = 1; i <= 2; i++) {
    for (let j = 1; j <= 3; j++) {
        c++;
    }
}
console.log(c);`,
    question: '¿Qué imprime?',
    accept: ['6'], answer: '6',
    compare: { note: 'Ciclos anidados igual que en C y Java.',
      langs: [{ id: 'c', code: `// C: 2×3 = 6` }, { id: 'java', code: `// Java: 6` }] },
    hints: ['2 × 3.'], good: 'Multiplicaste las vueltas.', confuse: '6.', steps: ['2·3 = 6.'],
    remember: 'En ciclos anidados, las vueltas se multiplican.'
  },
  {
    type: 'output', concept: 'Suma de cuadrados',
    code:
`let s = 0;
for (let i = 1; i <= 5; i++) {
    s += i * i;
}
console.log(s);`,
    question: '¿Qué imprime?',
    accept: ['55'], answer: '55',
    compare: { note: 'Igual que en C y Java.',
      langs: [{ id: 'c', code: `// C: 55` }, { id: 'java', code: `// Java: 55` }] },
    hints: ['1+4+9+16+25.'], good: 'Acumulaste cuadrados.', confuse: '55.', steps: ['s = 1,5,14,30,55.'],
    remember: 'El acumulador puede sumar i*i.'
  },
  {
    type: 'output', concept: 'do while que acumula',
    code:
`let n = 1, f = 1;
do {
    f *= n;
    n++;
} while (n <= 5);
console.log(f);`,
    question: '¿Qué imprime?',
    accept: ['120'], answer: '120',
    compare: { note: 'Igual que en C y Java: 5! con do-while.',
      langs: [{ id: 'c', code: `// C: 120` }, { id: 'java', code: `// Java: 120` }] },
    hints: ['1·2·3·4·5.'], good: 'Acumulaste en do-while.', confuse: '120.', steps: ['5! = 120.'],
    remember: '5! = 120.'
  },
  {
    type: 'code', concept: 'Escribir un ciclo',
    code: '// (sin código previo)',
    question: 'Escribe en JavaScript: un for que imprima los números del 1 al 5.',
    accept: [], answer:
`for (let i = 1; i <= 5; i++) {
    console.log(i);
}`,
    selfCheck: true,
    compare: { note: 'Mismo for que en C/Java; con let y console.log.',
      langs: [{ id: 'c', code: `for (int i=1;i<=5;i++) printf("%d", i);   // C` }, { id: 'java', code: `for (int i=1;i<=5;i++) System.out.print(i);   // Java` }] },
    hints: ['let i = 1; i <= 5; i++.'], good: 'Armaste las tres partes del for.', confuse: 'Usa i <= 5.', steps: ['for (let i=1; i<=5; i++).'],
    remember: 'for (inicio; condición; paso) { cuerpo }.'
  },
  {
    type: 'output', concept: 'Mini reto de juego (puntos por ronda)',
    code:
`let score = 0;
for (let ronda = 1; ronda <= 3; ronda++) {
    score += ronda * 10;
}
console.log(score);`,
    question: '¿Cuántos puntos tiene al final?',
    accept: ['60'], answer: '60',
    compare: { note: 'Mismo mini-juego que en C y Java.',
      langs: [{ id: 'c', code: `// C: 10+20+30 = 60` }, { id: 'java', code: `// Java: 60` }] },
    hints: ['10+20+30.'], good: 'Acumulaste puntaje por rondas.', confuse: '60.', steps: ['+10,+20,+30 = 60.'],
    remember: 'Un ciclo acumula puntaje a lo largo de turnos.'
  },
];
