/* =========================================================================
   LA MAZMORRA DEL CÓDIGO · Java · NIVEL 8 — Problemas tipo juego (20 ej.)
   Espejo de C Nivel 8. La lógica de juego es igual en C y Java.
   ========================================================================= */
CONTENT.java[8] = [
  {
    type: 'output', concept: 'Vida tras recibir daño',
    code:
`public class Main {
    public static void main(String[] args) {
        int vida = 100, dano = 30;
        vida -= dano;
        System.out.print(vida);
    }
}`,
    question: '¿Con cuánta vida queda?',
    accept: ['70'], answer: '70',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `// C: 100-30 → 70` }] },
    hints: ['100 - 30.'], good: 'La vida baja con el daño.',
    confuse: '70.', steps: ['100-30 = 70.'],
    remember: 'La vida es un acumulador que baja al recibir daño.'
  },
  {
    type: 'output', concept: 'Juntar monedas',
    code:
`public class Main {
    public static void main(String[] args) {
        int monedas = 0;
        monedas += 10;
        monedas += 25;
        System.out.print(monedas);
    }
}`,
    question: '¿Cuántas monedas tiene?',
    accept: ['35'], answer: '35',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `// C: 10+25 → 35` }] },
    hints: ['10 + 25.'], good: 'Acumulaste recompensas.',
    confuse: '35.', steps: ['+10,+25 → 35.'],
    remember: 'Las monedas se acumulan sumando cada recompensa.'
  },
  {
    type: 'output', concept: '¿Sobrevive? (condición de derrota)',
    code:
`public class Main {
    public static void main(String[] args) {
        int vida = 20, dano = 25;
        if (vida - dano <= 0) System.out.print("derrota");
        else System.out.print("vivo");
    }
}`,
    question: '¿Qué imprime?',
    accept: ['derrota'], answer: 'derrota',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `// C: -5<=0 → "derrota"` }] },
    hints: ['20 - 25.'], good: 'Aplicaste una condición de derrota.',
    confuse: '-5 <= 0 → derrota.', steps: ['20-25=-5 ≤ 0.'],
    remember: 'Derrota suele ser vida <= 0.'
  },
  {
    type: 'output', concept: 'Energía (gasto y recarga)',
    code:
`public class Main {
    public static void main(String[] args) {
        int energia = 50;
        energia -= 20;
        energia += 10;
        System.out.print(energia);
    }
}`,
    question: '¿Cuánta energía queda?',
    accept: ['40'], answer: '40',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `// C: 50-20+10 → 40` }] },
    hints: ['50 - 20 + 10.'], good: 'Manejaste un recurso que sube y baja.',
    confuse: '40.', steps: ['50-20=30, +10=40.'],
    remember: 'La energía sube y baja según los eventos.'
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
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `// C: 100+50-30 → 120` }] },
    hints: ['100+50-30.'], good: 'Marcador con sumas y restas.',
    confuse: '120.', steps: ['100,150,120.'],
    remember: 'El puntaje también puede bajar por penalizaciones.'
  },
  {
    type: 'output', concept: 'Daño con defensa',
    code:
`public class Main {
    public static void main(String[] args) {
        int dano = 40, defensa = 15;
        int real = dano - defensa;
        System.out.print(real);
    }
}`,
    question: '¿Cuánto daño real recibe?',
    accept: ['25'], answer: '25',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `// C: 40-15 → 25` }] },
    hints: ['40 - 15.'], good: 'Aplicaste la defensa.',
    confuse: '25.', steps: ['40-15 = 25.'],
    remember: 'Daño real = daño - defensa.'
  },
  {
    type: 'output', concept: 'Recorrer inventario (casillas ocupadas)',
    code:
`public class Main {
    public static void main(String[] args) {
        int[] inv = {1, 0, 3, 0, 2};
        int ocupadas = 0;
        for (int i = 0; i < inv.length; i++) {
            if (inv[i] != 0) ocupadas++;
        }
        System.out.print(ocupadas);
    }
}`,
    question: '¿Cuántas casillas están ocupadas?',
    accept: ['3'], answer: '3',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `// C: ocupadas (≠0) → 3` }] },
    hints: ['1,3,2.'], good: 'Contaste lo no vacío.',
    confuse: '3 ocupadas.', steps: ['1,3,2 ≠ 0.'],
    remember: 'Recorrer el inventario cuenta objetos o totales.'
  },
  {
    type: 'output', concept: 'Monedas por nivel (ciclo)',
    code:
`public class Main {
    public static void main(String[] args) {
        int monedas = 0;
        for (int nivel = 1; nivel <= 4; nivel++) {
            monedas += nivel * 5;
        }
        System.out.print(monedas);
    }
}`,
    question: '¿Cuántas monedas junta?',
    accept: ['50'], answer: '50',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `// C: 5+10+15+20 → 50` }] },
    hints: ['5+10+15+20.'], good: 'Acumulaste recompensas crecientes.',
    confuse: '50.', steps: ['+5,+10,+15,+20.'],
    remember: 'Un ciclo acumula recompensas por niveles.'
  },
  {
    type: 'output', concept: 'Condición de victoria',
    code:
`public class Main {
    public static void main(String[] args) {
        int enemigos = 0;
        if (enemigos == 0) System.out.print("ganaste");
        else System.out.print("sigue");
    }
}`,
    question: '¿Qué imprime?',
    accept: ['ganaste'], answer: 'ganaste',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `// C: enemigos==0 → "ganaste"` }] },
    hints: ['¿Quedan enemigos?'], good: 'Aplicaste una condición de victoria.',
    confuse: '0 enemigos → ganaste.', steps: ['enemigos==0 → "ganaste".'],
    remember: 'Victoria = no quedan enemigos.'
  },
  {
    type: 'output', concept: 'Método de golpe',
    code:
`public class Main {
    static int golpe(int fuerza, int bonus) {
        return fuerza * bonus;
    }
    public static void main(String[] args) {
        System.out.print(golpe(5, 3));
    }
}`,
    question: '¿Cuánto daño hace el golpe?',
    accept: ['15'], answer: '15',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `// C: 5·3 → 15` }] },
    hints: ['5 · 3.'], good: 'Usaste un método para el daño.',
    confuse: '15.', steps: ['5·3 = 15.'],
    remember: 'Centralizar la fórmula de daño evita repetirla.'
  },
  {
    type: 'output', concept: 'Sobrevivir a varios golpes',
    code:
`public class Main {
    public static void main(String[] args) {
        int vida = 100, golpe = 30;
        vida -= golpe;
        vida -= golpe;
        vida -= golpe;
        if (vida > 0) System.out.print("vivo");
        else System.out.print("muerto");
    }
}`,
    question: '¿Qué imprime?',
    accept: ['vivo'], answer: 'vivo',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `// C: 100-90=10>0 → "vivo"` }] },
    hints: ['Tres golpes de 30.'], good: 'Encadenaste eventos antes de decidir.',
    confuse: '100-90=10>0 → vivo.', steps: ['vida=10 > 0.'],
    remember: 'Aplica todos los eventos y luego evalúa.'
  },
  {
    type: 'output', concept: 'Sumar oro del inventario',
    code:
`public class Main {
    public static void main(String[] args) {
        int[] oro = {10, 5, 20};
        int total = 0;
        for (int i = 0; i < oro.length; i++) total += oro[i];
        System.out.print(total);
    }
}`,
    question: '¿Cuánto oro hay en total?',
    accept: ['35'], answer: '35',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `// C: 10+5+20 → 35` }] },
    hints: ['10+5+20.'], good: 'Totalizaste un recurso.',
    confuse: '35.', steps: ['Suma 35.'],
    remember: 'Recorrer y sumar da el total de un recurso.'
  },
  {
    type: 'output', concept: 'Cuántos hechizos alcanzan (energía)',
    code:
`public class Main {
    public static void main(String[] args) {
        int energia = 30, costo = 10, hechizos = 0;
        while (energia >= costo) {
            energia -= costo;
            hechizos++;
        }
        System.out.print(hechizos);
    }
}`,
    question: '¿Cuántos hechizos puede lanzar?',
    accept: ['3'], answer: '3',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `// C: 30/10 → 3` }] },
    hints: ['30 / 10.'], good: 'Gastaste un recurso con un while.',
    confuse: '3 hechizos.', steps: ['30→20→10→0 → 3.'],
    remember: 'Un while repite mientras el recurso alcance.'
  },
  {
    type: 'fill', concept: 'Completar la condición de derrota',
    code:
`int vidas = 0;
if (vidas ___ 0) {   // derrota al llegar a 0 o menos
    System.out.print("game over");
}`,
    question: 'Escribe el operador que va en el espacio.',
    accept: ['<=', '=<'], answer: '<=',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `if (vidas <= 0) ...   // C` }] },
    hints: ['Incluir el 0.'], good: 'Incluiste el caso límite.',
    confuse: 'Con "<" el 0 no contaría.', steps: ['Derrota = 0 o menos → <=.'],
    remember: 'Para incluir el borde (0), usa <=.'
  },
  {
    type: 'mc', concept: 'Bug: condición de derrota incompleta',
    code:
`int vida = 0;
if (vida < 0) {        // <-- bug
    System.out.print("derrota");
}`,
    question: '¿Por qué NO detecta la derrota con vida = 0?',
    options: [
      '"vida < 0" no incluye el 0; debe ser "vida <= 0".',
      'vida debería ser double.',
      'Falta un else.',
      'print no funciona con 0.'
    ],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Mismo bug de borde que en C.', langs: [{ id: 'c', code: `// C: mismo error (<0 deja fuera el 0)` }] },
    hints: ['¿0 < 0?'], good: 'Detectaste el caso límite excluido.',
    confuse: '0<0 es falso; debía ser <=.', steps: ['vida=0, 0<0 falso.'],
    remember: '< deja fuera el valor exacto; <= lo incluye.'
  },
  {
    type: 'output', concept: 'Turnos de combate',
    code:
`public class Main {
    public static void main(String[] args) {
        int vidaJ = 100, vidaE = 60, turno = 0;
        while (vidaJ > 0 && vidaE > 0) {
            vidaE -= 25;
            vidaJ -= 20;
            turno++;
        }
        System.out.print(turno);
    }
}`,
    question: '¿Cuántos turnos dura el combate?',
    accept: ['3'], answer: '3',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `// C: turno → 3` }] },
    hints: ['Ambos pierden vida.'], good: 'Simulaste un combate por turnos.',
    confuse: 'vidaE: 35,10,-15 → 3 turnos.', steps: ['t3: vidaE=-15 → fin.'],
    remember: 'while con && modela un combate hasta que alguien cae.'
  },
  {
    type: 'output', concept: 'Puntaje con bono de nivel',
    code:
`public class Main {
    public static void main(String[] args) {
        int score = 0;
        for (int nivel = 1; nivel <= 5; nivel++) {
            score += nivel * 10;
            if (nivel == 3) score += 50;
        }
        System.out.print(score);
    }
}`,
    question: '¿Cuál es el puntaje final?',
    accept: ['200'], answer: '200',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `// C: 150 + bono 50 → 200` }] },
    hints: ['150 + 50.'], good: 'Acumulaste con un bono especial.',
    confuse: '150+50 = 200.', steps: ['Base 150, bono 50.'],
    remember: 'Un if en el ciclo aplica bonos en momentos concretos.'
  },
  {
    type: 'output', concept: 'Recompensa por enemigos (método + ciclo)',
    code:
`public class Main {
    static int recompensa(int enemigos) {
        int oro = 0;
        for (int i = 1; i <= enemigos; i++) oro += i * 2;
        return oro;
    }
    public static void main(String[] args) {
        System.out.print(recompensa(4));
    }
}`,
    question: '¿Cuánto oro da?',
    accept: ['20'], answer: '20',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `// C: 2+4+6+8 → 20` }] },
    hints: ['2+4+6+8.'], good: 'Encapsulaste la recompensa en un método.',
    confuse: '20.', steps: ['2+4+6+8 = 20.'],
    remember: 'Un método con ciclo calcula recompensas reutilizables.'
  },
  {
    type: 'code', concept: 'Aplicar daño y revisar derrota',
    code:
`int vida = 50;
int dano = 60;
// Resta el daño; si vida <= 0, imprime "derrota":`,
    question: 'Escribe en Java: resta dano a vida y, si vida <= 0, imprime "derrota".',
    accept: [], answer:
`vida -= dano;
if (vida <= 0) {
    System.out.print("derrota");
}`,
    selfCheck: true,
    compare: { note: 'Como en C, con System.out.print.', langs: [{ id: 'c', code: `vida -= dano;\nif (vida <= 0) printf("derrota");   // C` }] },
    hints: ['Aplica daño, luego if <= 0.'], good: 'Aplicaste el evento y la condición de derrota.',
    confuse: 'Usa <= 0 para incluir el 0.', steps: ['vida -= dano; if (vida<=0) ...'],
    remember: 'Patrón: aplicar el cambio y luego comprobar el fin.'
  },
  {
    type: 'output', concept: 'Mini reto de juego (vida tras oleada)',
    code:
`public class Main {
    public static void main(String[] args) {
        int vida = 100;
        int[] golpes = {20, 35, 30, 40};
        int i;
        for (i = 0; i < golpes.length; i++) {
            vida -= golpes[i];
            if (vida <= 0) break;
        }
        System.out.print(vida);
    }
}`,
    question: '¿Con cuánta vida termina? (puede ser negativa)',
    accept: ['-25'], answer: '-25',
    compare: { note: 'Mismo reto que en C.', langs: [{ id: 'c', code: `// C: 80,45,15,-25 → -25` }] },
    hints: ['Aplica golpes hasta caer.'], good: 'Simulaste una oleada con corte por derrota.',
    confuse: 'vida: 80,45,15,-25 → break.', steps: ['15-40=-25 ≤ 0 → break.'],
    remember: 'Recorrer eventos y romper al cumplir la derrota.'
  },
];
