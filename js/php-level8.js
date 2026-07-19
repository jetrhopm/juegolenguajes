/* =========================================================================
   LA MAZMORRA DEL CÓDIGO · PHP · NIVEL 8 — Tipo juego
   Mini-mecánicas de videojuego con todo lo aprendido: variables ($), arrays,
   foreach, funciones, condiciones. echo no agrega saltos de línea.
   ========================================================================= */
CONTENT.php[8] = [
  {
    type: 'value', concept: 'Barra de vida',
    code:
`$vida = 100;
$vida -= 25;
$vida -= 25;
$vida += 10;`,
    question: '¿Cuánta vida queda?',
    accept: ['60'], answer: '60',
    compare: { note: 'La vida como acumulador.',
      langs: [{ id: 'c', code: `// C: 60` }, { id: 'js', code: `// JS: 60` }] },
    hints: ['100 - 25 - 25 + 10.'], good: 'Manejaste la barra de vida.', confuse: '60.', steps: ['100-25-25+10 = 60.'],
    remember: 'La vida sube y baja con cada evento.'
  },
  {
    type: 'output', concept: 'Subir de nivel',
    code:
`$xp = 250;
$nivel = intdiv($xp, 100);
echo $nivel;`,
    question: '¿Qué nivel alcanza?',
    accept: ['2'], answer: '2',
    compare: { note: 'intdiv(250, 100) = 2 (cada 100 XP = 1 nivel).',
      langs: [{ id: 'python', code: `xp // 100   # Python` }, { id: 'js', code: `Math.floor(xp/100)   // JS` }] },
    hints: ['250 entre 100, sin decimales.'], good: 'XP a nivel con intdiv().', confuse: 'intdiv(250,100) = 2.', steps: ['intdiv(250, 100) = 2.'],
    remember: 'Nivel = intdiv(XP, XP_por_nivel).'
  },
  {
    type: 'output', concept: 'Estado del jugador',
    code:
`$vida = 0;
echo $vida > 0 ? "vivo" : "muerto";`,
    question: '¿Qué imprime?',
    accept: ['muerto'], answer: 'muerto',
    compare: { note: 'Ternario para el estado.',
      langs: [{ id: 'js', code: `// JS: igual` }, { id: 'python', code: `# Python: "vivo" if ... else ...` }] },
    hints: ['¿0 > 0?'], good: 'Estado con ternario.', confuse: '0>0 falso → "muerto".', steps: ['Falso → "muerto".'],
    remember: 'El ternario resuelve estados sí/no.'
  },
  {
    type: 'value', concept: 'Sumar monedas de un nivel',
    code:
`$monedas = [5, 10, 0, 15, 5];
$total = 0;
foreach ($monedas as $m) {
  $total += $m;
}`,
    question: '¿Cuántas monedas en total?',
    accept: ['35'], answer: '35',
    compare: { note: 'foreach que acumula.',
      langs: [{ id: 'c', code: `// C: 35` }, { id: 'js', code: `// JS: 35` }] },
    hints: ['5+10+0+15+5.'], good: 'Sumaste el botín.', confuse: '35.', steps: ['5+10+0+15+5 = 35.'],
    remember: 'foreach suma todo el botín de un nivel.'
  },
  {
    type: 'output', concept: 'Daño con golpe crítico',
    code:
`function dano($base, $critico) {
  $d = $base;
  if ($critico) {
    $d *= 2;
  }
  return $d;
}
echo dano(15, true);`,
    question: '¿Cuánto daño hace?',
    accept: ['30'], answer: '30',
    compare: { note: 'Función con bonus condicional.',
      langs: [{ id: 'js', code: `// JS: 30` }, { id: 'python', code: `# Python: 30` }] },
    hints: ['15 · 2 por crítico.'], good: 'Daño con bonus.', confuse: '15·2 = 30.', steps: ['Crítico → 15·2 = 30.'],
    remember: 'Un crítico suele multiplicar el daño base.'
  },
  {
    type: 'value', concept: 'Contar enemigos vivos',
    code:
`$vidas = [0, 30, 0, 50, 10];
$vivos = 0;
foreach ($vidas as $v) {
  if ($v > 0) {
    $vivos++;
  }
}`,
    question: '¿Cuántos enemigos vivos?',
    accept: ['3'], answer: '3',
    compare: { note: 'Cuenta los que tienen vida > 0.',
      langs: [{ id: 'c', code: `// C: 3` }, { id: 'js', code: `// JS: 3` }] },
    hints: ['30, 50, 10.'], good: 'Conteo de vivos.', confuse: '3 con vida.', steps: ['30,50,10 → 3.'],
    remember: 'Recorrer + condición cuenta entidades activas.'
  },
  {
    type: 'output', concept: 'Tienda (¿alcanza?)',
    code:
`$oro = 80;
$precio = 100;
echo $oro >= $precio ? "compra" : "falta";`,
    question: '¿Qué imprime?',
    accept: ['falta'], answer: 'falta',
    compare: { note: 'Compara oro contra precio.',
      langs: [{ id: 'js', code: `// JS: "falta"` }, { id: 'python', code: `# Python: "falta"` }] },
    hints: ['¿80 >= 100?'], good: 'Decisión de compra.', confuse: '80<100 → "falta".', steps: ['No alcanza → "falta".'],
    remember: 'Comparar recurso vs costo decide la compra.'
  },
  {
    type: 'value', concept: 'Oleadas hasta caer',
    code:
`$vida = 100;
$oleadas = 0;
while ($vida > 0) {
  $vida -= 30;
  $oleadas++;
}`,
    question: '¿Cuántas oleadas aguanta?',
    accept: ['4'], answer: '4',
    compare: { note: '100,70,40,10,-20 → 4.',
      langs: [{ id: 'c', code: `// C: 4` }, { id: 'js', code: `// JS: 4` }] },
    hints: ['¿Cuántas restas de 30?'], good: 'Oleadas con while.', confuse: '4 oleadas.', steps: ['100→70→40→10→-20 = 4.'],
    remember: 'while modela rondas hasta agotar la vida.'
  },
  {
    type: 'output', concept: 'Rango (clasificar puntaje)',
    code:
`$score = 850;
if ($score >= 1000) {
  echo "oro";
} elseif ($score >= 500) {
  echo "plata";
} else {
  echo "bronce";
}`,
    question: '¿Qué rango obtiene?',
    accept: ['plata'], answer: 'plata',
    compare: { note: 'Cadena if/elseif para rangos.',
      langs: [{ id: 'c', code: `// C: "plata"` }, { id: 'python', code: `# Python: "plata"` }] },
    hints: ['¿850>=1000? ¿850>=500?'], good: 'Clasificaste por rango.', confuse: '850≥500 → "plata".', steps: ['elseif 850>=500 → "plata".'],
    remember: 'if/elseif clasifica en rangos.'
  },
  {
    type: 'value', concept: 'Inventario (array asociativo)',
    code:
`$inv = ["pociones" => 2, "llaves" => 1];
$inv["pociones"] += 3;
$total = $inv["pociones"] + $inv["llaves"];`,
    question: '¿Cuánto vale $total?',
    accept: ['6'], answer: '6',
    compare: { note: 'Array asociativo como inventario.',
      langs: [{ id: 'python', code: `# Python: dict` }, { id: 'js', code: `// JS: objeto` }] },
    hints: ['pociones 5 + llaves 1.'], good: 'Inventario con claves.', confuse: '5 + 1 = 6.', steps: ['pociones 2+3=5; +1 = 6.'],
    remember: 'El array asociativo guarda inventarios (nombre => cantidad).'
  },
  {
    type: 'output', concept: 'Combo de ataques',
    code:
`$combo = [10, 20, 0, 15];
$dano = 0;
foreach ($combo as $golpe) {
  if ($golpe == 0) {
    break;
  }
  $dano += $golpe;
}
echo $dano;`,
    question: '¿Cuánto daño total?',
    accept: ['30'], answer: '30',
    compare: { note: 'El 0 rompe el combo (break).',
      langs: [{ id: 'c', code: `// C: 30` }, { id: 'js', code: `// JS: 30` }] },
    hints: ['10+20 y el 0 corta.'], good: 'Combo cortado por un fallo.', confuse: '10+20 = 30 (el 0 rompe).', steps: ['10+20 → break en 0.'],
    remember: 'break puede cortar un combo al fallar un golpe.'
  },
  {
    type: 'value', concept: 'Experiencia acumulada',
    code:
`$enemigos = [3, 5, 2];
$xp = 0;
foreach ($enemigos as $nivel) {
  $xp += $nivel * 10;
}`,
    question: '¿Cuánta XP gana?',
    accept: ['100'], answer: '100',
    compare: { note: 'Cada enemigo da nivel·10 de XP.',
      langs: [{ id: 'c', code: `// C: 100` }, { id: 'js', code: `// JS: 100` }] },
    hints: ['30+50+20.'], good: 'Acumulaste XP.', confuse: '30+50+20 = 100.', steps: ['30+50+20 = 100.'],
    remember: 'La recompensa puede depender del nivel del enemigo.'
  },
  {
    type: 'output', concept: 'Escudo absorbe daño',
    code:
`$vida = 50;
$escudo = 20;
$dano = 30;
if ($escudo >= $dano) {
  $escudo -= $dano;
} else {
  $vida -= ($dano - $escudo);
  $escudo = 0;
}
echo $vida;`,
    question: '¿Cuánta vida queda?',
    accept: ['40'], answer: '40',
    compare: { note: 'El escudo (20) absorbe parte; el resto (10) baja la vida.',
      langs: [{ id: 'c', code: `// C: 40` }, { id: 'js', code: `// JS: 40` }] },
    hints: ['Escudo 20 < daño 30.'], good: 'Lógica de escudo y vida.', confuse: 'Pasan 10 de daño → 50-10 = 40.', steps: ['daño-escudo=10; 50-10 = 40.'],
    remember: 'El escudo absorbe primero; lo que sobra daña la vida.'
  },
  {
    type: 'fill', concept: 'Completar: ¿sigue vivo?',
    code:
`$vida = 5;
if ($vida ___ 0) {   // sigue vivo si tiene vida
  echo "sigue";
}`,
    question: 'Escribe el operador que falta.',
    accept: ['>', '>='], answer: '>',
    compare: { note: 'Vivo si la vida es mayor que 0.',
      langs: [{ id: 'js', code: `if (vida > 0)` }, { id: 'python', code: `if vida > 0:` }] },
    hints: ['Mayor que 0.'], good: 'Condición de vida correcta.', confuse: '$vida > 0.', steps: ['$vida > 0.'],
    remember: 'Vivo = vida > 0.'
  },
  {
    type: 'output', concept: 'Doble salto (estado)',
    code:
`$saltos = 0;
$maxSaltos = 2;
$saltos++;
$saltos++;
echo $saltos < $maxSaltos ? "puede saltar" : "no puede";`,
    question: '¿Qué imprime?',
    accept: ['no puede'], answer: 'no puede',
    compare: { note: 'Controla un máximo de saltos.',
      langs: [{ id: 'js', code: `// JS: "no puede"` }, { id: 'python', code: `# Python: "no puede"` }] },
    hints: ['¿2 < 2?'], good: 'Límite de saltos.', confuse: '2<2 falso → "no puede".', steps: ['2<2 falso → "no puede".'],
    remember: 'Un contador con tope controla acciones limitadas.'
  },
  {
    type: 'value', concept: 'Puntaje con multiplicador',
    code:
`$base = [100, 200, 50];
$mult = 2;
$total = 0;
foreach ($base as $p) {
  $total += $p * $mult;
}`,
    question: '¿Cuál es el puntaje total?',
    accept: ['700'], answer: '700',
    compare: { note: 'Cada puntaje se multiplica por 2.',
      langs: [{ id: 'c', code: `// C: 700` }, { id: 'js', code: `// JS: 700` }] },
    hints: ['(100+200+50)·2.'], good: 'Puntaje con multiplicador.', confuse: '350·2 = 700.', steps: ['(100+200+50)·2 = 700.'],
    remember: 'Un multiplicador escala todo el puntaje.'
  },
  {
    type: 'output', concept: 'Jefe en dos fases',
    code:
`$vida = 60;
$fase = 1;
$vida -= 40;
if ($vida <= 30 && $fase == 1) {
  $fase = 2;
}
echo $fase;`,
    question: '¿En qué fase queda el jefe?',
    accept: ['2'], answer: '2',
    compare: { note: 'Al bajar de 30, pasa a fase 2.',
      langs: [{ id: 'c', code: `// C: 2` }, { id: 'js', code: `// JS: 2` }] },
    hints: ['Vida 20 ≤ 30 y fase 1.'], good: 'Cambio de fase del jefe.', confuse: '20≤30 → fase 2.', steps: ['vida 20 → fase 2.'],
    remember: 'Un umbral de vida puede disparar una nueva fase.'
  },
  {
    type: 'value', concept: 'Llaves para abrir cofres',
    code:
`$llaves = 5;
$cofres = 3;
$costo = 2;
$abiertos = 0;
while ($llaves >= $costo && $abiertos < $cofres) {
  $llaves -= $costo;
  $abiertos++;
}`,
    question: '¿Cuántos cofres abre?',
    accept: ['2'], answer: '2',
    compare: { note: 'Abre mientras tenga llaves Y queden cofres.',
      langs: [{ id: 'c', code: `// C: 2` }, { id: 'js', code: `// JS: 2` }] },
    hints: ['5 llaves, 2 por cofre.'], good: 'Doble condición en el while.', confuse: 'Abre 2 (gasta 4, quedan 1).', steps: ['5→3→1: abre 2.'],
    remember: 'Un while con dos condiciones limita por recurso y por meta.'
  },
  {
    type: 'code', concept: 'Función de curación con tope',
    code:
`// vida actual y curación; la vida no debe pasar de 100`,
    question: 'Escribe en PHP una función curar($vida, $cant) que sume $cant pero sin pasar de 100.',
    accept: [], answer:
`function curar($vida, $cant) {
  $vida += $cant;
  if ($vida > 100) {
    $vida = 100;
  }
  return $vida;
}`,
    selfCheck: true,
    compare: { note: 'Sumar y luego limitar con un if (o min(100, $vida)).',
      langs: [{ id: 'js', code: `// JS: Math.min(100, vida)` }, { id: 'python', code: `# Python: min(100, vida)` }] },
    hints: ['Suma y si pasa de 100, ponla en 100.'], good: 'Curación con tope.', confuse: 'No debe superar 100.', steps: ['$vida += $cant; if ($vida > 100) $vida = 100; return $vida;'],
    remember: 'Un tope evita que la vida pase del máximo.'
  },
  {
    type: 'output', concept: 'Mini reto de juego (resultado de partida)',
    code:
`$jugador = ["vida" => 30, "oro" => 120];
$enemigos = [10, 15, 30];
foreach ($enemigos as $e) {
  $jugador["vida"] -= $e;
  if ($jugador["vida"] <= 0) {
    break;
  }
  $jugador["oro"] += 50;
}
echo $jugador["vida"] <= 0 ? "derrota" : "victoria";`,
    question: '¿Qué imprime?',
    accept: ['derrota'], answer: 'derrota',
    compare: { note: 'Array asociativo de jugador + foreach + decisión final.',
      langs: [{ id: 'python', code: `# Python: dict` }, { id: 'js', code: `// JS: objeto` }] },
    hints: ['vida: 20, 5, -25.'], good: '¡Integraste array asociativo, bucle, break y decisión!',
    confuse: '30-10=20, -15=5, -30=-25 ≤ 0 → "derrota".', steps: ['vida cae a -25 → "derrota".'],
    remember: 'Un mini-juego junta estado (array), eventos (bucle) y un desenlace.'
  },
];
