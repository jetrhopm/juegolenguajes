/* =========================================================================
   LA MAZMORRA DEL CÓDIGO · PHP · NIVEL 4 — Control de flujo
   break (sale del bucle), continue (salta a la siguiente vuelta) y return
   (devuelve un valor y termina la función). Igual que en C/Java/JS.
   ========================================================================= */
CONTENT.php[4] = [
  {
    type: 'output', concept: 'break sale del bucle',
    code:
`for ($i = 0; $i < 5; $i++) {
  if ($i == 3) break;
  echo $i;
}`,
    question: '¿Qué imprime?',
    accept: ['012'], answer: '012',
    compare: { note: 'break corta el bucle de inmediato, igual en todos.',
      langs: [{ id: 'c', code: `if (i == 3) break;` }, { id: 'python', code: `if i == 3: break` }] },
    explica: 'break detiene el bucle por completo. Imprime 0, 1, 2 y, al llegar a i = 3, sale → "012".',
    hints: ['Para en i = 3.'], good: 'break detiene el bucle.', confuse: 'Sale en 3 → "012".', steps: ['0,1,2 y break.'],
    remember: 'break sale del bucle inmediatamente.'
  },
  {
    type: 'output', concept: 'continue salta una vuelta',
    code:
`for ($i = 0; $i < 5; $i++) {
  if ($i == 2) continue;
  echo $i;
}`,
    question: '¿Qué imprime?',
    accept: ['0134'], answer: '0134',
    compare: { note: 'continue salta el resto de ESA vuelta, pero el bucle sigue.',
      langs: [{ id: 'js', code: `if (i == 2) continue;` }, { id: 'python', code: `if i == 2: continue` }] },
    explica: 'continue se salta solo la vuelta actual y pasa a la siguiente. En i = 2 no imprime, pero continúa → "0134".',
    hints: ['Se salta el 2.'], good: 'continue omite una vuelta.', confuse: 'Salta 2 → "0134".', steps: ['Omite 2 → "0134".'],
    remember: 'continue salta a la siguiente vuelta (no rompe el bucle).'
  },
  {
    type: 'output', concept: 'return devuelve y termina',
    code:
`function dame() {
  return 5;
  echo "no";
}
echo dame();`,
    question: '¿Qué imprime?',
    accept: ['5'], answer: '5',
    compare: { note: 'return entrega un valor y sale de la función; lo que sigue no se ejecuta.',
      langs: [{ id: 'c', code: `return 5;` }, { id: 'python', code: `return 5` }] },
    hints: ['¿Se ejecuta lo de después del return?'], good: 'return termina la función.', confuse: 'El echo "no" nunca corre.', steps: ['return 5 → 5.'],
    remember: 'return entrega el valor y termina la función al instante.'
  },
  {
    type: 'output', concept: 'break por condición',
    code:
`$i = 0;
while (true) {
  if ($i >= 4) break;
  echo $i;
  $i++;
}`,
    question: '¿Qué imprime?',
    accept: ['0123'], answer: '0123',
    compare: { note: 'while (true) + break es un bucle controlado por dentro.',
      langs: [{ id: 'c', code: `while (1) { if (...) break; }` }, { id: 'python', code: `while True: ... break` }] },
    hints: ['Para en i = 4.'], good: 'Controlaste un bucle infinito con break.', confuse: '0,1,2,3 → "0123".', steps: ['Hasta 3 y break.'],
    remember: 'while (true) + break: el corte va dentro del cuerpo.'
  },
  {
    type: 'output', concept: 'continue con pares',
    code:
`for ($i = 1; $i <= 6; $i++) {
  if ($i % 2 == 0) continue;
  echo $i;
}`,
    question: '¿Qué imprime?',
    accept: ['135'], answer: '135',
    compare: { note: 'Salta los pares e imprime solo impares.',
      langs: [{ id: 'js', code: `// JS: "135"` }, { id: 'c', code: `// C: "135"` }] },
    hints: ['Omite los pares.'], good: 'Filtraste con continue.', confuse: '1,3,5 → "135".', steps: ['Salta 2,4,6 → "135".'],
    remember: 'continue + condición sirve para filtrar.'
  },
  {
    type: 'output', concept: 'return temprano (salida anticipada)',
    code:
`function clasifica($n) {
  if ($n < 0) return "negativo";
  return "positivo";
}
echo clasifica(-3);`,
    question: '¿Qué imprime?',
    accept: ['negativo'], answer: 'negativo',
    compare: { note: 'Un return temprano evita el resto de la función.',
      langs: [{ id: 'js', code: `if (n < 0) return "negativo";` }, { id: 'python', code: `if n < 0: return "negativo"` }] },
    hints: ['¿-3 < 0?'], good: 'Salida anticipada con return.', confuse: '-3<0 → "negativo".', steps: ['return "negativo".'],
    remember: 'Un return temprano corta la función al cumplirse una condición.'
  },
  {
    type: 'value', concept: 'break en búsqueda',
    code:
`$a = [4, 7, 9, 2];
$pos = -1;
for ($i = 0; $i < 4; $i++) {
  if ($a[$i] == 9) {
    $pos = $i;
    break;
  }
}`,
    question: '¿Cuánto vale $pos?',
    accept: ['2'], answer: '2',
    compare: { note: 'break al encontrar evita seguir buscando.',
      langs: [{ id: 'c', code: `// C: 2` }, { id: 'js', code: `// JS: 2` }] },
    hints: ['¿En qué posición está el 9?'], good: 'Detuviste la búsqueda al hallarlo.', confuse: 'a[2] = 9 → pos 2.', steps: ['9 en índice 2 → break.'],
    remember: 'break corta la búsqueda en cuanto se encuentra.'
  },
  {
    type: 'mc', concept: 'break vs continue',
    code:
`break;     // ?
continue;  // ?`,
    question: '¿Cuál es la diferencia?',
    options: [
      'break SALE del bucle; continue salta a la SIGUIENTE vuelta (el bucle sigue).',
      'Son lo mismo.', 'break salta una vuelta; continue sale.', 'Ambos terminan la función.'
    ],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Misma idea en C/Java/JS/Python.',
      langs: [{ id: 'c', code: `// C: igual` }, { id: 'python', code: `# Python: igual` }] },
    hints: ['Uno sale, el otro salta.'], good: 'Distinguiste break de continue.', confuse: 'break sale; continue salta.', steps: ['break: fuera. continue: siguiente.'],
    remember: 'break sale del bucle; continue salta a la siguiente vuelta.'
  },
  {
    type: 'output', concept: 'return de un cálculo',
    code:
`function doble($n) {
  return $n * 2;
}
echo doble(6);`,
    question: '¿Qué imprime?',
    accept: ['12'], answer: '12',
    compare: { note: 'return entrega el resultado del cálculo.',
      langs: [{ id: 'js', code: `return n * 2;` }, { id: 'python', code: `return n * 2` }] },
    hints: ['6 · 2.'], good: 'Devolviste un cálculo.', confuse: '12.', steps: ['return 6*2 = 12.'],
    remember: 'return puede devolver el resultado de una operación.'
  },
  {
    type: 'value', concept: 'break solo rompe el bucle interno',
    code:
`$c = 0;
for ($i = 0; $i < 3; $i++) {
  for ($j = 0; $j < 3; $j++) {
    if ($j == 1) break;
    $c++;
  }
}`,
    question: '¿Cuánto vale $c?',
    accept: ['3'], answer: '3',
    compare: { note: 'break solo sale del bucle MÁS interno; el externo sigue.',
      langs: [{ id: 'c', code: `// C: 3` }, { id: 'js', code: `// JS: 3` }] },
    hints: ['El interno corta en j = 1.'], good: 'break afecta solo al bucle interno.', confuse: 'c++ una vez por i → 3.', steps: ['j=0 cuenta, j=1 break; 3 veces.'],
    remember: 'break sale solo del bucle donde está (el más interno).'
  },
  {
    type: 'value', concept: 'continue y conteo',
    code:
`$c = 0;
for ($i = 0; $i < 6; $i++) {
  if ($i % 3 == 0) continue;
  $c++;
}`,
    question: '¿Cuánto vale $c?',
    accept: ['4'], answer: '4',
    compare: { note: 'Salta múltiplos de 3 (0 y 3) y cuenta el resto.',
      langs: [{ id: 'c', code: `// C: 4` }, { id: 'js', code: `// JS: 4` }] },
    hints: ['Salta 0 y 3.'], good: 'continue al contar.', confuse: 'Cuenta 1,2,4,5 → 4.', steps: ['Omite 0,3 → 4.'],
    remember: 'continue puede excluir ciertos casos del conteo.'
  },
  {
    type: 'output', concept: 'Combinar break y echo',
    code:
`for ($i = 1; $i <= 10; $i++) {
  echo $i;
  if ($i == 3) break;
}`,
    question: '¿Qué imprime?',
    accept: ['123'], answer: '123',
    compare: { note: 'Aquí imprime ANTES de revisar el break.',
      langs: [{ id: 'c', code: `// C: "123"` }, { id: 'js', code: `// JS: "123"` }] },
    hints: ['Imprime y luego decide salir.'], good: 'Orden imprimir → break.', confuse: 'Imprime 3 y sale → "123".', steps: ['1,2,3 y break.'],
    remember: 'El orden de las líneas decide si se imprime antes del break.'
  },
  {
    type: 'output', concept: 'return de un booleano',
    code:
`function esPar($n) {
  return $n % 2 == 0;
}
echo esPar(4) ? "si" : "no";`,
    question: '¿Qué imprime?',
    accept: ['si'], answer: 'si',
    compare: { note: 'Una función puede devolver true/false.',
      langs: [{ id: 'js', code: `return n % 2 == 0;` }, { id: 'python', code: `return n % 2 == 0` }] },
    hints: ['¿4 es par?'], good: 'Devolviste un booleano.', confuse: '4 par → "si".', steps: ['esPar(4)=true → "si".'],
    remember: 'return también entrega valores true/false.'
  },
  {
    type: 'fill', concept: 'Completar: saltar el negativo',
    code:
`foreach ($nums as $n) {
  if ($n < 0) ___;   // ignorar negativos y seguir
  echo $n;
}`,
    question: 'Escribe la palabra que falta.',
    accept: ['continue'], answer: 'continue',
    compare: { note: 'continue ignora ese elemento y sigue con el resto.',
      langs: [{ id: 'js', code: `continue;   // JS` }, { id: 'python', code: `continue   # Python` }] },
    hints: ['Saltar este y seguir.'], good: 'continue para ignorar y seguir.', confuse: 'continue.', steps: ['if ($n < 0) continue;'],
    remember: 'continue ignora el caso actual y continúa el bucle.'
  },
  {
    type: 'mc', concept: '¿Qué hace return dentro de un bucle?',
    code:
`function buscar($a) {
  foreach ($a as $x) {
    if ($x == 0) return "encontrado";
  }
  return "no";
}`,
    question: '¿Qué pasa cuando se ejecuta el return de adentro?',
    options: [
      'Sale de la función COMPLETA (no solo del bucle) y devuelve "encontrado".',
      'Solo sale del foreach.', 'Salta una vuelta.', 'No hace nada.'
    ],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'return es más fuerte que break: abandona toda la función.',
      langs: [{ id: 'c', code: `// C: igual` }, { id: 'python', code: `# Python: igual` }] },
    hints: ['¿Sale del bucle o de toda la función?'], good: 'return abandona la función entera.', confuse: 'Sale de la función completa.', steps: ['return → fuera de la función.'],
    remember: 'return dentro de un bucle sale de TODA la función.'
  },
  {
    type: 'value', concept: 'break al superar un límite',
    code:
`$s = 0;
foreach ([10, 20, 30, 40] as $x) {
  $s += $x;
  if ($s >= 50) break;
}`,
    question: '¿Cuánto vale $s al salir?',
    accept: ['60'], answer: '60',
    compare: { note: '10,30,60 → al llegar a 60 (≥50) corta.',
      langs: [{ id: 'c', code: `// C: 60` }, { id: 'js', code: `// JS: 60` }] },
    hints: ['Suma hasta pasar 50.'], good: 'break al alcanzar un umbral.', confuse: '10+20+30 = 60 ≥ 50 → break.', steps: ['10,30,60 → break.'],
    remember: 'break puede detener una acumulación al alcanzar un umbral.'
  },
  {
    type: 'value', concept: 'continue para sumar solo impares',
    code:
`$s = 0;
for ($i = 1; $i <= 5; $i++) {
  if ($i % 2 == 0) continue;
  $s += $i;
}`,
    question: '¿Cuánto vale $s?',
    accept: ['9'], answer: '9',
    compare: { note: 'Suma 1, 3, 5 (salta 2 y 4).',
      langs: [{ id: 'c', code: `// C: 9` }, { id: 'js', code: `// JS: 9` }] },
    hints: ['1+3+5.'], good: 'Acumulaste filtrando.', confuse: '1+3+5 = 9.', steps: ['Salta pares → 9.'],
    remember: 'continue permite acumular solo los casos deseados.'
  },
  {
    type: 'output', concept: 'return del máximo',
    code:
`function mayor($a, $b) {
  if ($a > $b) return $a;
  return $b;
}
echo mayor(7, 4);`,
    question: '¿Qué imprime?',
    accept: ['7'], answer: '7',
    compare: { note: 'Dos returns posibles según la condición.',
      langs: [{ id: 'js', code: `// JS: 7` }, { id: 'python', code: `# Python: 7` }] },
    hints: ['¿7 > 4?'], good: 'Devolviste el mayor.', confuse: '7>4 → 7.', steps: ['return 7.'],
    remember: 'Una función puede tener varios returns según el caso.'
  },
  {
    type: 'code', concept: 'Usar break',
    code:
`// recorre $i de 0 a 9, imprime cada $i, pero
// detente (break) cuando $i sea 5`,
    question: 'Escribe el for con break en PHP.',
    accept: [], answer:
`for ($i = 0; $i < 10; $i++) {
  echo $i;
  if ($i == 5) break;
}`,
    selfCheck: true,
    compare: { note: 'Con $, ; y break.',
      langs: [{ id: 'js', code: `if (i == 5) break;   // JS` }, { id: 'python', code: `if i == 5: break   # Python` }] },
    hints: ['echo $i; y luego if ($i == 5) break;'], good: 'Cortaste el bucle con break.', confuse: 'El break va dentro del for.', steps: ['for (...) { echo $i; if ($i == 5) break; }'],
    remember: 'break dentro de un for corta el recorrido.'
  },
  {
    type: 'output', concept: 'Mini reto de juego (huir del combate)',
    code:
`$vida = 100;
$turno = 0;
while (true) {
  $vida -= 30;
  $turno++;
  if ($vida <= 40) {
    echo "huye";
    break;
  }
}`,
    question: '¿Qué imprime?',
    accept: ['huye'], answer: 'huye',
    compare: { note: 'while (true) + break para salir cuando la vida baja.',
      langs: [{ id: 'c', code: `// C: "huye"` }, { id: 'js', code: `// JS: "huye"` }] },
    hints: ['100,70,40 → ≤40.'], good: 'Salida controlada del combate.', confuse: 'Vida 40 ≤ 40 → "huye".', steps: ['100→70→40 → break "huye".'],
    remember: 'break permite abandonar un bucle cuando se cumple una condición del juego.'
  },
];
