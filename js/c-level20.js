/* =========================================================================
   LA MAZMORRA DEL CÓDIGO · C · NIVEL 20 — Reto final del Aprendiz
   El "jefe" del arco: retos mayores que combinan TODO (arreglos, ciclos,
   condiciones, funciones, búsqueda, orden) en una mini-simulación de combate.
   Cierra la etapa Aprendiz antes del siguiente camino del lenguaje.
   ========================================================================= */
CONTENT.c[20] = [
  {
    type: 'value', concept: 'Turnos para vencer a un enemigo',
    code:
`int vidaE = 30, dano = 7, turnos = 0;
while (vidaE > 0) {
    vidaE -= dano;
    turnos++;
}`,
    question: '¿Cuánto vale turnos?',
    accept: ['5'], answer: '5',
    hints: ['30, 23, 16, 9, 2, -5.'],
    good: 'Contaste los golpes hasta caer.', confuse: 'Tarda 5 golpes (en el 5º baja de 0).',
    steps: ['30→23→16→9→2→-5 = 5 turnos.'],
    remember: 'Un while modela turnos hasta agotar la vida.'
  },
  {
    type: 'value', concept: 'Vida total del grupo enemigo',
    code:
`int e[4] = {20, 35, 15, 30};
int total = 0;
for (int i = 0; i < 4; i++) {
    total += e[i];
}`,
    question: '¿Cuánto vale total?',
    accept: ['100'], answer: '100',
    hints: ['20+35+15+30.'],
    good: 'Sumaste la vida de todos.', confuse: '100.',
    steps: ['20+35+15+30 = 100.'],
    remember: 'Sumar un arreglo de enemigos da la "vida del grupo".'
  },
  {
    type: 'value', concept: 'Enemigo más débil',
    code:
`int e[4] = {20, 35, 15, 30};
int min = e[0];
for (int i = 1; i < 4; i++) {
    if (e[i] < min) min = e[i];
}`,
    question: '¿Cuánto vale min?',
    accept: ['15'], answer: '15',
    hints: ['¿La menor vida?'],
    good: 'Hallaste al más débil (a quién atacar primero).', confuse: 'El menor es 15.',
    steps: ['min → 15.'],
    remember: 'El mínimo identifica al objetivo más fácil.'
  },
  {
    type: 'value', concept: 'Enemigo más fuerte',
    code:
`int e[4] = {20, 35, 15, 30};
int max = e[0];
for (int i = 1; i < 4; i++) {
    if (e[i] > max) max = e[i];
}`,
    question: '¿Cuánto vale max?',
    accept: ['35'], answer: '35',
    hints: ['¿La mayor vida?'],
    good: 'Hallaste a la mayor amenaza.', confuse: 'El mayor es 35.',
    steps: ['max → 35.'],
    remember: 'El máximo identifica al enemigo más peligroso.'
  },
  {
    type: 'fill', concept: 'La condición del combate',
    code:
`while (vidaE ___ 0) {   // sigue mientras tenga vida
    vidaE -= dano;
}`,
    question: 'Escribe el operador (sigue mientras tenga vida).',
    accept: ['>'], answer: '>',
    hints: ['"Tiene vida" = vida mayor que 0.'],
    good: 'El combate sigue mientras vidaE > 0.', confuse: 'vidaE > 0.',
    steps: ['while (vidaE > 0).'],
    remember: 'El combate continúa mientras la vida sea > 0.'
  },
  {
    type: 'output', concept: '¿Quién ataca primero?',
    code:
`int velJ = 8, velE = 6;
if (velJ >= velE) {
    printf("jugador");
} else {
    printf("enemigo");
}`,
    question: '¿Qué imprime?',
    accept: ['jugador'], answer: 'jugador',
    hints: ['Ataca primero el más veloz.'],
    good: 'Resolviste el orden de turno.', confuse: 'velJ (8) >= velE (6) → "jugador".',
    steps: ['8 >= 6 → "jugador".'],
    remember: 'La velocidad suele decidir quién actúa primero.'
  },
  {
    type: 'value', concept: 'XP por enemigos derrotados',
    code:
`int niveles[3] = {2, 5, 3};
int xp = 0;
for (int i = 0; i < 3; i++) {
    xp += niveles[i] * 10;
}`,
    question: '¿Cuánto vale xp?',
    accept: ['100'], answer: '100',
    hints: ['Cada enemigo da nivel·10: 20+50+30.'],
    good: 'Acumulaste recompensa según el nivel.', confuse: '20+50+30 = 100.',
    steps: ['2·10+5·10+3·10 = 100.'],
    remember: 'La recompensa puede escalar con el nivel del enemigo.'
  },
  {
    type: 'output', concept: 'Duelo por turnos (¿quién gana?)',
    code:
`int vJ = 30, vE = 25, dJ = 10, dE = 8, gana = 0;
while (1) {
    vE -= dJ;
    if (vE <= 0) { gana = 1; break; }
    vJ -= dE;
    if (vJ <= 0) { gana = 2; break; }
}
printf("%d", gana);`,
    question: '¿Qué imprime? (1 jugador, 2 enemigo)',
    accept: ['1'], answer: '1',
    explica: 'Cada ronda el jugador golpea primero. vE: 25→15→5→-5, cae en el 3.er golpe del jugador antes de que el enemigo lo derrote. Gana el jugador (1).',
    hints: ['El jugador ataca primero cada ronda.'],
    good: 'Simulaste un duelo completo.', confuse: 'vE llega a ≤0 primero → gana 1.',
    steps: ['vE: 25→15→5→-5 (gana el jugador).'],
    remember: 'El orden de ataque puede decidir el combate.'
  },
  {
    type: 'output', concept: 'Poción con tope de vida',
    code:
`int vida = 70, pocion = 40, MAX = 100;
vida += pocion;
if (vida > MAX) {
    vida = MAX;
}
printf("%d", vida);`,
    question: '¿Qué imprime?',
    accept: ['100'], answer: '100',
    hints: ['70 + 40 = 110, pero el tope es 100.'],
    good: 'Curaste sin pasar del máximo.', confuse: '110 > 100 → se recorta a 100.',
    steps: ['70+40=110; 110>100 → 100.'],
    remember: 'La curación se limita (clamp) al máximo de vida.'
  },
  {
    type: 'value', concept: 'Orden de ataque por vida',
    code:
`int e[4] = {20, 35, 15, 30};
int n = 4;
for (int i = 0; i < n-1; i++)
    for (int j = 0; j < n-1-i; j++)
        if (e[j] > e[j+1]) { int t=e[j]; e[j]=e[j+1]; e[j+1]=t; }
int primero = e[0];`,
    question: '¿Cuánto vale primero (al débil de menor vida)?',
    accept: ['15'], answer: '15',
    explica: 'Ordenamos la vida de los enemigos de menor a mayor para atacar primero al más débil. Tras ordenar, e[0] es 15.',
    hints: ['Ordena ascendente; el primero es el de menor vida.'],
    good: 'Usaste ordenar para decidir la estrategia.', confuse: 'Ordenado: {15,20,30,35}; e[0]=15.',
    steps: ['Ordena → {15,20,30,35}.', 'e[0]=15.'],
    remember: 'Ordenar permite priorizar (p. ej. atacar al más débil primero).'
  },
  {
    type: 'value', concept: 'Enemigos que siguen vivos',
    code:
`int v[5] = {0, 20, 0, 15, 5};
int vivos = 0;
for (int i = 0; i < 5; i++) {
    if (v[i] > 0) vivos++;
}`,
    question: '¿Cuánto vale vivos?',
    accept: ['3'], answer: '3',
    hints: ['Cuenta los que tienen vida > 0.'],
    good: 'Contaste a los que siguen en pie.', confuse: '20, 15, 5 → 3 vivos.',
    steps: ['v>0 en 20,15,5 → 3.'],
    remember: 'Recorrer + condición cuenta entidades activas.'
  },
  {
    type: 'output', concept: 'El escudo absorbe el golpe',
    code:
`int vida = 50, escudo = 20, dano = 30;
if (escudo >= dano) {
    escudo -= dano;
} else {
    vida -= (dano - escudo);
    escudo = 0;
}
printf("%d", vida);`,
    question: '¿Qué imprime?',
    accept: ['40'], answer: '40',
    explica: 'El escudo (20) no alcanza para todo el daño (30): absorbe 20 y los 10 restantes bajan la vida. 50 - 10 = 40.',
    hints: ['Escudo 20 < daño 30: pasan 10 de daño.'],
    good: 'Lógica de escudo + vida.', confuse: 'Sobran 10 de daño → 50-10 = 40.',
    steps: ['daño-escudo = 10; vida 50-10 = 40.'],
    remember: 'El escudo absorbe primero; lo que sobra daña la vida.'
  },
  {
    type: 'output', concept: 'Golpe crítico',
    code:
`int dano = 15;
int critico = 1;
if (critico) {
    dano *= 2;
}
printf("%d", dano);`,
    question: '¿Qué imprime?',
    accept: ['30'], answer: '30',
    hints: ['Crítico duplica el daño.'],
    good: 'Aplicaste el bonus crítico.', confuse: '15 · 2 = 30.',
    steps: ['critico=1 → 15·2 = 30.'],
    remember: 'Un crítico suele multiplicar el daño base.'
  },
  {
    type: 'mc', concept: '¿Qué hace un reto final?',
    code:
`// arreglos + ciclos + condiciones + funciones + orden`,
    question: '¿Qué distingue a un "reto final" como este?',
    options: [
      'Combina varios conceptos a la vez (arreglos, ciclos, condiciones, funciones, algoritmos) en un solo problema.',
      'Usa un único concepto muy difícil.',
      'No se puede resolver con lo aprendido.',
      'Solo pide leer una variable.'
    ],
    accept: ['a', '1'], answer: 'a',
    hints: ['¿Uno o varios conceptos juntos?'],
    good: 'Entiendes qué es integrar.', confuse: 'Un reto final junta muchas piezas.',
    steps: ['Varios conceptos en un solo problema.'],
    remember: 'Dominar lógica es combinar varias herramientas en un problema real.'
  },
  {
    type: 'output', concept: 'Jefe en dos fases',
    code:
`int vida = 60, fase = 1;
vida -= 40;
if (vida <= 30 && fase == 1) {
    fase = 2;
}
printf("%d", fase);`,
    question: '¿Qué imprime?',
    accept: ['2'], answer: '2',
    hints: ['Vida queda en 20 (≤30) y está en fase 1.'],
    good: 'Disparaste el cambio de fase.', confuse: '20 ≤ 30 → fase 2.',
    steps: ['vida=20; 20<=30 y fase==1 → fase=2.'],
    remember: 'Un umbral de vida puede activar una nueva fase del jefe.'
  },
  {
    type: 'value', concept: 'Oleadas que aguanta el héroe',
    code:
`int vida = 100, oleada = 0;
while (vida > 0) {
    vida -= 30;
    oleada++;
}`,
    question: '¿Cuánto vale oleada?',
    accept: ['4'], answer: '4',
    hints: ['100, 70, 40, 10, -20.'],
    good: 'Contaste las oleadas soportadas.', confuse: 'Aguanta 4 oleadas (en la 4ª cae).',
    steps: ['100→70→40→10→-20 = 4.'],
    remember: 'Un while cuenta cuántas rondas resiste la vida.'
  },
  {
    type: 'output', concept: 'Sobrevivir a todos los enemigos',
    code:
`int vida = 100;
int dano[4] = {20, 30, 25, 10};
for (int i = 0; i < 4; i++) {
    vida -= dano[i];
    if (vida <= 0) break;
}
printf("%d", vida);`,
    question: '¿Con cuánta vida termina?',
    accept: ['15'], answer: '15',
    explica: 'El héroe recibe el daño de cada enemigo en orden: 100-20-30-25-10. Nunca llega a 0, así que sobrevive con 15.',
    hints: ['100 - 20 - 30 - 25 - 10.'],
    good: 'Simulaste una ronda completa de daño.', confuse: '100→80→50→25→15 (sobrevive).',
    steps: ['100-20=80,-30=50,-25=25,-10=15.'],
    remember: 'Acumular daño en un recorrido modela una batalla por turnos.'
  },
  {
    type: 'output', concept: 'Validar el movimiento elegido',
    code:
`int mov = 5;   // opciones válidas: 1 a 4
if (mov >= 1 && mov <= 4) {
    printf("valido");
} else {
    printf("invalido");
}`,
    question: '¿Qué imprime?',
    accept: ['invalido'], answer: 'invalido',
    hints: ['¿5 está entre 1 y 4?'],
    good: 'Validaste la entrada antes de actuar.', confuse: '5 > 4 → "invalido".',
    steps: ['mov <= 4 falso → "invalido".'],
    remember: 'Validar la jugada evita acciones fuera de las reglas.'
  },
  {
    type: 'code', concept: 'Función de combate (turnos)',
    code: '/* (sin código previo) */',
    question: 'Escribe en C una función turnos(int vida, int dano) que devuelva cuántos golpes de dano hacen falta para que vida llegue a 0 o menos.',
    accept: [], answer:
`int turnos(int vida, int dano) {
    int t = 0;
    while (vida > 0) {
        vida -= dano;
        t++;
    }
    return t;
}`,
    selfCheck: true,
    hints: ['Un while que resta dano y cuenta los golpes.'],
    good: 'Encapsulaste la duración de un combate.', confuse: 'Cuenta hasta que vida <= 0.',
    steps: ['while (vida > 0): vida -= dano; t++;', 'return t;'],
    remember: 'Una función de combate reutiliza la lógica de turnos.'
  },
  {
    type: 'code', concept: 'Reto final: el duelo completo',
    code: '/* (sin código previo) */',
    question: 'Escribe en C una función combate(int vJ, int vE, int dJ, int dE): el jugador ataca primero cada ronda; devuelve 1 si gana el jugador, 2 si gana el enemigo.',
    accept: [], answer:
`int combate(int vJ, int vE, int dJ, int dE) {
    while (1) {
        vE -= dJ;
        if (vE <= 0) return 1;
        vJ -= dE;
        if (vJ <= 0) return 2;
    }
}`,
    selfCheck: true,
    hints: ['Bucle infinito; el jugador golpea, revisa; luego el enemigo, revisa.', 'return 1 o 2 según quién cae primero.'],
    good: '¡Cerraste la etapa Aprendiz con un duelo completo!', confuse: 'El jugador ataca PRIMERO; gana quien deje al otro en ≤ 0.',
    steps: ['while(1): vE -= dJ; if (vE<=0) return 1;', 'vJ -= dE; if (vJ<=0) return 2;'],
    remember: 'Un duelo por turnos junta ciclos, condiciones y orden de acción.'
  },
];
