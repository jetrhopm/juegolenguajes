/* =========================================================================
   LA MAZMORRA DEL CÓDIGO · PHP · NIVEL 9 — Depuración
   Errores típicos de PHP: olvidar el $, usar = en vez de == en un if, usar +
   en vez de . para texto, índices/variables inexistentes (Warning + null), y
   que foreach ($a as $x) trabaja con una COPIA (no modifica el array).
   ========================================================================= */
CONTENT.php[9] = [
  {
    type: 'mc', concept: 'Olvidar el $ de la variable',
    code:
`monedas = 5;   // <-- bug
echo $monedas;`,
    question: '¿Cuál es el error?',
    options: [
      'Falta el $: en PHP las variables se escriben con $ (debe ser $monedas = 5;).',
      'Falta un ; .', 'monedas es palabra reservada.', 'No hay error.'
    ],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Exclusivo de PHP: toda variable lleva $. Sin él, PHP lo toma como una constante inexistente y da error.',
      langs: [{ id: 'js', code: `let monedas = 5;   // JS: sin $` }, { id: 'python', code: `monedas = 5   # Python: sin $` }] },
    hints: ['¿Cómo se escriben las variables en PHP?'], good: 'Detectaste el $ faltante.', confuse: 'Debe ser $monedas.', steps: ['$monedas = 5;'],
    remember: 'En PHP toda variable empieza con $.'
  },
  {
    type: 'mc', concept: '= en vez de == en un if',
    code:
`$x = 3;
if ($x = 5) {   // <-- bug
  echo "es cinco";
}`,
    question: '¿Qué problema hay?',
    options: [
      'Un solo = ASIGNA 5 a $x (no compara). Como 5 es "verdadero", el if siempre entra. Debe ser ==.',
      'Da error de sintaxis.', 'Compara bien.', 'Nunca entra al if.'
    ],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Como en C: PHP SÍ permite = dentro del if, así que el bug es silencioso. Python directamente da SyntaxError (te protege).',
      langs: [{ id: 'c', code: `if (x = 5)   // C: mismo bug silencioso` }, { id: 'python', code: `if x = 5:   # Python: SyntaxError` }] },
    explica: 'Con un solo = le ASIGNAS 5 a $x en vez de compararlo. El resultado (5) cuenta como verdadero, así que el if siempre se ejecuta. Para comparar se usa ==.',
    hints: ['¿= o ==?'], good: 'Distinguiste asignar de comparar.', confuse: '= asigna; == compara.', steps: ['$x = 5 asigna; usa $x == 5.'],
    remember: 'En un if usa == (comparar), no = (asignar).'
  },
  {
    type: 'mc', concept: 'Falta el punto y coma',
    code:
`$a = 5
echo $a;`,
    question: '¿Cuál es el error?',
    options: [
      'Falta el ; al final de $a = 5: PHP exige punto y coma para terminar cada instrucción (ParseError).',
      'Falta un $.', 'echo está mal escrito.', 'No hay error.'
    ],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Como C/Java/JS, PHP usa ; al final de cada instrucción. Python NO lo necesita.',
      langs: [{ id: 'c', code: `int a = 5;   // C: con ;` }, { id: 'python', code: `a = 5   # Python: sin ;` }] },
    hints: ['¿Cómo termina cada línea en PHP?'], good: 'Detectaste el ; faltante.', confuse: 'Cada instrucción termina en ;.', steps: ['$a = 5;'],
    remember: 'En PHP cada instrucción termina con ;.'
  },
  {
    type: 'mc', concept: 'Usar + en vez de . para texto',
    code:
`echo "Hola" + "Mundo";   // <-- bug`,
    question: '¿Por qué está mal?',
    options: [
      'En PHP el + es solo para números; para unir texto se usa el punto (.). Debe ser "Hola" . "Mundo".',
      'Falta un $.', 'Las comillas están mal.', 'Está bien.'
    ],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Trampa para quien viene de JS/Java/Python, donde + une texto. En PHP el + NO concatena: para texto se usa . (punto).',
      langs: [{ id: 'js', code: `"Hola" + "Mundo"   // JS: "HolaMundo"` }, { id: 'python', code: `"Hola" + "Mundo"   # Python: "HolaMundo"` }] },
    explica: 'En PHP el + sirve solo para sumar números. Para pegar textos se usa el punto: "Hola" . "Mundo". Usar + con texto no concatena (y en PHP moderno da error de tipos).',
    hints: ['¿Cómo se une texto en PHP?'], good: 'Recordaste el . de PHP.', confuse: 'Texto se une con . (no +).', steps: ['"Hola" . "Mundo".'],
    remember: 'En PHP el texto se une con . ; el + es solo para números.'
  },
  {
    type: 'mc', concept: 'Variable no definida',
    code:
`echo $vidas;   // nunca se creó`,
    question: '¿Qué ocurre?',
    options: [
      'PHP avisa (Warning: undefined variable) y la trata como null / vacío.',
      'Da el valor 0 seguro.', 'Detiene todo el servidor.', 'Imprime "$vidas".'
    ],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Parecido a JS (undefined) o Python (NameError, más estricto). PHP avisa con un Warning pero sigue, usándola como null.',
      langs: [{ id: 'python', code: `# Python: NameError (más estricto)` }, { id: 'js', code: `// JS: undefined` }] },
    hints: ['¿Existe esa variable?'], good: 'Sabes qué pasa con variables no definidas.', confuse: 'Warning + null.', steps: ['$vidas no existe → Warning, null.'],
    remember: 'Usar una variable no creada da un Warning y vale null en PHP.'
  },
  {
    type: 'mc', concept: 'Índice de array fuera de rango',
    code:
`$a = [10, 20];
echo $a[5];   // no existe`,
    question: '¿Qué ocurre en PHP?',
    options: [
      'Warning (undefined array key) y devuelve null (no rompe el programa).',
      'Da el último elemento.', 'Error fatal que detiene todo.', 'Devuelve 0 seguro.'
    ],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'PHP avisa con Warning y da null, parecido a JS (undefined). En Java/Python sería una excepción (IndexError).',
      langs: [{ id: 'js', code: `// JS: undefined` }, { id: 'python', code: `# Python: IndexError` }] },
    hints: ['¿Existe la posición 5?'], good: 'Conoces el acceso fuera de rango en PHP.', confuse: 'Warning + null.', steps: ['$a[5] no existe → null.'],
    remember: 'Un índice inexistente da Warning y null en PHP.'
  },
  {
    type: 'output', concept: 'División que da decimales sin querer',
    code:
`$total = 7;
$mitad = $total / 2;
echo $mitad;`,
    question: '¿Qué imprime (y por qué puede ser un bug)?',
    accept: ['3.5', '3,5'], answer: '3.5',
    compare: { note: 'Si esperabas un entero, ojo: / da 3.5. Para entero usa intdiv($total, 2).',
      langs: [{ id: 'python', code: `total // 2   # Python: 3` }, { id: 'c', code: `total / 2   // C (enteros): 3` }] },
    explica: 'En PHP / siempre puede dar decimales: 7 / 2 = 3.5. Si querías un entero (p. ej. para un índice) es un bug; usa intdiv(7, 2) = 3.',
    hints: ['7 entre 2 exacto.'], good: 'Viste el riesgo de / con decimales.', confuse: 'PHP: 3.5 (usa intdiv para 3).', steps: ['7 / 2 = 3.5.'],
    remember: 'En PHP / da decimales; usa intdiv() si necesitas entero.'
  },
  {
    type: 'code', concept: 'Corregir = por ==',
    code:
`$vida = 100;
if ($vida = 0) {   // bug: queremos comparar
  echo "muerto";
}`,
    question: 'Reescribe la línea del if correctamente.',
    accept: [], answer: 'if ($vida == 0) {',
    selfCheck: true,
    compare: { note: 'Comparar es == (o === estricto).',
      langs: [{ id: 'c', code: `if (vida == 0)` }, { id: 'python', code: `if vida == 0:` }] },
    hints: ['Para comparar se usan dos =.'], good: 'Cambiaste = por ==.', confuse: 'if ($vida == 0).', steps: ['if ($vida == 0) {'],
    remember: 'Comparar usa == (un solo = asigna).'
  },
  {
    type: 'code', concept: 'Corregir + por . en texto',
    code:
`$nombre = "Ana";
echo "Hola " + $nombre;   // bug`,
    question: 'Reescribe la línea del echo correctamente.',
    accept: [], answer: 'echo "Hola " . $nombre;',
    selfCheck: true,
    compare: { note: 'En PHP el texto se une con . (punto).',
      langs: [{ id: 'js', code: `"Hola " + nombre   // JS` }, { id: 'python', code: `"Hola " + nombre   # Python` }] },
    hints: ['Une con punto, no con +.'], good: 'Usaste . para concatenar.', confuse: 'echo "Hola " . $nombre;', steps: ['echo "Hola " . $nombre;'],
    remember: 'Para unir texto en PHP se usa . (punto).'
  },
  {
    type: 'mc', concept: 'Olvidar break en un switch',
    code:
`switch ($op) {
  case 1:
    echo "uno";   // sin break
  case 2:
    echo "dos";
    break;
}`,
    question: 'Si $op es 1, ¿qué imprime y por qué?',
    options: [
      'Imprime "unodos": sin break, la ejecución "cae" al siguiente case (fall-through).',
      'Solo "uno".', 'Nada.', 'Da error.'
    ],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Como en C/Java/JS: el switch necesita break o "cae" al siguiente case. (En Python no hay este bug porque match/case no tiene fall-through.)',
      langs: [{ id: 'c', code: `// C: mismo fall-through` }, { id: 'python', code: `# Python: match no cae` }] },
    explica: 'En un switch, si un case no termina con break, la ejecución sigue hacia el siguiente case. Con $op = 1 imprime "uno" y, al no haber break, también "dos" → "unodos".',
    hints: ['¿Qué pasa sin break?'], good: 'Detectaste el fall-through.', confuse: 'Sin break cae al siguiente case.', steps: ['case 1 sin break → también case 2.'],
    remember: 'En switch, cada case necesita break para no "caer" al siguiente.'
  },
  {
    type: 'mc', concept: 'Bucle infinito (falta avanzar)',
    code:
`$i = 0;
while ($i < 3) {
  echo $i;
  // falta $i++
}`,
    question: '¿Qué problema hay?',
    options: [
      'Nunca cambia $i, así que $i < 3 siempre es verdadero: bucle infinito. Falta $i++.',
      'Imprime "012".', 'No entra al while.', 'Falta un $.'
    ],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Clásico en todos los lenguajes: si la variable de control no avanza, el while no termina.',
      langs: [{ id: 'c', code: `// C: mismo bug` }, { id: 'python', code: `# Python: mismo bug` }] },
    hints: ['¿Cambia $i alguna vez?'], good: 'Detectaste el bucle infinito.', confuse: 'Falta $i++.', steps: ['Sin $i++ el while no termina.'],
    remember: 'Un while necesita que su condición cambie, o no termina.'
  },
  {
    type: 'mc', concept: '== vs === con tipos distintos',
    code:
`$a = "10";   // texto
$b = 10;     // número
var_dump($a == $b);    // ?
var_dump($a === $b);   // ?`,
    question: '¿Qué dan?',
    options: [
      '== da true (convierte tipos); === da false (texto ≠ número). Por seguridad suele preferirse ===.',
      'Ambos true.', 'Ambos false.', '== da error.'
    ],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Igual que en JS. Si comparas datos que podrían venir como texto (de formularios), usar == puede ocultar bugs; === es más seguro.',
      langs: [{ id: 'js', code: `// JS: == true, === false` }, { id: 'python', code: `# Python: == ya es estricto` }] },
    hints: ['Uno mira el tipo, el otro no.'], good: 'Entendiste el riesgo del == flexible.', confuse: '==: true; ===: false.', steps: ['== convierte → true; === estricto → false.'],
    remember: 'Para evitar sorpresas con tipos, usa === (estricto).'
  },
  {
    type: 'fill', concept: 'Completar el límite del bucle',
    code:
`$a = [4, 5, 6];
for ($i = 0; $i < ___; $i++) {   // recorrer sin salirse
  echo $a[$i];
}`,
    question: 'Escribe lo que falta para no pasarte del array.',
    accept: ['count($a)', 'count ($a)'], answer: 'count($a)',
    compare: { note: 'El límite seguro es count($a); con un número fijo te arriesgas a salirte.',
      langs: [{ id: 'js', code: `a.length   // JS` }, { id: 'python', code: `len(a)   # Python` }] },
    hints: ['La cantidad de elementos.'], good: 'Evitaste el desbordamiento.', confuse: 'count($a).', steps: ['$i < count($a).'],
    remember: 'Recorre con $i < count($a) para no salirte.'
  },
  {
    type: 'output', concept: 'foreach trabaja con una COPIA',
    code:
`$a = [1, 2, 3];
foreach ($a as $x) {
  $x = $x * 2;   // no toca el array
}
echo $a[0];`,
    question: '¿Qué imprime?',
    accept: ['1'], answer: '1',
    compare: { note: 'Exclusivo de PHP: en foreach ($a as $x), $x es una COPIA de cada elemento; cambiarla NO modifica el array. Para modificar de verdad se usa foreach ($a as &$x) (con &).',
      langs: [{ id: 'js', code: `// JS: for...of también copia el valor` }, { id: 'python', code: `# Python: igual, x es copia` }] },
    explica: 'En foreach, $x recibe una copia del elemento. Multiplicar $x no cambia el array: $a[0] sigue siendo 1. Para modificar el array se usa &$x (referencia).',
    hints: ['¿$x es el elemento o una copia?'], good: 'Viste que foreach copia el valor.', confuse: 'El array no cambia → 1.', steps: ['$x es copia → $a[0] sigue 1.'],
    remember: 'foreach ($a as $x) usa una copia; usa &$x para modificar el array.'
  },
  {
    type: 'code', concept: 'Corregir el índice fuera de rango',
    code:
`$a = [1, 2, 3];
for ($i = 0; $i <= count($a); $i++) {   // bug
  echo $a[$i];
}`,
    question: 'Reescribe la condición del for correctamente.',
    accept: [], answer: 'for ($i = 0; $i < count($a); $i++) {',
    selfCheck: true,
    compare: { note: 'Con <= llega a $a[3], que no existe. Debe ser < count($a).',
      langs: [{ id: 'js', code: `i < a.length   // JS` }, { id: 'java', code: `i < a.length   // Java` }] },
    hints: ['¿<= o < ?'], good: 'Ajustaste el límite.', confuse: 'Debe ser < count($a).', steps: ['for ($i = 0; $i < count($a); $i++) {'],
    remember: 'Recorrer un array: $i < count($a) (con <, no <=).'
  },
  {
    type: 'output', concept: 'Comparar texto con == (sí funciona)',
    code:
`$clave = "abc";
if ($clave == "abc") {
  echo "ok";
} else {
  echo "mal";
}`,
    question: '¿Qué imprime?',
    accept: ['ok'], answer: 'ok',
    compare: { note: 'A diferencia de Java/C, en PHP == compara el CONTENIDO del texto correctamente. No es un bug.',
      langs: [{ id: 'java', code: `clave.equals("abc")   // Java (== falla)` }, { id: 'python', code: `clave == "abc"   # Python: ok` }] },
    hints: ['¿"abc" == "abc"?'], good: 'En PHP == compara texto bien.', confuse: 'PHP: == compara el contenido → "ok".', steps: ['"abc" == "abc" → "ok".'],
    remember: 'En PHP, == compara correctamente el contenido del texto.'
  },
  {
    type: 'output', concept: 'Usar intdiv() para arreglar la división',
    code:
`$total = 17;
$grupos = intdiv($total, 5);
echo $grupos;`,
    question: '¿Qué imprime?',
    accept: ['3'], answer: '3',
    compare: { note: 'intdiv() corrige el problema de / con decimales: da 3 (entero).',
      langs: [{ id: 'python', code: `17 // 5   # Python: 3` }, { id: 'js', code: `Math.floor(17/5)   // JS: 3` }] },
    hints: ['17 entre 5, sin decimales.'], good: 'Arreglaste con intdiv().', confuse: 'intdiv(17,5) = 3.', steps: ['intdiv(17, 5) = 3.'],
    remember: 'intdiv() evita los decimales no deseados de /.'
  },
  {
    type: 'code', concept: 'Arreglar el bucle infinito',
    code:
`$i = 0;
while ($i < 4) {
  echo $i;
  // bug: nunca avanza
}`,
    question: 'Agrega la línea que falta dentro del while.',
    accept: [], answer: '$i++;',
    selfCheck: true,
    compare: { note: 'Falta avanzar $i para que el while termine.',
      langs: [{ id: 'js', code: `i++;   // JS` }, { id: 'python', code: `i += 1   # Python` }] },
    hints: ['Hay que aumentar $i.'], good: 'Hiciste avanzar la condición.', confuse: 'Falta $i++.', steps: ['$i++;'],
    remember: 'Dentro del while, avanza la variable de control ($i++).'
  },
  {
    type: 'output', concept: 'Variables sensibles a mayúsculas',
    code:
`$puntos = 10;
$Puntos = $puntos + 5;   // ¡P mayúscula!
echo $puntos;`,
    question: '¿Qué imprime?',
    accept: ['10'], answer: '10',
    compare: { note: 'Exclusivo de PHP: los nombres de variable distinguen mayúsculas. $puntos y $Puntos son DOS variables distintas, así que el +5 se guardó en $Puntos y $puntos sigue en 10.',
      langs: [{ id: 'js', code: `// JS: también distingue mayúsculas` }, { id: 'python', code: `# Python: también distingue` }] },
    explica: 'PHP distingue mayúsculas en los nombres de variable: $puntos no es lo mismo que $Puntos. El + 5 fue a parar a $Puntos (otra variable), por eso $puntos sigue valiendo 10. Es un bug clásico de tipeo.',
    hints: ['¿$puntos y $Puntos son la misma?'], good: 'Detectaste el bug de mayúsculas.', confuse: 'Son dos variables distintas → 10.', steps: ['$Puntos ≠ $puntos → $puntos sigue 10.'],
    remember: 'En PHP los nombres de variable distinguen mayúsculas: $a ≠ $A.'
  },
  {
    type: 'output', concept: 'Mini reto: arreglar la función de daño',
    code:
`function dano($base, $critico) {
  $d = $base;
  if ($critico == true) {
    $d = $d * 2;
  }
  return $d;
}
echo dano(15, true);`,
    question: 'Esta versión YA está corregida. ¿Qué imprime?',
    accept: ['30'], answer: '30',
    compare: { note: 'Con la comparación y el return correctos, calcula bien.',
      langs: [{ id: 'js', code: `// JS: 30` }, { id: 'python', code: `# Python: 30` }] },
    hints: ['15 · 2 por crítico.'], good: 'Función depurada y funcionando.', confuse: 'Crítico → 15·2 = 30.', steps: ['$critico true → 15·2 = 30.'],
    remember: 'Depurar es revisar $, ;, = vs ==, . vs + y los límites de los bucles.'
  },
];
