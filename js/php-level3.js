/* =========================================================================
   LA MAZMORRA DEL CÓDIGO · PHP · NIVEL 3 — Ciclos (bucles)
   PHP tiene los cuatro: for, while, do-while y foreach. echo NO agrega saltos
   de línea, así que imprimir en un bucle pega los valores: "012".
   Exclusivo de PHP: foreach ($arr as $x) recorre un arreglo sin índice.
   ========================================================================= */
CONTENT.php[3] = [
  {
    type: 'output', concept: 'for que imprime',
    code:
`for ($i = 0; $i < 3; $i++) {
  echo $i;
}`,
    question: '¿Qué imprime?',
    accept: ['012'], answer: '012',
    compare: { note: 'for igual que C/Java/JS. echo no agrega saltos, por eso se pegan: "012".',
      langs: [{ id: 'c', code: `for (int i=0; i<3; i++) printf("%d", i);` }, { id: 'js', code: `for (let i=0; i<3; i++) ...` }] },
    explica: 'El for tiene tres partes: inicio ($i = 0), condición ($i < 3) y paso ($i++). Recorre i = 0, 1, 2 e imprime cada uno pegado: "012".',
    hints: ['i = 0, 1, 2.'], good: 'Recorriste con for.', confuse: '"012".', steps: ['0,1,2 → "012".'],
    remember: 'for ($i=0; $i<n; $i++) { ... } repite n veces.'
  },
  {
    type: 'value', concept: 'for que acumula',
    code:
`$s = 0;
for ($i = 1; $i <= 3; $i++) {
  $s += $i;
}`,
    question: '¿Cuánto vale $s al final?',
    accept: ['6'], answer: '6',
    compare: { note: 'Acumulador en bucle, igual en todos.',
      langs: [{ id: 'c', code: `// C: 6` }, { id: 'python', code: `# Python: 6` }] },
    hints: ['1+2+3.'], good: 'Acumulaste en el bucle.', confuse: '6.', steps: ['1+2+3 = 6.'],
    remember: 'El acumulador suma dentro del bucle.'
  },
  {
    type: 'output', concept: 'while',
    code:
`$i = 0;
while ($i < 3) {
  echo $i;
  $i++;
}`,
    question: '¿Qué imprime?',
    accept: ['012'], answer: '012',
    compare: { note: 'while repite mientras la condición sea verdadera, igual en todos.',
      langs: [{ id: 'js', code: `while (i < 3) {...}` }, { id: 'python', code: `while i < 3:` }] },
    hints: ['Repite mientras i<3.'], good: 'Usaste while.', confuse: '"012".', steps: ['0,1,2 → "012".'],
    remember: 'while ($cond) { ... } repite mientras se cumpla.'
  },
  {
    type: 'output', concept: 'do-while (se ejecuta al menos una vez)',
    code:
`$i = 5;
do {
  echo $i;
} while ($i < 3);`,
    question: '¿Qué imprime?',
    accept: ['5'], answer: '5',
    compare: { note: 'PHP tiene do-while (como C/Java/JS): ejecuta primero y revisa después, así que corre al menos una vez. Python NO lo tiene.',
      langs: [{ id: 'c', code: `do {...} while (i < 3);   // C` }, { id: 'python', code: `# Python no tiene do-while` }] },
    explica: 'El do-while ejecuta el bloque PRIMERO y revisa la condición DESPUÉS. Aunque 5 < 3 es falso, ya imprimió el 5 una vez.',
    hints: ['Ejecuta antes de revisar.'], good: 'Viste que do-while corre una vez sí o sí.', confuse: 'Imprime 5 aunque 5<3 sea falso.', steps: ['echo 5; luego revisa → para.'],
    remember: 'do-while ejecuta al menos una vez (revisa al final).'
  },
  {
    type: 'value', concept: 'Contar con for',
    code:
`$c = 0;
for ($i = 0; $i < 5; $i++) {
  $c++;
}`,
    question: '¿Cuánto vale $c?',
    accept: ['5'], answer: '5',
    compare: { note: '5 vueltas, 5 incrementos.',
      langs: [{ id: 'c', code: `// C: 5` }, { id: 'js', code: `// JS: 5` }] },
    hints: ['i = 0..4.'], good: 'Contaste las vueltas.', confuse: '5.', steps: ['5 vueltas → 5.'],
    remember: 'i < 5 da 5 vueltas (0,1,2,3,4).'
  },
  {
    type: 'value', concept: 'while que acumula',
    code:
`$n = 4;
$s = 0;
while ($n > 0) {
  $s += $n;
  $n--;
}`,
    question: '¿Cuánto vale $s?',
    accept: ['10'], answer: '10',
    compare: { note: 'Bajar un contador en while, igual en todos.',
      langs: [{ id: 'python', code: `# Python: 10` }, { id: 'js', code: `// JS: 10` }] },
    hints: ['4+3+2+1.'], good: 'Acumulaste bajando.', confuse: '10.', steps: ['4+3+2+1 = 10.'],
    remember: 'while con $n-- recorre de n a 1.'
  },
  {
    type: 'output', concept: 'for con paso de 2',
    code:
`for ($i = 0; $i < 6; $i += 2) {
  echo $i;
}`,
    question: '¿Qué imprime?',
    accept: ['024'], answer: '024',
    compare: { note: 'El paso puede ser += 2.',
      langs: [{ id: 'c', code: `for (i=0; i<6; i+=2)` }, { id: 'python', code: `for i in range(0,6,2):` }] },
    hints: ['Salta de 2 en 2.'], good: 'Cambiaste el paso.', confuse: '0,2,4 → "024".', steps: ['0,2,4 → "024".'],
    remember: 'El paso del for puede ser distinto de 1.'
  },
  {
    type: 'value', concept: 'for anidado (cuenta vueltas)',
    code:
`$c = 0;
for ($i = 0; $i < 3; $i++) {
  for ($j = 0; $j < 2; $j++) {
    $c++;
  }
}`,
    question: '¿Cuánto vale $c?',
    accept: ['6'], answer: '6',
    compare: { note: 'Bucle dentro de bucle: 3 × 2 = 6.',
      langs: [{ id: 'c', code: `// C: 6` }, { id: 'js', code: `// JS: 6` }] },
    hints: ['3 × 2.'], good: 'Bucles anidados.', confuse: '6.', steps: ['3·2 = 6.'],
    remember: 'Bucle anidado: vueltas externas × internas.'
  },
  {
    type: 'output', concept: 'foreach sobre un arreglo',
    code:
`$nums = [10, 20, 30];
foreach ($nums as $x) {
  echo $x;
}`,
    question: '¿Qué imprime?',
    accept: ['102030'], answer: '102030',
    compare: { note: 'Exclusivo de PHP: foreach ($arr as $x) recorre el arreglo elemento por elemento, sin índice. Parecido a "for...of" de JS o "for x in" de Python.',
      langs: [{ id: 'js', code: `for (const x of nums) ...   // JS` }, { id: 'python', code: `for x in nums:   # Python` }] },
    explica: 'foreach recorre un arreglo dándote cada elemento en $x, sin manejar índices. Imprime 10, 20, 30 pegados: "102030".',
    hints: ['Recorre cada número.'], good: 'Usaste foreach (lo propio de PHP).', confuse: '"102030".', steps: ['10,20,30 → "102030".'],
    remember: 'En PHP: foreach ($arr as $x) recorre un arreglo sin índice.'
  },
  {
    type: 'output', concept: 'Cuenta regresiva',
    code:
`for ($i = 3; $i >= 1; $i--) {
  echo $i;
}`,
    question: '¿Qué imprime?',
    accept: ['321'], answer: '321',
    compare: { note: 'for descendente con $i--.',
      langs: [{ id: 'c', code: `for (i=3; i>=1; i--)` }, { id: 'python', code: `for i in range(3,0,-1):` }] },
    hints: ['3, 2, 1.'], good: 'Recorriste al revés.', confuse: '"321".', steps: ['3,2,1 → "321".'],
    remember: 'for con $i-- cuenta hacia atrás.'
  },
  {
    type: 'value', concept: 'while con condición compuesta',
    code:
`$v = 30;
$t = 0;
while ($v > 0) {
  $v -= 7;
  $t++;
}`,
    question: '¿Cuánto vale $t?',
    accept: ['5'], answer: '5',
    compare: { note: 'Igual que en todos: 30,23,16,9,2,-5.',
      langs: [{ id: 'c', code: `// C: 5` }, { id: 'js', code: `// JS: 5` }] },
    hints: ['¿Cuántas restas hasta ≤0?'], good: 'Contaste pasos hasta agotar.', confuse: '5 vueltas.', steps: ['30→23→16→9→2→-5 = 5.'],
    remember: 'El while puede pasarse del límite en la última vuelta.'
  },
  {
    type: 'value', concept: 'for que multiplica',
    code:
`$p = 1;
for ($i = 1; $i <= 4; $i++) {
  $p *= $i;
}`,
    question: '¿Cuánto vale $p?',
    accept: ['24'], answer: '24',
    compare: { note: 'Producto acumulado (factorial de 4).',
      langs: [{ id: 'c', code: `// C: 24` }, { id: 'python', code: `# Python: 24` }] },
    hints: ['1·2·3·4.'], good: 'Acumulador de producto.', confuse: '24.', steps: ['1·2·3·4 = 24.'],
    remember: 'El acumulador de producto inicia en 1.'
  },
  {
    type: 'output', concept: 'do-while que sí repite',
    code:
`$i = 0;
do {
  echo $i;
  $i++;
} while ($i < 3);`,
    question: '¿Qué imprime?',
    accept: ['012'], answer: '012',
    compare: { note: 'Aquí la condición sí se cumple varias veces.',
      langs: [{ id: 'c', code: `// C: "012"` }, { id: 'js', code: `// JS: "012"` }] },
    hints: ['0,1,2.'], good: 'do-while normal.', confuse: '"012".', steps: ['0,1,2 → "012".'],
    remember: 'do-while revisa al final, pero puede repetir muchas veces.'
  },
  {
    type: 'fill', concept: 'Completar el for',
    code:
`for ($i = 0; $i < 4; ___) {   // que avance de 1 en 1
  echo $i;
}`,
    question: 'Escribe el paso del for.',
    accept: ['$i++', 'i++', '$i += 1', '$i = $i + 1'], answer: '$i++',
    compare: { note: 'El paso suele ser $i++ (sumar 1).',
      langs: [{ id: 'js', code: `i++   // JS` }, { id: 'python', code: `# Python: range maneja el paso` }] },
    hints: ['Sumar 1 a $i.'], good: 'Paso correcto.', confuse: '$i++.', steps: ['$i++.'],
    remember: 'El paso $i++ avanza de 1 en 1.'
  },
  {
    type: 'mc', concept: '¿Para qué sirve foreach?',
    code:
`$items = ["a", "b", "c"];
foreach ($items as $it) { echo $it; }`,
    question: '¿Qué hace foreach?',
    options: [
      'Recorre cada elemento del arreglo (a, b, c) sin que manejes índices.',
      'Cuenta del 0 al 3.', 'Ordena el arreglo.', 'Borra el arreglo.'
    ],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Es la forma cómoda y típica de recorrer arreglos en PHP.',
      langs: [{ id: 'js', code: `for...of   // JS` }, { id: 'python', code: `for x in items   # Python` }] },
    hints: ['¿Qué te da en cada vuelta?'], good: 'Entendiste foreach.', confuse: 'Recorre elemento por elemento.', steps: ['Da cada elemento en $it.'],
    remember: 'foreach recorre los elementos de un arreglo, sin índices.'
  },
  {
    type: 'value', concept: 'Contar pares con for',
    code:
`$c = 0;
for ($i = 1; $i <= 6; $i++) {
  if ($i % 2 == 0) {
    $c++;
  }
}`,
    question: '¿Cuánto vale $c?',
    accept: ['3'], answer: '3',
    compare: { note: 'for + if (par), igual en todos.',
      langs: [{ id: 'c', code: `// C: 3` }, { id: 'js', code: `// JS: 3` }] },
    hints: ['2, 4, 6.'], good: 'Filtraste pares.', confuse: '3 pares.', steps: ['2,4,6 → 3.'],
    remember: '$i % 2 == 0 detecta pares.'
  },
  {
    type: 'value', concept: 'while que divide',
    code:
`$n = 16;
$c = 0;
while ($n > 1) {
  $n = intdiv($n, 2);
  $c++;
}`,
    question: '¿Cuánto vale $c?',
    accept: ['4'], answer: '4',
    compare: { note: 'Con intdiv() para la división entera: 16,8,4,2,1.',
      langs: [{ id: 'python', code: `n //= 2   # Python` }, { id: 'js', code: `n = Math.floor(n/2)   // JS` }] },
    hints: ['16→8→4→2→1.'], good: 'Mitades sucesivas.', confuse: '4 divisiones.', steps: ['16,8,4,2,1 → 4.'],
    remember: 'Dividir entre 2 con intdiv() reduce rápido.'
  },
  {
    type: 'value', concept: 'for anidado que suma',
    code:
`$s = 0;
for ($i = 1; $i <= 2; $i++) {
  for ($j = 1; $j <= 3; $j++) {
    $s += $i * $j;
  }
}`,
    question: '¿Cuánto vale $s?',
    accept: ['18'], answer: '18',
    compare: { note: 'i=1: 1+2+3=6; i=2: 2+4+6=12; total 18.',
      langs: [{ id: 'c', code: `// C: 18` }, { id: 'js', code: `// JS: 18` }] },
    hints: ['Suma i·j en todas las combinaciones.'], good: 'Doble bucle con producto.', confuse: '6+12 = 18.', steps: ['6 + 12 = 18.'],
    remember: 'El bucle interno corre completo por cada vuelta externa.'
  },
  {
    type: 'code', concept: 'Escribir un for',
    code: '// imprime los números del 1 al 5 (uno tras otro)',
    question: 'Escribe en PHP un for que imprima del 1 al 5.',
    accept: [], answer:
`for ($i = 1; $i <= 5; $i++) {
  echo $i;
}`,
    selfCheck: true,
    compare: { note: 'Con $, ; y llaves.',
      langs: [{ id: 'js', code: `for (let i=1; i<=5; i++) ...` }, { id: 'python', code: `for i in range(1,6): print(i)` }] },
    hints: ['$i de 1 a 5 con <=.'], good: 'for bien armado.', confuse: 'Condición $i <= 5.', steps: ['for ($i=1; $i<=5; $i++) { echo $i; }'],
    remember: 'for ($i=1; $i<=5; $i++) recorre del 1 al 5.'
  },
  {
    type: 'value', concept: 'Mini reto de juego (oleadas)',
    code:
`$vida = 100;
$oleada = 0;
while ($vida > 0) {
  $vida -= 25;
  $oleada++;
}`,
    question: '¿Cuántas oleadas (oleada) aguanta?',
    accept: ['4'], answer: '4',
    compare: { note: 'Igual que en todos: 100,75,50,25,0.',
      langs: [{ id: 'c', code: `// C: 4` }, { id: 'js', code: `// JS: 4` }] },
    hints: ['100 / 25.'], good: 'Modelaste oleadas con while.', confuse: '4 oleadas.', steps: ['100→75→50→25→0 = 4.'],
    remember: 'Un while modela rondas hasta que la vida llega a 0.'
  },
];
