/* =========================================================================
   LA MAZMORRA DEL CÓDIGO · C · NIVEL 8 — Problemas tipo juego (20 ejercicios)
   Conceptos: vidas, monedas, energía, inventario, enemigos, turnos,
   puntuación, condiciones de victoria/derrota.
   ========================================================================= */
CONTENT.c[8] = [
  {
    type: 'output', concept: 'Vida tras recibir daño',
    code:
`#include <stdio.h>

int main() {
    int vida = 100;
    int dano = 30;
    vida -= dano;
    printf("%d", vida);
    return 0;
}`,
    question: '¿Con cuánta vida queda?',
    accept: ['70'], answer: '70',
    hints: ['Réstale el daño a la vida.', '100 - 30.'],
    good: 'Modelaste la vida como un valor que baja con el daño.',
    confuse: '100 - 30 = 70.',
    steps: ['vida = 100.', 'vida -= 30 → 70.'],
    remember: 'La vida es un acumulador que baja al recibir daño.'
  },
  {
    type: 'output', concept: 'Juntar monedas',
    code:
`#include <stdio.h>

int main() {
    int monedas = 0;
    monedas += 10;
    monedas += 25;
    printf("%d", monedas);
    return 0;
}`,
    question: '¿Cuántas monedas tiene?',
    accept: ['35'], answer: '35',
    hints: ['Suma las recompensas.', '10 + 25.'],
    good: 'Acumulaste recompensas.',
    confuse: '10 + 25 = 35.',
    steps: ['monedas = 0.', '+10 → 10.', '+25 → 35.'],
    remember: 'Las monedas se acumulan sumando cada recompensa.'
  },
  {
    type: 'output', concept: '¿Sobrevive? (condición de derrota)',
    code:
`#include <stdio.h>

int main() {
    int vida = 20;
    int dano = 25;
    if (vida - dano <= 0) {
        printf("derrota");
    } else {
        printf("vivo");
    }
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['derrota'], answer: 'derrota',
    hints: ['¿La vida quedaría en 0 o menos?', '20 - 25.'],
    good: 'Aplicaste una condición de derrota.',
    confuse: '20 - 25 = -5, que es <= 0 → derrota.',
    steps: ['vida - dano = -5.', '-5 <= 0 verdadero.', 'Imprime "derrota".'],
    remember: 'Derrota suele ser vida <= 0 (incluye el 0).'
  },
  {
    type: 'output', concept: 'Energía (gasto y recarga)',
    code:
`#include <stdio.h>

int main() {
    int energia = 50;
    energia -= 20;
    energia += 10;
    printf("%d", energia);
    return 0;
}`,
    question: '¿Cuánta energía queda?',
    accept: ['40'], answer: '40',
    hints: ['Gasta 20, luego recupera 10.', '50 - 20 + 10.'],
    good: 'Manejaste un recurso que sube y baja.',
    confuse: '50 - 20 + 10 = 40.',
    steps: ['50 - 20 = 30.', '30 + 10 = 40.'],
    remember: 'La energía, como la vida, sube y baja según los eventos.'
  },
  {
    type: 'value', concept: 'Puntuación acumulada',
    code:
`int p = 0;
p += 100;
p += 50;
p -= 30;`,
    question: '¿Cuánto vale p?',
    accept: ['120'], answer: '120',
    hints: ['Suma los puntos y resta las penalizaciones.', '100 + 50 - 30.'],
    good: 'Llevaste un marcador con sumas y restas.',
    confuse: '100 + 50 - 30 = 120.',
    steps: ['+100 → 100.', '+50 → 150.', '-30 → 120.'],
    remember: 'El puntaje es un acumulador que también puede bajar por penalizaciones.'
  },
  {
    type: 'output', concept: 'Daño con defensa',
    code:
`#include <stdio.h>

int main() {
    int dano = 40;
    int defensa = 15;
    int real = dano - defensa;
    printf("%d", real);
    return 0;
}`,
    question: '¿Cuánto daño real recibe?',
    accept: ['25'], answer: '25',
    hints: ['La defensa reduce el daño.', '40 - 15.'],
    good: 'Aplicaste la defensa para calcular el daño real.',
    confuse: '40 - 15 = 25.',
    steps: ['dano = 40, defensa = 15.', 'real = 40 - 15 = 25.'],
    remember: 'Daño real = daño - defensa (una fórmula clásica de combate).'
  },
  {
    type: 'output', concept: 'Recorrer inventario (casillas ocupadas)',
    code:
`#include <stdio.h>

int main() {
    int inv[] = {1, 0, 3, 0, 2};   // 0 = casilla vacía
    int ocupadas = 0;
    for (int i = 0; i < 5; i++) {
        if (inv[i] != 0) ocupadas++;
    }
    printf("%d", ocupadas);
    return 0;
}`,
    question: '¿Cuántas casillas están ocupadas?',
    accept: ['3'], answer: '3',
    hints: ['Cuenta las casillas distintas de 0.', '1, 3, 2.'],
    good: 'Recorriste un inventario contando lo no vacío.',
    confuse: 'Ocupadas (≠0): 1,3,2 → 3.',
    steps: ['inv[0]=1, inv[2]=3, inv[4]=2 ocupadas.', 'inv[1] e inv[3] vacías.', 'ocupadas = 3.'],
    remember: 'Recorrer el inventario con un if cuenta objetos, casillas o totales.'
  },
  {
    type: 'output', concept: 'Monedas por nivel (ciclo)',
    code:
`#include <stdio.h>

int main() {
    int monedas = 0;
    for (int nivel = 1; nivel <= 4; nivel++) {
        monedas += nivel * 5;
    }
    printf("%d", monedas);
    return 0;
}`,
    question: '¿Cuántas monedas junta?',
    accept: ['50'], answer: '50',
    hints: ['Cada nivel da nivel·5.', '5+10+15+20.'],
    good: 'Acumulaste recompensas crecientes por nivel.',
    confuse: '5+10+15+20 = 50.',
    steps: ['nivel 1: +5.', 'nivel 2: +10.', 'nivel 3: +15.', 'nivel 4: +20. Total 50.'],
    remember: 'Un ciclo acumula recompensas a lo largo de los niveles.'
  },
  {
    type: 'output', concept: 'Condición de victoria',
    code:
`#include <stdio.h>

int main() {
    int enemigos = 0;
    if (enemigos == 0) {
        printf("ganaste");
    } else {
        printf("sigue");
    }
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['ganaste'], answer: 'ganaste',
    hints: ['¿Quedan enemigos?', 'enemigos == 0.'],
    good: 'Aplicaste una condición de victoria.',
    confuse: 'Si no quedan enemigos (0), ganaste.',
    steps: ['enemigos = 0.', '0 == 0 verdadero.', 'Imprime "ganaste".'],
    remember: 'Victoria suele ser "no quedan enemigos" (enemigos == 0).'
  },
  {
    type: 'output', concept: 'Función de golpe',
    code:
`#include <stdio.h>

int golpe(int fuerza, int bonus) {
    return fuerza * bonus;
}

int main() {
    printf("%d", golpe(5, 3));
    return 0;
}`,
    question: '¿Cuánto daño hace el golpe?',
    accept: ['15'], answer: '15',
    hints: ['fuerza · bonus.', '5 · 3.'],
    good: 'Usaste una función para calcular daño.',
    confuse: '5 · 3 = 15.',
    steps: ['fuerza=5, bonus=3.', 'return 5·3 = 15.'],
    remember: 'Centralizar la fórmula de daño en una función evita repetirla.'
  },
  {
    type: 'output', concept: 'Sobrevivir a varios golpes',
    code:
`#include <stdio.h>

int main() {
    int vida = 100;
    int golpe = 30;
    vida -= golpe;
    vida -= golpe;
    vida -= golpe;
    if (vida > 0) printf("vivo");
    else printf("muerto");
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['vivo'], answer: 'vivo',
    hints: ['Tres golpes de 30 sobre 100.', '¿Queda vida positiva?'],
    good: 'Encadenaste varios eventos antes de decidir.',
    confuse: '100 - 90 = 10, que es > 0 → "vivo".',
    steps: ['vida = 100 - 30 - 30 - 30 = 10.', '10 > 0 verdadero.', 'Imprime "vivo".'],
    remember: 'Primero aplica todos los eventos, luego evalúa la condición.'
  },
  {
    type: 'output', concept: 'Sumar oro del inventario',
    code:
`#include <stdio.h>

int main() {
    int oro[] = {10, 5, 20};
    int total = 0;
    for (int i = 0; i < 3; i++) {
        total += oro[i];
    }
    printf("%d", total);
    return 0;
}`,
    question: '¿Cuánto oro hay en total?',
    accept: ['35'], answer: '35',
    hints: ['Suma todas las casillas.', '10 + 5 + 20.'],
    good: 'Totalizaste un recurso guardado en un array.',
    confuse: '10+5+20 = 35.',
    steps: ['Recorre oro.', 'Suma 10,5,20.', 'total = 35.'],
    remember: 'Recorrer y sumar un array da el total de un recurso.'
  },
  {
    type: 'output', concept: 'Cuántos hechizos alcanzan (energía)',
    code:
`#include <stdio.h>

int main() {
    int energia = 30, costo = 10, hechizos = 0;
    while (energia >= costo) {
        energia -= costo;
        hechizos++;
    }
    printf("%d", hechizos);
    return 0;
}`,
    question: '¿Cuántos hechizos puede lanzar?',
    accept: ['3'], answer: '3',
    hints: ['Cada hechizo cuesta 10 de energía.', '¿Cuántas veces alcanza con 30?'],
    good: 'Usaste un while para gastar un recurso hasta agotarlo.',
    confuse: '30 / 10 = 3 hechizos (la energía llega justo a 0).',
    steps: ['30→20 (1).', '20→10 (2).', '10→0 (3).', '0 >= 10 falso. hechizos = 3.'],
    remember: 'Un while repite una acción mientras el recurso alcance.'
  },
  {
    type: 'fill', concept: 'Completar la condición de derrota',
    code:
`int vidas = 0;
if (vidas ___ 0) {   // derrota cuando llega a 0 (o menos)
    printf("game over");
}`,
    question: 'Escribe el operador que va en el espacio.',
    accept: ['<=', '=<'], answer: '<=',
    hints: ['La derrota incluye el caso vidas == 0.', '¿"menor" o "menor o igual"?'],
    good: 'Incluiste el caso límite del 0.',
    confuse: 'Con solo "<" el 0 no contaría como derrota; usa "<=".',
    steps: ['Derrota = 0 o menos vidas.', 'Operador: <=.', 'if (vidas <= 0).'],
    remember: 'Para incluir el borde (0), usa <= en la condición de derrota.'
  },
  {
    type: 'mc', concept: 'Bug: condición de derrota incompleta',
    code:
`// Objetivo: derrota cuando la vida llega a 0 o menos
int vida = 0;
if (vida < 0) {        // <-- algo está mal
    printf("derrota");
}`,
    question: '¿Por qué NO detecta la derrota con vida = 0?',
    options: [
      'Porque vida debería ser float.',
      'Porque "vida < 0" no incluye el 0; debe ser "vida <= 0".',
      'Porque falta un else.',
      'Porque printf no funciona con 0.'
    ],
    accept: ['b', '2'], answer: 'b',
    hints: ['¿0 < 0 es verdadero?', 'El 0 también debería ser derrota.'],
    good: 'Detectaste el caso límite que la condición dejaba fuera.',
    confuse: '0 < 0 es falso, así que con vida=0 no entra; debía ser <= 0.',
    steps: ['vida = 0.', '0 < 0 es falso → no imprime.', 'Corrección: vida <= 0.'],
    remember: 'Cuidado con los bordes: < deja fuera el valor exacto; <= lo incluye.'
  },
  {
    type: 'output', concept: 'Turnos de combate (reto)',
    code:
`#include <stdio.h>

int main() {
    int vidaJ = 100, vidaE = 60, turno = 0;
    while (vidaJ > 0 && vidaE > 0) {
        vidaE -= 25;   // ataca el jugador
        vidaJ -= 20;   // ataca el enemigo
        turno++;
    }
    printf("%d", turno);
    return 0;
}`,
    question: '¿Cuántos turnos dura el combate?',
    accept: ['3'], answer: '3',
    hints: ['Cada turno ambos pierden vida.', '¿En qué turno alguno llega a 0 o menos?'],
    good: 'Simulaste un combate por turnos con condición de fin.',
    confuse: 'turno 1: E=35,J=80; turno 2: E=10,J=60; turno 3: E=-15 → fin. turno = 3.',
    steps: ['t1: vidaE=35, vidaJ=80.', 't2: vidaE=10, vidaJ=60.', 't3: vidaE=-15 → el while se detiene. turno=3.'],
    remember: 'while con dos condiciones (&&) modela un combate hasta que alguien cae.'
  },
  {
    type: 'output', concept: 'Puntaje con bono de nivel',
    code:
`#include <stdio.h>

int main() {
    int score = 0;
    for (int nivel = 1; nivel <= 5; nivel++) {
        score += nivel * 10;
        if (nivel == 3) score += 50;   // bono en el nivel 3
    }
    printf("%d", score);
    return 0;
}`,
    question: '¿Cuál es el puntaje final?',
    accept: ['200'], answer: '200',
    hints: ['Suma nivel·10 cada vuelta y un bono de 50 en el nivel 3.', '150 + 50.'],
    good: 'Acumulaste puntaje con un bono especial.',
    confuse: '10+20+30+40+50 = 150, más el bono 50 = 200.',
    steps: ['Suma base: 10+20+30+40+50 = 150.', 'Bono nivel 3: +50.', 'Total: 200.'],
    remember: 'Un if dentro del ciclo aplica bonos en momentos concretos.'
  },
  {
    type: 'output', concept: 'Recompensa por enemigos (función + ciclo)',
    code:
`#include <stdio.h>

int recompensa(int enemigos) {
    int oro = 0;
    for (int i = 1; i <= enemigos; i++) {
        oro += i * 2;
    }
    return oro;
}

int main() {
    printf("%d", recompensa(4));
    return 0;
}`,
    question: '¿Cuánto oro da?',
    accept: ['20'], answer: '20',
    hints: ['Cada enemigo i da i·2.', '2+4+6+8.'],
    good: 'Encapsulaste el cálculo de recompensa en una función.',
    confuse: '2+4+6+8 = 20.',
    steps: ['i=1:+2.', 'i=2:+4.', 'i=3:+6.', 'i=4:+8. Total 20.'],
    remember: 'Una función con ciclo calcula recompensas reutilizables.'
  },
  {
    type: 'code', concept: 'Aplicar daño y revisar derrota',
    code:
`int vida = 50;
int dano = 60;
// Resta el daño a la vida; si queda en 0 o menos, imprime "derrota":`,
    question: 'Escribe en C: resta dano a vida y, si vida <= 0, imprime "derrota".',
    accept: [], answer:
`vida -= dano;
if (vida <= 0) {
    printf("derrota");
}`,
    selfCheck: true,
    hints: ['Primero aplica el daño.', 'Luego un if con <= 0.'],
    good: 'Aplicaste el evento y luego la condición de derrota.',
    confuse: 'Usa <= 0 para incluir el caso de vida exactamente en 0.',
    steps: ['vida -= dano.', 'if (vida <= 0).', 'printf("derrota").'],
    remember: 'Patrón de juego: aplicar el cambio y luego comprobar la condición de fin.'
  },
  {
    type: 'output', concept: 'Mini reto de juego (vida tras oleada)',
    code:
`#include <stdio.h>

int main() {
    int vida = 100;
    int golpes[] = {20, 35, 30, 40};
    int i;
    for (i = 0; i < 4; i++) {
        vida -= golpes[i];
        if (vida <= 0) break;
    }
    printf("%d", vida);
    return 0;
}`,
    question: '¿Con cuánta vida termina? (puede ser negativa)',
    accept: ['-25'], answer: '-25',
    hints: ['Aplica los golpes en orden hasta caer.', 'Sigue la vida golpe a golpe.'],
    good: 'Simulaste una oleada de daño con corte por derrota.',
    confuse: 'vida: 80, 45, 15, luego 15-40 = -25 (<=0) → break.',
    steps: ['100-20=80.', '80-35=45.', '45-30=15.', '15-40=-25 → break.'],
    remember: 'Recorrer eventos y romper al cumplir la derrota es el corazón de muchos juegos.'
  },
];
