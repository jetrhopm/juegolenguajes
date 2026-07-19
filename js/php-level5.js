/* =========================================================================
   LA MAZMORRA DEL CÓDIGO · PHP · NIVEL 5 — Arrays (arreglos)
   En PHP un array sirve como lista [1,2,3] Y como mapa con claves
   ["vida" => 100] (array asociativo). La longitud es count($a) (función);
   se agrega con $a[] = x; se recorre con foreach (también $clave => $valor).
   ========================================================================= */
CONTENT.php[5] = [
  {
    type: 'output', concept: 'Acceso por índice',
    code:
`$a = [10, 20, 30];
echo $a[0];`,
    question: '¿Qué imprime?',
    accept: ['10'], answer: '10',
    compare: { note: 'Los índices empiezan en 0, como en todos.',
      langs: [{ id: 'js', code: `let a = [10,20,30]; a[0];` }, { id: 'python', code: `a = [10,20,30]; a[0]` }] },
    explica: 'Un array se crea con corchetes [10, 20, 30] y se accede por posición: $a[0] es el primero, 10.',
    hints: ['Posición 0.'], good: 'Accediste por índice.', confuse: '$a[0] = 10.', steps: ['$a[0] = 10.'],
    remember: 'En PHP un array indexado se crea con [..] y se accede con $a[i] (desde 0).'
  },
  {
    type: 'output', concept: 'Tercer elemento',
    code:
`$a = [10, 20, 30];
echo $a[2];`,
    question: '¿Qué imprime?',
    accept: ['30'], answer: '30',
    compare: { note: 'Índice 2 = tercer elemento.',
      langs: [{ id: 'c', code: `// C: 30` }, { id: 'js', code: `// JS: 30` }] },
    hints: ['Posición 2.'], good: 'Índices desde 0.', confuse: '$a[2] = 30.', steps: ['$a[2] = 30.'],
    remember: 'El índice 2 es el tercer elemento.'
  },
  {
    type: 'output', concept: 'Tamaño con count()',
    code:
`$a = [5, 8, 1, 9];
echo count($a);`,
    question: '¿Qué imprime?',
    accept: ['4'], answer: '4',
    compare: { note: 'Exclusivo de PHP: la longitud se pide con la FUNCIÓN count($a). JS usa a.length; Python, len(a); Java, a.length.',
      langs: [{ id: 'python', code: `len(a)   # Python` }, { id: 'js', code: `a.length   // JS` }] },
    explica: 'En PHP, para saber cuántos elementos tiene un array se usa la función count($a). Aquí hay 4 → 4.',
    hints: ['¿Cuántos elementos?'], good: 'Usaste count().', confuse: 'count($a) = 4.', steps: ['count($a) = 4.'],
    remember: 'En PHP la cantidad de elementos es count($a).'
  },
  {
    type: 'output', concept: 'Modificar un elemento',
    code:
`$a = [1, 2, 3];
$a[1] = 9;
echo $a[1];`,
    question: '¿Qué imprime?',
    accept: ['9'], answer: '9',
    compare: { note: 'Se escribe igual: $a[i] = valor.',
      langs: [{ id: 'c', code: `// C: 9` }, { id: 'python', code: `# Python: 9` }] },
    hints: ['Reasigna la posición 1.'], good: 'Modificaste un elemento.', confuse: '$a[1] = 9.', steps: ['2 → 9.'],
    remember: 'Se modifica con $a[i] = valor.'
  },
  {
    type: 'value', concept: 'Sumar con un bucle',
    code:
`$a = [4, 5, 6];
$s = 0;
for ($i = 0; $i < count($a); $i++) {
  $s += $a[$i];
}`,
    question: '¿Cuánto vale $s?',
    accept: ['15'], answer: '15',
    compare: { note: 'El límite del for es count($a).',
      langs: [{ id: 'js', code: `i < a.length   // JS` }, { id: 'python', code: `range(len(a))   # Python` }] },
    hints: ['4+5+6.'], good: 'Recorriste con count().', confuse: '15.', steps: ['4+5+6 = 15.'],
    remember: 'Recorrer: for ($i=0; $i<count($a); $i++).'
  },
  {
    type: 'output', concept: 'Último elemento',
    code:
`$a = [3, 8, 5];
echo $a[count($a) - 1];`,
    question: '¿Qué imprime?',
    accept: ['5'], answer: '5',
    compare: { note: 'El último está en count($a) - 1. (Python tiene el atajo a[-1].)',
      langs: [{ id: 'python', code: `a[-1]   # Python` }, { id: 'js', code: `a[a.length-1]   // JS` }] },
    hints: ['count - 1.'], good: 'Calculaste el último índice.', confuse: '$a[2] = 5.', steps: ['count-1 = 2 → 5.'],
    remember: 'El último elemento está en count($a) - 1.'
  },
  {
    type: 'value', concept: 'Sumar con foreach',
    code:
`$a = [2, 4, 6];
$s = 0;
foreach ($a as $x) {
  $s += $x;
}`,
    question: '¿Cuánto vale $s?',
    accept: ['12'], answer: '12',
    compare: { note: 'foreach es la forma cómoda de recorrer (sin índice).',
      langs: [{ id: 'js', code: `for (const x of a) ...` }, { id: 'python', code: `for x in a:` }] },
    hints: ['2+4+6.'], good: 'Recorriste con foreach.', confuse: '12.', steps: ['2+4+6 = 12.'],
    remember: 'foreach recorre el array sin manejar índices.'
  },
  {
    type: 'output', concept: 'Array asociativo (clave => valor)',
    code:
`$jugador = ["vida" => 100, "nivel" => 5];
echo $jugador["vida"];`,
    question: '¿Qué imprime?',
    accept: ['100'], answer: '100',
    compare: { note: 'Exclusivo de PHP: el MISMO array puede usar claves de texto ["vida" => 100]. Es como un diccionario de Python o un objeto de JS.',
      langs: [{ id: 'python', code: `jugador = {"vida": 100}   # Python: dict` }, { id: 'js', code: `let jugador = {vida: 100};   // JS: objeto` }] },
    explica: 'En PHP, un array puede tener claves con nombre usando la flecha =>: ["vida" => 100]. Se accede con la clave: $jugador["vida"] da 100.',
    hints: ['$jugador["vida"].'], good: 'Usaste un array asociativo.', confuse: '$jugador["vida"] = 100.', steps: ['["vida" => 100]; ["vida"] = 100.'],
    remember: 'En PHP, ["clave" => valor] es un array asociativo (como un diccionario).'
  },
  {
    type: 'output', concept: 'Otra clave del asociativo',
    code:
`$jugador = ["vida" => 100, "nivel" => 5];
echo $jugador["nivel"];`,
    question: '¿Qué imprime?',
    accept: ['5'], answer: '5',
    compare: { note: 'Se accede por la clave entre corchetes.',
      langs: [{ id: 'python', code: `jugador["nivel"]   # Python` }, { id: 'js', code: `jugador.nivel   // JS` }] },
    hints: ['Clave "nivel".'], good: 'Accediste por clave.', confuse: '5.', steps: ['$jugador["nivel"] = 5.'],
    remember: 'Se lee con $arr["clave"].'
  },
  {
    type: 'output', concept: 'Modificar un valor del asociativo',
    code:
`$j = ["vida" => 100];
$j["vida"] -= 30;
echo $j["vida"];`,
    question: '¿Qué imprime?',
    accept: ['70'], answer: '70',
    compare: { note: 'Se modifica como una variable.',
      langs: [{ id: 'python', code: `# Python: j["vida"] -= 30` }, { id: 'js', code: `// JS: j.vida -= 30` }] },
    hints: ['100 - 30.'], good: 'Modificaste un valor.', confuse: '70.', steps: ['100 - 30 = 70.'],
    remember: 'Modificas con $arr["clave"] = ...'
  },
  {
    type: 'output', concept: 'Máximo del array',
    code:
`$a = [3, 8, 5, 2];
$max = $a[0];
foreach ($a as $x) {
  if ($x > $max) {
    $max = $x;
  }
}
echo $max;`,
    question: '¿Qué imprime?',
    accept: ['8'], answer: '8',
    compare: { note: 'Patrón del máximo, igual en todos. (PHP también tiene max($a).)',
      langs: [{ id: 'c', code: `// C: 8` }, { id: 'python', code: `# Python: max(a)` }] },
    hints: ['El mayor.'], good: 'Patrón del máximo.', confuse: 'max = 8.', steps: ['mayor de 3,8,5,2 = 8.'],
    remember: 'El máximo recorre comparando contra el mayor hasta ahora.'
  },
  {
    type: 'output', concept: 'Agregar un elemento con $a[]',
    code:
`$a = [1, 2];
$a[] = 3;
echo count($a);`,
    question: '¿Qué imprime?',
    accept: ['3'], answer: '3',
    compare: { note: 'Exclusivo de PHP: $a[] = x agrega al final (sin decir el índice). En JS es a.push(x); en Python, a.append(x).',
      langs: [{ id: 'js', code: `a.push(3)   // JS` }, { id: 'python', code: `a.append(3)   # Python` }] },
    explica: 'En PHP, $a[] = 3 agrega el 3 al final del array, sin tener que indicar la posición. El array pasa de 2 a 3 elementos.',
    hints: ['$a[] agrega al final.'], good: 'Agregaste con $a[].', confuse: 'count pasa a 3.', steps: ['[1,2] + 3 → count 3.'],
    remember: 'En PHP, $a[] = x agrega un elemento al final.'
  },
  {
    type: 'value', concept: 'foreach con clave => valor',
    code:
`$j = ["vida" => 100, "oro" => 50];
$s = 0;
foreach ($j as $clave => $valor) {
  $s += $valor;
}`,
    question: '¿Cuánto vale $s?',
    accept: ['150'], answer: '150',
    compare: { note: 'Exclusivo de PHP: foreach ($arr as $clave => $valor) te da la clave Y el valor de cada par.',
      langs: [{ id: 'python', code: `for k, v in d.items():   # Python` }, { id: 'js', code: `for (const k in obj) ...   // JS` }] },
    explica: 'Con foreach ($j as $clave => $valor) recibes en cada vuelta la clave y su valor. Aquí sumamos los valores: 100 + 50 = 150.',
    hints: ['Suma 100 + 50.'], good: 'Recorriste clave y valor.', confuse: '150.', steps: ['100 + 50 = 150.'],
    remember: 'foreach ($arr as $clave => $valor) recorre pares clave-valor.'
  },
  {
    type: 'fill', concept: 'Completar el límite del recorrido',
    code:
`$a = [4, 5, 6, 7];
for ($i = 0; $i < ___; $i++) {   // recorrer todo
  echo $a[$i];
}`,
    question: 'Escribe lo que falta para recorrer todo el array.',
    accept: ['count($a)', 'count ($a)'], answer: 'count($a)',
    compare: { note: 'En PHP el límite es count($a).',
      langs: [{ id: 'js', code: `a.length   // JS` }, { id: 'python', code: `len(a)   # Python` }] },
    hints: ['La cantidad de elementos.'], good: 'Límite correcto.', confuse: 'count($a).', steps: ['$i < count($a).'],
    remember: 'Recorrer todo: $i < count($a).'
  },
  {
    type: 'mc', concept: '¿Qué es un array asociativo?',
    code:
`$config = ["sonido" => true, "nivel" => 3];`,
    question: '¿Qué es esto?',
    options: [
      'Un array con claves de texto (sonido, nivel): cada valor tiene un nombre en vez de un número de posición.',
      'Un array normal de 2 números.', 'Una función.', 'Dos variables.'
    ],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Equivale a un diccionario (Python) o un objeto (JS). En C/Java necesitas un struct/clase o un Map.',
      langs: [{ id: 'python', code: `# Python: dict` }, { id: 'js', code: `// JS: objeto` }] },
    hints: ['Las claves son texto.'], good: 'Entendiste el array asociativo.', confuse: 'Claves con nombre.', steps: ['["clave" => valor].'],
    remember: 'El array asociativo guarda valores bajo claves de texto.'
  },
  {
    type: 'value', concept: 'Contar pares en el array',
    code:
`$a = [3, 4, 7, 8, 10];
$c = 0;
foreach ($a as $x) {
  if ($x % 2 == 0) {
    $c++;
  }
}`,
    question: '¿Cuánto vale $c?',
    accept: ['3'], answer: '3',
    compare: { note: 'foreach + condición, igual en todos.',
      langs: [{ id: 'c', code: `// C: 3` }, { id: 'js', code: `// JS: 3` }] },
    hints: ['4, 8, 10.'], good: 'Conteo con foreach.', confuse: '3 pares.', steps: ['4,8,10 → 3.'],
    remember: 'foreach + if cuenta los que cumplen.'
  },
  {
    type: 'output', concept: 'Buscar con in_array()',
    code:
`$a = [4, 7, 9];
echo in_array(7, $a) ? "si" : "no";`,
    question: '¿Qué imprime?',
    accept: ['si'], answer: 'si',
    compare: { note: 'Exclusivo de PHP: in_array($x, $a) dice si $x está en el array. JS usa a.includes(x); Python, x in a.',
      langs: [{ id: 'js', code: `a.includes(7)   // JS` }, { id: 'python', code: `7 in a   # Python` }] },
    explica: 'in_array(7, $a) revisa si el 7 está dentro del array. Como sí está, el ternario da "si".',
    hints: ['¿Está el 7?'], good: 'Buscaste con in_array().', confuse: '7 está → "si".', steps: ['in_array(7,$a) → "si".'],
    remember: 'En PHP, in_array($x, $a) busca si $x está en el array.'
  },
  {
    type: 'value', concept: 'Promedio de un array',
    code:
`$a = [10, 20, 30];
$s = 0;
foreach ($a as $x) {
  $s += $x;
}
$prom = $s / count($a);`,
    question: '¿Cuánto vale $prom?',
    accept: ['20'], answer: '20',
    compare: { note: 'Suma / count($a). (60 / 3 = 20.)',
      langs: [{ id: 'js', code: `s / a.length   // JS` }, { id: 'python', code: `s / len(a)   # Python` }] },
    hints: ['60 / 3.'], good: 'Calculaste el promedio.', confuse: '60 / 3 = 20.', steps: ['60 / 3 = 20.'],
    remember: 'Promedio = suma / count($a).'
  },
  {
    type: 'code', concept: 'Sumar un array',
    code:
`$a = [1, 2, 3, 4];
// suma todos los elementos en $s con foreach`,
    question: 'Escribe el foreach que suma el array en $s.',
    accept: [], answer:
`$s = 0;
foreach ($a as $x) {
  $s += $x;
}`,
    selfCheck: true,
    compare: { note: 'Con foreach y +=.',
      langs: [{ id: 'js', code: `for (const x of a) s += x;` }, { id: 'python', code: `for x in a: s += x` }] },
    hints: ['$s = 0; foreach ($a as $x) { $s += $x; }'], good: 'Sumaste con foreach.', confuse: 'Inicia $s en 0.', steps: ['$s = 0; foreach ($a as $x) { $s += $x; }'],
    remember: 'Para sumar: acumulador en 0 + foreach.'
  },
  {
    type: 'output', concept: 'Mini reto de juego (inventario)',
    code:
`$inv = ["pociones" => 3, "llaves" => 1];
$inv["pociones"] += 2;
$inv["espadas"] = 1;
echo $inv["pociones"] + count($inv);`,
    question: '¿Qué imprime?',
    accept: ['8'], answer: '8',
    compare: { note: 'Array asociativo como inventario: 5 pociones + 3 claves (pociones, llaves, espadas) = 8.',
      langs: [{ id: 'python', code: `# Python: dict` }, { id: 'js', code: `// JS: objeto` }] },
    hints: ['pociones = 5; claves del array = 3.'], good: 'Modelaste un inventario con array asociativo.', confuse: '5 + 3 = 8.', steps: ['pociones 3+2=5; count=3 → 8.'],
    remember: 'Un array asociativo es ideal para inventarios (nombre => cantidad).'
  },
];
