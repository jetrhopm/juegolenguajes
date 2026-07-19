/* =========================================================================
   LA MAZMORRA DEL CÓDIGO · PHP · NIVEL 17 — Ordenar y buscar
   Algoritmos clásicos de búsqueda (lineal, binaria) y ordenamiento (burbuja)
   en PHP. Camino propio del lenguaje (siguiente paso del Aprendiz): sin paneles
   "compare". Arreglos con count(), intdiv() para el medio entero, salida con echo.
   ========================================================================= */
CONTENT.php[17] = [
  {
    type: 'output', concept: 'Búsqueda lineal: encontrar la posición',
    code:
`$a = [4, 7, 2, 9];
$pos = -1;
for ($i = 0; $i < count($a); $i++) {
    if ($a[$i] == 2) {
        $pos = $i;
        break;
    }
}
echo $pos;`,
    question: '¿Qué imprime?',
    accept: ['2'], answer: '2',
    explica: 'La búsqueda lineal recorre el arreglo comparando cada elemento. Al hallar el 2 guarda su índice y corta con break. El 2 está en la posición 2.',
    hints: ['Recorre y compara con 2.', 'count($a) da el tamaño (4); índices 0..3.'],
    good: 'Seguiste la búsqueda hasta encontrar el valor.', confuse: 'El 2 está en el índice 2.',
    steps: ['$a[0]=4 no, $a[1]=7 no, $a[2]=2 → $pos=2.'],
    remember: 'Búsqueda lineal: recorrer comparando hasta encontrar.'
  },
  {
    type: 'output', concept: 'Búsqueda lineal: no encontrado',
    code:
`$a = [4, 7, 2, 9];
$pos = -1;
for ($i = 0; $i < count($a); $i++) {
    if ($a[$i] == 5) { $pos = $i; break; }
}
echo $pos;`,
    question: '¿Qué imprime?',
    accept: ['-1'], answer: '-1',
    hints: ['¿Está el 5 en el arreglo?', '$pos solo cambia si encuentra.'],
    good: 'Usaste -1 como "no encontrado".', confuse: 'El 5 no aparece → $pos sigue en -1.',
    steps: ['Ningún $a[$i] es 5 → -1.'],
    remember: 'Iniciar $pos en -1 indica "no encontrado".'
  },
  {
    type: 'value', concept: 'Buscar el máximo',
    code:
`$a = [3, 8, 5, 2];
$max = $a[0];
for ($i = 1; $i < count($a); $i++) {
    if ($a[$i] > $max) $max = $a[$i];
}`,
    question: '¿Cuánto vale $max al final?',
    accept: ['8'], answer: '8',
    hints: ['$max guarda el mayor visto.', '¿El mayor de 3,8,5,2?'],
    good: 'Aplicaste el patrón del máximo.', confuse: 'El mayor es 8.',
    steps: ['$max=3; 8>3 → $max=8.'],
    remember: 'Máximo: empezar con el primero y quedarse con el mayor.'
  },
  {
    type: 'value', concept: 'Buscar el mínimo',
    code:
`$a = [3, 8, 5, 2];
$min = $a[0];
for ($i = 1; $i < count($a); $i++) {
    if ($a[$i] < $min) $min = $a[$i];
}`,
    question: '¿Cuánto vale $min al final?',
    accept: ['2'], answer: '2',
    hints: ['$min guarda el menor visto.', '¿El menor de 3,8,5,2?'],
    good: 'El mínimo es el reflejo del máximo.', confuse: 'El menor es 2.',
    steps: ['$min=3; 2<3 → $min=2.'],
    remember: 'Mínimo: igual que el máximo, pero con <.'
  },
  {
    type: 'fill', concept: 'La condición de la búsqueda',
    code:
`for ($i = 0; $i < count($a); $i++) {
    if ($a[$i] ___ $objetivo) {   // ¿es el que busco?
        return $i;
    }
}`,
    question: 'Escribe el operador que compara si son iguales.',
    accept: ['==', '==='], answer: '==',
    hints: ['Comparar igualdad, no asignar.', 'En PHP basta == (o === estricto).'],
    good: 'Comparaste con ==.', confuse: 'Buscar es comparar: $a[$i] == $objetivo.',
    steps: ['if ($a[$i] == $objetivo) return $i;'],
    remember: 'Buscar compara con == (un = asignaría).'
  },
  {
    type: 'value', concept: 'Contar cuántos cumplen',
    code:
`$a = [3, 8, 5, 9, 2];
$c = 0;
foreach ($a as $x) {
    if ($x > 5) $c++;
}`,
    question: '¿Cuánto vale $c?',
    accept: ['2'], answer: '2',
    hints: ['Mayores que 5: 8 y 9.', '¿El 5 cuenta? No.'],
    good: 'Contaste con una condición.', confuse: '8 y 9 → 2.',
    steps: ['8>5 y 9>5 → 2.'],
    remember: 'Contar = recorrer + condición + $c++.'
  },
  {
    type: 'value', concept: 'Posición (índice) del máximo',
    code:
`$a = [3, 8, 5, 2];
$pos = 0;
for ($i = 1; $i < count($a); $i++) {
    if ($a[$i] > $a[$pos]) $pos = $i;
}`,
    question: '¿Cuánto vale $pos al final?',
    accept: ['1'], answer: '1',
    explica: 'Guardamos la POSICIÓN del mayor, no su valor. Comparamos cada $a[$i] contra $a[$pos]. El máximo (8) está en el índice 1.',
    hints: ['Guarda el índice del mayor.', 'El 8 está en la posición 1.'],
    good: 'Distinguiste el valor de la posición.', confuse: 'El 8 está en 1.',
    steps: ['$pos=0; $a[1]=8 > 3 → $pos=1.'],
    remember: 'A veces interesa la posición del máximo, no su valor.'
  },
  {
    type: 'mc', concept: '¿Qué es la búsqueda lineal?',
    code:
`for ($i = 0; $i < count($a); $i++)
    if ($a[$i] == $x) return $i;`,
    question: '¿Qué hace la búsqueda lineal?',
    options: [
      'Recorre el arreglo de inicio a fin comparando uno por uno hasta encontrar el valor.',
      'Divide el arreglo a la mitad en cada paso.',
      'Solo funciona si el arreglo está ordenado.',
      'Ordena el arreglo antes de buscar.'
    ],
    accept: ['a', '1'], answer: 'a',
    hints: ['Mira el bucle: ¿uno por uno o salta?', 'No exige nada del arreglo.'],
    good: 'Identificaste la búsqueda lineal.', confuse: 'Lineal = uno por uno, ordenado o no.',
    steps: ['Recorre comparando hasta hallar $x.'],
    remember: 'La búsqueda lineal funciona en cualquier arreglo.'
  },
  {
    type: 'output', concept: 'Intercambiar dos elementos (swap)',
    code:
`$a = [1, 2];
$t = $a[0];
$a[0] = $a[1];
$a[1] = $t;
echo $a[0];`,
    question: '¿Qué imprime?',
    accept: ['2'], answer: '2',
    explica: 'Para intercambiar se usa una variable temporal $t: guardas $a[0] en $t, copias $a[1] en $a[0], y pones $t en $a[1]. Así $a[0] pasa a 2.',
    hints: ['$t guarda el valor para no perderlo.'],
    good: 'Dominaste el intercambio con temporal.', confuse: '$a[0] termina con el 2.',
    steps: ['$t=1; $a[0]=2; $a[1]=1 → $a[0]=2.'],
    remember: 'Intercambiar necesita una variable temporal.'
  },
  {
    type: 'fill', concept: 'Completar el intercambio',
    code:
`$t = $a[0];
$a[0] = $a[1];
$a[1] = ___;   // recuperar el valor guardado`,
    question: 'Escribe lo que falta para completar el intercambio.',
    accept: ['$t'], answer: '$t',
    hints: ['¿Dónde guardaste el $a[0] original?'],
    good: 'Cerraste el intercambio con la temporal.', confuse: '$a[1] recibe $t.',
    steps: ['$a[1] = $t;'],
    remember: 'El intercambio termina poniendo la temporal en el segundo.'
  },
  {
    type: 'output', concept: 'Una pasada de burbuja',
    code:
`$a = [3, 1, 2];
for ($j = 0; $j < 2; $j++) {
    if ($a[$j] > $a[$j+1]) {
        $t = $a[$j];
        $a[$j] = $a[$j+1];
        $a[$j+1] = $t;
    }
}
echo $a[2];`,
    question: '¿Qué imprime?',
    accept: ['3'], answer: '3',
    explica: 'En una pasada de burbuja comparas pares vecinos y los intercambias si están desordenados. El mayor "burbujea" al final. Tras la pasada, el 3 queda al final.',
    hints: ['Compara $a[0]-$a[1], luego $a[1]-$a[2].'],
    good: 'Viste cómo el mayor sube al final.', confuse: '[3,1,2]→[1,3,2]→[1,2,3]; $a[2]=3.',
    steps: ['$j=0: swap → [1,3,2].', '$j=1: swap → [1,2,3].'],
    remember: 'Una pasada de burbuja lleva el mayor al final.'
  },
  {
    type: 'value', concept: 'Ordenamiento burbuja completo',
    code:
`$a = [5, 2, 8, 1];
$n = count($a);
for ($i = 0; $i < $n - 1; $i++) {
    for ($j = 0; $j < $n - 1 - $i; $j++) {
        if ($a[$j] > $a[$j+1]) {
            $t = $a[$j];
            $a[$j] = $a[$j+1];
            $a[$j+1] = $t;
        }
    }
}`,
    question: '¿Cuánto vale $a[0] al final?',
    accept: ['1'], answer: '1',
    explica: 'La burbuja completa repite pasadas hasta ordenar de menor a mayor: [5,2,8,1] → [1,2,5,8]. El primero ($a[0]) es el menor, 1.',
    hints: ['Ordenado ascendente, ¿qué queda en $a[0]?'],
    good: 'Entendiste la burbuja completa.', confuse: 'Ordenado [1,2,5,8]; $a[0]=1.',
    steps: ['[5,2,8,1] → [1,2,5,8]; $a[0]=1.'],
    remember: 'Burbuja completa = pasadas repetidas hasta ordenar todo.'
  },
  {
    type: 'output', concept: 'Búsqueda binaria',
    code:
`$a = [1, 3, 5, 7, 9];
$ini = 0; $fin = count($a) - 1; $objetivo = 7; $pos = -1;
while ($ini <= $fin) {
    $medio = intdiv($ini + $fin, 2);
    if ($a[$medio] == $objetivo) { $pos = $medio; break; }
    elseif ($a[$medio] < $objetivo) $ini = $medio + 1;
    else $fin = $medio - 1;
}
echo $pos;`,
    question: '¿Qué imprime?',
    accept: ['3'], answer: '3',
    explica: 'La búsqueda binaria mira el elemento de en medio: si es menor, descarta la mitad izquierda; si es mayor, la derecha. Requiere el arreglo ORDENADO. El 7 está en el índice 3. (intdiv da el medio entero.)',
    hints: ['$medio empieza en 2 ($a[2]=5).', '5<7 → descarta la izquierda.'],
    good: 'Seguiste la búsqueda binaria.', confuse: '$medio=2 (5<7)→$ini=3; $medio=3 (7) → $pos=3.',
    steps: ['$medio=2: 5<7 → $ini=3.', '$medio=3: 7 → $pos=3.'],
    remember: 'Binaria: mirar el medio y descartar media lista (requiere orden).'
  },
  {
    type: 'mc', concept: '¿Por qué la binaria es más rápida?',
    code:
`$medio = intdiv($ini + $fin, 2);
if ($a[$medio] < $objetivo) $ini = $medio + 1;
else $fin = $medio - 1;`,
    question: '¿Por qué la búsqueda binaria es más rápida que la lineal?',
    options: [
      'Descarta la mitad de los elementos en cada paso (pero exige el arreglo ordenado).',
      'Recorre todos los elementos pero más rápido.',
      'No necesita comparar valores.',
      'Funciona en cualquier arreglo, ordenado o no.'
    ],
    accept: ['a', '1'], answer: 'a',
    explica: 'Cada paso parte el rango a la mitad, así que con pocos pasos cubre muchos elementos. El precio: el arreglo debe estar ordenado.',
    hints: ['¿Cuántos elementos elimina cada paso?'],
    good: 'Captaste la ventaja y el requisito.', confuse: 'Descarta media lista por paso; necesita orden.',
    steps: ['Cada paso elimina la mitad.'],
    remember: 'Binaria: rapidísima, pero solo sobre datos ordenados.'
  },
  {
    type: 'fill', concept: 'El punto medio',
    code:
`$medio = ___($ini + $fin, 2);   // posición de en medio (entera)`,
    question: 'Escribe la función que da el medio como entero.',
    accept: ['intdiv'], answer: 'intdiv',
    hints: ['Queremos un índice entero, no decimal.', 'En PHP la división entera es intdiv().'],
    good: 'Usaste intdiv() para el índice entero.', confuse: '$medio = intdiv($ini + $fin, 2).',
    steps: ['intdiv($ini + $fin, 2).'],
    remember: 'En PHP el medio entero es intdiv($ini + $fin, 2).'
  },
  {
    type: 'output', concept: 'Ordenar y luego buscar (integrador)',
    code:
`$a = [30, 10, 20, 40];
$n = count($a);
for ($i = 0; $i < $n - 1; $i++)
    for ($j = 0; $j < $n - 1 - $i; $j++)
        if ($a[$j] > $a[$j+1]) { $t=$a[$j]; $a[$j]=$a[$j+1]; $a[$j+1]=$t; }
$pos = -1;
for ($i = 0; $i < $n; $i++)
    if ($a[$i] == 30) { $pos = $i; break; }
echo $pos;`,
    question: '¿Qué imprime?',
    accept: ['2'], answer: '2',
    explica: 'Primero la burbuja ordena [30,10,20,40] en [10,20,30,40]. Luego la búsqueda encuentra el 30 en la posición 2.',
    hints: ['Primero ordena, después busca.', 'Ordenado: [10,20,30,40].'],
    good: '¡Encadenaste ordenar y buscar!', confuse: 'El 30 queda en el índice 2.',
    steps: ['Ordena → [10,20,30,40].', 'Busca 30 → 2.'],
    remember: 'Ordenar primero hace las búsquedas más predecibles.'
  },
  {
    type: 'value', concept: 'Contar intercambios al ordenar',
    code:
`$a = [3, 2, 1];
$n = count($a); $swaps = 0;
for ($i = 0; $i < $n - 1; $i++) {
    for ($j = 0; $j < $n - 1 - $i; $j++) {
        if ($a[$j] > $a[$j+1]) {
            $t = $a[$j];
            $a[$j] = $a[$j+1];
            $a[$j+1] = $t;
            $swaps++;
        }
    }
}`,
    question: '¿Cuántos intercambios ($swaps) hace?',
    accept: ['3'], answer: '3',
    hints: ['El arreglo está al revés: peor caso.'],
    good: 'Contaste los intercambios.', confuse: '[3,2,1]→...→[1,2,3]: 3 swaps.',
    steps: ['$i=0: 2 swaps; $i=1: 1 swap → 3.'],
    remember: 'Un arreglo invertido causa el máximo de intercambios.'
  },
  {
    type: 'value', concept: 'Pasos de la búsqueda binaria',
    code:
`$a = [2, 4, 6, 8, 10];
$ini = 0; $fin = count($a) - 1; $objetivo = 10; $pasos = 0; $pos = -1;
while ($ini <= $fin) {
    $medio = intdiv($ini + $fin, 2);
    $pasos++;
    if ($a[$medio] == $objetivo) { $pos = $medio; break; }
    elseif ($a[$medio] < $objetivo) $ini = $medio + 1;
    else $fin = $medio - 1;
}`,
    question: '¿Cuántos pasos ($pasos) tarda en encontrar el 10?',
    accept: ['3'], answer: '3',
    hints: ['Cuenta cuántas veces calcula $medio.'],
    good: 'Contaste los pasos de la binaria.', confuse: '$medio 2(6)→3(8)→4(10): 3 pasos.',
    steps: ['6<10→$ini=3; 8<10→$ini=4; 10 → 3 pasos.'],
    remember: 'La binaria encuentra en muy pocos pasos.'
  },
  {
    type: 'code', concept: 'Escribir la búsqueda lineal',
    code: '// (sin código previo)',
    question: 'Escribe en PHP una función buscar($a, $x) que devuelva el índice de $x en el arreglo $a, o -1 si no está.',
    accept: [], answer:
`function buscar($a, $x) {
    for ($i = 0; $i < count($a); $i++) {
        if ($a[$i] == $x) {
            return $i;
        }
    }
    return -1;
}`,
    selfCheck: true,
    hints: ['Recorre con count($a) y compara con ==.', 'return -1 va fuera del for.'],
    good: 'Encapsulaste la búsqueda lineal.', confuse: 'El return -1 va al final (no encontrado).',
    steps: ['for: if ($a[$i] == $x) return $i;', 'return -1;'],
    remember: 'Búsqueda lineal en función: return $i al hallar, -1 al final.'
  },
  {
    type: 'code', concept: 'Escribir el ordenamiento burbuja',
    code: '// $a tiene $n = count($a) números; ordénalo de menor a mayor',
    question: 'Escribe el doble for de la ordenación burbuja (ascendente) con su intercambio.',
    accept: [], answer:
`$n = count($a);
for ($i = 0; $i < $n - 1; $i++) {
    for ($j = 0; $j < $n - 1 - $i; $j++) {
        if ($a[$j] > $a[$j+1]) {
            $t = $a[$j];
            $a[$j] = $a[$j+1];
            $a[$j+1] = $t;
        }
    }
}`,
    selfCheck: true,
    hints: ['Dos for anidados; compara $a[$j] y $a[$j+1].', 'Intercambia con una temporal si están desordenados.'],
    good: '¡Cerraste el nivel con un algoritmo completo!', confuse: 'El interno llega hasta $n-1-$i.',
    steps: ['for $i de pasadas.', 'for $j compara vecinos.', 'Si $a[$j] > $a[$j+1], intercambia.'],
    remember: 'Burbuja = comparar vecinos e intercambiar, pasada tras pasada.'
  },
];
