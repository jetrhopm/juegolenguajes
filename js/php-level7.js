/* =========================================================================
   LA MAZMORRA DEL CÓDIGO · PHP · NIVEL 7 — Combinaciones
   Junta todo: funciones, arrays, foreach, condiciones. Donde se necesita
   división entera, PHP usa intdiv(). echo no agrega saltos de línea.
   ========================================================================= */
CONTENT.php[7] = [
  {
    type: 'output', concept: 'Función con bucle',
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
    compare: { note: 'Función + bucle + condición, igual en todos.',
      langs: [{ id: 'c', code: `// C: 12` }, { id: 'python', code: `# Python: 12` }] },
    hints: ['2+4+6.'], good: 'Encapsulaste el algoritmo.', confuse: '12.', steps: ['2+4+6 = 12.'],
    remember: 'Una función puede contener un bucle con condición.'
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
    compare: { note: 'foreach + filtro.',
      langs: [{ id: 'js', code: `// JS: 20` }, { id: 'python', code: `# Python: 20` }] },
    hints: ['4+7+9.'], good: 'Recorriste y filtraste.', confuse: '20.', steps: ['4+7+9 = 20.'],
    remember: 'Recorrer + condición + acumular.'
  },
  {
    type: 'output', concept: 'Validación con dos condiciones',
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
    compare: { note: 'Con && (la primera falla).',
      langs: [{ id: 'c', code: `// C: "no"` }, { id: 'python', code: `# Python: "no"` }] },
    hints: ['¿16 >= 18?'], good: 'Evaluaste un && completo.', confuse: 'Falla la 1ª → "no".', steps: ['edad falla → "no".'],
    remember: 'Con &&, si una falla, todo es falso.'
  },
  {
    type: 'output', concept: 'Función que halla el máximo de un array',
    code:
`function mayor($a) {
  $m = $a[0];
  foreach ($a as $x) {
    if ($x > $m) {
      $m = $x;
    }
  }
  return $m;
}
echo mayor([3, 8, 5, 2]);`,
    question: '¿Qué imprime?',
    accept: ['8'], answer: '8',
    compare: { note: 'Patrón del máximo dentro de una función.',
      langs: [{ id: 'js', code: `// JS: 8` }, { id: 'python', code: `# Python: 8` }] },
    hints: ['El mayor.'], good: 'Máximo encapsulado.', confuse: '8.', steps: ['mayor = 8.'],
    remember: 'Encapsular el máximo en una función lo hace reutilizable.'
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
    compare: { note: '1+4+9.',
      langs: [{ id: 'c', code: `// C: 14` }, { id: 'js', code: `// JS: 14` }] },
    hints: ['1+4+9.'], good: 'Acumulaste cuadrados.', confuse: '14.', steps: ['1+4+9 = 14.'],
    remember: 'El acumulador suma cualquier fórmula.'
  },
  {
    type: 'value', concept: 'Validar y contar',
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
    compare: { note: 'Filtro por umbral.',
      langs: [{ id: 'c', code: `// C: 2` }, { id: 'python', code: `# Python: 2` }] },
    hints: ['50 y 80.'], good: 'Conteo por umbral.', confuse: '2.', steps: ['50,80 → 2.'],
    remember: 'Recorrer + umbral = contar válidos.'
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
    compare: { note: 'intdiv($total, 10) da el cociente entero (2); % da el resto (3). Se unen con .',
      langs: [{ id: 'python', code: `total // 10, total % 10   # Python` }, { id: 'js', code: `Math.floor(total/10)   // JS` }] },
    explica: 'intdiv(23, 10) = 2 (billetes completos) y 23 % 10 = 3 (lo que sobra). Con el punto se unen como texto: "2 3".',
    hints: ['intdiv(23,10) y 23%10.'], good: 'Usaste intdiv() y %.', confuse: '2 y 3.', steps: ['intdiv=2, %=3.'],
    remember: 'En PHP: intdiv() da el cociente; % el resto.'
  },
  {
    type: 'output', concept: 'Ternario con cálculo',
    code:
`$vida = 0;
echo $vida > 0 ? "vivo" : "game over";`,
    question: '¿Qué imprime?',
    accept: ['game over'], answer: 'game over',
    compare: { note: 'Ternario para elegir el texto.',
      langs: [{ id: 'js', code: `// JS: igual` }, { id: 'python', code: `# Python: "vivo" if ... else ...` }] },
    hints: ['¿0 > 0?'], good: 'Ternario para el mensaje.', confuse: '0>0 falso → "game over".', steps: ['Falso → "game over".'],
    remember: 'El ternario elige un valor según la condición.'
  },
  {
    type: 'value', concept: 'foreach con condición',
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
    compare: { note: 'Cuenta múltiplos de 10 (10 y 20).',
      langs: [{ id: 'c', code: `// C: 2` }, { id: 'js', code: `// JS: 2` }] },
    hints: ['10 y 20.'], good: 'Conteo por divisibilidad.', confuse: '2.', steps: ['10,20 → 2.'],
    remember: '$x % k == 0 indica múltiplo de k.'
  },
  {
    type: 'output', concept: 'Función con decisión sobre un bucle',
    code:
`function hayNegativo($a) {
  foreach ($a as $x) {
    if ($x < 0) {
      return "si";
    }
  }
  return "no";
}
echo hayNegativo([3, 5, -1, 8]);`,
    question: '¿Qué imprime?',
    accept: ['si'], answer: 'si',
    compare: { note: 'return temprano al encontrar un negativo.',
      langs: [{ id: 'js', code: `// JS: "si"` }, { id: 'python', code: `# Python: "si"` }] },
    hints: ['¿Hay algún negativo?'], good: 'Búsqueda con salida temprana.', confuse: '-1 < 0 → "si".', steps: ['Encuentra -1 → "si".'],
    remember: 'return dentro del bucle corta al hallar lo buscado.'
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
    compare: { note: 'Acumulador de producto (inicia en 1).',
      langs: [{ id: 'c', code: `// C: 48` }, { id: 'js', code: `// JS: 48` }] },
    hints: ['2·4·6.'], good: 'Producto acumulado.', confuse: '48.', steps: ['2·4·6 = 48.'],
    remember: 'El producto inicia el acumulador en 1.'
  },
  {
    type: 'value', concept: 'Combate (función + while)',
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
    compare: { note: 'Función de daño + while (6 por turno).',
      langs: [{ id: 'c', code: `// C: 4` }, { id: 'js', code: `// JS: 4` }] },
    hints: ['Daño 6 por turno.'], good: 'Función + ciclo + condición.', confuse: '20→14→8→2→-4 → 4.', steps: ['4 turnos.'],
    remember: 'Función de daño + while modela un combate.'
  },
  {
    type: 'output', concept: 'Calculadora con if / elseif',
    code:
`$a = 8;
$b = 2;
$op = "/";
if ($op == "+") {
  $r = $a + $b;
} elseif ($op == "-") {
  $r = $a - $b;
} else {
  $r = intdiv($a, $b);
}
echo $r;`,
    question: '¿Qué imprime?',
    accept: ['4'], answer: '4',
    compare: { note: 'if/elseif sobre el operador; intdiv para entera.',
      langs: [{ id: 'python', code: `# Python: if/elif` }, { id: 'js', code: `// JS: switch o if/else` }] },
    hints: ['op es la división.'], good: 'Cadena de decisiones.', confuse: 'intdiv(8,2) = 4.', steps: ['else: intdiv(8,2) = 4.'],
    remember: 'if/elseif sobre el operador arma una calculadora.'
  },
  {
    type: 'value', concept: 'Contar sobre un umbral',
    code:
`$a = [10, 3, 8, 15, 7];
$c = 0;
foreach ($a as $x) {
  if ($x >= 8) {
    $c++;
  }
}`,
    question: '¿Cuánto vale $c?',
    accept: ['3'], answer: '3',
    compare: { note: '10, 8, 15.',
      langs: [{ id: 'c', code: `// C: 3` }, { id: 'js', code: `// JS: 3` }] },
    hints: ['10, 8, 15.'], good: 'Conteo por umbral.', confuse: '3.', steps: ['10,8,15 → 3.'],
    remember: 'Recorrer + umbral = contar.'
  },
  {
    type: 'fill', concept: 'Completar: promedio entero',
    code:
`$s = 60;   // suma de 3 números
$n = 3;
echo ___($s, $n);   // promedio entero (20)`,
    question: 'Escribe la función que da la división entera.',
    accept: ['intdiv'], answer: 'intdiv',
    compare: { note: 'En PHP la división entera es intdiv(); $s / $n daría 20 también, pero si no fuera exacto daría decimales.',
      langs: [{ id: 'python', code: `s // n   # Python` }, { id: 'js', code: `Math.floor(s/n)   // JS` }] },
    hints: ['Función de división entera.'], good: 'Usaste intdiv().', confuse: 'intdiv($s, $n) = 20.', steps: ['intdiv(60, 3) = 20.'],
    remember: 'Promedio entero en PHP: intdiv(suma, cantidad).'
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
    compare: { note: 'Dos estados a la vez (un 0 quita vida).',
      langs: [{ id: 'c', code: `// C: "30 2"` }, { id: 'js', code: `// JS: "30 2"` }] },
    hints: ['Suma monedas; un 0 quita vida.'], good: 'Dos estados a la vez.', confuse: 'score 30, vidas 2.', steps: ['"30 2".'],
    remember: 'Un ciclo puede actualizar varios estados.'
  },
  {
    type: 'value', concept: 'Máximo y luego transformar',
    code:
`$a = [4, 1, 7, 3];
$m = $a[0];
foreach ($a as $x) {
  if ($x > $m) {
    $m = $x;
  }
}
$doble = $m * 2;`,
    question: '¿Cuánto vale $doble?',
    accept: ['14'], answer: '14',
    compare: { note: 'máximo (7) · 2.',
      langs: [{ id: 'c', code: `// C: 14` }, { id: 'js', code: `// JS: 14` }] },
    hints: ['Máximo · 2.'], good: 'Algoritmo y cálculo encadenados.', confuse: '7·2 = 14.', steps: ['7·2 = 14.'],
    remember: 'Calcular algo y luego transformarlo.'
  },
  {
    type: 'output', concept: 'Mini combate (¿quién gana?)',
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
    compare: { note: 'while (true) + break; el jugador ataca primero.',
      langs: [{ id: 'c', code: `// C: 1` }, { id: 'js', code: `// JS: 1` }] },
    hints: ['El jugador ataca primero.'], good: 'Combate por turnos.', confuse: 'vE: 15,5,-5 → gana 1.', steps: ['Gana el jugador (1).'],
    remember: 'while (true) + break: el orden de ataque importa.'
  },
  {
    type: 'code', concept: 'Mini validador',
    code: '// (sin código previo)',
    question: 'Escribe en PHP una función esValido($n) que devuelva true si $n está entre 1 y 10 (inclusive), false si no.',
    accept: [], answer:
`function esValido($n) {
  return $n >= 1 && $n <= 10;
}`,
    selfCheck: true,
    compare: { note: 'Con && y los dos bordes.',
      langs: [{ id: 'js', code: `return n >= 1 && n <= 10;` }, { id: 'python', code: `return n >= 1 and n <= 10` }] },
    hints: ['&& con los dos límites.'], good: 'Validación de rango.', confuse: 'Incluye bordes con >= y <=.', steps: ['return $n >= 1 && $n <= 10;'],
    remember: 'Validar rango: $n >= min && $n <= max.'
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
    compare: { note: 'Resta enemigos, +10 oro/ronda, rompe si vida<=0.',
      langs: [{ id: 'c', code: `// C: "50 4"` }, { id: 'js', code: `// JS: "50 4"` }] },
    hints: ['vida: 80,65,35,25,0.'], good: '¡Integraste array, acumuladores, condición y break!',
    confuse: 'En la 5ª resta cae; oro 50, i quedó en 4.', steps: ['"50 4".'],
    remember: 'Un reto real combina recorrido, acumuladores y salida.'
  },
];
