/* =========================================================================
   LA MAZMORRA DEL CÓDIGO · PHP · NIVEL 13 — Cadenas (texto)
   Exclusivo de PHP: la longitud es strlen($s) (función), se accede con $s[i]
   (y $s[-1] es el último), se compara con ==, se corta con substr(), se pasa a
   mayúsculas con strtoupper(), y —a diferencia de Python/JS— se puede CAMBIAR
   una letra con $s[i] = "X" (las cadenas de PHP son mutables por posición).
   ========================================================================= */
CONTENT.php[13] = [
  {
    type: 'output', concept: 'Declarar e imprimir texto',
    code:
`$s = "Sol";
echo $s;`,
    question: '¿Qué imprime?',
    accept: ['sol'], answer: 'Sol',
    compare: { note: 'El texto es de tipo string, con $.',
      langs: [{ id: 'java', code: `String s = "Sol";` }, { id: 'python', code: `s = "Sol"` }] },
    hints: ['Imprime el texto.'], good: 'Texto guardado y mostrado.', confuse: '"Sol".', steps: ['echo $s → "Sol".'],
    remember: 'En PHP el texto se guarda en $variable y se muestra con echo.'
  },
  {
    type: 'output', concept: 'Longitud con strlen()',
    code:
`$s = "Hola";
echo strlen($s);`,
    question: '¿Qué imprime?',
    accept: ['4'], answer: '4',
    compare: { note: 'Exclusivo de PHP: la longitud se pide con la FUNCIÓN strlen($s). Java usa s.length(); JS, s.length; Python, len(s).',
      langs: [{ id: 'python', code: `len(s)   # Python` }, { id: 'js', code: `s.length   // JS` }] },
    explica: 'En PHP, para saber cuántas letras tiene un texto se usa strlen($s) ("string length"). "Hola" tiene 4 → 4.',
    hints: ['"Hola" tiene 4 letras.'], good: 'Usaste strlen().', confuse: 'strlen($s) = 4.', steps: ['strlen("Hola") = 4.'],
    remember: 'En PHP la longitud del texto es strlen($s).'
  },
  {
    type: 'output', concept: 'Carácter por posición con [ ]',
    code:
`$s = "Hola";
echo $s[0];`,
    question: '¿Qué imprime?',
    accept: ['h'], answer: 'H',
    compare: { note: 'Se accede a una letra con corchetes, como en JS. En Java se usa s.charAt(0).',
      langs: [{ id: 'java', code: `s.charAt(0)   // Java` }, { id: 'js', code: `s[0]   // JS` }] },
    explica: 'Cada letra tiene una posición desde 0. En "Hola": 0=H, 1=o, 2=l, 3=a. $s[0] da la H.',
    hints: ['$s[0] = primera letra.'], good: 'Accediste con corchetes.', confuse: '$s[0] = H.', steps: ['$s[0] = H.'],
    remember: 'En PHP, $s[i] da la letra de la posición i.'
  },
  {
    type: 'output', concept: 'Segundo carácter',
    code:
`$s = "Hola";
echo $s[1];`,
    question: '¿Qué imprime?',
    accept: ['o'], answer: 'o',
    compare: { note: 'El índice empieza en 0.',
      langs: [{ id: 'java', code: `s.charAt(1)   // Java: o` }, { id: 'js', code: `s[1]   // JS: o` }] },
    hints: ['$s[1] = segunda letra.'], good: 'Índices desde 0.', confuse: 'o.', steps: ['$s[1] = o.'],
    remember: 'El índice 1 es el segundo carácter.'
  },
  {
    type: 'output', concept: 'Concatenar con .',
    code:
`$a = "Hola";
$b = "Mundo";
echo $a . " " . $b;`,
    question: '¿Qué imprime?',
    accept: ['hola mundo'], answer: 'Hola Mundo',
    compare: { note: 'PHP une texto con . (punto). JS/Java/Python usan +.',
      langs: [{ id: 'js', code: `a + " " + b   // JS` }, { id: 'python', code: `a + " " + b   # Python` }] },
    hints: ['. une las cadenas.'], good: 'Concatenaste con .', confuse: '"Hola Mundo".', steps: ['$a . " " . $b.'],
    remember: 'En PHP el texto se une con . (punto).'
  },
  {
    type: 'output', concept: 'Longitud de otra cadena',
    code:
`$s = "abc";
echo strlen($s);`,
    question: '¿Qué imprime?',
    accept: ['3'], answer: '3',
    compare: { note: 'strlen cuenta los caracteres.',
      langs: [{ id: 'java', code: `s.length()   // Java` }, { id: 'python', code: `len(s)   # Python` }] },
    hints: ['3 letras.'], good: 'Mediste otra cadena.', confuse: '3.', steps: ['strlen("abc") = 3.'],
    remember: 'strlen($s) da la cantidad de caracteres.'
  },
  {
    type: 'output', concept: 'Comparar texto con ==',
    code:
`$a = "abc";
$b = "abc";
echo $a == $b ? "si" : "no";`,
    question: '¿Qué imprime?',
    accept: ['si'], answer: 'si',
    compare: { note: 'En PHP == compara el CONTENIDO del texto. En Java hay que usar a.equals(b); en C, strcmp.',
      langs: [{ id: 'java', code: `a.equals(b)   // Java` }, { id: 'python', code: `a == b   # Python` }] },
    explica: 'En PHP basta == para saber si dos textos son iguales: compara el contenido. "abc" == "abc" es verdadero → "si".',
    hints: ['¿"abc" == "abc"?'], good: 'Comparaste texto con ==.', confuse: 'PHP: == compara el texto.', steps: ['"abc" == "abc" → "si".'],
    remember: 'En PHP, == compara el contenido del texto (en Java se usa .equals()).'
  },
  {
    type: 'mc', concept: '¿Cómo comparar dos textos en PHP?',
    code:
`$a = "hola";
$b = "hola";`,
    question: '¿Cómo se compara su contenido en PHP?',
    options: ['$a == $b (o === para que también coincida el tipo).', '$a.equals($b) como en Java.', 'strcmp solamente.', 'No se pueden comparar.'],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'PHP usa == / ===; Java usa .equals(); C usa strcmp.',
      langs: [{ id: 'java', code: `a.equals(b)   // Java` }, { id: 'c', code: `strcmp(a, b)   // C` }] },
    hints: ['¿Qué usa PHP?'], good: 'Sabes comparar texto en PHP.', confuse: '$a == $b.', steps: ['$a == $b.'],
    remember: 'En PHP se compara texto con == (o === estricto).'
  },
  {
    type: 'output', concept: 'Cortar con substr()',
    code:
`$s = "programa";
echo substr($s, 0, 3);`,
    question: '¿Qué imprime?',
    accept: ['pro'], answer: 'pro',
    compare: { note: 'Exclusivo de PHP: substr($s, inicio, largo) saca una parte del texto: desde "inicio", "largo" caracteres. Aquí desde 0, 3 letras.',
      langs: [{ id: 'js', code: `s.substring(0,3)   // JS (fin, no largo)` }, { id: 'python', code: `s[0:3]   # Python` }] },
    explica: 'substr($s, 0, 3) toma 3 caracteres desde la posición 0: "pro". (Ojo: el tercer número es el LARGO, no la posición final.)',
    hints: ['Desde 0, 3 letras.'], good: 'Usaste substr() de PHP.', confuse: 'substr($s,0,3) = "pro".', steps: ['substr → "pro".'],
    remember: 'En PHP, substr($s, inicio, largo) saca un trozo del texto.'
  },
  {
    type: 'output', concept: 'Mayúsculas con strtoupper()',
    code:
`$s = "hola";
echo strtoupper($s);`,
    question: '¿Qué imprime?',
    accept: ['hola'], answer: 'HOLA',
    compare: { note: 'En PHP es strtoupper(); en Java/JS es .toUpperCase(); en Python, .upper().',
      langs: [{ id: 'js', code: `s.toUpperCase()   // JS` }, { id: 'python', code: `s.upper()   # Python` }] },
    hints: ['Todo a mayúsculas.'], good: 'Función de mayúsculas.', confuse: '"hola" → "HOLA".', steps: ['strtoupper → "HOLA".'],
    remember: 'En PHP: strtoupper($s) pasa a mayúsculas.'
  },
  {
    type: 'output', concept: 'Contar una letra (recorrido)',
    code:
`$s = "banana";
$c = 0;
for ($i = 0; $i < strlen($s); $i++) {
  if ($s[$i] == "a") {
    $c++;
  }
}
echo $c;`,
    question: '¿Qué imprime?',
    accept: ['3'], answer: '3',
    compare: { note: 'Recorrer con strlen($s) y $s[$i].',
      langs: [{ id: 'js', code: `// JS: s.length, s[i]` }, { id: 'java', code: `// Java: charAt` }] },
    hints: ['Cuenta las "a".'], good: 'Recorriste el texto.', confuse: '3 a.', steps: ['a en 1,3,5 → 3.'],
    remember: 'Recorrer texto: for ($i=0; $i<strlen($s); $i++) y $s[$i].'
  },
  {
    type: 'output', concept: 'Último carácter (índice negativo)',
    code:
`$s = "luz";
echo $s[-1];`,
    question: '¿Qué imprime?',
    accept: ['z'], answer: 'z',
    compare: { note: 'Exclusivo de PHP (7.1+) y Python: $s[-1] es el ÚLTIMO carácter. En Java/JS usarías s[len-1].',
      langs: [{ id: 'python', code: `s[-1]   # Python` }, { id: 'js', code: `s[s.length-1]   // JS` }] },
    explica: 'En PHP el índice -1 es la última letra. En "luz", $s[-1] es la z.',
    hints: ['-1 es el último.'], good: 'Usaste el índice negativo.', confuse: '$s[-1] = z.', steps: ['$s[-1] = z.'],
    remember: 'En PHP, $s[-1] es el último carácter.'
  },
  {
    type: 'output', concept: 'Texto con un número (interpolación)',
    code:
`$edad = 25;
echo "Edad: $edad";`,
    question: '¿Qué imprime?',
    accept: ['edad: 25', 'Edad: 25'], answer: 'Edad: 25',
    compare: { note: 'En "comillas dobles" la variable $edad se reemplaza por su valor.',
      langs: [{ id: 'js', code: '`Edad: ${edad}`   // JS' }, { id: 'python', code: `f"Edad: {edad}"   # Python` }] },
    hints: ['$edad se reemplaza.'], good: 'Usaste interpolación.', confuse: '"Edad: $edad" → "Edad: 25".', steps: ['"Edad: $edad" → "Edad: 25".'],
    remember: 'En "comillas dobles" las variables $ se reemplazan por su valor.'
  },
  {
    type: 'fill', concept: 'Completar: obtener la longitud',
    code:
`$s = "Hola";
$n = ___($s);   // longitud (4)`,
    question: 'Escribe la función que falta.',
    accept: ['strlen'], answer: 'strlen',
    compare: { note: 'En PHP la longitud es strlen($s).',
      langs: [{ id: 'java', code: `s.length()   // Java` }, { id: 'python', code: `len(s)   # Python` }] },
    hints: ['Función "string length".'], good: 'Recordaste strlen().', confuse: 'strlen($s).', steps: ['strlen("Hola") = 4.'],
    remember: 'La longitud en PHP es strlen($s).'
  },
  {
    type: 'output', concept: 'Las cadenas de PHP son mutables',
    code:
`$s = "hola";
$s[0] = "H";
echo $s;`,
    question: '¿Qué imprime?',
    accept: ['hola', 'Hola'], answer: 'Hola',
    compare: { note: 'Exclusivo de PHP: puedes CAMBIAR una letra con $s[0] = "H". En Python/JS/Java las cadenas son INMUTABLES (eso daría error o no haría nada).',
      langs: [{ id: 'python', code: `s[0] = "H"   # Python: TypeError` }, { id: 'js', code: `s[0] = "H"   // JS: no cambia` }] },
    explica: 'A diferencia de la mayoría de lenguajes, en PHP una cadena se puede modificar letra por letra: $s[0] = "H" cambia la h por H → "Hola".',
    hints: ['$s[0] cambia la primera letra.'], good: 'Viste que en PHP el texto es mutable.', confuse: '$s[0]="H" → "Hola".', steps: ['$s[0] = "H" → "Hola".'],
    remember: 'En PHP las cadenas son mutables por posición (en Python/JS/Java no).'
  },
  {
    type: 'output', concept: 'Contar vocales',
    code:
`$s = "cielo";
$v = 0;
for ($i = 0; $i < strlen($s); $i++) {
  $c = $s[$i];
  if ($c == "a" || $c == "e" || $c == "i" || $c == "o" || $c == "u") {
    $v++;
  }
}
echo $v;`,
    question: '¿Qué imprime?',
    accept: ['3'], answer: '3',
    compare: { note: 'Con strlen, $s[$i] y ||.',
      langs: [{ id: 'js', code: `// JS: ||` }, { id: 'python', code: `# Python: or` }] },
    hints: ['Vocales de "cielo".'], good: 'Filtraste vocales.', confuse: 'i, e, o → 3.', steps: ['3 vocales.'],
    remember: 'Con || se comprueban varias vocales en una condición.'
  },
  {
    type: 'output', concept: 'Buscar dentro del texto (str_contains)',
    code:
`$s = "hola";
echo str_contains($s, "l") ? "si" : "no";`,
    question: '¿Qué imprime?',
    accept: ['si'], answer: 'si',
    compare: { note: 'Exclusivo de PHP 8: str_contains($texto, $aguja) dice si la aguja aparece dentro. JS usa s.includes(); Python, "x in s".',
      langs: [{ id: 'js', code: `s.includes("l")   // JS` }, { id: 'python', code: `"l" in s   # Python` }] },
    explica: 'str_contains("hola", "l") revisa si la "l" está dentro del texto. Como sí está, el ternario da "si".',
    hints: ['¿Está la "l"?'], good: 'Buscaste con str_contains().', confuse: '"l" está → "si".', steps: ['str_contains → "si".'],
    remember: 'En PHP 8, str_contains($texto, $parte) busca dentro del texto.'
  },
  {
    type: 'output', concept: 'Trozo mayor con substr()',
    code:
`$s = "programacion";
echo substr($s, 0, 4);`,
    question: '¿Qué imprime?',
    accept: ['prog'], answer: 'prog',
    compare: { note: 'substr($s, 0, 4): desde 0, 4 letras.',
      langs: [{ id: 'js', code: `s.substring(0,4)   // JS` }, { id: 'python', code: `s[0:4]   # Python` }] },
    hints: ['Desde 0, 4 letras.'], good: 'Extrajiste 4 caracteres.', confuse: '"prog".', steps: ['substr($s,0,4) = "prog".'],
    remember: 'substr($s, inicio, largo) toma "largo" letras desde "inicio".'
  },
  {
    type: 'code', concept: 'Función que devuelve la longitud',
    code: '// (sin código previo)',
    question: 'Escribe en PHP una función largo($s) que devuelva la longitud del texto $s.',
    accept: [], answer:
`function largo($s) {
  return strlen($s);
}`,
    selfCheck: true,
    compare: { note: 'En PHP se usa strlen($s).',
      langs: [{ id: 'java', code: `return s.length();   // Java` }, { id: 'python', code: `return len(s)   # Python` }] },
    hints: ['Devuelve strlen($s).'], good: 'Usaste strlen().', confuse: 'return strlen($s).', steps: ['function largo($s) { return strlen($s); }'],
    remember: 'En PHP la longitud es strlen($s).'
  },
  {
    type: 'output', concept: 'Mini reto de juego (puntos por nombre)',
    code:
`$nombre = "Link";
$score = strlen($nombre) * 10;
echo $score;`,
    question: '¿Cuántos puntos da el nombre?',
    accept: ['40'], answer: '40',
    compare: { note: 'Con strlen($nombre).',
      langs: [{ id: 'java', code: `nombre.length()*10   // Java` }, { id: 'python', code: `len(nombre)*10   # Python` }] },
    hints: ['4 letras × 10.'], good: 'Usaste strlen() para puntuar.', confuse: '"Link" = 4 → 40.', steps: ['4 × 10 = 40.'],
    remember: 'strlen($nombre) da el número de caracteres.'
  },
];
