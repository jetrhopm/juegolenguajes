/* =========================================================================
   LA MAZMORRA DEL CÓDIGO · JavaScript · NIVEL 20 — Reto final del Aprendiz
   El "jefe" del arco: retos que combinan TODO (arreglos, ciclos, condiciones,
   funciones, búsqueda, orden) en una mini-simulación de combate. Sin "compare".
   ========================================================================= */
CONTENT.js[20] = [
  {
    type: 'value', concept: 'Turnos para vencer a un enemigo',
    code:
`let vidaE = 30, dano = 7, turnos = 0;
while (vidaE > 0) {
    vidaE -= dano;
    turnos++;
}`,
    question: '¿Cuánto vale turnos?',
    accept: ['5'], answer: '5',
    hints: ['30, 23, 16, 9, 2, -5.'],
    good: 'Contaste los golpes hasta caer.', confuse: 'Tarda 5 golpes.',
    steps: ['30→23→16→9→2→-5 = 5.'],
    remember: 'Un while modela turnos hasta agotar la vida.'
  },
  {
    type: 'value', concept: 'Vida total del grupo enemigo',
    code:
`let e = [20, 35, 15, 30];
let total = 0;
for (let i = 0; i < e.length; i++) {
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
`let e = [20, 35, 15, 30];
let min = e[0];
for (let i = 1; i < e.length; i++) {
    if (e[i] < min) min = e[i];
}`,
    question: '¿Cuánto vale min?',
    accept: ['15'], answer: '15',
    hints: ['¿La menor vida?'],
    good: 'Hallaste al más débil.', confuse: 'El menor es 15.',
    steps: ['min → 15.'],
    remember: 'El mínimo identifica al objetivo más fácil.'
  },
  {
    type: 'value', concept: 'Enemigo más fuerte',
    code:
`let e = [20, 35, 15, 30];
let max = e[0];
for (let i = 1; i < e.length; i++) {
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
`let velJ = 8, velE = 6;
if (velJ >= velE) {
    console.log("jugador");
} else {
    console.log("enemigo");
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
`let niveles = [2, 5, 3];
let xp = 0;
for (let i = 0; i < niveles.length; i++) {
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
`let vJ = 30, vE = 25, dJ = 10, dE = 8, gana = 0;
while (true) {
    vE -= dJ;
    if (vE <= 0) { gana = 1; break; }
    vJ -= dE;
    if (vJ <= 0) { gana = 2; break; }
}
console.log(gana);`,
    question: '¿Qué imprime? (1 jugador, 2 enemigo)',
    accept: ['1'], answer: '1',
    explica: 'Cada ronda el jugador golpea primero. vE: 25→15→5→-5, cae antes que el jugador. Gana el jugador (1).',
    hints: ['El jugador ataca primero cada ronda.'],
    good: 'Simulaste un duelo completo.', confuse: 'vE llega a ≤0 primero → 1.',
    steps: ['vE: 25→15→5→-5 (gana el jugador).'],
    remember: 'El orden de ataque puede decidir el combate.'
  },
  {
    type: 'output', concept: 'Poción con tope de vida',
    code:
`let vida = 70, pocion = 40, MAX = 100;
vida += pocion;
if (vida > MAX) {
    vida = MAX;
}
console.log(vida);`,
    question: '¿Qué imprime?',
    accept: ['100'], answer: '100',
    hints: ['70 + 40 = 110, pero el tope es 100.'],
    good: 'Curaste sin pasar del máximo.', confuse: '110 > 100 → 100.',
    steps: ['70+40=110; 110>100 → 100.'],
    remember: 'La curación se limita (clamp) al máximo de vida.'
  },
  {
    type: 'value', concept: 'Orden de ataque por vida',
    code:
`let e = [20, 35, 15, 30];
let n = e.length;
for (let i = 0; i < n-1; i++)
    for (let j = 0; j < n-1-i; j++)
        if (e[j] > e[j+1]) { let t=e[j]; e[j]=e[j+1]; e[j+1]=t; }
let primero = e[0];`,
    question: '¿Cuánto vale primero?',
    accept: ['15'], answer: '15',
    explica: 'Ordenamos la vida de menor a mayor para atacar primero al más débil. Tras ordenar, e[0] es 15.',
    hints: ['Ordena ascendente; el primero es el de menor vida.'],
    good: 'Usaste ordenar para la estrategia.', confuse: 'Ordenado [15,20,30,35]; e[0]=15.',
    steps: ['Ordena → [15,20,30,35]; e[0]=15.'],
    remember: 'Ordenar permite priorizar (atacar al más débil primero).'
  },
  {
    type: 'value', concept: 'Enemigos que siguen vivos',
    code:
`let v = [0, 20, 0, 15, 5];
let vivos = 0;
for (let i = 0; i < v.length; i++) {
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
`let vida = 50, escudo = 20, dano = 30;
if (escudo >= dano) {
    escudo -= dano;
} else {
    vida -= (dano - escudo);
    escudo = 0;
}
console.log(vida);`,
    question: '¿Qué imprime?',
    accept: ['40'], answer: '40',
    explica: 'El escudo (20) no cubre todo el daño (30): absorbe 20 y los 10 restantes bajan la vida. 50 - 10 = 40.',
    hints: ['Escudo 20 < daño 30: pasan 10.'],
    good: 'Lógica de escudo + vida.', confuse: 'Sobran 10 → 50-10 = 40.',
    steps: ['daño-escudo = 10; 50-10 = 40.'],
    remember: 'El escudo absorbe primero; lo que sobra daña la vida.'
  },
  {
    type: 'output', concept: 'Golpe crítico',
    code:
`let dano = 15;
let critico = true;
if (critico) {
    dano *= 2;
}
console.log(dano);`,
    question: '¿Qué imprime?',
    accept: ['30'], answer: '30',
    hints: ['Crítico duplica el daño.'],
    good: 'Aplicaste el bonus crítico.', confuse: '15 · 2 = 30.',
    steps: ['critico=true → 15·2 = 30.'],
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
`let vida = 60, fase = 1;
vida -= 40;
if (vida <= 30 && fase === 1) {
    fase = 2;
}
console.log(fase);`,
    question: '¿Qué imprime?',
    accept: ['2'], answer: '2',
    hints: ['Vida queda en 20 (≤30) y está en fase 1.'],
    good: 'Disparaste el cambio de fase.', confuse: '20 ≤ 30 → fase 2.',
    steps: ['vida=20; 20<=30 y fase===1 → fase=2.'],
    remember: 'Un umbral de vida puede activar una nueva fase del jefe.'
  },
  {
    type: 'value', concept: 'Oleadas que aguanta el héroe',
    code:
`let vida = 100, oleada = 0;
while (vida > 0) {
    vida -= 30;
    oleada++;
}`,
    question: '¿Cuánto vale oleada?',
    accept: ['4'], answer: '4',
    hints: ['100, 70, 40, 10, -20.'],
    good: 'Contaste las oleadas soportadas.', confuse: 'Aguanta 4 oleadas.',
    steps: ['100→70→40→10→-20 = 4.'],
    remember: 'Un while cuenta cuántas rondas resiste la vida.'
  },
  {
    type: 'output', concept: 'Sobrevivir a todos los enemigos',
    code:
`let vida = 100;
let dano = [20, 30, 25, 10];
for (let i = 0; i < dano.length; i++) {
    vida -= dano[i];
    if (vida <= 0) break;
}
console.log(vida);`,
    question: '¿Con cuánta vida termina?',
    accept: ['15'], answer: '15',
    explica: 'El héroe recibe el daño de cada enemigo: 100-20-30-25-10. Nunca llega a 0, así que sobrevive con 15.',
    hints: ['100 - 20 - 30 - 25 - 10.'],
    good: 'Simulaste una ronda completa de daño.', confuse: '100→80→50→25→15 (sobrevive).',
    steps: ['100-20=80,-30=50,-25=25,-10=15.'],
    remember: 'Acumular daño en un recorrido modela una batalla por turnos.'
  },
  {
    type: 'output', concept: 'Validar el movimiento elegido',
    code:
`let mov = 5;   // opciones válidas: 1 a 4
if (mov >= 1 && mov <= 4) {
    console.log("valido");
} else {
    console.log("invalido");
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
    code: '// (sin código previo)',
    question: 'Escribe en JS una función turnos(vida, dano) que devuelva cuántos golpes de dano hacen falta para que vida llegue a 0 o menos.',
    accept: [], answer:
`function turnos(vida, dano) {
    let t = 0;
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
    code: '// (sin código previo)',
    question: 'Escribe en JS una función combate(vJ, vE, dJ, dE): el jugador ataca primero cada ronda; devuelve 1 si gana el jugador, 2 si gana el enemigo.',
    accept: [], answer:
`function combate(vJ, vE, dJ, dE) {
    while (true) {
        vE -= dJ;
        if (vE <= 0) return 1;
        vJ -= dE;
        if (vJ <= 0) return 2;
    }
}`,
    selfCheck: true,
    hints: ['Bucle infinito; el jugador golpea y revisa; luego el enemigo.', 'return 1 o 2 según quién cae primero.'],
    good: '¡Cerraste la etapa Aprendiz con un duelo completo!', confuse: 'El jugador ataca PRIMERO; gana quien deje al otro en ≤ 0.',
    steps: ['while(true): vE -= dJ; if (vE<=0) return 1;', 'vJ -= dE; if (vJ<=0) return 2;'],
    remember: 'Un duelo por turnos junta ciclos, condiciones y orden de acción.'
  },
];
