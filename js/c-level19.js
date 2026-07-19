/* =========================================================================
   LA MAZMORRA DEL CÓDIGO · C · NIVEL 19 — Mini-proyecto integrador
   Un sistema pequeño y completo: un "Gestor de puntajes". Cada reto arma una
   pieza (sumar, promediar, máximo, aprobados, buscar, ordenar) hasta tener el
   programa entero. Integra arreglos, ciclos, condiciones y funciones.
   ========================================================================= */
CONTENT.c[19] = [
  {
    type: 'output', concept: 'Leer un dato del sistema',
    code:
`int puntajes[5] = {50, 80, 30, 90, 70};
printf("%d", puntajes[0]);`,
    question: '¿Qué imprime?',
    accept: ['50'], answer: '50',
    hints: ['El primer puntaje está en el índice 0.'],
    good: 'Empezaste por leer el primer dato.', confuse: 'puntajes[0] = 50.',
    steps: ['puntajes[0] = 50.'],
    remember: 'Un sistema empieza con sus datos: aquí, un arreglo de puntajes.'
  },
  {
    type: 'value', concept: 'Total de puntos',
    code:
`int puntajes[5] = {50, 80, 30, 90, 70};
int total = 0;
for (int i = 0; i < 5; i++) {
    total += puntajes[i];
}`,
    question: '¿Cuánto vale total?',
    accept: ['320'], answer: '320',
    hints: ['50+80+30+90+70.'],
    good: 'Sumaste todos los puntajes.', confuse: '320.',
    steps: ['50+80+30+90+70 = 320.'],
    remember: 'Sumar un arreglo: acumulador en 0 + recorrido.'
  },
  {
    type: 'value', concept: 'Promedio del grupo',
    code:
`int total = 320, n = 5;
int promedio = total / n;`,
    question: '¿Cuánto vale promedio?',
    accept: ['64'], answer: '64',
    hints: ['320 entre 5.'],
    good: 'Calculaste el promedio.', confuse: '320 / 5 = 64.',
    steps: ['320 / 5 = 64.'],
    remember: 'Promedio = total / cantidad.'
  },
  {
    type: 'value', concept: 'Mejor puntaje (máximo)',
    code:
`int puntajes[5] = {50, 80, 30, 90, 70};
int max = puntajes[0];
for (int i = 1; i < 5; i++) {
    if (puntajes[i] > max) max = puntajes[i];
}`,
    question: '¿Cuánto vale max?',
    accept: ['90'], answer: '90',
    hints: ['¿El puntaje más alto?'],
    good: 'Hallaste el mejor puntaje.', confuse: 'El mayor es 90.',
    steps: ['max → 90.'],
    remember: 'El máximo encuentra al mejor del grupo.'
  },
  {
    type: 'value', concept: 'Peor puntaje (mínimo)',
    code:
`int puntajes[5] = {50, 80, 30, 90, 70};
int min = puntajes[0];
for (int i = 1; i < 5; i++) {
    if (puntajes[i] < min) min = puntajes[i];
}`,
    question: '¿Cuánto vale min?',
    accept: ['30'], answer: '30',
    hints: ['¿El puntaje más bajo?'],
    good: 'Hallaste el peor puntaje.', confuse: 'El menor es 30.',
    steps: ['min → 30.'],
    remember: 'El mínimo encuentra al más bajo del grupo.'
  },
  {
    type: 'value', concept: 'Cuántos aprobaron (>= 60)',
    code:
`int puntajes[5] = {50, 80, 30, 90, 70};
int aprobados = 0;
for (int i = 0; i < 5; i++) {
    if (puntajes[i] >= 60) aprobados++;
}`,
    question: '¿Cuánto vale aprobados?',
    accept: ['3'], answer: '3',
    hints: ['¿Cuáles llegan a 60? 80, 90, 70.'],
    good: 'Contaste a los aprobados.', confuse: '80, 90, 70 → 3.',
    steps: ['80,90,70 >= 60 → 3.'],
    remember: 'Contar con condición: el corazón de los reportes.'
  },
  {
    type: 'value', concept: 'Posición del mejor',
    code:
`int puntajes[5] = {50, 80, 30, 90, 70};
int pos = 0;
for (int i = 1; i < 5; i++) {
    if (puntajes[i] > puntajes[pos]) pos = i;
}`,
    question: '¿Cuánto vale pos?',
    accept: ['3'], answer: '3',
    hints: ['¿En qué índice está el 90?'],
    good: 'Encontraste QUIÉN es el mejor (su posición).', confuse: 'El 90 está en el índice 3.',
    steps: ['90 está en pos 3.'],
    remember: 'La posición del máximo identifica al ganador.'
  },
  {
    type: 'fill', concept: 'Condición de aprobado',
    code:
`if (puntajes[i] ___ 60) {   // aprobado
    aprobados++;
}`,
    question: 'Escribe el operador (aprueba con 60 o más).',
    accept: ['>='], answer: '>=',
    hints: ['"60 o más" incluye al 60.'],
    good: '>= incluye el límite.', confuse: 'Aprobar con 60 incluido: >=.',
    steps: ['puntajes[i] >= 60.'],
    remember: '"X o más" se escribe con >=.'
  },
  {
    type: 'value', concept: 'Cuántos reprobaron (< 60)',
    code:
`int puntajes[5] = {50, 80, 30, 90, 70};
int reprobados = 0;
for (int i = 0; i < 5; i++) {
    if (puntajes[i] < 60) reprobados++;
}`,
    question: '¿Cuánto vale reprobados?',
    accept: ['2'], answer: '2',
    hints: ['¿Cuáles quedan abajo de 60? 50 y 30.'],
    good: 'El reverso de los aprobados.', confuse: '50 y 30 → 2.',
    steps: ['50,30 < 60 → 2.'],
    remember: 'Aprobados + reprobados debe dar el total.'
  },
  {
    type: 'output', concept: 'Buscar un puntaje',
    code:
`int puntajes[5] = {50, 80, 30, 90, 70};
int existe = 0;
for (int i = 0; i < 5; i++) {
    if (puntajes[i] == 80) { existe = 1; break; }
}
printf("%d", existe);`,
    question: '¿Qué imprime?',
    accept: ['1'], answer: '1',
    hints: ['¿Está el 80 en la lista?'],
    good: 'Búsqueda dentro del sistema.', confuse: 'El 80 sí está → 1.',
    steps: ['80 encontrado → existe=1.'],
    remember: 'Una bandera (0/1) responde "¿existe?".'
  },
  {
    type: 'value', concept: 'Tras ordenar, el tope',
    code:
`int p[5] = {50, 80, 30, 90, 70};
int n = 5;
for (int i = 0; i < n-1; i++)
    for (int j = 0; j < n-1-i; j++)
        if (p[j] > p[j+1]) { int t=p[j]; p[j]=p[j+1]; p[j+1]=t; }
int top = p[n-1];`,
    question: '¿Cuánto vale top?',
    accept: ['90'], answer: '90',
    explica: 'Tras ordenar de menor a mayor, el último elemento (índice n-1) es el más grande. Por eso el "tope" del ranking es 90.',
    hints: ['Ordenado ascendente, el último es el mayor.'],
    good: 'Usaste ordenar para construir un ranking.', confuse: 'Ordenado: {30,50,70,80,90}; el último es 90.',
    steps: ['Ordena → {30,50,70,80,90}.', 'p[4] = 90.'],
    remember: 'Ordenar permite leer el ranking directamente.'
  },
  {
    type: 'value', concept: 'El segundo mejor',
    code:
`int p[5] = {30, 50, 70, 80, 90};   // ya ordenado
int segundo = p[3];`,
    question: '¿Cuánto vale segundo?',
    accept: ['80'], answer: '80',
    hints: ['En un ranking ascendente, el penúltimo es el 2º mejor.'],
    good: 'Leíste el 2º lugar del ranking.', confuse: 'Penúltimo (índice 3) = 80.',
    steps: ['p[3] = 80.'],
    remember: 'Con la lista ordenada, cada posición es un puesto del ranking.'
  },
  {
    type: 'value', concept: 'Rango (máximo - mínimo)',
    code:
`int max = 90, min = 30;
int rango = max - min;`,
    question: '¿Cuánto vale rango?',
    accept: ['60'], answer: '60',
    hints: ['90 - 30.'],
    good: 'El rango mide qué tan dispersos están.', confuse: '90 - 30 = 60.',
    steps: ['90 - 30 = 60.'],
    remember: 'El rango (max - min) resume la dispersión del grupo.'
  },
  {
    type: 'value', concept: 'Bonus a todos y nuevo total',
    code:
`int p[5] = {50, 80, 30, 90, 70};
for (int i = 0; i < 5; i++) {
    p[i] += 5;
}
int total = 0;
for (int i = 0; i < 5; i++) total += p[i];`,
    question: '¿Cuánto vale total?',
    accept: ['345'], answer: '345',
    hints: ['5 personas × 5 de bonus = 25 extra sobre 320.'],
    good: 'Modificaste el sistema y recalculaste.', confuse: '320 + 25 = 345.',
    steps: ['Cada uno +5 → +25 total.', '320 + 25 = 345.'],
    remember: 'Modificar datos suele requerir recalcular los totales.'
  },
  {
    type: 'mc', concept: '¿Qué hace este sistema?',
    code:
`// sumar, promediar, máximo, aprobados, buscar, ordenar`,
    question: '¿Qué es, en conjunto, este programa?',
    options: [
      'Un mini sistema de gestión de puntajes: calcula totales, estadísticas, ranking y consultas.',
      'Un juego de disparos.',
      'Un editor de texto.',
      'Una sola operación matemática.'
    ],
    accept: ['a', '1'], answer: 'a',
    hints: ['Junta todas las piezas que armaste.'],
    good: 'Viste el sistema completo, no solo las piezas.', confuse: 'Es un gestor de puntajes con reportes.',
    steps: ['Datos + estadísticas + ranking + búsqueda.'],
    remember: 'Un proyecto integra muchas piezas pequeñas en un sistema útil.'
  },
  {
    type: 'value', concept: 'Cuántos sobre el promedio',
    code:
`int p[5] = {50, 80, 30, 90, 70};
int prom = 64;
int sobre = 0;
for (int i = 0; i < 5; i++) {
    if (p[i] > prom) sobre++;
}`,
    question: '¿Cuánto vale sobre?',
    accept: ['3'], answer: '3',
    hints: ['¿Cuáles superan 64? 80, 90, 70.'],
    good: 'Comparaste cada dato contra el promedio.', confuse: '80,90,70 > 64 → 3.',
    steps: ['80,90,70 > 64 → 3.'],
    remember: 'Comparar contra el promedio es un reporte muy común.'
  },
  {
    type: 'output', concept: 'Clasificar un puntaje',
    code:
`int x = 80;
if (x >= 90) printf("A");
else if (x >= 70) printf("B");
else printf("C");`,
    question: '¿Qué imprime?',
    accept: ['b', 'B'], answer: 'B',
    hints: ['¿80 llega a 90? ¿llega a 70?'],
    good: 'Clasificaste con una cadena de rangos.', confuse: '80 >= 70 → "B".',
    steps: ['80 < 90; 80 >= 70 → "B".'],
    remember: 'if/else if clasifica en categorías por rango.'
  },
  {
    type: 'value', concept: 'Ignorar datos inválidos',
    code:
`int p[5] = {50, -1, 80, -1, 70};   // -1 = sin registrar
int total = 0;
for (int i = 0; i < 5; i++) {
    if (p[i] != -1) total += p[i];
}`,
    question: '¿Cuánto vale total?',
    accept: ['200'], answer: '200',
    explica: 'El -1 marca un puntaje "sin registrar". Antes de sumar comprobamos que no sea -1, así no contaminamos el total. Sumamos 50 + 80 + 70 = 200.',
    hints: ['Salta los -1 al sumar.'],
    good: 'Filtraste los datos inválidos.', confuse: '50+80+70 = 200 (los -1 se ignoran).',
    steps: ['Suma solo válidos: 50+80+70 = 200.'],
    remember: 'Un buen sistema ignora o valida los datos inválidos.'
  },
  {
    type: 'code', concept: 'Función de promedio',
    code: '/* (sin código previo) */',
    question: 'Escribe en C una función promedio(int a[], int n) que devuelva la suma de a entre n.',
    accept: [], answer:
`int promedio(int a[], int n) {
    int total = 0;
    for (int i = 0; i < n; i++) {
        total += a[i];
    }
    return total / n;
}`,
    selfCheck: true,
    hints: ['Suma con un for y divide entre n.'],
    good: 'Encapsulaste el promedio.', confuse: 'Suma primero, luego divide entre n.',
    steps: ['Acumula total.', 'return total / n;'],
    remember: 'Encapsular cálculos en funciones hace el sistema reutilizable.'
  },
  {
    type: 'code', concept: 'Función de conteo',
    code: '/* (sin código previo) */',
    question: 'Escribe en C una función contarAprobados(int a[], int n, int min) que cuente cuántos a[i] son >= min.',
    accept: [], answer:
`int contarAprobados(int a[], int n, int min) {
    int c = 0;
    for (int i = 0; i < n; i++) {
        if (a[i] >= min) c++;
    }
    return c;
}`,
    selfCheck: true,
    hints: ['Recorre y cuenta los que llegan a min.'],
    good: '¡Cerraste el sistema con una función de reporte!', confuse: 'Cuenta los a[i] >= min.',
    steps: ['Recorre.', 'if (a[i] >= min) c++.', 'return c;'],
    remember: 'Un parámetro (min) hace la función flexible para distintos cortes.'
  },
];
