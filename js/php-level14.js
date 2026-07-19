/* =========================================================================
   LA MAZMORRA DEL CÓDIGO · PHP · NIVEL 14 — Referencias
   PHP no tiene punteros como C, pero tiene referencias con &. Lo MÁS llamativo:
   en PHP los arrays se COPIAN al asignarlos o pasarlos (≠ JS/Python, donde se
   comparten). Para compartir un array se usa & ($b = &$a). Los objetos, en
   cambio, sí se comparten por defecto.
   ========================================================================= */
CONTENT.php[14] = [
  {
    type: 'mc', concept: '¿Punteros como en C?',
    code:
`$n = 5;
// En C: int *p = &n;`,
    question: '¿PHP tiene punteros con * y & como C?',
    options: ['No exactamente: PHP no expone direcciones, pero tiene REFERENCIAS con & ($b = &$a).', 'Sí, idénticos a C.', 'No tiene nada parecido.', 'Solo con objetos.'],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'PHP oculta las direcciones (como Java/JS) pero ofrece referencias explícitas con &.',
      langs: [{ id: 'c', code: `int *p = &n;   // C: puntero` }, { id: 'js', code: `// JS: sin punteros ni &` }] },
    hints: ['¿Existe & en PHP?'], good: 'Ubicaste las referencias de PHP.', confuse: 'Referencias con & (no punteros).', steps: ['& crea una referencia.'],
    remember: 'PHP no tiene punteros, pero sí referencias con &.'
  },
  {
    type: 'output', concept: 'Número por valor (no cambia)',
    code:
`function cambia($x) {
  $x = 99;
}
$n = 5;
cambia($n);
echo $n;`,
    question: '¿Qué imprime?',
    accept: ['5'], answer: '5',
    compare: { note: 'Los números se pasan por valor: la función recibe una copia.',
      langs: [{ id: 'c', code: `// C: n sigue 5` }, { id: 'python', code: `# Python: n sigue 5` }] },
    hints: ['cambia recibe una copia.'], good: 'Los números no se modifican desde la función.', confuse: 'n sigue en 5.', steps: ['Trabaja con copia.'],
    remember: 'En PHP los valores simples se pasan por copia.'
  },
  {
    type: 'output', concept: 'Asignar un array lo COPIA',
    code:
`$a = [1, 2, 3];
$b = $a;
$b[0] = 9;
echo $a[0];`,
    question: '¿Qué imprime?',
    accept: ['1'], answer: '1',
    compare: { note: 'Exclusivo de PHP: al hacer $b = $a con un array, se crea una COPIA. Cambiar $b NO afecta a $a. En JS y Python sería al revés (se comparten → 9).',
      langs: [{ id: 'js', code: `b[0]=9 → a[0] es 9   // JS: comparten` }, { id: 'python', code: `# Python: comparten → 9` }] },
    explica: 'En PHP, $b = $a copia el array completo. $b es independiente, así que cambiar $b[0] no toca $a[0], que sigue en 1. (¡Ojo! En JS/Python esto daría 9, porque allí los arrays se comparten.)',
    hints: ['¿$b es copia o el mismo array?'], good: 'Viste que PHP copia los arrays.', confuse: 'PHP copia → $a[0] sigue 1.', steps: ['$b = $a copia el array.'],
    remember: 'En PHP, asignar un array lo COPIA (≠ JS/Python, que lo comparten).'
  },
  {
    type: 'output', concept: 'Un array se pasa por valor (copia)',
    code:
`function doble($a) {
  $a[0] = $a[0] * 2;
}
$x = [5];
doble($x);
echo $x[0];`,
    question: '¿Qué imprime?',
    accept: ['5'], answer: '5',
    compare: { note: 'Exclusivo de PHP: por defecto los arrays también se pasan por VALOR (copia), así que la función NO modifica el original. En JS/Python sí lo modificaría.',
      langs: [{ id: 'js', code: `// JS: lo modifica → 10` }, { id: 'python', code: `# Python: lo modifica → 10` }] },
    explica: 'La función recibe una COPIA del array, no el original. Cambiar $a[0] dentro no afecta a $x, que sigue [5]. Para modificarlo de verdad habría que recibirlo por referencia (&$a).',
    hints: ['¿La función recibe el array o una copia?'], good: 'Entendiste el paso por valor de arrays.', confuse: 'Copia → $x[0] sigue 5.', steps: ['$a es copia → $x[0] = 5.'],
    remember: 'En PHP los arrays se pasan por valor (copia) salvo que uses &.'
  },
  {
    type: 'mc', concept: '¿Por qué no cambió el array?',
    code:
`$a = [1, 2, 3];
$b = $a;
$b[0] = 9;
// $a[0] sigue siendo 1`,
    question: '¿Por qué $a[0] no cambió?',
    options: ['Porque $b = $a hizo una COPIA del array; $a y $b son independientes.', 'Porque los arrays valen 1.', 'Porque $a es constante.', 'Es un error.'],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Es la gran diferencia de PHP frente a JS/Python.',
      langs: [{ id: 'js', code: `// JS: compartirían` }, { id: 'python', code: `# Python: compartirían` }] },
    hints: ['¿Copia o comparten?'], good: 'Entendiste la copia de arrays.', confuse: 'Se copió el array.', steps: ['$b es una copia.'],
    remember: 'Asignar un array en PHP crea una copia independiente.'
  },
  {
    type: 'output', concept: 'Referencia con & (compartir array)',
    code:
`$a = [1, 2, 3];
$b = &$a;
$b[0] = 9;
echo $a[0];`,
    question: '¿Qué imprime?',
    accept: ['9'], answer: '9',
    compare: { note: 'Exclusivo de PHP: con & ($b = &$a) NO se copia: $a y $b son el MISMO array. Ahora sí, cambiar $b cambia $a.',
      langs: [{ id: 'js', code: `// JS: así es por defecto` }, { id: 'python', code: `# Python: así es por defecto` }] },
    explica: 'El & convierte a $b en otra etiqueta del MISMO array que $a (no una copia). Por eso $b[0] = 9 también cambia $a[0] a 9.',
    hints: ['& comparte en vez de copiar.'], good: 'Usaste una referencia con &.', confuse: '& comparte → $a[0] = 9.', steps: ['$b = &$a comparte el array.'],
    remember: 'Con & ($b = &$a) PHP comparte el array en vez de copiarlo.'
  },
  {
    type: 'output', concept: 'Parámetro por referencia (&$a)',
    code:
`function doble(&$a) {
  $a = $a * 2;
}
$n = 5;
doble($n);
echo $n;`,
    question: '¿Qué imprime?',
    accept: ['10'], answer: '10',
    compare: { note: 'Exclusivo de PHP: un & en el parámetro hace que la función reciba la variable ORIGINAL (no una copia), así que la puede modificar.',
      langs: [{ id: 'c', code: `void doble(int *a){...}   // C: puntero` }, { id: 'js', code: `// JS: no se puede con números` }] },
    explica: 'Al declarar el parámetro como &$a, la función trabaja sobre la variable original $n. Multiplicarla la cambia de verdad: $n pasa a 10.',
    hints: ['El & permite modificar el original.'], good: 'Pasaste por referencia con &.', confuse: '&$a modifica $n → 10.', steps: ['&$a → $n = 10.'],
    remember: 'Un & en el parámetro permite que la función modifique la variable original.'
  },
  {
    type: 'output', concept: 'Intercambiar con referencias',
    code:
`function swap(&$a, &$b) {
  $t = $a;
  $a = $b;
  $b = $t;
}
$x = 1;
$y = 2;
swap($x, $y);
echo $x . $y;`,
    question: '¿Qué imprime?',
    accept: ['21'], answer: '21',
    compare: { note: 'Con &, swap modifica las variables originales (como los punteros de C).',
      langs: [{ id: 'c', code: `swap(&x, &y);   // C: punteros` }, { id: 'python', code: `x, y = y, x   # Python` }] },
    hints: ['& deja modificar $x y $y.'], good: 'Intercambiaste con referencias.', confuse: 'x=2, y=1 → "21".', steps: ['swap → "21".'],
    remember: 'Con &$a, &$b una función puede intercambiar de verdad dos variables.'
  },
  {
    type: 'output', concept: 'Copia de un número (independiente)',
    code:
`$a = 5;
$b = $a;
$b = 10;
echo $a;`,
    question: '¿Qué imprime?',
    accept: ['5'], answer: '5',
    compare: { note: 'Los números siempre se copian; cambiar $b no afecta a $a.',
      langs: [{ id: 'c', code: `// C: 5` }, { id: 'js', code: `// JS: 5` }] },
    hints: ['¿$b copia o comparte?'], good: 'Los números se copian.', confuse: '$a sigue en 5.', steps: ['$b = $a copia el valor.'],
    remember: 'Números: copia. Arrays: copia (salvo &). Objetos: se comparten.'
  },
  {
    type: 'output', concept: 'Array devuelto por la función',
    code:
`function inc($a) {
  $a[0] = $a[0] + 1;
  return $a;
}
$x = [5];
$x = inc($x);
echo $x[0];`,
    question: '¿Qué imprime?',
    accept: ['6'], answer: '6',
    compare: { note: 'Como el array se pasa por copia, el patrón común es DEVOLVER el array modificado y reasignar.',
      langs: [{ id: 'js', code: `// JS: 6` }, { id: 'python', code: `# Python: 6` }] },
    hints: ['$x = inc($x).'], good: 'Devolver y reasignar el array.', confuse: '$x[0] = 6.', steps: ['inc devuelve [6]; $x = [6].'],
    remember: 'Con arrays por valor, devuelve el array modificado y reasígnalo.'
  },
  {
    type: 'output', concept: 'Los objetos SÍ se comparten',
    code:
`class Caja {
  public $valor = 0;
}
$a = new Caja();
$b = $a;
$b->valor = 9;
echo $a->valor;`,
    question: '¿Qué imprime?',
    accept: ['9'], answer: '9',
    compare: { note: 'Exclusivo de PHP: a diferencia de los arrays, los OBJETOS se comparten al asignar ($b = $a). Cambiar $b->valor cambia $a->valor. (Como en JS/Python/Java.)',
      langs: [{ id: 'js', code: `// JS: objetos compartidos` }, { id: 'java', code: `// Java: objetos compartidos` }] },
    explica: 'En PHP los objetos NO se copian al asignar: $a y $b apuntan al mismo objeto. Por eso $b->valor = 9 también cambia $a->valor. (Los arrays sí se copian; los objetos no.)',
    hints: ['¿Los objetos se copian o se comparten?'], good: 'Viste que los objetos se comparten.', confuse: 'Mismo objeto → $a->valor = 9.', steps: ['$b = $a comparte el objeto → 9.'],
    remember: 'En PHP los objetos se comparten al asignar (los arrays se copian).'
  },
  {
    type: 'mc', concept: 'Resumen: ¿qué se copia y qué se comparte?',
    code:
`// número  → ?
// array   → ?
// objeto  → ?`,
    question: '¿Cuál es el comportamiento en PHP?',
    options: [
      'Números y arrays se COPIAN al asignar/pasar; los objetos se COMPARTEN.',
      'Todo se comparte.', 'Todo se copia.', 'Solo los arrays se comparten.'
    ],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Curiosamente, en PHP los arrays se copian pero los objetos no. En JS/Python ambos se comparten.',
      langs: [{ id: 'js', code: `// JS: array y objeto compartidos` }, { id: 'python', code: `# Python: igual que JS` }] },
    hints: ['Arrays vs objetos.'], good: 'Resumiste el modelo de PHP.', confuse: 'Número/array: copia. Objeto: comparte.', steps: ['Copia: número, array. Comparte: objeto.'],
    remember: 'En PHP: números y arrays se copian; los objetos se comparten.'
  },
  {
    type: 'fill', concept: 'Completar: compartir en vez de copiar',
    code:
`$a = [1, 2, 3];
$b = ___$a;   // que $b comparta el array (no copia)
$b[0] = 9;     // y así $a también cambia`,
    question: 'Escribe el símbolo que falta antes de $a.',
    accept: ['&'], answer: '&',
    compare: { note: 'El & crea la referencia compartida.',
      langs: [{ id: 'c', code: `// C: punteros` }, { id: 'js', code: `// JS: por defecto comparten` }] },
    hints: ['Es un solo símbolo.'], good: 'Usaste & para compartir.', confuse: '$b = &$a.', steps: ['$b = &$a.'],
    remember: 'El & hace que dos variables compartan el mismo array.'
  },
  {
    type: 'mc', concept: 'Array de PHP vs array de JS/Python',
    code:
`$b = $a;   // ¿copia o comparte?`,
    question: 'Al asignar un array, ¿en qué se diferencia PHP de JS/Python?',
    options: [
      'PHP COPIA el array (variables independientes); JS/Python lo COMPARTEN (misma referencia).',
      'Son iguales.', 'PHP comparte y JS copia.', 'Ninguno copia.'
    ],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Es una de las trampas más comunes al cambiar de lenguaje.',
      langs: [{ id: 'js', code: `// JS: comparten` }, { id: 'python', code: `# Python: comparten` }] },
    hints: ['¿Quién copia?'], good: 'Distinguiste el modelo de arrays.', confuse: 'PHP copia; JS/Python comparten.', steps: ['PHP: copia. JS/Python: comparten.'],
    remember: 'Asignar un array: PHP copia; JS/Python comparten.'
  },
  {
    type: 'output', concept: 'Dos arrays distintos no comparten',
    code:
`$a = [1];
$b = [1];
$b[0] = 9;
echo $a[0];`,
    question: '¿Qué imprime?',
    accept: ['1'], answer: '1',
    compare: { note: 'Cada [1] crea un array nuevo; son independientes.',
      langs: [{ id: 'js', code: `// JS: 1 también` }, { id: 'python', code: `# Python: 1 también` }] },
    hints: ['¿$a y $b son el mismo array?'], good: 'Dos arrays aparte no se comparten.', confuse: 'Son distintos → $a[0] = 1.', steps: ['[1] y [1] son distintos.'],
    remember: 'Dos literales [..] crean arrays distintos.'
  },
  {
    type: 'output', concept: 'Referencia dentro de foreach',
    code:
`$a = [1, 2, 3];
foreach ($a as &$x) {
  $x = $x * 2;
}
unset($x);
echo $a[1];`,
    question: '¿Qué imprime?',
    accept: ['4'], answer: '4',
    compare: { note: 'Exclusivo de PHP: foreach ($a as &$x) con & SÍ modifica el array (cada $x es referencia). Sin el &, sería una copia y no cambiaría.',
      langs: [{ id: 'js', code: `// JS: usar índices o map` }, { id: 'python', code: `# Python: usar índices` }] },
    explica: 'Con &$x en el foreach, $x es una referencia a cada elemento real, así que multiplicarlo modifica el array: [2,4,6]. $a[1] vale 4. (unset($x) es buena práctica al terminar.)',
    hints: ['El & hace que modifique el array.'], good: 'Modificaste el array con &$x.', confuse: '[2,4,6] → $a[1] = 4.', steps: ['&$x duplica cada elemento.'],
    remember: 'foreach ($a as &$x) modifica el array (con & cada $x es referencia).'
  },
  {
    type: 'output', concept: 'Objeto compartido entre funciones',
    code:
`class Jugador {
  public $vida = 100;
}
function dano($j) {
  $j->vida -= 30;
}
$p = new Jugador();
dano($p);
echo $p->vida;`,
    question: '¿Qué imprime?',
    accept: ['70'], answer: '70',
    compare: { note: 'Los objetos se pasan compartidos: la función SÍ modifica el objeto original (≠ los arrays, que se copian).',
      langs: [{ id: 'js', code: `// JS: 70` }, { id: 'java', code: `// Java: 70` }] },
    explica: 'Aunque no uses &, los objetos se comparten: la función recibe el mismo objeto $p y al restar $j->vida cambia $p->vida a 70.',
    hints: ['¿Los objetos se comparten?'], good: 'Los objetos se modifican desde funciones.', confuse: '100 - 30 = 70.', steps: ['Mismo objeto → vida 70.'],
    remember: 'Una función puede modificar un objeto sin &, porque los objetos se comparten.'
  },
  {
    type: 'code', concept: 'Función que modifica por referencia',
    code: '// (sin código previo)',
    question: 'Escribe en PHP una función triple(&$n) que multiplique por 3 la variable original.',
    accept: [], answer:
`function triple(&$n) {
  $n = $n * 3;
}`,
    selfCheck: true,
    compare: { note: 'El & en el parámetro permite modificar el original.',
      langs: [{ id: 'c', code: `void triple(int *n){ *n *= 3; }   // C` }, { id: 'js', code: `// JS: hay que devolver el valor` }] },
    hints: ['Pon & antes del parámetro.'], good: 'Parámetro por referencia.', confuse: 'function triple(&$n) {...}', steps: ['function triple(&$n) { $n = $n * 3; }'],
    remember: 'Un & en el parámetro permite modificar la variable original.'
  },
  {
    type: 'output', concept: 'Pasar un array por referencia (&$a)',
    code:
`function doble(&$a) {
  $a[0] = $a[0] * 2;
}
$x = [5];
doble($x);
echo $x[0];`,
    question: '¿Qué imprime?',
    accept: ['10'], answer: '10',
    compare: { note: 'Con &$a el array se pasa por REFERENCIA (no copia), así que ahora la función SÍ modifica el original. Compáralo con el paso por valor de antes (que dejaba el array intacto).',
      langs: [{ id: 'c', code: `void doble(int *a){ a[0] *= 2; }   // C` }, { id: 'js', code: `// JS: ya es por referencia` }] },
    explica: 'Al declarar el parámetro como &$a, la función trabaja sobre el array original $x (no una copia). Por eso $a[0] = $a[0]*2 cambia $x[0] a 10.',
    hints: ['El & comparte el array.'], good: 'Pasaste el array por referencia.', confuse: '&$a modifica $x → 10.', steps: ['&$a → $x[0] = 10.'],
    remember: 'Con &$a una función modifica el array original (sin &, lo copia).'
  },
  {
    type: 'output', concept: 'Mini reto de juego (objeto enemigo)',
    code:
`class Enemigo {
  public $vida = 80;
}
$e = new Enemigo();
$ref = $e;
$ref->vida -= 25;
echo $e->vida;`,
    question: '¿Con cuánta vida queda el enemigo?',
    accept: ['55'], answer: '55',
    compare: { note: 'Los objetos se comparten: $ref y $e son el mismo enemigo.',
      langs: [{ id: 'js', code: `// JS: 55` }, { id: 'java', code: `// Java: 55` }] },
    hints: ['$ref y $e son el mismo objeto.'], good: 'Modelaste un enemigo como objeto compartido.', confuse: '80 - 25 = 55.', steps: ['Mismo objeto → 80-25 = 55.'],
    remember: 'Los objetos se comparten; modificar una referencia cambia el original.'
  },
];
