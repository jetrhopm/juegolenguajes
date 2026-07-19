/* =========================================================================
   LA MAZMORRA DEL CÓDIGO · C · NIVEL 17 — Ordenar y buscar
   PILOTO del rebuild a mano. Cierra el núcleo de lógica: algoritmos clásicos de
   búsqueda (lineal, binaria) y ordenamiento (burbuja). Todo se calcula de
   verdad. Progresión 1-5 muy fácil … 16-20 reto. Como C es la base, no lleva
   paneles "compare" (esos aparecen en Java/JS/Python/PHP nivel 17).
   ========================================================================= */
CONTENT.c[17] = [
  {
    type: 'output', concept: 'Búsqueda lineal: encontrar la posición',
    code:
`int a[4] = {4, 7, 2, 9};
int pos = -1;
for (int i = 0; i < 4; i++) {
    if (a[i] == 2) {
        pos = i;
        break;
    }
}
printf("%d", pos);`,
    question: '¿Qué imprime?',
    accept: ['2'], answer: '2',
    explica: 'La búsqueda lineal recorre el arreglo desde el inicio comparando cada elemento. Al hallar el 2 guarda su índice y corta con break. El 2 está en la posición 2.',
    hints: ['Recorre y compara con 2.', 'Las posiciones empiezan en 0: a[0]=4, a[1]=7, a[2]=2.'],
    good: 'Seguiste la búsqueda hasta encontrar el valor.', confuse: 'El 2 está en el índice 2 (no en el 3).',
    steps: ['a[0]=4 no.', 'a[1]=7 no.', 'a[2]=2 → pos=2, break.'],
    remember: 'Búsqueda lineal: recorrer comparando hasta encontrar; guardar el índice.'
  },
  {
    type: 'output', concept: 'Búsqueda lineal: no encontrado',
    code:
`int a[4] = {4, 7, 2, 9};
int pos = -1;
for (int i = 0; i < 4; i++) {
    if (a[i] == 5) {
        pos = i;
        break;
    }
}
printf("%d", pos);`,
    question: '¿Qué imprime?',
    accept: ['-1'], answer: '-1',
    hints: ['¿Está el 5 en el arreglo?', 'pos arranca en -1 y solo cambia si encuentra.'],
    good: 'Entendiste el valor "centinela" para "no está".', confuse: 'El 5 no aparece, así que pos se queda en -1.',
    steps: ['Ningún a[i] es 5.', 'pos nunca cambia → -1.'],
    remember: 'Iniciar pos en -1 sirve para indicar "no encontrado".'
  },
  {
    type: 'value', concept: 'Buscar el máximo',
    code:
`int a[4] = {3, 8, 5, 2};
int max = a[0];
for (int i = 1; i < 4; i++) {
    if (a[i] > max) {
        max = a[i];
    }
}`,
    question: '¿Cuánto vale max al final?',
    accept: ['8'], answer: '8',
    hints: ['max guarda el mayor visto hasta ahora.', '¿Cuál es el mayor de 3, 8, 5, 2?'],
    good: 'Aplicaste el patrón del máximo.', confuse: 'El mayor es 8.',
    steps: ['max=3; 8>3 → max=8; 5 y 2 no superan.', 'max=8.'],
    remember: 'Máximo: empezar con el primero y quedarte con el mayor que aparezca.'
  },
  {
    type: 'value', concept: 'Buscar el mínimo',
    code:
`int a[4] = {3, 8, 5, 2};
int min = a[0];
for (int i = 1; i < 4; i++) {
    if (a[i] < min) {
        min = a[i];
    }
}`,
    question: '¿Cuánto vale min al final?',
    accept: ['2'], answer: '2',
    hints: ['min guarda el menor visto hasta ahora.', '¿Cuál es el menor de 3, 8, 5, 2?'],
    good: 'El mínimo es el reflejo del máximo.', confuse: 'El menor es 2.',
    steps: ['min=3; 2<3 → min=2.', 'min=2.'],
    remember: 'Mínimo: igual que el máximo, pero con la comparación <.'
  },
  {
    type: 'fill', concept: 'La condición de la búsqueda',
    code:
`for (int i = 0; i < n; i++) {
    if (a[i] ___ objetivo) {   // ¿es el que busco?
        return i;
    }
}`,
    question: 'Escribe el operador que compara si son iguales.',
    accept: ['=='], answer: '==',
    hints: ['Comparar igualdad, no asignar.', 'En C son dos signos.'],
    good: 'Comparaste con ==, no con =.', confuse: 'Buscar es comparar: a[i] == objetivo.',
    steps: ['if (a[i] == objetivo) return i;'],
    remember: 'Buscar compara con == (un solo = asignaría).'
  },
  {
    type: 'value', concept: 'Contar cuántos cumplen',
    code:
`int a[5] = {3, 8, 5, 9, 2};
int c = 0;
for (int i = 0; i < 5; i++) {
    if (a[i] > 5) {
        c++;
    }
}`,
    question: '¿Cuánto vale c?',
    accept: ['2'], answer: '2',
    hints: ['Cuenta los estrictamente mayores que 5.', '¿8 y 9 cuentan? ¿el 5?'],
    good: 'Contaste con una condición.', confuse: 'Mayores que 5: 8 y 9 → 2. El 5 no (no es > 5).',
    steps: ['8>5 y 9>5 → 2.'],
    remember: 'Contar = recorrer + condición + c++.'
  },
  {
    type: 'value', concept: 'Posición (índice) del máximo',
    code:
`int a[4] = {3, 8, 5, 2};
int pos = 0;
for (int i = 1; i < 4; i++) {
    if (a[i] > a[pos]) {
        pos = i;
    }
}`,
    question: '¿Cuánto vale pos al final?',
    accept: ['1'], answer: '1',
    explica: 'En vez de guardar el valor máximo, guardamos su POSICIÓN. Comparamos cada a[i] contra a[pos] (el mayor hasta ahora). El máximo (8) está en el índice 1.',
    hints: ['Guarda el índice del mayor, no el valor.', 'El 8 está en la posición 1.'],
    good: 'Distinguiste el valor del máximo de su posición.', confuse: 'pos guarda el índice: el 8 está en 1.',
    steps: ['pos=0 (3); a[1]=8 > 3 → pos=1; nada lo supera.', 'pos=1.'],
    remember: 'A veces interesa la posición del máximo, no su valor.'
  },
  {
    type: 'mc', concept: '¿Qué es la búsqueda lineal?',
    code:
`for (int i = 0; i < n; i++)
    if (a[i] == x) return i;`,
    question: '¿Qué hace la búsqueda lineal?',
    options: [
      'Recorre el arreglo de inicio a fin comparando uno por uno hasta encontrar el valor.',
      'Divide el arreglo a la mitad en cada paso.',
      'Solo funciona si el arreglo está ordenado.',
      'Ordena el arreglo antes de buscar.'
    ],
    accept: ['a', '1'], answer: 'a',
    hints: ['Mira el bucle: ¿va uno por uno o salta?', 'No exige nada especial del arreglo.'],
    good: 'Identificaste la búsqueda lineal.', confuse: 'Lineal = uno por uno, sirva o no esté ordenado.',
    steps: ['Recorre comparando hasta hallar x.'],
    remember: 'La búsqueda lineal es simple y funciona en cualquier arreglo (ordenado o no).'
  },
  {
    type: 'output', concept: 'Intercambiar dos elementos (swap)',
    code:
`int a[2] = {1, 2};
int t = a[0];
a[0] = a[1];
a[1] = t;
printf("%d", a[0]);`,
    question: '¿Qué imprime?',
    accept: ['2'], answer: '2',
    explica: 'Para intercambiar dos valores se usa una variable temporal t: guardas a[0] en t, copias a[1] en a[0], y pones t en a[1]. Así a[0] pasa a valer 2.',
    hints: ['t guarda el valor para no perderlo.', 'Tras el intercambio, a[0] toma lo que tenía a[1].'],
    good: 'Dominaste el intercambio con temporal.', confuse: 'a[0] termina con el 2.',
    steps: ['t=1; a[0]=2; a[1]=1.', 'a[0]=2.'],
    remember: 'Intercambiar necesita una variable temporal (es la base de ordenar).'
  },
  {
    type: 'fill', concept: 'Completar el intercambio',
    code:
`int t = a[0];
a[0] = a[1];
a[1] = ___;   // recuperar el valor guardado`,
    question: 'Escribe lo que falta para completar el intercambio.',
    accept: ['t'], answer: 't',
    hints: ['¿Dónde guardaste el valor original de a[0]?', 'Estaba en la temporal.'],
    good: 'Cerraste el intercambio con la temporal.', confuse: 'a[1] recibe t (el a[0] original).',
    steps: ['a[1] = t;'],
    remember: 'El intercambio termina poniendo la temporal en el segundo elemento.'
  },
  {
    type: 'output', concept: 'Una pasada de burbuja',
    code:
`int a[3] = {3, 1, 2};
for (int j = 0; j < 2; j++) {
    if (a[j] > a[j+1]) {
        int t = a[j];
        a[j] = a[j+1];
        a[j+1] = t;
    }
}
printf("%d", a[2]);`,
    question: '¿Qué imprime?',
    accept: ['3'], answer: '3',
    explica: 'En una pasada de burbuja comparas pares vecinos y, si están desordenados, los intercambias. El valor más grande "burbujea" hasta el final. Tras esta pasada, el 3 queda en la última posición.',
    hints: ['Compara a[0]-a[1], luego a[1]-a[2].', 'El mayor termina al final.'],
    good: 'Viste cómo el mayor sube al final.', confuse: 'a={3,1,2} → {1,3,2} → {1,2,3}; a[2]=3.',
    steps: ['j=0: 3>1 → {1,3,2}.', 'j=1: 3>2 → {1,2,3}.', 'a[2]=3.'],
    remember: 'Una pasada de burbuja lleva el mayor al final.'
  },
  {
    type: 'value', concept: 'Ordenamiento burbuja completo',
    code:
`int a[4] = {5, 2, 8, 1};
int n = 4;
for (int i = 0; i < n - 1; i++) {
    for (int j = 0; j < n - 1 - i; j++) {
        if (a[j] > a[j+1]) {
            int t = a[j];
            a[j] = a[j+1];
            a[j+1] = t;
        }
    }
}`,
    question: '¿Cuánto vale a[0] al final?',
    accept: ['1'], answer: '1',
    explica: 'La burbuja completa repite pasadas hasta dejar todo ordenado de menor a mayor. El arreglo {5,2,8,1} queda {1,2,8}? No: queda {1,2,5,8}. Por eso a[0] es el menor, 1.',
    hints: ['Tras ordenar de menor a mayor, ¿qué queda en a[0]?', 'El arreglo ordenado es {1,2,5,8}.'],
    good: 'Entendiste la burbuja completa.', confuse: 'Ordenado ascendente: a[0] es el menor, 1.',
    steps: ['{5,2,8,1} → {1,2,5,8}.', 'a[0]=1.'],
    remember: 'Burbuja completa = pasadas repetidas hasta ordenar todo.'
  },
  {
    type: 'output', concept: 'Búsqueda binaria',
    code:
`int a[5] = {1, 3, 5, 7, 9};
int ini = 0, fin = 4, objetivo = 7, pos = -1;
while (ini <= fin) {
    int medio = (ini + fin) / 2;
    if (a[medio] == objetivo) { pos = medio; break; }
    else if (a[medio] < objetivo) ini = medio + 1;
    else fin = medio - 1;
}
printf("%d", pos);`,
    question: '¿Qué imprime?',
    accept: ['3'], answer: '3',
    explica: 'La búsqueda binaria mira el elemento de en medio: si es menor que el objetivo, descarta la mitad izquierda; si es mayor, la derecha. Necesita el arreglo ORDENADO. El 7 está en el índice 3.',
    hints: ['medio empieza en 2 (a[2]=5).', 'Como 5<7, se descarta la izquierda.'],
    good: 'Seguiste la búsqueda binaria.', confuse: 'medio=2 (5<7)→ini=3; medio=3 (a[3]=7) → pos=3.',
    steps: ['ini=0,fin=4,medio=2: 5<7 → ini=3.', 'medio=3: a[3]=7 → pos=3.'],
    remember: 'Búsqueda binaria: mirar el medio y descartar media lista (requiere orden).'
  },
  {
    type: 'mc', concept: '¿Por qué la binaria es más rápida?',
    code:
`int medio = (ini + fin) / 2;
if (a[medio] < objetivo) ini = medio + 1;
else fin = medio - 1;`,
    question: '¿Por qué la búsqueda binaria es más rápida que la lineal?',
    options: [
      'Descarta la mitad de los elementos en cada paso (pero exige el arreglo ordenado).',
      'Recorre todos los elementos pero más rápido.',
      'No necesita comparar valores.',
      'Funciona en cualquier arreglo, ordenado o no.'
    ],
    accept: ['a', '1'], answer: 'a',
    explica: 'En cada paso la binaria parte el rango a la mitad, así que con pocos pasos cubre muchos elementos. El precio: el arreglo debe estar ordenado.',
    hints: ['¿Cuántos elementos elimina cada paso?', 'Piensa qué requisito tiene el arreglo.'],
    good: 'Captaste la ventaja y el requisito.', confuse: 'Descarta media lista por paso; necesita orden.',
    steps: ['Cada paso elimina la mitad → muy pocos pasos.'],
    remember: 'Binaria: rapidísima, pero solo sobre datos ordenados.'
  },
  {
    type: 'fill', concept: 'El punto medio',
    code:
`int medio = (ini + fin) ___ 2;   // posición de en medio`,
    question: 'Escribe el operador que falta para obtener el medio.',
    accept: ['/'], answer: '/',
    hints: ['Es la mitad entre ini y fin.', 'En C, con enteros, esta división ya redondea hacia abajo.'],
    good: 'Calculaste el medio.', confuse: 'medio = (ini + fin) / 2.',
    steps: ['(ini + fin) / 2.'],
    remember: 'El medio de un rango es (ini + fin) / 2.'
  },
  {
    type: 'value', concept: 'Contar intercambios al ordenar',
    code:
`int a[3] = {3, 2, 1};
int n = 3, swaps = 0;
for (int i = 0; i < n - 1; i++) {
    for (int j = 0; j < n - 1 - i; j++) {
        if (a[j] > a[j+1]) {
            int t = a[j];
            a[j] = a[j+1];
            a[j+1] = t;
            swaps++;
        }
    }
}`,
    question: '¿Cuántos intercambios (swaps) hace?',
    accept: ['3'], answer: '3',
    hints: ['El arreglo está al revés: el peor caso.', 'Cuenta cada vez que entra al if.'],
    good: 'Contaste los intercambios de la burbuja.', confuse: '{3,2,1}→{2,3,1}→{2,1,3}→{1,2,3}: 3 swaps.',
    steps: ['i=0: 3>2 y 3>1 → 2 swaps.', 'i=1: 2>1 → 1 swap.', 'Total 3.'],
    remember: 'Un arreglo invertido provoca el máximo de intercambios.'
  },
  {
    type: 'value', concept: 'Pasos de la búsqueda binaria',
    code:
`int a[5] = {2, 4, 6, 8, 10};
int ini = 0, fin = 4, objetivo = 10, pasos = 0, pos = -1;
while (ini <= fin) {
    int medio = (ini + fin) / 2;
    pasos++;
    if (a[medio] == objetivo) { pos = medio; break; }
    else if (a[medio] < objetivo) ini = medio + 1;
    else fin = medio - 1;
}`,
    question: '¿Cuántos pasos (pasos) tarda en encontrar el 10?',
    accept: ['3'], answer: '3',
    hints: ['Cuenta cuántas veces calcula medio.', '10 está al final, el peor caso para este arreglo.'],
    good: 'Contaste los pasos de la binaria.', confuse: 'medio 2(6)→3(8)→4(10): 3 pasos.',
    steps: ['medio=2: 6<10 → ini=3 (paso 1).', 'medio=3: 8<10 → ini=4 (paso 2).', 'medio=4: 10 → pos=4 (paso 3).'],
    remember: 'La binaria encuentra en muy pocos pasos aunque el dato esté al borde.'
  },
  {
    type: 'output', concept: 'Ordenar y luego buscar (integrador)',
    code:
`int a[4] = {30, 10, 20, 40};
int n = 4;
/* 1) ordena con burbuja */
for (int i = 0; i < n - 1; i++)
    for (int j = 0; j < n - 1 - i; j++)
        if (a[j] > a[j+1]) {
            int t = a[j]; a[j] = a[j+1]; a[j+1] = t;
        }
/* 2) busca el 30 */
int pos = -1;
for (int i = 0; i < n; i++)
    if (a[i] == 30) { pos = i; break; }
printf("%d", pos);`,
    question: '¿Qué imprime?',
    accept: ['2'], answer: '2',
    explica: 'Primero la burbuja ordena {30,10,20,40} en {10,20,30,40}. Luego la búsqueda recorre y encuentra el 30, que ahora quedó en la posición 2.',
    hints: ['Primero ordena, después busca.', 'Tras ordenar: {10,20,30,40}. ¿En qué índice queda el 30?'],
    good: '¡Encadenaste ordenar y buscar, los dos algoritmos del nivel!',
    confuse: 'Ordenado es {10,20,30,40}; el 30 está en el índice 2.',
    steps: ['Ordena → {10,20,30,40}.', 'Busca 30 → índice 2.'],
    remember: 'Ordenar primero permite búsquedas más rápidas y resultados predecibles.'
  },
  {
    type: 'code', concept: 'Escribir la búsqueda lineal',
    code: '/* (sin código previo) */',
    question: 'Escribe en C una función buscar(int a[], int n, int x) que devuelva el índice de x, o -1 si no está.',
    accept: [], answer:
`int buscar(int a[], int n, int x) {
    for (int i = 0; i < n; i++) {
        if (a[i] == x) {
            return i;
        }
    }
    return -1;
}`,
    selfCheck: true,
    hints: ['Recorre con un for y compara con ==.', 'Devuelve el índice al hallarlo; -1 si el bucle termina.'],
    good: 'Encapsulaste la búsqueda lineal.', confuse: 'El return -1 va FUERA del for (cuando no se encontró).',
    steps: ['for i: if (a[i] == x) return i;', 'return -1; al final.'],
    remember: 'Búsqueda lineal en función: return i al hallar, return -1 al final.'
  },
  {
    type: 'code', concept: 'Escribir el ordenamiento burbuja',
    code:
`/* a[] tiene n enteros; ordénalo de menor a mayor */`,
    question: 'Escribe el doble for de la ordenación burbuja (ascendente) con su intercambio.',
    accept: [], answer:
`for (int i = 0; i < n - 1; i++) {
    for (int j = 0; j < n - 1 - i; j++) {
        if (a[j] > a[j+1]) {
            int t = a[j];
            a[j] = a[j+1];
            a[j+1] = t;
        }
    }
}`,
    selfCheck: true,
    hints: ['Dos for anidados; compara vecinos a[j] y a[j+1].', 'Si están desordenados, intercámbialos con una temporal.'],
    good: '¡Cerraste el núcleo de lógica con un algoritmo completo!', confuse: 'El interno llega hasta n-1-i (lo ya ordenado al final no se toca).',
    steps: ['for i de pasadas.', 'for j compara a[j] con a[j+1].', 'Si a[j] > a[j+1], intercambia.'],
    remember: 'Burbuja = comparar vecinos e intercambiar, pasada tras pasada.'
  },
];
