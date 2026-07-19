/* =========================================================================
   LA MAZMORRA DEL CÓDIGO · PHP · NIVEL 12 — switch / match
   PHP SÍ tiene el switch clásico (con break y fall-through, como C/Java/JS).
   Y desde PHP 8 tiene match: una expresión que DEVUELVE un valor, compara con
   === (estricto), no tiene fall-through y separa los casos con => y comas.
   ========================================================================= */
CONTENT.php[12] = [
  {
    type: 'output', concept: 'switch básico',
    code:
`$op = 2;
switch ($op) {
  case 1:
    echo "uno";
    break;
  case 2:
    echo "dos";
    break;
  default:
    echo "otro";
}`,
    question: '¿Qué imprime?',
    accept: ['dos'], answer: 'dos',
    compare: { note: 'PHP tiene switch igual que C/Java/JS (con break). Python NO lo tiene (usa if/elif o match/case).',
      langs: [{ id: 'c', code: `switch (op){ case 2: ... }   // C` }, { id: 'python', code: `# Python: no hay switch` }] },
    explica: 'switch compara $op con cada case. Como $op es 2, entra a "case 2", imprime "dos" y el break corta. (default sería el caso por defecto.)',
    hints: ['$op = 2.'], good: 'Usaste switch.', confuse: 'case 2 → "dos".', steps: ['$op=2 → "dos".'],
    remember: 'PHP tiene switch ($v) { case ...: ...; break; default: ... }.'
  },
  {
    type: 'output', concept: 'switch con default',
    code:
`$op = 9;
switch ($op) {
  case 1:
    echo "uno";
    break;
  default:
    echo "otro";
}`,
    question: '¿Qué imprime?',
    accept: ['otro'], answer: 'otro',
    compare: { note: 'default es el caso "por defecto" (como else).',
      langs: [{ id: 'c', code: `default:   // C` }, { id: 'js', code: `default:   // JS` }] },
    hints: ['¿Hay case 9?'], good: 'default atrapa lo demás.', confuse: 'No hay case 9 → default.', steps: ['default → "otro".'],
    remember: 'default cubre los casos no contemplados.'
  },
  {
    type: 'output', concept: 'Fall-through (sin break cae)',
    code:
`$op = 1;
switch ($op) {
  case 1:
    echo "uno";
  case 2:
    echo "dos";
    break;
}`,
    question: '¿Qué imprime?',
    accept: ['unodos'], answer: 'unodos',
    compare: { note: 'Igual que C/Java/JS: sin break, la ejecución "cae" al siguiente case. (En match de PHP eso NO pasa.)',
      langs: [{ id: 'c', code: `// C: mismo fall-through` }, { id: 'python', code: `# Python: match no cae` }] },
    explica: 'El case 1 no tiene break, así que tras imprimir "uno" la ejecución continúa al case 2 e imprime "dos": "unodos". Ese "caerse" se llama fall-through.',
    hints: ['¿El case 1 tiene break?'], good: 'Detectaste el fall-through.', confuse: 'Sin break cae a case 2 → "unodos".', steps: ['case 1 sin break → también "dos".'],
    remember: 'En switch, sin break un case "cae" al siguiente (fall-through).'
  },
  {
    type: 'output', concept: 'Agrupar casos (apilando)',
    code:
`$n = 2;
switch ($n) {
  case 1:
  case 2:
  case 3:
    echo "bajo";
    break;
  default:
    echo "alto";
}`,
    question: '¿Qué imprime?',
    accept: ['bajo'], answer: 'bajo',
    compare: { note: 'Apilar case 1: case 2: case 3: (sin código entre ellos) hace que compartan el mismo bloque.',
      langs: [{ id: 'c', code: `case 1: case 2: case 3:   // C` }, { id: 'js', code: `// JS: igual` }] },
    hints: ['1, 2 o 3 → "bajo".'], good: 'Agrupaste casos.', confuse: 'n=2 → "bajo".', steps: ['case 1/2/3 → "bajo".'],
    remember: 'Apilar cases (sin break) los une en un mismo bloque.'
  },
  {
    type: 'output', concept: 'switch sobre texto',
    code:
`$dia = "lunes";
switch ($dia) {
  case "lunes":
    echo "inicio";
    break;
  case "viernes":
    echo "casi";
    break;
}`,
    question: '¿Qué imprime?',
    accept: ['inicio'], answer: 'inicio',
    compare: { note: 'PHP permite switch sobre texto (como Java/JS). En C el switch solo acepta números/char.',
      langs: [{ id: 'java', code: `switch (dia){ case "lunes": ... }   // Java` }, { id: 'c', code: `// C: switch no acepta cadenas` }] },
    hints: ['dia es "lunes".'], good: 'switch sobre texto.', confuse: '"lunes" → "inicio".', steps: ['case "lunes" → "inicio".'],
    remember: 'En PHP el switch también funciona con texto.'
  },
  {
    type: 'mc', concept: '¿Por qué el break en switch?',
    code:
`switch ($x) {
  case 1:
    echo "uno";
    break;   // <- ¿por qué?
  case 2:
    echo "dos";
}`,
    question: '¿Para qué sirve el break?',
    options: [
      'Para salir del switch y NO caer al siguiente case (evitar el fall-through).',
      'Es decorativo.', 'Termina el programa.', 'Repite el case.'
    ],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Sin break, la ejecución sigue a los siguientes case.',
      langs: [{ id: 'c', code: `// C: igual` }, { id: 'js', code: `// JS: igual` }] },
    hints: ['¿Qué pasa sin él?'], good: 'Entendiste el rol del break.', confuse: 'Evita caer al siguiente case.', steps: ['break sale del switch.'],
    remember: 'El break evita que un case caiga al siguiente.'
  },
  {
    type: 'output', concept: 'match (PHP 8) devuelve un valor',
    code:
`$x = 2;
$r = match ($x) {
  1 => "uno",
  2 => "dos",
  default => "otro",
};
echo $r;`,
    question: '¿Qué imprime?',
    accept: ['dos'], answer: 'dos',
    compare: { note: 'Exclusivo de PHP 8: match es una expresión que DEVUELVE un valor (se asigna a $r). Usa => y comas, y default para el resto.',
      langs: [{ id: 'python', code: `match x:   # Python 3.10 (parecido)` }, { id: 'js', code: `// JS: switch (no devuelve valor)` }] },
    explica: 'match compara $x y DEVUELVE el valor del brazo que coincide. Como $x es 2, devuelve "dos", que se guarda en $r e imprime. Cada brazo es valor => resultado.',
    hints: ['$x = 2 → ?'], good: 'Usaste match (devuelve valor).', confuse: '2 => "dos".', steps: ['match: 2 => "dos".'],
    remember: 'match (PHP 8) es una expresión que devuelve un valor (valor => resultado).'
  },
  {
    type: 'output', concept: 'match con default',
    code:
`$x = 9;
echo match ($x) {
  1 => "uno",
  default => "otro",
};`,
    question: '¿Qué imprime?',
    accept: ['otro'], answer: 'otro',
    compare: { note: 'En match, default cubre lo no listado. Si NO pones default y nada coincide, match da un error (a diferencia del switch).',
      langs: [{ id: 'python', code: `case _:   # Python` }, { id: 'js', code: `default:   // JS switch` }] },
    hints: ['¿Hay un brazo para 9?'], good: 'default en match.', confuse: 'No hay 9 → default → "otro".', steps: ['default → "otro".'],
    remember: 'En match, default es el caso por defecto (y conviene incluirlo siempre).'
  },
  {
    type: 'mc', concept: 'match NO tiene fall-through',
    code:
`$r = match ($x) {
  1 => "uno",
  2 => "dos",
};`,
    question: '¿Necesita break como el switch?',
    options: [
      'No: match no tiene fall-through; solo se ejecuta el brazo que coincide. No usa break.',
      'Sí, igual que switch.', 'A veces.', 'Hay que poner break al final.'
    ],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Diferencia clave: el switch "cae" sin break; match no. Por eso match es más seguro.',
      langs: [{ id: 'python', code: `# Python: match tampoco cae` }, { id: 'js', code: `// JS: switch sí necesita break` }] },
    hints: ['¿match cae al siguiente brazo?'], good: 'match no necesita break.', confuse: 'Solo corre el brazo que coincide.', steps: ['match no tiene fall-through.'],
    remember: 'match no tiene fall-through (no usa break); el switch sí.'
  },
  {
    type: 'output', concept: 'match agrupando con comas',
    code:
`$n = 2;
echo match ($n) {
  1, 2, 3 => "bajo",
  default => "alto",
};`,
    question: '¿Qué imprime?',
    accept: ['bajo'], answer: 'bajo',
    compare: { note: 'Exclusivo de PHP 8: en match, "1, 2, 3 => ..." agrupa varios valores en un mismo brazo separándolos con comas.',
      langs: [{ id: 'python', code: `case 1 | 2 | 3:   # Python` }, { id: 'c', code: `case 1: case 2: case 3:   // C` }] },
    explica: 'En match puedes listar varios valores con comas: "1, 2, 3 => bajo" coincide si $n es 1, 2 o 3. Como es 2, devuelve "bajo".',
    hints: ['1, 2 o 3 → "bajo".'], good: 'Agrupaste valores en match.', confuse: 'n=2 → "bajo".', steps: ['1,2,3 => "bajo".'],
    remember: 'En match, "1, 2, 3 => ..." agrupa varios valores con comas.'
  },
  {
    type: 'output', concept: 'Calculadora con switch',
    code:
`$a = 8;
$b = 2;
$op = "*";
switch ($op) {
  case "+": $r = $a + $b; break;
  case "*": $r = $a * $b; break;
  default:  $r = 0;
}
echo $r;`,
    question: '¿Qué imprime?',
    accept: ['16'], answer: '16',
    compare: { note: 'switch sobre el operador.',
      langs: [{ id: 'c', code: `// C: switch` }, { id: 'js', code: `// JS: switch` }] },
    hints: ['op es la multiplicación.'], good: 'Calculadora con switch.', confuse: '8·2 = 16.', steps: ['case "*" → 16.'],
    remember: 'switch sobre el operador arma una calculadora.'
  },
  {
    type: 'mc', concept: 'switch vs match',
    code:
`switch ($x) { case 1: ...; break; }
$r = match ($x) { 1 => ... };`,
    question: '¿Qué diferencia clave hay?',
    options: [
      'switch ejecuta instrucciones (necesita break, usa ==); match DEVUELVE un valor, no tiene fall-through y compara con === (estricto).',
      'Son idénticos.', 'match necesita break.', 'switch devuelve un valor.'
    ],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'match es más moderno y seguro; switch es el clásico de toda la vida.',
      langs: [{ id: 'js', code: `// JS: solo switch` }, { id: 'python', code: `# Python: solo match/case` }] },
    hints: ['¿Cuál devuelve un valor?'], good: 'Distinguiste switch de match.', confuse: 'switch: ejecuta/break/==. match: devuelve/===.', steps: ['switch ejecuta; match devuelve.'],
    remember: 'switch ejecuta (break, ==); match devuelve un valor (sin break, ===).'
  },
  {
    type: 'fill', concept: 'Completar el caso por defecto del switch',
    code:
`switch ($x) {
  case 1:
    echo "uno";
    break;
  ___:
    echo "otro";
}`,
    question: 'Escribe la palabra del caso por defecto.',
    accept: ['default'], answer: 'default',
    compare: { note: 'En switch/match el por defecto es default.',
      langs: [{ id: 'c', code: `default:   // C` }, { id: 'python', code: `case _:   # Python` }] },
    hints: ['El caso por defecto.'], good: 'Recordaste default.', confuse: 'default:', steps: ['default: echo "otro";'],
    remember: 'El caso por defecto del switch es default.'
  },
  {
    type: 'mc', concept: 'match compara con === (estricto)',
    code:
`$x = "1";   // texto
echo match ($x) {
  1 => "numero",
  "1" => "texto",
};`,
    question: '¿Qué imprime y por qué?',
    options: [
      '"texto": match usa === (estricto), así que el "1" (texto) NO coincide con 1 (número), sino con "1".',
      '"numero".', 'Da error.', '"1".'
    ],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Exclusivo de PHP: match compara con === (tipo incluido). El switch, en cambio, usa == (flexible).',
      langs: [{ id: 'js', code: `// JS: switch usa ===` }, { id: 'python', code: `# Python: match compara valor` }] },
    explica: 'match es estricto (===): "1" es texto y 1 es número, así que no son iguales. Coincide con el brazo "1" → "texto".',
    hints: ['¿"1" === 1?'], good: 'Viste que match es estricto.', confuse: 'match usa === → "texto".', steps: ['"1" === "1" → "texto".'],
    remember: 'match compara con === (estricto, mira el tipo); switch usa == (flexible).'
  },
  {
    type: 'output', concept: 'Efecto de un objeto con switch',
    code:
`$item = 2;
$vida = 50;
switch ($item) {
  case 1: $vida += 20; break;
  case 2: $vida += 50; break;
  case 3: $vida -= 10; break;
}
echo $vida;`,
    question: '¿Con cuánta vida queda?',
    accept: ['100'], answer: '100',
    compare: { note: 'switch elige el efecto del objeto.',
      langs: [{ id: 'c', code: `// C: switch` }, { id: 'js', code: `// JS: switch` }] },
    hints: ['item 2 = +50.'], good: 'Efecto de objetos con switch.', confuse: '50+50 = 100.', steps: ['case 2 → +50 → 100.'],
    remember: 'switch resuelve qué efecto aplica cada objeto.'
  },
  {
    type: 'output', concept: 'Día con match',
    code:
`$dia = "sab";
echo match ($dia) {
  "sab", "dom" => "finde",
  default => "laboral",
};`,
    question: '¿Qué imprime?',
    accept: ['finde'], answer: 'finde',
    compare: { note: 'match con valores agrupados sobre texto.',
      langs: [{ id: 'python', code: `case "sab" | "dom":   # Python` }, { id: 'js', code: `// JS: switch` }] },
    hints: ['"sab" está en el grupo del finde.'], good: 'match sobre texto agrupado.', confuse: '"sab" → "finde".', steps: ['"sab","dom" => "finde".'],
    remember: 'match agrupa también valores de texto con comas.'
  },
  {
    type: 'mc', concept: 'PHP sí tiene switch (Python no)',
    code:
`// elegir entre muchos casos`,
    question: '¿Cuál es cierto?',
    options: [
      'PHP tiene switch (como C/Java/JS) Y además match (PHP 8). Python NO tiene switch: usa if/elif o match/case.',
      'Ni PHP ni Python tienen switch.', 'Solo Python tiene switch.', 'PHP solo tiene if/elif.'
    ],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'PHP es de los más completos aquí: ofrece switch y match.',
      langs: [{ id: 'python', code: `# Python: sin switch` }, { id: 'js', code: `// JS: switch (sin match)` }] },
    hints: ['¿Quién tiene switch?'], good: 'Ubicaste a PHP frente a Python.', confuse: 'PHP: switch + match; Python: no switch.', steps: ['PHP tiene switch y match.'],
    remember: 'PHP tiene switch y match; Python no tiene switch.'
  },
  {
    type: 'code', concept: 'Escribir un switch',
    code:
`$op = 1;
// 1 -> "A", 2 -> "B", cualquier otro -> "X"`,
    question: 'Escribe el switch en PHP para op: 1→"A", 2→"B", default→"X".',
    accept: [], answer:
`switch ($op) {
  case 1:
    echo "A";
    break;
  case 2:
    echo "B";
    break;
  default:
    echo "X";
}`,
    selfCheck: true,
    compare: { note: 'Con case, break y default.',
      langs: [{ id: 'c', code: `switch (op){...}   // C` }, { id: 'js', code: `// JS: switch` }] },
    hints: ['case 1: ... break; case 2: ... break; default: ...'], good: 'switch completo.', confuse: 'No olvides los break.', steps: ['switch ($op) { case 1: echo "A"; break; ... default: echo "X"; }'],
    remember: 'switch ($v) { case X: ...; break; default: ...; }.'
  },
  {
    type: 'output', concept: 'match que devuelve un número',
    code:
`$nivel = 2;
$bonus = match ($nivel) {
  1 => 10,
  2 => 20,
  3 => 30,
};
echo $bonus;`,
    question: '¿Qué imprime?',
    accept: ['20'], answer: '20',
    compare: { note: 'match devuelve cualquier tipo de valor (aquí un número) que se guarda en $bonus.',
      langs: [{ id: 'python', code: `# Python: match/case` }, { id: 'js', code: `// JS: switch o un objeto` }] },
    hints: ['nivel 2 → ?'], good: 'match devolvió un número.', confuse: '2 => 20.', steps: ['match: 2 => 20.'],
    remember: 'match puede devolver números, texto o cualquier valor.'
  },
  {
    type: 'output', concept: 'Mini reto de juego (comando con match)',
    code:
`$comando = "curar";
$vida = 40;
$vida += match ($comando) {
  "curar" => 30,
  "dano" => -30,
  default => 0,
};
echo $vida;`,
    question: '¿Con cuánta vida queda?',
    accept: ['70'], answer: '70',
    compare: { note: 'match DEVUELVE el valor que se suma a la vida: ideal para mapear comando → efecto.',
      langs: [{ id: 'python', code: `# Python: match/case` }, { id: 'js', code: `// JS: switch o objeto` }] },
    hints: ['"curar" devuelve 30.'], good: 'Usaste match para mapear comando → efecto.', confuse: '40 + 30 = 70.', steps: ['match → 30; 40+30 = 70.'],
    remember: 'match brilla para convertir un comando en su efecto (devuelve el valor).'
  },
];
