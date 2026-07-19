/* =========================================================================
   LA MAZMORRA DEL CÓDIGO · PHP · NIVEL 2 — Condicionales
   if ($cond) { ... } elseif (...) { ... } else { ... } — con $, llaves y ;.
   Exclusivo de PHP: tiene == (compara valor, convierte tipos) y === (estricto,
   también compara el tipo), igual que JS; y además de &&/||/! acepta las
   palabras and/or/not. El "si no, si" es elseif (una sola palabra).
   ========================================================================= */
CONTENT.php[2] = [
  {
    type: 'output', concept: 'if simple',
    code:
`$edad = 20;
if ($edad >= 18) {
  echo "mayor";
}`,
    question: '¿Qué imprime?',
    accept: ['mayor'], answer: 'mayor',
    compare: { note: 'if con $ y llaves, como C/Java/JS (Python usa : e indentación).',
      langs: [{ id: 'c', code: `if (edad >= 18) {...}` }, { id: 'python', code: `if edad >= 18:` }] },
    explica: 'En PHP el if se escribe con la condición entre paréntesis y el bloque entre llaves { }. Como 20 >= 18 es verdadero, imprime "mayor".',
    hints: ['¿20 >= 18?'], good: 'Condición verdadera ejecuta el bloque.', confuse: 'Se cumple → "mayor".', steps: ['20>=18 → "mayor".'],
    remember: 'En PHP: if ($cond) { ... } (con $ y llaves).'
  },
  {
    type: 'output', concept: 'if / else',
    code:
`$vida = 5;
if ($vida > 10) {
  echo "bien";
} else {
  echo "peligro";
}`,
    question: '¿Qué imprime?',
    accept: ['peligro'], answer: 'peligro',
    compare: { note: 'else es igual en todos.',
      langs: [{ id: 'js', code: `if (vida > 10) {...} else {...}` }, { id: 'python', code: `if vida > 10: ... else: ...` }] },
    hints: ['¿5 > 10?'], good: 'else cubre el caso contrario.', confuse: 'No se cumple → else.', steps: ['5>10 falso → "peligro".'],
    remember: 'else se ejecuta cuando la condición es falsa.'
  },
  {
    type: 'output', concept: 'Cadena if / elseif / else',
    code:
`$n = 75;
if ($n >= 90) {
  echo "A";
} elseif ($n >= 70) {
  echo "B";
} else {
  echo "C";
}`,
    question: '¿Qué imprime?',
    accept: ['b', 'B'], answer: 'B',
    compare: { note: 'Exclusivo de PHP: el "si no, si" se escribe elseif (junto). C/Java/JS usan "else if" (separado); Python, elif.',
      langs: [{ id: 'js', code: `} else if (n >= 70) {   // JS` }, { id: 'python', code: `elif n >= 70:   # Python` }] },
    explica: 'En PHP, encadenar condiciones se hace con elseif (todo junto). 75 no es >= 90, pero sí >= 70 → imprime "B".',
    hints: ['¿75>=90? ¿75>=70?'], good: 'Tomaste la rama correcta.', confuse: '75≥70 → "B".', steps: ['elseif 75>=70 → "B".'],
    remember: 'En PHP el "si no, si" es elseif (una palabra).'
  },
  {
    type: 'output', concept: 'Operador && (Y)',
    code:
`$edad = 20;
$dinero = 100;
if ($edad >= 18 && $dinero >= 50) {
  echo "entra";
}`,
    question: '¿Qué imprime?',
    accept: ['entra'], answer: 'entra',
    compare: { note: 'PHP usa && (y también "and"). Python usa la palabra and.',
      langs: [{ id: 'c', code: `if (edad>=18 && dinero>=50)` }, { id: 'python', code: `if edad>=18 and dinero>=50:` }] },
    hints: ['Las dos se cumplen.'], good: '&& exige ambas verdaderas.', confuse: 'Ambas sí → "entra".', steps: ['18 y 50 ok → "entra".'],
    remember: 'En PHP, && es el "Y" (las dos condiciones verdaderas).'
  },
  {
    type: 'output', concept: 'Operador || (O)',
    code:
`$llave = false;
$nivel = 5;
if ($llave || $nivel >= 5) {
  echo "abre";
}`,
    question: '¿Qué imprime?',
    accept: ['abre'], answer: 'abre',
    compare: { note: '|| es el "O" (basta una). PHP también acepta la palabra "or".',
      langs: [{ id: 'js', code: `if (llave || nivel >= 5)` }, { id: 'python', code: `if llave or nivel >= 5:` }] },
    hints: ['Basta una verdadera.'], good: '|| con que una baste.', confuse: 'nivel>=5 → "abre".', steps: ['una verdadera → "abre".'],
    remember: 'En PHP, || es el "O" (basta que una se cumpla).'
  },
  {
    type: 'output', concept: 'Negación !',
    code:
`$bloqueado = false;
if (!$bloqueado) {
  echo "pasa";
}`,
    question: '¿Qué imprime?',
    accept: ['pasa'], answer: 'pasa',
    compare: { note: '! invierte (PHP también acepta "not"). Python usa la palabra not.',
      langs: [{ id: 'js', code: `if (!bloqueado)` }, { id: 'python', code: `if not bloqueado:` }] },
    hints: ['! invierte false a true.'], good: 'Negaste el valor.', confuse: '!false = true → "pasa".', steps: ['!false → "pasa".'],
    remember: 'En PHP, ! niega (también existe "not").'
  },
  {
    type: 'output', concept: 'Comparación con == (flexible)',
    code:
`$a = "5";
$b = 5;
if ($a == $b) {
  echo "iguales";
}`,
    question: '¿Qué imprime?',
    accept: ['iguales'], answer: 'iguales',
    compare: { note: 'Exclusivo de PHP/JS: == compara el VALOR convirtiendo tipos, así "5" == 5 es verdadero. En Python "5" == 5 es falso (no convierte).',
      langs: [{ id: 'js', code: `"5" == 5   // JS: true` }, { id: 'python', code: `"5" == 5   # Python: False` }] },
    explica: 'El == de PHP es "flexible": antes de comparar convierte los tipos. Por eso el texto "5" y el número 5 se consideran iguales → imprime "iguales".',
    hints: ['== convierte tipos.'], good: 'Viste el == flexible.', confuse: '"5" == 5 → verdadero.', steps: ['== convierte → iguales.'],
    remember: 'En PHP, == compara el valor convirtiendo tipos ("5" == 5 es verdadero).'
  },
  {
    type: 'output', concept: 'Comparación estricta ===',
    code:
`$a = "5";
$b = 5;
if ($a === $b) {
  echo "iguales";
} else {
  echo "distintos";
}`,
    question: '¿Qué imprime?',
    accept: ['distintos'], answer: 'distintos',
    compare: { note: 'Exclusivo de PHP/JS: === compara valor Y tipo. "5" (texto) === 5 (número) es falso porque son de tipos distintos.',
      langs: [{ id: 'js', code: `"5" === 5   // JS: false` }, { id: 'python', code: `# Python no tiene ===; == ya es estricto` }] },
    explica: 'El === es estricto: exige que el valor Y el tipo coincidan. "5" es texto y 5 es número, así que NO son estrictamente iguales → "distintos".',
    hints: ['=== exige mismo tipo.'], good: 'Usaste la comparación estricta.', confuse: '"5" === 5 → falso.', steps: ['Distinto tipo → "distintos".'],
    remember: 'En PHP, === compara valor y tipo (es el más seguro).'
  },
  {
    type: 'mc', concept: '== vs === en PHP',
    code:
`"5" == 5    // ?
"5" === 5   // ?`,
    question: '¿Qué diferencia hay?',
    options: [
      '== compara el valor convirtiendo tipos (true); === compara valor Y tipo (false).',
      'Son iguales.', '=== convierte tipos.', '== da error.'
    ],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Igual que en JS. La recomendación general es usar === para evitar sorpresas con los tipos.',
      langs: [{ id: 'js', code: `// JS: == flexible, === estricto` }] },
    hints: ['Uno mira el tipo, el otro no.'], good: 'Distinguiste == de ===.', confuse: '==: solo valor; ===: valor + tipo.', steps: ['== true; === false.'],
    remember: 'En PHP: == flexible (convierte tipos); === estricto (valor + tipo).'
  },
  {
    type: 'output', concept: 'Condiciones anidadas',
    code:
`$vida = 30;
$escudo = true;
if ($vida > 0) {
  if ($escudo) {
    echo "protegido";
  }
}`,
    question: '¿Qué imprime?',
    accept: ['protegido'], answer: 'protegido',
    compare: { note: 'Un if dentro de otro, igual que en todos.',
      langs: [{ id: 'c', code: `// C: igual` }, { id: 'js', code: `// JS: igual` }] },
    hints: ['Ambos verdaderos.'], good: 'Anidaste condiciones.', confuse: 'Vida>0 y escudo → "protegido".', steps: ['Ambos → "protegido".'],
    remember: 'Un if puede contener otro if.'
  },
  {
    type: 'output', concept: 'Operador ternario ?:',
    code:
`$vida = 5;
echo $vida > 0 ? "vivo" : "muerto";`,
    question: '¿Qué imprime?',
    accept: ['vivo'], answer: 'vivo',
    compare: { note: 'PHP tiene el ternario cond ? a : b (como C/Java/JS). Python usa "a if cond else b".',
      langs: [{ id: 'js', code: `vida > 0 ? "vivo" : "muerto"` }, { id: 'python', code: `"vivo" if vida > 0 else "muerto"` }] },
    hints: ['¿5 > 0?'], good: 'Usaste el ternario.', confuse: 'Verdadero → "vivo".', steps: ['5>0 → "vivo".'],
    remember: 'En PHP: cond ? siVerdadero : siFalso.'
  },
  {
    type: 'output', concept: 'La palabra "and"',
    code:
`$a = true;
$b = true;
if ($a and $b) {
  echo "ambos";
}`,
    question: '¿Qué imprime?',
    accept: ['ambos'], answer: 'ambos',
    compare: { note: 'Exclusivo de PHP: además de &&, acepta la palabra "and" (y "or", "not"). Funciona como &&, pero con menor prioridad.',
      langs: [{ id: 'python', code: `if a and b:   # Python solo tiene and` }, { id: 'js', code: `if (a && b)   // JS solo tiene &&` }] },
    explica: 'PHP es flexible: puedes escribir && o la palabra "and"; ambas significan "Y". (Tiene lo mejor de C y de Python.)',
    hints: ['"and" es como &&.'], good: 'Conociste el "and" de PHP.', confuse: 'and = && → "ambos".', steps: ['true and true → "ambos".'],
    remember: 'PHP acepta && y también la palabra "and" (igual con || / "or").'
  },
  {
    type: 'output', concept: 'Comparación >=',
    code:
`$puntos = 50;
if ($puntos >= 50) {
  echo "premio";
}`,
    question: '¿Qué imprime?',
    accept: ['premio'], answer: 'premio',
    compare: { note: '>= incluye el límite, igual en todos.',
      langs: [{ id: 'c', code: `// C: igual` }, { id: 'python', code: `# Python: igual` }] },
    hints: ['¿50 >= 50?'], good: '>= incluye el borde.', confuse: '50>=50 verdadero → "premio".', steps: ['50>=50 → "premio".'],
    remember: '>= incluye el valor del límite.'
  },
  {
    type: 'fill', concept: 'Completar la condición',
    code:
`$temp = 40;
if ($temp ___ 38) {   // queremos "fiebre" si pasa de 38
  echo "fiebre";
}`,
    question: 'Escribe el operador que falta.',
    accept: ['>', '>='], answer: '>',
    compare: { note: 'Mayor que: > .',
      langs: [{ id: 'js', code: `if (temp > 38)` }, { id: 'python', code: `if temp > 38:` }] },
    hints: ['"Pasa de 38" = mayor que 38.'], good: 'Operador correcto.', confuse: 'temp > 38.', steps: ['$temp > 38.'],
    remember: '> es "mayor que".'
  },
  {
    type: 'mc', concept: 'PHP tiene &&/||/! Y and/or/not',
    code:
`if ($a && $b) ...
if ($a and $b) ...`,
    question: '¿Cuál es cierto en PHP?',
    options: [
      'PHP acepta ambas formas: los símbolos &&, ||, ! y también las palabras and, or, not.',
      'Solo acepta && como C.', 'Solo acepta "and" como Python.', 'No tiene operadores lógicos.'
    ],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'PHP combina el estilo de C (&&/||/!) con el de Python (and/or/not).',
      langs: [{ id: 'c', code: `// C: solo && || !` }, { id: 'python', code: `# Python: solo and or not` }] },
    hints: ['¿Símbolos, palabras o ambos?'], good: 'PHP acepta ambas notaciones.', confuse: 'Ambas: símbolos y palabras.', steps: ['&& y "and" sirven.'],
    remember: 'PHP tiene &&/||/! y también and/or/not.'
  },
  {
    type: 'output', concept: 'Validación de rango con &&',
    code:
`$n = 75;
if ($n >= 0 && $n <= 100) {
  echo "valido";
} else {
  echo "fuera";
}`,
    question: '¿Qué imprime?',
    accept: ['valido'], answer: 'valido',
    compare: { note: 'Rango con && (dos comparaciones).',
      langs: [{ id: 'c', code: `// C: igual` }, { id: 'js', code: `// JS: igual` }] },
    hints: ['¿0..100?'], good: 'Validaste un rango.', confuse: '0≤75≤100 → "valido".', steps: ['Ambas ok → "valido".'],
    remember: 'Rango: $n >= min && $n <= max.'
  },
  {
    type: 'output', concept: 'Comparar texto con ==',
    code:
`$clave = "abc";
if ($clave == "abc") {
  echo "ok";
}`,
    question: '¿Qué imprime?',
    accept: ['ok'], answer: 'ok',
    compare: { note: 'En PHP el == compara el CONTENIDO del texto (como Python/JS). En Java/C no sirve == para texto.',
      langs: [{ id: 'java', code: `clave.equals("abc")   // Java` }, { id: 'python', code: `clave == "abc"   # Python` }] },
    hints: ['¿"abc" == "abc"?'], good: 'Comparaste texto con ==.', confuse: 'PHP: == compara el texto.', steps: ['"abc" == "abc" → "ok".'],
    remember: 'En PHP, == compara el contenido del texto (en Java se usa .equals()).'
  },
  {
    type: 'output', concept: 'Operador ?? (valor por defecto)',
    code:
`$nombre = null;
echo $nombre ?? "Invitado";`,
    question: '¿Qué imprime?',
    accept: ['invitado', 'Invitado'], answer: 'Invitado',
    compare: { note: 'Exclusivo de PHP/JS: ?? da el valor de la derecha si el de la izquierda es null. Muy usado para valores por defecto.',
      langs: [{ id: 'js', code: `nombre ?? "Invitado"   // JS: igual` }, { id: 'python', code: `nombre or "Invitado"   # Python: se usa or` }] },
    explica: 'El operador ?? significa "si esto es null, usa lo de la derecha". Como $nombre es null, imprime "Invitado".',
    hints: ['$nombre es null.'], good: 'Usaste ?? para un valor por defecto.', confuse: 'null ?? "Invitado" → "Invitado".', steps: ['null ?? "Invitado" → "Invitado".'],
    remember: 'En PHP, $x ?? $y da $y si $x es null (valor por defecto).'
  },
  {
    type: 'code', concept: 'Escribir un if / else',
    code:
`$vida = 0;
// imprime "game over" si la vida es 0 o menos; si no, "sigue"`,
    question: 'Escribe el if/else en PHP.',
    accept: [], answer:
`if ($vida <= 0) {
  echo "game over";
} else {
  echo "sigue";
}`,
    selfCheck: true,
    compare: { note: 'Con $, llaves y ;.',
      langs: [{ id: 'js', code: `if (vida <= 0) {...} else {...}` }, { id: 'python', code: `if vida <= 0: ... else: ...` }] },
    hints: ['if ($vida <= 0) { ... } else { ... }'], good: 'Estructura if/else correcta.', confuse: 'No olvides $ y ;.', steps: ['if ($vida <= 0) { echo "game over"; } else { echo "sigue"; }'],
    remember: 'En PHP: if ($cond) { ... } else { ... }.'
  },
  {
    type: 'output', concept: 'Mini reto de juego (decisión de combate)',
    code:
`$vida = 25;
$pocion = 1;
if ($vida < 30 && $pocion >= 1) {
  echo "curar";
} else {
  echo "atacar";
}`,
    question: '¿Qué imprime?',
    accept: ['curar'], answer: 'curar',
    compare: { note: 'Decisión con && (dos condiciones).',
      langs: [{ id: 'c', code: `// C: "curar"` }, { id: 'js', code: `// JS: "curar"` }] },
    hints: ['Vida baja y hay poción.'], good: 'IA simple de combate.', confuse: 'Ambas ok → "curar".', steps: ['25<30 y poción → "curar".'],
    remember: 'Combinar condiciones modela decisiones del juego.'
  },
];
