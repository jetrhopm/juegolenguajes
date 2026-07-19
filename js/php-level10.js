/* =========================================================================
   LA MAZMORRA DEL CÓDIGO · PHP · NIVEL 10 — Retos integradores
   Junta funciones, arrays, foreach, condiciones y switch. Donde hace falta
   división entera, PHP usa intdiv(). echo no agrega saltos de línea.
   ========================================================================= */
CONTENT.php[10] = [
  {
    type: 'output', concept: 'Mini calculadora',
    code:
`$a = 6;
$b = 3;
echo $a * $b - intdiv($a, $b);`,
    question: '¿Qué imprime?',
    accept: ['16'], answer: '16',
    compare: { note: 'Usamos intdiv para que la división sea entera (a / b daría 2.0 y el resultado 16).',
      langs: [{ id: 'c', code: `a*b - a/b   // C: 16` }, { id: 'python', code: `a*b - a//b   # Python: 16` }] },
    hints: ['18 - 2.'], good: 'Prioridad de operadores.', confuse: '16.', steps: ['18 - 2 = 16.'],
    remember: '* y la división van antes que + y -.'
  },
  {
    type: 'value', concept: 'Array + condición',
    code:
`$a = [4, 7, 2, 9];
$s = 0;
foreach ($a as $x) {
  if ($x > 3) {
    $s += $x;
  }
}`,
    question: '¿Cuánto vale $s?',
    accept: ['20'], answer: '20',
    compare: { note: 'Igual que en todos.', langs: [{ id: 'c', code: `// C: 20` }, { id: 'js', code: `// JS: 20` }] },
    hints: ['4+7+9.'], good: 'Recorriste y filtraste.', confuse: '20.', steps: ['4+7+9 = 20.'],
    remember: 'Recorrer + condición + acumular.'
  },
  {
    type: 'output', concept: 'Función con ciclo y condición',
    code:
`function sumaPares($n) {
  $s = 0;
  for ($i = 1; $i <= $n; $i++) {
    if ($i % 2 == 0) {
      $s += $i;
    }
  }
  return $s;
}
echo sumaPares(6);`,
    question: '¿Qué imprime?',
    accept: ['12'], answer: '12',
    compare: { note: 'Igual que en todos.', langs: [{ id: 'c', code: `// C: 12` }, { id: 'python', code: `# Python: 12` }] },
    hints: ['2+4+6.'], good: 'Encapsulaste el algoritmo.', confuse: '12.', steps: ['Pares hasta 6.'],
    remember: 'Una función puede contener todo un algoritmo.'
  },
  {
    type: 'output', concept: 'Validador con dos condiciones',
    code:
`$edad = 16;
$dinero = 100;
if ($edad >= 18 && $dinero >= 50) {
  echo "entra";
} else {
  echo "no";
}`,
    question: '¿Qué imprime?',
    accept: ['no'], answer: 'no',
    compare: { note: 'Igual que en todos.', langs: [{ id: 'c', code: `// C: "no"` }, { id: 'python', code: `# Python: "no"` }] },
    hints: ['¿16 >= 18?'], good: 'Evaluaste un && completo.', confuse: 'Falla la 1ª → "no".', steps: ['edad falla → "no".'],
    remember: 'Con &&, si una falla, todo es falso.'
  },
  {
    type: 'value', concept: 'Acumular cuadrados',
    code:
`$p = 0;
for ($i = 1; $i <= 3; $i++) {
  $p += $i * $i;
}`,
    question: '¿Cuánto vale $p?',
    accept: ['14'], answer: '14',
    compare: { note: 'Igual que en todos.', langs: [{ id: 'c', code: `// C: 14` }, { id: 'js', code: `// JS: 14` }] },
    hints: ['1+4+9.'], good: 'Acumulaste cuadrados.', confuse: '14.', steps: ['1+4+9 = 14.'],
    remember: 'El acumulador suma cualquier fórmula.'
  },
  {
    type: 'output', concept: 'Máximo del inventario',
    code:
`$inv = [3, 8, 5, 8, 2];
$max = $inv[0];
foreach ($inv as $x) {
  if ($x > $max) {
    $max = $x;
  }
}
echo $max;`,
    question: '¿Qué imprime?',
    accept: ['8'], answer: '8',
    compare: { note: 'Patrón del máximo (PHP: también max($inv)).', langs: [{ id: 'c', code: `// C: 8` }, { id: 'python', code: `# Python: max(inv)` }] },
    hints: ['Hay dos 8.'], good: 'Patrón del máximo.', confuse: '8.', steps: ['max → 8.'],
    remember: 'El máximo funciona con repetidos.'
  },
  {
    type: 'value', concept: 'Turnos hasta agotar (while)',
    code:
`$v = 30;
$t = 0;
while ($v > 0) {
  $v -= 7;
  $t++;
}`,
    question: '¿Cuánto vale $t?',
    accept: ['5'], answer: '5',
    compare: { note: 'Igual que en todos.', langs: [{ id: 'c', code: `// C: 5` }, { id: 'js', code: `// JS: 5` }] },
    hints: ['30,23,16,9,2,-5.'], good: 'Contaste pasos hasta agotar.', confuse: '5 vueltas.', steps: ['t = 5.'],
    remember: 'El while puede sobrepasar el límite en la última vuelta.'
  },
  {
    type: 'output', concept: 'Validador con función (fuera de rango)',
    code:
`function valida($n) {
  if ($n >= 0 && $n <= 100) {
    return 1;
  }
  return 0;
}
echo valida(150);`,
    question: '¿Qué imprime?',
    accept: ['0'], answer: '0',
    compare: { note: 'Igual que en todos.', langs: [{ id: 'c', code: `// C: 0` }, { id: 'js', code: `// JS: 0` }] },
    hints: ['¿150 entre 0 y 100?'], good: 'Validación de rango.', confuse: '150>100 → 0.', steps: ['Falla → 0.'],
    remember: 'Validar rango: $n >= min && $n <= max.'
  },
  {
    type: 'output', concept: 'Calculadora con intdiv() y %',
    code:
`$total = 23;
$billetes = intdiv($total, 10);
$sueltos = $total % 10;
echo $billetes . " " . $sueltos;`,
    question: '¿Qué imprime?',
    accept: ['2 3'], answer: '2 3',
    compare: { note: 'intdiv da el cociente entero (2); % el resto (3). Se unen con .',
      langs: [{ id: 'python', code: `total // 10, total % 10   # Python` }, { id: 'c', code: `total/10, total%10   // C` }] },
    explica: 'intdiv(23, 10) da 2 (billetes completos) y 23 % 10 da 3 (lo que sobra). El punto los une como texto: "2 3".',
    hints: ['intdiv(23,10) y 23%10.'], good: 'Usaste intdiv() y %.', confuse: '2 y 3.', steps: ['intdiv=2, %=3.'],
    remember: 'intdiv() da el cociente; % el resto.'
  },
  {
    type: 'value', concept: 'Contar múltiplos en un array',
    code:
`$a = [5, 10, 15, 20];
$c = 0;
foreach ($a as $x) {
  if ($x % 10 == 0) {
    $c++;
  }
}`,
    question: '¿Cuánto vale $c?',
    accept: ['2'], answer: '2',
    compare: { note: 'Igual que en todos.', langs: [{ id: 'c', code: `// C: 2` }, { id: 'js', code: `// JS: 2` }] },
    hints: ['10 y 20.'], good: 'Conteo por divisibilidad.', confuse: '2.', steps: ['10,20.'],
    remember: '$x % k == 0 indica múltiplo de k.'
  },
  {
    type: 'value', concept: 'Producto de un array',
    code:
`$a = [2, 4, 6];
$p = 1;
foreach ($a as $x) {
  $p *= $x;
}`,
    question: '¿Cuánto vale $p?',
    accept: ['48'], answer: '48',
    compare: { note: 'Igual que en todos.', langs: [{ id: 'c', code: `// C: 48` }, { id: 'js', code: `// JS: 48` }] },
    hints: ['2·4·6.'], good: 'Acumulador de producto.', confuse: '48.', steps: ['2·4·6 = 48.'],
    remember: 'Producto: el acumulador inicia en 1.'
  },
  {
    type: 'value', concept: 'Mini combate (función + while)',
    code:
`function dano($f) {
  return $f * 2;
}
$vidaE = 20;
$turnos = 0;
while ($vidaE > 0) {
  $vidaE -= dano(3);
  $turnos++;
}`,
    question: '¿Cuánto vale $turnos?',
    accept: ['4'], answer: '4',
    compare: { note: 'Igual que en todos.', langs: [{ id: 'c', code: `// C: 4` }, { id: 'js', code: `// JS: 4` }] },
    hints: ['Daño 6 por turno.'], good: 'Función + ciclo + condición.', confuse: '20→14→8→2→-4 → 4.', steps: ['4 turnos.'],
    remember: 'Función de daño + while modela un combate.'
  },
  {
    type: 'output', concept: 'Calculadora con switch',
    code:
`$a = 8;
$b = 2;
$op = "/";
switch ($op) {
  case "+": $r = $a + $b; break;
  case "-": $r = $a - $b; break;
  default:  $r = intdiv($a, $b);
}
echo $r;`,
    question: '¿Qué imprime?',
    accept: ['4'], answer: '4',
    compare: { note: 'PHP SÍ tiene switch (a diferencia de Python). default es el caso por defecto; intdiv para entera.',
      langs: [{ id: 'c', code: `switch (op) {...}   // C` }, { id: 'python', code: `# Python: if/elif (no switch)` }] },
    hints: ['op es la división.'], good: 'Selección múltiple con switch.', confuse: 'intdiv(8,2) = 4.', steps: ['default: intdiv(8,2) = 4.'],
    remember: 'PHP tiene switch (con break) para la selección múltiple.'
  },
  {
    type: 'value', concept: 'Contar válidos en rango',
    code:
`$a = [50, 150, 80, 200];
$c = 0;
foreach ($a as $x) {
  if ($x <= 100) {
    $c++;
  }
}`,
    question: '¿Cuánto vale $c?',
    accept: ['2'], answer: '2',
    compare: { note: 'Igual que en todos.', langs: [{ id: 'c', code: `// C: 2` }, { id: 'js', code: `// JS: 2` }] },
    hints: ['50 y 80.'], good: 'Filtro por umbral.', confuse: '2.', steps: ['50,80.'],
    remember: 'Recorrer + umbral = contar válidos.'
  },
  {
    type: 'fill', concept: 'Completar: promedio entero',
    code:
`$s = 60;   // suma de 3 números
$n = 3;
echo ___($s, $n);   // promedio entero (20)`,
    question: 'Escribe la función de división entera.',
    accept: ['intdiv'], answer: 'intdiv',
    compare: { note: 'En PHP el promedio entero se logra con intdiv(suma, cantidad).',
      langs: [{ id: 'python', code: `s // n   # Python` }, { id: 'js', code: `Math.floor(s/n)   // JS` }] },
    hints: ['División entera.'], good: 'Usaste intdiv().', confuse: 'intdiv($s, $n) = 20.', steps: ['intdiv(60, 3) = 20.'],
    remember: 'Promedio entero: intdiv(suma, cantidad).'
  },
  {
    type: 'output', concept: 'Mini sistema (puntos y vidas)',
    code:
`$score = 0;
$vidas = 3;
$monedas = [5, 10, 0, 15];
foreach ($monedas as $x) {
  $score += $x;
  if ($x == 0) {
    $vidas--;
  }
}
echo $score . " " . $vidas;`,
    question: '¿Qué imprime?',
    accept: ['30 2'], answer: '30 2',
    compare: { note: 'Igual que en todos.', langs: [{ id: 'c', code: `// C: "30 2"` }, { id: 'js', code: `// JS: "30 2"` }] },
    hints: ['Suma monedas; un 0 quita vida.'], good: 'Dos estados a la vez.', confuse: 'score 30, vidas 2.', steps: ['"30 2".'],
    remember: 'Un ciclo puede actualizar varios estados.'
  },
  {
    type: 'value', concept: 'Máximo y luego transformar',
    code:
`$a = [4, 1, 7, 3];
$max = $a[0];
foreach ($a as $x) {
  if ($x > $max) {
    $max = $x;
  }
}
$doble = $max * 2;`,
    question: '¿Cuánto vale $doble?',
    accept: ['14'], answer: '14',
    compare: { note: 'Igual que en todos.', langs: [{ id: 'c', code: `// C: 14` }, { id: 'js', code: `// JS: 14` }] },
    hints: ['Máximo · 2.'], good: 'Algoritmo y cálculo encadenados.', confuse: 'max=7, ·2 = 14.', steps: ['7·2 = 14.'],
    remember: 'Calcular algo y luego transformarlo.'
  },
  {
    type: 'output', concept: 'Mini juego de turnos (¿quién gana?)',
    code:
`$vJ = 30;
$vE = 25;
$dJ = 10;
$dE = 8;
$ganador = 0;
while (true) {
  $vE -= $dJ;
  if ($vE <= 0) { $ganador = 1; break; }
  $vJ -= $dE;
  if ($vJ <= 0) { $ganador = 2; break; }
}
echo $ganador;`,
    question: '¿Quién gana? (1 jugador / 2 enemigo)',
    accept: ['1'], answer: '1',
    compare: { note: 'while (true) + break; el jugador ataca primero.', langs: [{ id: 'c', code: `// C: 1` }, { id: 'js', code: `// JS: 1` }] },
    hints: ['El jugador ataca primero.'], good: 'Combate por turnos.', confuse: 'vE: 15,5,-5 → gana 1.', steps: ['Gana el jugador (1).'],
    remember: 'while (true) + break: el orden de ataque importa.'
  },
  {
    type: 'code', concept: 'Mini validador',
    code: '// (sin código previo)',
    question: 'Escribe en PHP una función esValido($n) que devuelva 1 si $n está entre 1 y 10 (inclusive), 0 si no.',
    accept: [], answer:
`function esValido($n) {
  if ($n >= 1 && $n <= 10) {
    return 1;
  }
  return 0;
}`,
    selfCheck: true,
    compare: { note: 'Con function y &&.', langs: [{ id: 'c', code: `int esValido(int n){...}   // C` }, { id: 'python', code: `def es_valido(n):   # Python` }] },
    hints: ['&& con los dos bordes.'], good: 'Validación de rango completa.', confuse: 'Incluye bordes con >= y <=.', steps: ['if ($n >= 1 && $n <= 10) return 1;'],
    remember: 'Validar rango inclusivo: $n >= min && $n <= max.'
  },
  {
    type: 'output', concept: 'Reto final integrador (oleada)',
    code:
`$vida = 100;
$enemigos = [20, 15, 30, 10, 25];
$oro = 0;
$i = 0;
foreach ($enemigos as $e) {
  $vida -= $e;
  $oro += 10;
  if ($vida <= 0) { break; }
  $i++;
}
echo $oro . " " . $i;`,
    question: '¿Qué imprime? (oro e i)',
    accept: ['50 4'], answer: '50 4',
    compare: { note: 'Igual que en todos.', langs: [{ id: 'c', code: `// C: "50 4"` }, { id: 'js', code: `// JS: "50 4"` }] },
    hints: ['Resta enemigos, +10 oro/ronda, rompe si vida<=0.'], good: '¡Integraste array, acumuladores, condición y break!',
    confuse: 'vida: 80,65,35,25,0 → en la 5ª cae. oro 50, i quedó en 4.', steps: ['"50 4".'],
    remember: 'Un reto real combina recorrido, acumuladores y salida.'
  },
];
