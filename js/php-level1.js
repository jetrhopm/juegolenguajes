/* =========================================================================
   LA MAZMORRA DEL CÓDIGO · PHP · NIVEL 1 — Variables, tipos y asignaciones
   PHP es el 5º lenguaje: comparamos con C, Java, JS y Python.
   Exclusivo de PHP: las variables llevan $ ($monedas), se imprime con echo,
   el texto se une con . (punto, no +), la división / da decimales (intdiv()
   para entera), y en "comillas dobles" las variables $ se reemplazan solas.
   ========================================================================= */
CONTENT.php[1] = [
  {
    type: 'output', concept: 'Variables (con $) y suma',
    code:
`$monedas = 5;
$monedas = $monedas + 3;
echo $monedas;`,
    question: '¿Qué imprime?',
    accept: ['8'], answer: '8',
    compare: { note: 'Exclusivo de PHP: las variables empiezan con $ y se imprime con echo.',
      langs: [
        { id: 'js', code: `let monedas = 5;\nconsole.log(monedas);` },
        { id: 'python', code: `monedas = 5\nprint(monedas)` }
      ] },
    explica: 'En PHP toda variable lleva un signo $ delante: $monedas. Para mostrar algo se usa echo. Aquí 5 + 3 = 8.',
    hints: ['5 + 3.'], good: 'La asignación guarda el resultado.', confuse: '8.', steps: ['$monedas = 5 + 3 = 8.'],
    remember: 'En PHP las variables llevan $ y se imprime con echo.'
  },
  {
    type: 'value', concept: 'Reasignación',
    code:
`$x = 10;
$x = 4;`,
    question: '¿Cuánto vale $x al final?',
    accept: ['4'], answer: '4',
    compare: { note: 'Reasignar reemplaza el valor.',
      langs: [{ id: 'c', code: `int x = 10; x = 4;` }, { id: 'js', code: `let x = 10; x = 4;` }] },
    hints: ['La segunda línea reemplaza.'], good: 'Asignar sobrescribe.', confuse: '$x = 4.', steps: ['$x = 4.'],
    remember: 'Cada asignación reemplaza el valor previo.'
  },
  {
    type: 'output', concept: 'Resta',
    code:
`$vida = 20;
$vida = $vida - 7;
echo $vida;`,
    question: '¿Qué imprime?',
    accept: ['13'], answer: '13',
    compare: { note: 'La resta es igual en todos.',
      langs: [{ id: 'python', code: `vida = vida - 7   # Python` }, { id: 'js', code: `vida = vida - 7;   // JS` }] },
    hints: ['20 - 7.'], good: 'Restaste sobre el valor actual.', confuse: '13.', steps: ['20 - 7 = 13.'],
    remember: '$vida = $vida - 7 resta y guarda de nuevo.'
  },
  {
    type: 'output', concept: 'Multiplicación',
    code:
`$poder = 6;
$poder = $poder * 2;
echo $poder;`,
    question: '¿Qué imprime?',
    accept: ['12'], answer: '12',
    compare: { note: 'El operador * es igual en todos.',
      langs: [{ id: 'c', code: `poder = poder * 2;` }, { id: 'js', code: `poder *= 2;` }] },
    hints: ['6 · 2.'], good: 'Multiplicaste.', confuse: '12.', steps: ['6·2 = 12.'],
    remember: 'El operador * multiplica.'
  },
  {
    type: 'output', concept: 'División decimal con /',
    code:
`$r = 7 / 2;
echo $r;`,
    question: '¿Qué imprime?',
    accept: ['3.5', '3,5'], answer: '3.5',
    compare: { note: 'En PHP el operador / da decimales (como JS y Python). En C/Java con enteros daría 3.',
      langs: [{ id: 'c', code: `int r = 7 / 2;   // C: 3` }, { id: 'python', code: `7 / 2   # Python: 3.5` }] },
    explica: 'En PHP, dividir con / da un resultado con decimales: 7 / 2 = 3.5. (Para la división sin decimales existe la función intdiv(), que verás enseguida.)',
    hints: ['7 entre 2 exacto.'], good: 'Viste que / da decimales.', confuse: 'PHP: 3.5.', steps: ['7 / 2 = 3.5.'],
    remember: 'En PHP, / da decimales (7/2 = 3.5).'
  },
  {
    type: 'output', concept: 'División entera con intdiv()',
    code:
`$r = intdiv(7, 2);
echo $r;`,
    question: '¿Qué imprime?',
    accept: ['3'], answer: '3',
    compare: { note: 'Exclusivo de PHP: la función intdiv(a, b) hace la división ENTERA. Python usa //, JS usa Math.floor.',
      langs: [{ id: 'python', code: `7 // 2   # Python: 3` }, { id: 'js', code: `Math.floor(7/2)   // JS: 3` }] },
    explica: 'En PHP, para dividir sin decimales se usa la función intdiv(7, 2), que da 3 (descarta la parte decimal).',
    hints: ['intdiv descarta los decimales.'], good: 'Conociste intdiv() de PHP.', confuse: 'intdiv(7,2) = 3.', steps: ['intdiv(7, 2) = 3.'],
    remember: 'En PHP la división entera es intdiv(a, b).'
  },
  {
    type: 'output', concept: 'Módulo %',
    code:
`$r = 10 % 3;
echo $r;`,
    question: '¿Qué imprime?',
    accept: ['1'], answer: '1',
    compare: { note: 'El % (residuo) funciona igual en todos.',
      langs: [{ id: 'c', code: `// C: 10 % 3 = 1` }, { id: 'python', code: `# Python: 1` }] },
    hints: ['Resto de 10 entre 3.'], good: 'Usaste el residuo.', confuse: '1.', steps: ['10 % 3 = 1.'],
    remember: 'El % devuelve el residuo.'
  },
  {
    type: 'output', concept: 'Incremento ++',
    code:
`$n = 5;
$n++;
echo $n;`,
    question: '¿Qué imprime?',
    accept: ['6'], answer: '6',
    compare: { note: 'PHP SÍ tiene ++ (como C/Java/JS). Python es el que no lo tiene (usa += 1).',
      langs: [{ id: 'js', code: `n++;   // JS` }, { id: 'python', code: `n += 1   # Python (no tiene ++)` }] },
    hints: ['$n++ suma 1.'], good: '++ aumenta en 1.', confuse: '6.', steps: ['5 + 1 = 6.'],
    remember: 'PHP tiene ++ (a diferencia de Python).'
  },
  {
    type: 'output', concept: 'Operador +=',
    code:
`$score = 4;
$score += 6;
echo $score;`,
    question: '¿Qué imprime?',
    accept: ['10'], answer: '10',
    compare: { note: '+= es igual en todos.',
      langs: [{ id: 'c', code: `// C: 10` }, { id: 'python', code: `# Python: 10` }] },
    hints: ['4 + 6.'], good: 'Acumulaste con +=.', confuse: '10.', steps: ['4 + 6 = 10.'],
    remember: '$x += $a equivale a $x = $x + $a.'
  },
  {
    type: 'value', concept: 'Combinar -= y *=',
    code:
`$x = 20;
$x -= 5;
$x *= 2;`,
    question: '¿Cuánto vale $x al final?',
    accept: ['30'], answer: '30',
    compare: { note: 'Cada línea usa el valor más reciente.',
      langs: [{ id: 'c', code: `// C: 30` }, { id: 'js', code: `// JS: 30` }] },
    hints: ['Primero -5, luego *2.'], good: 'Respetaste el orden.', confuse: '15·2 = 30.', steps: ['20-5=15.', '15*2=30.'],
    remember: 'Cada instrucción usa el valor más reciente.'
  },
  {
    type: 'output', concept: 'Potencia con **',
    code:
`echo 2 ** 3;`,
    question: '¿Qué imprime?',
    accept: ['8'], answer: '8',
    compare: { note: 'PHP tiene ** para potencias (como Python). C/Java/JS usan pow()/Math.pow().',
      langs: [{ id: 'python', code: `2 ** 3   # Python: 8` }, { id: 'js', code: `Math.pow(2, 3)   // JS: 8` }] },
    hints: ['2·2·2.'], good: 'Usaste el ** de PHP.', confuse: '2**3 = 8.', steps: ['2**3 = 8.'],
    remember: 'En PHP, ** es la potencia (2 ** 3 = 8).'
  },
  {
    type: 'output', concept: 'Unir texto con . (¡no +!)',
    code:
`echo "Hola" . " " . "Mundo";`,
    question: '¿Qué imprime?',
    accept: ['hola mundo'], answer: 'Hola Mundo',
    compare: { note: 'Exclusivo de PHP: el texto se une con un PUNTO (.), no con +. En JS/Java/Python se usa + (o . en ningún otro).',
      langs: [{ id: 'js', code: `"Hola" + " " + "Mundo"   // JS: con +` }, { id: 'python', code: `"Hola" + " " + "Mundo"   # Python: con +` }] },
    explica: 'En PHP, para pegar textos se usa el operador punto (.), no el +. "Hola" . " " . "Mundo" forma "Hola Mundo". (El + en PHP es solo para sumar números.)',
    hints: ['El . une los textos.'], good: 'Concatenaste con . (lo propio de PHP).', confuse: 'PHP une texto con . (no +).', steps: ['"Hola" . " " . "Mundo".'],
    remember: 'En PHP el texto se une con . (punto); el + es solo para números.'
  },
  {
    type: 'output', concept: 'Interpolación en comillas dobles',
    code:
`$nombre = "Sol";
echo "Hola $nombre";`,
    question: '¿Qué imprime?',
    accept: ['hola sol'], answer: 'Hola Sol',
    compare: { note: 'Exclusivo de PHP: dentro de "comillas dobles", una variable $ se reemplaza por su valor automáticamente. (Las comillas simples no interpolan.)',
      langs: [{ id: 'js', code: '`Hola ${nombre}`   // JS: plantilla' }, { id: 'python', code: `f"Hola {nombre}"   # Python: f-string` }] },
    explica: 'En PHP, si escribes una variable $ dentro de comillas dobles, se reemplaza sola por su valor: "Hola $nombre" se vuelve "Hola Sol".',
    hints: ['$nombre se reemplaza por su valor.'], good: 'Usaste la interpolación de PHP.', confuse: '"Hola $nombre" → "Hola Sol".', steps: ['"Hola $nombre" → "Hola Sol".'],
    remember: 'En PHP, dentro de "comillas dobles" las variables $ se reemplazan solas.'
  },
  {
    type: 'output', concept: 'Unir texto con un número',
    code:
`$edad = 25;
echo "Edad: " . $edad;`,
    question: '¿Qué imprime?',
    accept: ['edad: 25', 'Edad: 25'], answer: 'Edad: 25',
    compare: { note: 'El punto . une texto con número (PHP convierte el 25 a "25" para pegarlo).',
      langs: [{ id: 'js', code: `"Edad: " + edad   // JS: con +` }, { id: 'python', code: `f"Edad: {edad}"   # Python` }] },
    explica: 'Con el punto . pegas el texto "Edad: " y el número 25; PHP convierte el número a texto solo, dando "Edad: 25".',
    hints: ['El . une los dos.'], good: 'Uniste texto y número con .', confuse: '"Edad: " . 25 → "Edad: 25".', steps: ['"Edad: " . 25 → "Edad: 25".'],
    remember: 'El . une texto con números (los convierte a texto).'
  },
  {
    type: 'mc', concept: '. (concatenar) vs + (sumar) en PHP',
    code:
`echo "5" . 3;   // ?
echo "5" + 3;   // ?`,
    question: '¿Qué hace cada uno?',
    options: [
      '. concatena (da "53"); + suma como números (da 8, porque PHP convierte "5" a número).',
      'Ambos dan "53".', 'Ambos dan 8.', '. da error.'
    ],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Exclusivo de PHP: . es para texto y + es para números. En JS, + sirve para ambos (y concatena con texto).',
      langs: [{ id: 'js', code: `"5" + 3   // JS: "53" (concatena)` }, { id: 'python', code: `"5" + 3   # Python: error` }] },
    explica: 'En PHP el punto . pega textos ("5" . 3 = "53"), y el + suma números (PHP convierte "5" a 5, así que "5" + 3 = 8). Son operadores distintos.',
    hints: ['¿Cuál une y cuál suma?'], good: 'Distinguiste . de + en PHP.', confuse: '. concatena; + suma.', steps: ['"5" . 3 = "53".', '"5" + 3 = 8.'],
    remember: 'En PHP: . concatena texto, + suma números.'
  },
  {
    type: 'output', concept: 'Cadena de operaciones compuestas',
    code:
`$x = 4;
$x += 2;
$x *= 3;
$x -= 1;
echo $x;`,
    question: '¿Qué imprime?',
    accept: ['17'], answer: '17',
    compare: { note: 'Igual que en todos.',
      langs: [{ id: 'c', code: `// C: 17` }, { id: 'js', code: `// JS: 17` }] },
    hints: ['Paso a paso.'], good: 'Seguiste el valor.', confuse: '6, 18, 17.', steps: ['4+2=6.', '6*3=18.', '18-1=17.'],
    remember: 'Lleva la "cuenta viva" del valor en cada línea.'
  },
  {
    type: 'output', concept: 'Módulo para paridad',
    code:
`$n = 9;
echo $n % 2;`,
    question: '¿Qué imprime?',
    accept: ['1'], answer: '1',
    compare: { note: 'n % 2 como prueba par/impar es igual en todos.',
      langs: [{ id: 'java', code: `// Java: 1` }, { id: 'python', code: `# Python: 1` }] },
    hints: ['9 es impar.'], good: 'Paridad con %.', confuse: '1 (impar).', steps: ['9 % 2 = 1.'],
    remember: '$n % 2 vale 0 (par) o 1 (impar).'
  },
  {
    type: 'output', concept: 'División entera mayor',
    code:
`echo intdiv(17, 5);`,
    question: '¿Qué imprime?',
    accept: ['3'], answer: '3',
    compare: { note: '17 entre 5, sin decimales.',
      langs: [{ id: 'python', code: `17 // 5   # Python: 3` }, { id: 'c', code: `17 / 5   // C: 3` }] },
    hints: ['17 entre 5, sin decimales.'], good: 'Aplicaste intdiv().', confuse: 'intdiv(17,5) = 3.', steps: ['intdiv(17, 5) = 3.'],
    remember: 'intdiv() da el cociente entero.'
  },
  {
    type: 'code', concept: 'Convertir lógica a código',
    code: '// (sin código previo)',
    question: 'Escribe en PHP: crea una variable $puntos con valor 0 y súmale 50.',
    accept: [], answer:
`$puntos = 0;
$puntos += 50;   // también: $puntos = $puntos + 50;`,
    selfCheck: true,
    compare: { note: 'Con $ y ; .',
      langs: [{ id: 'js', code: `let puntos = 0; puntos += 50;   // JS` }, { id: 'python', code: `puntos = 0\npuntos += 50   # Python` }] },
    hints: ['$puntos = 0; y luego $puntos += 50;'], good: 'Creaste y acumulaste.', confuse: 'Con $ y ;.', steps: ['$puntos = 0;', '$puntos += 50;'],
    remember: 'En PHP: $nombre = valor; (con $ y ;).'
  },
  {
    type: 'output', concept: 'Mini reto de juego (acumulador)',
    code:
`$vida = 100;
$dano = 30;
$vida -= $dano;
$vida -= $dano;
$pocion = 20;
$vida += $pocion;
echo $vida;`,
    question: '¿Con cuánta vida termina?',
    accept: ['60'], answer: '60',
    compare: { note: 'Mismo mini-juego que en los otros.',
      langs: [{ id: 'c', code: `// C: 60` }, { id: 'js', code: `// JS: 60` }] },
    hints: ['100 - 30 - 30 + 20.'], good: 'Vida como acumulador.', confuse: '60.', steps: ['100-30=70.', '70-30=40.', '40+20=60.'],
    remember: 'La vida es un acumulador que cambia con cada evento.'
  },
];
