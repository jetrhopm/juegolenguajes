/* =========================================================================
   LA MAZMORRA DEL CÓDIGO · PHP · NIVEL 6 — Funciones
   Se definen con function nombre($params) { ... return ...; }. Aceptan
   parámetros por defecto (como Python/JS). Las variables creadas dentro son
   locales (no se ven fuera). Una función sin return devuelve null.
   ========================================================================= */
CONTENT.php[6] = [
  {
    type: 'output', concept: 'Función que devuelve un valor',
    code:
`function dame() {
  return 7;
}
echo dame();`,
    question: '¿Qué imprime?',
    accept: ['7'], answer: '7',
    compare: { note: 'Se define con function y se llama con paréntesis. No lleva tipo de retorno (es opcional).',
      langs: [{ id: 'js', code: `function dame() { return 7; }` }, { id: 'python', code: `def dame(): return 7` }] },
    explica: 'En PHP una función se crea con la palabra function. return entrega su resultado, y se llama escribiendo su nombre con paréntesis: dame() → 7.',
    hints: ['¿Qué devuelve?'], good: 'Definiste y llamaste una función.', confuse: '7.', steps: ['dame() = 7.'],
    remember: 'En PHP: function nombre() { return ...; }.'
  },
  {
    type: 'output', concept: 'Función con un parámetro',
    code:
`function doble($n) {
  return $n * 2;
}
echo doble(5);`,
    question: '¿Qué imprime?',
    accept: ['10'], answer: '10',
    compare: { note: 'Los parámetros llevan $ y no se declara su tipo.',
      langs: [{ id: 'c', code: `int doble(int n){...}   // C: con tipos` }, { id: 'python', code: `def doble(n): return n*2` }] },
    hints: ['5 · 2.'], good: 'Pasaste un argumento.', confuse: '10.', steps: ['doble(5) = 10.'],
    remember: 'Los parámetros en PHP llevan $ y sin tipo.'
  },
  {
    type: 'output', concept: 'Función con dos parámetros',
    code:
`function suma($a, $b) {
  return $a + $b;
}
echo suma(3, 4);`,
    question: '¿Qué imprime?',
    accept: ['7'], answer: '7',
    compare: { note: 'Varios parámetros separados por comas.',
      langs: [{ id: 'js', code: `function suma(a,b){ return a+b; }` }, { id: 'python', code: `def suma(a, b): return a + b` }] },
    hints: ['3 + 4.'], good: 'Dos argumentos.', confuse: '7.', steps: ['suma(3,4) = 7.'],
    remember: 'Los parámetros van separados por comas.'
  },
  {
    type: 'output', concept: 'Función sin return (devuelve null)',
    code:
`function saluda() {
  echo "hola";
}
saluda();`,
    question: '¿Qué imprime?',
    accept: ['hola'], answer: 'hola',
    compare: { note: 'Una función puede solo hacer algo (echo) sin return. Si no hay return, devuelve null.',
      langs: [{ id: 'python', code: `# Python: devuelve None` }, { id: 'js', code: `// JS: devuelve undefined` }] },
    hints: ['Solo imprime.'], good: 'Función sin valor de retorno.', confuse: '"hola".', steps: ['saluda() imprime "hola".'],
    remember: 'Sin return, una función PHP devuelve null.'
  },
  {
    type: 'output', concept: 'Parámetro por defecto',
    code:
`function saluda($nombre = "Invitado") {
  return "Hola " . $nombre;
}
echo saluda();`,
    question: '¿Qué imprime?',
    accept: ['hola invitado', 'Hola Invitado'], answer: 'Hola Invitado',
    compare: { note: 'Exclusivo de PHP (también en Python/JS): un parámetro puede tener valor por defecto, que se usa si no pasas argumento. (C/Java no lo tienen.)',
      langs: [{ id: 'python', code: `def saluda(nombre="Invitado"):` }, { id: 'c', code: `// C: no existe` }] },
    explica: 'Si declaras $nombre = "Invitado", al llamar saluda() sin argumento usa "Invitado". Imprime "Hola Invitado". (Recuerda: el texto se une con .)',
    hints: ['No pasamos argumento.'], good: 'Usaste un valor por defecto.', confuse: 'Sin argumento → "Invitado".', steps: ['saluda() → "Hola Invitado".'],
    remember: 'Un parámetro con = valor toma ese valor por defecto si no lo pasas.'
  },
  {
    type: 'output', concept: 'Función dentro de una expresión',
    code:
`function cuadrado($n) {
  return $n * $n;
}
echo cuadrado(3) + cuadrado(4);`,
    question: '¿Qué imprime?',
    accept: ['25'], answer: '25',
    compare: { note: 'El resultado de una función se usa como cualquier valor.',
      langs: [{ id: 'js', code: `// JS: 25` }, { id: 'python', code: `# Python: 25` }] },
    hints: ['9 + 16.'], good: 'Combinaste dos llamadas.', confuse: '9+16 = 25.', steps: ['9 + 16 = 25.'],
    remember: 'Una llamada a función se usa como un valor más.'
  },
  {
    type: 'output', concept: 'Función con condición',
    code:
`function signo($n) {
  if ($n >= 0) {
    return "positivo";
  }
  return "negativo";
}
echo signo(-5);`,
    question: '¿Qué imprime?',
    accept: ['negativo'], answer: 'negativo',
    compare: { note: 'Una función puede decidir con if.',
      langs: [{ id: 'c', code: `// C: "negativo"` }, { id: 'python', code: `# Python: "negativo"` }] },
    hints: ['¿-5 >= 0?'], good: 'Función con decisión.', confuse: '-5<0 → "negativo".', steps: ['return "negativo".'],
    remember: 'Una función puede contener lógica con if.'
  },
  {
    type: 'mc', concept: '¿Qué es una función?',
    code:
`function area($b, $h) {
  return $b * $h;
}`,
    question: '¿Qué es esto?',
    options: [
      'Un bloque de código reutilizable que recibe datos ($b, $h) y devuelve un resultado.',
      'Una variable.', 'Un bucle.', 'Un array.'
    ],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Mismo concepto en todos los lenguajes.',
      langs: [{ id: 'js', code: `// JS: igual` }, { id: 'python', code: `# Python: igual` }] },
    hints: ['Recibe y devuelve.'], good: 'Entendiste qué es una función.', confuse: 'Código reutilizable con entrada y salida.', steps: ['Recibe $b, $h; devuelve $b*$h.'],
    remember: 'Una función agrupa código reutilizable: recibe datos y devuelve un resultado.'
  },
  {
    type: 'output', concept: 'Función con un bucle',
    code:
`function sumaHasta($n) {
  $s = 0;
  for ($i = 1; $i <= $n; $i++) {
    $s += $i;
  }
  return $s;
}
echo sumaHasta(4);`,
    question: '¿Qué imprime?',
    accept: ['10'], answer: '10',
    compare: { note: 'Una función puede encerrar todo un algoritmo.',
      langs: [{ id: 'c', code: `// C: 10` }, { id: 'js', code: `// JS: 10` }] },
    hints: ['1+2+3+4.'], good: 'Encapsulaste un algoritmo.', confuse: '10.', steps: ['1+2+3+4 = 10.'],
    remember: 'Una función puede contener bucles y devolver el total.'
  },
  {
    type: 'output', concept: 'Función que devuelve texto',
    code:
`function saludo($nombre) {
  return "Hola " . $nombre . "!";
}
echo saludo("Ana");`,
    question: '¿Qué imprime?',
    accept: ['hola ana!', 'Hola Ana!'], answer: 'Hola Ana!',
    compare: { note: 'Une texto con . (lo propio de PHP).',
      langs: [{ id: 'js', code: '`Hola ${nombre}!`   // JS' }, { id: 'python', code: `f"Hola {nombre}!"   # Python` }] },
    hints: ['Une "Hola ", el nombre y "!".'], good: 'Devolviste texto armado.', confuse: '"Hola Ana!".', steps: ['"Hola " . "Ana" . "!".'],
    remember: 'En PHP el texto se arma con el operador . (punto).'
  },
  {
    type: 'output', concept: 'Llamada anidada f(g(x))',
    code:
`function doble($n) { return $n * 2; }
function mas1($n) { return $n + 1; }
echo doble(mas1(3));`,
    question: '¿Qué imprime?',
    accept: ['8'], answer: '8',
    compare: { note: 'Primero se evalúa la de adentro: mas1(3)=4, luego doble(4)=8.',
      langs: [{ id: 'js', code: `// JS: 8` }, { id: 'python', code: `# Python: 8` }] },
    hints: ['Primero mas1(3).'], good: 'Anidaste llamadas.', confuse: 'mas1(3)=4; doble(4)=8.', steps: ['mas1(3)=4 → doble(4)=8.'],
    remember: 'En f(g(x)) se evalúa primero la función interna.'
  },
  {
    type: 'output', concept: 'Las variables internas son locales',
    code:
`function f() {
  $x = 99;
}
$x = 5;
f();
echo $x;`,
    question: '¿Qué imprime?',
    accept: ['5'], answer: '5',
    compare: { note: 'Exclusivo de PHP: una variable creada dentro de una función NO se ve fuera (alcance local). Ni siquiera ve la $x global sin la palabra global.',
      langs: [{ id: 'js', code: `// JS: también local` }, { id: 'python', code: `# Python: también local` }] },
    explica: 'La $x de dentro de f() es una variable LOCAL distinta de la $x de afuera. Cambiarla no afecta a la externa, que sigue en 5.',
    hints: ['¿La $x de dentro toca la de fuera?'], good: 'Entendiste el alcance local.', confuse: 'Son dos $x distintas → 5.', steps: ['$x interna ≠ $x externa → 5.'],
    remember: 'En PHP las variables de una función son locales (no se ven fuera).'
  },
  {
    type: 'output', concept: 'Función que devuelve booleano',
    code:
`function esMayor($n) {
  return $n >= 18;
}
echo esMayor(20) ? "si" : "no";`,
    question: '¿Qué imprime?',
    accept: ['si'], answer: 'si',
    compare: { note: 'Devuelve true/false directamente de la comparación.',
      langs: [{ id: 'js', code: `return n >= 18;` }, { id: 'python', code: `return n >= 18` }] },
    hints: ['¿20 >= 18?'], good: 'Devolviste un booleano.', confuse: '20≥18 → "si".', steps: ['esMayor(20)=true → "si".'],
    remember: 'Una función puede devolver el resultado de una comparación.'
  },
  {
    type: 'fill', concept: 'Completar: palabra para definir',
    code:
`___ triple($n) {
  return $n * 3;
}`,
    question: 'Escribe la palabra que falta para definir la función.',
    accept: ['function'], answer: 'function',
    compare: { note: 'En PHP se usa function (en Python def).',
      langs: [{ id: 'js', code: `function triple(n){...}` }, { id: 'python', code: `def triple(n):` }] },
    hints: ['La palabra clave de PHP/JS.'], good: 'Recordaste function.', confuse: 'function.', steps: ['function triple($n) {...}'],
    remember: 'En PHP las funciones se declaran con function.'
  },
  {
    type: 'mc', concept: 'return vs echo',
    code:
`function a() { return 5; }
function b() { echo 5; }`,
    question: '¿Qué diferencia hay?',
    options: [
      'return ENTREGA el valor a quien llamó (para usarlo después); echo lo IMPRIME directamente en pantalla.',
      'Son lo mismo.', 'echo entrega el valor.', 'return imprime.'
    ],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Distinción clave: un valor devuelto se puede reutilizar; uno impreso solo se muestra.',
      langs: [{ id: 'python', code: `# return vs print` }, { id: 'js', code: `// return vs console.log` }] },
    hints: ['¿Cuál te deja usar el resultado?'], good: 'Distinguiste return de echo.', confuse: 'return entrega; echo muestra.', steps: ['return: reutilizable. echo: pantalla.'],
    remember: 'return entrega el valor; echo lo imprime.'
  },
  {
    type: 'output', concept: 'Función que recibe un array',
    code:
`function total($a) {
  $s = 0;
  foreach ($a as $x) {
    $s += $x;
  }
  return $s;
}
echo total([10, 20, 30]);`,
    question: '¿Qué imprime?',
    accept: ['60'], answer: '60',
    compare: { note: 'Un array se pasa como cualquier argumento.',
      langs: [{ id: 'js', code: `// JS: 60` }, { id: 'python', code: `# Python: 60` }] },
    hints: ['10+20+30.'], good: 'Pasaste un array a la función.', confuse: '60.', steps: ['10+20+30 = 60.'],
    remember: 'Una función puede recibir un array y recorrerlo.'
  },
  {
    type: 'output', concept: 'Varios returns posibles',
    code:
`function nivel($xp) {
  if ($xp >= 100) return 3;
  if ($xp >= 50) return 2;
  return 1;
}
echo nivel(60);`,
    question: '¿Qué imprime?',
    accept: ['2'], answer: '2',
    compare: { note: 'El primer return que se cumple termina la función.',
      langs: [{ id: 'c', code: `// C: 2` }, { id: 'python', code: `# Python: 2` }] },
    hints: ['¿60>=100? ¿60>=50?'], good: 'Elegiste la rama correcta.', confuse: '60≥50 → 2.', steps: ['xp 60 → nivel 2.'],
    remember: 'El primer return que se cumple corta la función.'
  },
  {
    type: 'output', concept: 'Reutilizar una función varias veces',
    code:
`function dano($base) {
  return $base * 3;
}
$total = dano(2) + dano(5);
echo $total;`,
    question: '¿Qué imprime?',
    accept: ['21'], answer: '21',
    compare: { note: 'La misma función se reutiliza con distintos datos.',
      langs: [{ id: 'js', code: `// JS: 21` }, { id: 'python', code: `# Python: 21` }] },
    hints: ['6 + 15.'], good: 'Reutilizaste la función.', confuse: 'dano(2)=6, dano(5)=15 → 21.', steps: ['6 + 15 = 21.'],
    remember: 'Una función se reutiliza con distintos argumentos.'
  },
  {
    type: 'code', concept: 'Escribir una función',
    code: '// (sin código previo)',
    question: 'Escribe en PHP una función area($b, $h) que devuelva $b por $h.',
    accept: [], answer:
`function area($b, $h) {
  return $b * $h;
}`,
    selfCheck: true,
    compare: { note: 'Con function, $ y return.',
      langs: [{ id: 'js', code: `function area(b,h){ return b*h; }` }, { id: 'python', code: `def area(b, h): return b * h` }] },
    hints: ['function area($b, $h) { return $b * $h; }'], good: 'Función bien definida.', confuse: 'Parámetros con $.', steps: ['function area($b, $h) { return $b * $h; }'],
    remember: 'function nombre($params) { return ...; }.'
  },
  {
    type: 'output', concept: 'Mini reto de juego (función de daño)',
    code:
`function dano($fuerza, $critico = false) {
  $d = $fuerza * 2;
  if ($critico) {
    $d *= 2;
  }
  return $d;
}
echo dano(10, true);`,
    question: '¿Cuánto daño hace?',
    accept: ['40'], answer: '40',
    compare: { note: 'Parámetro por defecto $critico = false; aquí lo pasamos como true.',
      langs: [{ id: 'python', code: `# Python: critico=False` }, { id: 'js', code: `// JS: critico = false` }] },
    hints: ['10·2, y crítico lo duplica.'], good: 'Función de daño con golpe crítico.', confuse: '20·2 = 40.', steps: ['10·2=20; crítico ×2 = 40.'],
    remember: 'Un parámetro por defecto sirve para opciones (como el golpe crítico).'
  },
];
