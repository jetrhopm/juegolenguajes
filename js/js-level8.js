/* =========================================================================
   LA MAZMORRA DEL CÓDIGO · JavaScript · NIVEL 8 — Problemas tipo juego
   vidas, monedas, energía, inventario, turnos, victoria/derrota.
   La lógica de juego es igual en C, Java y JS.
   ========================================================================= */
CONTENT.js[8] = [
  {
    type: 'output', concept: 'Vida tras recibir daño',
    code:
`let vida = 100;
let dano = 30;
vida -= dano;
console.log(vida);`,
    question: '¿Con cuánta vida queda?',
    accept: ['70'], answer: '70',
    compare: { note: 'Igual que en C y Java.', langs: [{ id: 'c', code: `// C: 70` }, { id: 'java', code: `// Java: 70` }] },
    hints: ['100 - 30.'], good: 'La vida baja con el daño.', confuse: '70.', steps: ['100-30 = 70.'],
    remember: 'La vida es un acumulador que baja al recibir daño.'
  },
  {
    type: 'output', concept: 'Juntar monedas',
    code:
`let monedas = 0;
monedas += 10;
monedas += 25;
console.log(monedas);`,
    question: '¿Cuántas monedas tiene?',
    accept: ['35'], answer: '35',
    compare: { note: 'Igual que en C y Java.', langs: [{ id: 'c', code: `// C: 35` }, { id: 'java', code: `// Java: 35` }] },
    hints: ['10 + 25.'], good: 'Acumulaste recompensas.', confuse: '35.', steps: ['+10,+25 → 35.'],
    remember: 'Las monedas se acumulan sumando cada recompensa.'
  },
  {
    type: 'output', concept: '¿Sobrevive? (condición de derrota)',
    code:
`let vida = 20, dano = 25;
if (vida - dano <= 0) console.log("derrota");
else console.log("vivo");`,
    question: '¿Qué imprime?',
    accept: ['derrota'], answer: 'derrota',
    compare: { note: 'Igual que en C y Java.', langs: [{ id: 'c', code: `// C: -5<=0 → "derrota"` }, { id: 'java', code: `// Java: "derrota"` }] },
    hints: ['20 - 25.'], good: 'Condición de derrota.', confuse: '-5 ≤ 0 → derrota.', steps: ['20-25=-5 ≤ 0.'],
    remember: 'Derrota suele ser vida <= 0.'
  },
  {
    type: 'output', concept: 'Energía (gasto y recarga)',
    code:
`let energia = 50;
energia -= 20;
energia += 10;
console.log(energia);`,
    question: '¿Cuánta energía queda?',
    accept: ['40'], answer: '40',
    compare: { note: 'Igual que en C y Java.', langs: [{ id: 'c', code: `// C: 40` }, { id: 'java', code: `// Java: 40` }] },
    hints: ['50 - 20 + 10.'], good: 'Recurso que sube y baja.', confuse: '40.', steps: ['50-20+10 = 40.'],
    remember: 'La energía sube y baja según los eventos.'
  },
  {
    type: 'value', concept: 'Puntuación acumulada',
    code:
`let p = 0;
p += 100;
p += 50;
p -= 30;`,
    question: '¿Cuánto vale p?',
    accept: ['120'], answer: '120',
    compare: { note: 'Igual que en C y Java.', langs: [{ id: 'c', code: `// C: 120` }, { id: 'java', code: `// Java: 120` }] },
    hints: ['100+50-30.'], good: 'Marcador con sumas y restas.', confuse: '120.', steps: ['100,150,120.'],
    remember: 'El puntaje también puede bajar por penalizaciones.'
  },
  {
    type: 'output', concept: 'Daño con defensa',
    code:
`let dano = 40, defensa = 15;
let real = dano - defensa;
console.log(real);`,
    question: '¿Cuánto daño real recibe?',
    accept: ['25'], answer: '25',
    compare: { note: 'Igual que en C y Java.', langs: [{ id: 'c', code: `// C: 25` }, { id: 'java', code: `// Java: 25` }] },
    hints: ['40 - 15.'], good: 'Aplicaste la defensa.', confuse: '25.', steps: ['40-15 = 25.'],
    remember: 'Daño real = daño - defensa.'
  },
  {
    type: 'output', concept: 'Recorrer inventario (casillas ocupadas)',
    code:
`let inv = [1, 0, 3, 0, 2];
let ocupadas = 0;
for (let i = 0; i < inv.length; i++) {
    if (inv[i] !== 0) ocupadas++;
}
console.log(ocupadas);`,
    question: '¿Cuántas casillas están ocupadas?',
    accept: ['3'], answer: '3',
    compare: { note: 'Igual que en C y Java.', langs: [{ id: 'c', code: `// C: 3` }, { id: 'java', code: `// Java: 3` }] },
    hints: ['1,3,2.'], good: 'Contaste lo no vacío.', confuse: '3.', steps: ['1,3,2 ≠ 0.'],
    remember: 'Recorrer el inventario cuenta objetos o totales.'
  },
  {
    type: 'output', concept: 'Monedas por nivel (ciclo)',
    code:
`let monedas = 0;
for (let nivel = 1; nivel <= 4; nivel++) {
    monedas += nivel * 5;
}
console.log(monedas);`,
    question: '¿Cuántas monedas junta?',
    accept: ['50'], answer: '50',
    compare: { note: 'Igual que en C y Java.', langs: [{ id: 'c', code: `// C: 5+10+15+20 = 50` }, { id: 'java', code: `// Java: 50` }] },
    hints: ['5+10+15+20.'], good: 'Recompensas crecientes.', confuse: '50.', steps: ['+5,+10,+15,+20.'],
    remember: 'Un ciclo acumula recompensas por niveles.'
  },
  {
    type: 'output', concept: 'Condición de victoria',
    code:
`let enemigos = 0;
if (enemigos === 0) console.log("ganaste");
else console.log("sigue");`,
    question: '¿Qué imprime?',
    accept: ['ganaste'], answer: 'ganaste',
    compare: { note: 'Igual que en C y Java.', langs: [{ id: 'c', code: `// C: "ganaste"` }, { id: 'java', code: `// Java: "ganaste"` }] },
    hints: ['¿Quedan enemigos?'], good: 'Condición de victoria.', confuse: '0 enemigos → ganaste.', steps: ['enemigos===0 → "ganaste".'],
    remember: 'Victoria = no quedan enemigos.'
  },
  {
    type: 'output', concept: 'Función de golpe',
    code:
`function golpe(fuerza, bonus) {
    return fuerza * bonus;
}
console.log(golpe(5, 3));`,
    question: '¿Cuánto daño hace el golpe?',
    accept: ['15'], answer: '15',
    compare: { note: 'Igual que en C y Java.', langs: [{ id: 'c', code: `// C: 15` }, { id: 'java', code: `// Java: 15` }] },
    hints: ['5 · 3.'], good: 'Función para el daño.', confuse: '15.', steps: ['5·3 = 15.'],
    remember: 'Centralizar la fórmula de daño evita repetirla.'
  },
  {
    type: 'output', concept: 'Sobrevivir a varios golpes',
    code:
`let vida = 100, golpe = 30;
vida -= golpe;
vida -= golpe;
vida -= golpe;
if (vida > 0) console.log("vivo");
else console.log("muerto");`,
    question: '¿Qué imprime?',
    accept: ['vivo'], answer: 'vivo',
    compare: { note: 'Igual que en C y Java.', langs: [{ id: 'c', code: `// C: 100-90=10>0 → "vivo"` }, { id: 'java', code: `// Java: "vivo"` }] },
    hints: ['Tres golpes de 30.'], good: 'Encadenaste eventos antes de decidir.', confuse: '100-90=10>0 → vivo.', steps: ['vida=10 > 0.'],
    remember: 'Aplica todos los eventos y luego evalúa.'
  },
  {
    type: 'output', concept: 'Sumar oro del inventario',
    code:
`let oro = [10, 5, 20];
let total = 0;
for (let i = 0; i < oro.length; i++) total += oro[i];
console.log(total);`,
    question: '¿Cuánto oro hay en total?',
    accept: ['35'], answer: '35',
    compare: { note: 'Igual que en C y Java.', langs: [{ id: 'c', code: `// C: 35` }, { id: 'java', code: `// Java: 35` }] },
    hints: ['10+5+20.'], good: 'Totalizaste un recurso.', confuse: '35.', steps: ['Suma 35.'],
    remember: 'Recorrer y sumar un arreglo da el total de un recurso.'
  },
  {
    type: 'output', concept: 'Cuántos hechizos alcanzan (energía)',
    code:
`let energia = 30, costo = 10, hechizos = 0;
while (energia >= costo) {
    energia -= costo;
    hechizos++;
}
console.log(hechizos);`,
    question: '¿Cuántos hechizos puede lanzar?',
    accept: ['3'], answer: '3',
    compare: { note: 'Igual que en C y Java.', langs: [{ id: 'c', code: `// C: 30/10 → 3` }, { id: 'java', code: `// Java: 3` }] },
    hints: ['30 / 10.'], good: 'Gastaste un recurso con un while.', confuse: '3 hechizos.', steps: ['30→20→10→0 → 3.'],
    remember: 'Un while repite mientras el recurso alcance.'
  },
  {
    type: 'fill', concept: 'Completar la condición de derrota',
    code:
`let vidas = 0;
if (vidas ___ 0) {   // derrota al llegar a 0 o menos
    console.log("game over");
}`,
    question: 'Escribe el operador que va en el espacio.',
    accept: ['<=', '=<'], answer: '<=',
    compare: { note: 'Igual que en C y Java.', langs: [{ id: 'c', code: `if (vidas <= 0) ...   // C` }, { id: 'java', code: `// Java: vidas <= 0` }] },
    hints: ['Incluir el 0.'], good: 'Incluiste el caso límite.', confuse: '<=.', steps: ['Derrota = 0 o menos → <=.'],
    remember: 'Para incluir el borde (0), usa <=.'
  },
  {
    type: 'mc', concept: 'Bug: condición de derrota incompleta',
    code:
`let vida = 0;
if (vida < 0) {        // <-- bug
    console.log("derrota");
}`,
    question: '¿Por qué NO detecta la derrota con vida = 0?',
    options: ['"vida < 0" no incluye el 0; debe ser "vida <= 0".', 'vida debería ser decimal.', 'Falta un else.', 'console.log no funciona con 0.'],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Mismo bug de borde que en C y Java.', langs: [{ id: 'c', code: `// C: mismo error` }, { id: 'java', code: `// Java: mismo error` }] },
    hints: ['¿0 < 0?'], good: 'Detectaste el caso límite excluido.', confuse: '0<0 falso; debía ser <=.', steps: ['vida=0, 0<0 falso.'],
    remember: '< deja fuera el valor exacto; <= lo incluye.'
  },
  {
    type: 'output', concept: 'Turnos de combate',
    code:
`let vidaJ = 100, vidaE = 60, turno = 0;
while (vidaJ > 0 && vidaE > 0) {
    vidaE -= 25;
    vidaJ -= 20;
    turno++;
}
console.log(turno);`,
    question: '¿Cuántos turnos dura el combate?',
    accept: ['3'], answer: '3',
    compare: { note: 'Igual que en C y Java.', langs: [{ id: 'c', code: `// C: 3` }, { id: 'java', code: `// Java: 3` }] },
    hints: ['Ambos pierden vida.'], good: 'Simulaste un combate por turnos.', confuse: 'vidaE: 35,10,-15 → 3.', steps: ['t3: vidaE=-15 → fin.'],
    remember: 'while con && modela un combate hasta que alguien cae.'
  },
  {
    type: 'output', concept: 'Puntaje con bono de nivel',
    code:
`let score = 0;
for (let nivel = 1; nivel <= 5; nivel++) {
    score += nivel * 10;
    if (nivel === 3) score += 50;
}
console.log(score);`,
    question: '¿Cuál es el puntaje final?',
    accept: ['200'], answer: '200',
    compare: { note: 'Igual que en C y Java.', langs: [{ id: 'c', code: `// C: 150 + bono 50 = 200` }, { id: 'java', code: `// Java: 200` }] },
    hints: ['150 + 50.'], good: 'Acumulaste con un bono.', confuse: '150+50 = 200.', steps: ['Base 150, bono 50.'],
    remember: 'Un if en el ciclo aplica bonos en momentos concretos.'
  },
  {
    type: 'output', concept: 'Recompensa por enemigos (función + ciclo)',
    code:
`function recompensa(enemigos) {
    let oro = 0;
    for (let i = 1; i <= enemigos; i++) oro += i * 2;
    return oro;
}
console.log(recompensa(4));`,
    question: '¿Cuánto oro da?',
    accept: ['20'], answer: '20',
    compare: { note: 'Igual que en C y Java.', langs: [{ id: 'c', code: `// C: 2+4+6+8 = 20` }, { id: 'java', code: `// Java: 20` }] },
    hints: ['2+4+6+8.'], good: 'Recompensa en una función.', confuse: '20.', steps: ['2+4+6+8 = 20.'],
    remember: 'Una función con ciclo calcula recompensas reutilizables.'
  },
  {
    type: 'code', concept: 'Aplicar daño y revisar derrota',
    code:
`let vida = 50;
let dano = 60;
// Resta el daño; si vida <= 0, imprime "derrota":`,
    question: 'Escribe en JavaScript: resta dano a vida y, si vida <= 0, imprime "derrota".',
    accept: [], answer:
`vida -= dano;
if (vida <= 0) {
    console.log("derrota");
}`,
    selfCheck: true,
    compare: { note: 'Como en C/Java, con console.log.', langs: [{ id: 'c', code: `vida -= dano; if (vida<=0) printf("derrota");   // C` }, { id: 'java', code: `// Java: System.out.print` }] },
    hints: ['Aplica daño, luego if <= 0.'], good: 'Evento y condición de derrota.', confuse: 'Usa <= 0.', steps: ['vida -= dano; if (vida<=0) ...'],
    remember: 'Patrón: aplicar el cambio y luego comprobar el fin.'
  },
  {
    type: 'output', concept: 'Mini reto de juego (vida tras oleada)',
    code:
`let vida = 100;
let golpes = [20, 35, 30, 40];
let i;
for (i = 0; i < golpes.length; i++) {
    vida -= golpes[i];
    if (vida <= 0) break;
}
console.log(vida);`,
    question: '¿Con cuánta vida termina? (puede ser negativa)',
    accept: ['-25'], answer: '-25',
    compare: { note: 'Mismo reto que en C y Java.', langs: [{ id: 'c', code: `// C: 80,45,15,-25 → -25` }, { id: 'java', code: `// Java: -25` }] },
    hints: ['Aplica golpes hasta caer.'], good: 'Simulaste una oleada con corte por derrota.', confuse: 'vida: 80,45,15,-25.', steps: ['15-40=-25 ≤ 0 → break.'],
    remember: 'Recorrer eventos y romper al cumplir la derrota.'
  },
];
