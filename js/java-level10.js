/* =========================================================================
   LA MAZMORRA DEL CÓDIGO · Java · NIVEL 10 — Retos integradores (20 ej.)
   Espejo de C Nivel 10. Combina todo lo aprendido en Java.
   ========================================================================= */
CONTENT.java[10] = [
  {
    type: 'output', concept: 'Mini calculadora',
    code:
`public class Main {
    public static void main(String[] args) {
        int a = 6, b = 3;
        System.out.print(a * b - a / b);
    }
}`,
    question: '¿Qué imprime?',
    accept: ['16'], answer: '16',
    compare: { note: 'Prioridad de operadores, igual que en C.', langs: [{ id: 'c', code: `// C: 18 - 2 → 16` }] },
    hints: ['18 - 2.'], good: 'Respetaste la prioridad.', confuse: 'a*b=18, a/b=2.', steps: ['18 - 2 = 16.'],
    remember: '* y / van antes que + y -.'
  },
  {
    type: 'output', concept: 'Array + condición',
    code:
`public class Main {
    public static void main(String[] args) {
        int[] a = {4, 7, 2, 9};
        int s = 0;
        for (int i = 0; i < a.length; i++) {
            if (a[i] > 3) s += a[i];
        }
        System.out.print(s);
    }
}`,
    question: '¿Qué imprime?',
    accept: ['20'], answer: '20',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `// C: 4+7+9 → 20` }] },
    hints: ['4+7+9.'], good: 'Recorriste y filtraste.', confuse: '>3: 4,7,9.', steps: ['Suma 20.'],
    remember: 'Recorrer + condición + acumular.'
  },
  {
    type: 'output', concept: 'Método con ciclo y condición',
    code:
`public class Main {
    static int sumaPares(int n) {
        int s = 0;
        for (int i = 1; i <= n; i++) {
            if (i % 2 == 0) s += i;
        }
        return s;
    }
    public static void main(String[] args) {
        System.out.print(sumaPares(6));
    }
}`,
    question: '¿Qué imprime?',
    accept: ['12'], answer: '12',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `// C: 2+4+6 → 12` }] },
    hints: ['2+4+6.'], good: 'Encapsulaste el algoritmo.', confuse: '12.', steps: ['Pares hasta 6: 12.'],
    remember: 'Un método puede contener todo un algoritmo.'
  },
  {
    type: 'output', concept: 'Validador con dos condiciones',
    code:
`public class Main {
    public static void main(String[] args) {
        int edad = 16, dinero = 100;
        if (edad >= 18 && dinero >= 50) System.out.print("entra");
        else System.out.print("no");
    }
}`,
    question: '¿Qué imprime?',
    accept: ['no'], answer: 'no',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `// C: 16<18 falla && → "no"` }] },
    hints: ['¿16 >= 18?'], good: 'Evaluaste un && completo.', confuse: 'Falla la 1ª → "no".', steps: ['edad falla → "no".'],
    remember: 'Con &&, si una falla, todo es falso.'
  },
  {
    type: 'value', concept: 'Acumular puntos (cuadrados)',
    code:
`int p = 0;
for (int i = 1; i <= 3; i++) {
    p += i * i;
}`,
    question: '¿Cuánto vale p?',
    accept: ['14'], answer: '14',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `// C: 1+4+9 → 14` }] },
    hints: ['1+4+9.'], good: 'Acumulaste cuadrados.', confuse: '14.', steps: ['1+4+9 = 14.'],
    remember: 'El acumulador suma cualquier fórmula.'
  },
  {
    type: 'output', concept: 'Máximo del inventario',
    code:
`public class Main {
    public static void main(String[] args) {
        int[] inv = {3, 8, 5, 8, 2};
        int max = inv[0];
        for (int i = 1; i < inv.length; i++) {
            if (inv[i] > max) max = inv[i];
        }
        System.out.print(max);
    }
}`,
    question: '¿Qué imprime?',
    accept: ['8'], answer: '8',
    compare: { note: 'Patrón del máximo, igual que en C.', langs: [{ id: 'c', code: `// C: max → 8` }] },
    hints: ['Hay dos 8.'], good: 'Patrón del máximo.', confuse: 'El mayor es 8.', steps: ['max → 8.'],
    remember: 'El máximo funciona con repetidos.'
  },
  {
    type: 'output', concept: 'Turnos hasta agotar (while)',
    code:
`public class Main {
    public static void main(String[] args) {
        int v = 30, t = 0;
        while (v > 0) {
            v -= 7;
            t++;
        }
        System.out.print(t);
    }
}`,
    question: '¿Cuántos turnos (t)?',
    accept: ['5'], answer: '5',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `// C: 30,23,16,9,2,-5 → 5` }] },
    hints: ['30,23,16,9,2,-5.'], good: 'Contaste pasos hasta agotar.', confuse: '5 vueltas.', steps: ['t = 5.'],
    remember: 'El while puede sobrepasar el límite en la última vuelta.'
  },
  {
    type: 'output', concept: 'Validador con método (fuera de rango)',
    code:
`public class Main {
    static int valida(int n) {
        if (n >= 0 && n <= 100) return 1;
        return 0;
    }
    public static void main(String[] args) {
        System.out.print(valida(150));
    }
}`,
    question: '¿Qué imprime?',
    accept: ['0'], answer: '0',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `// C: 150>100 → 0` }] },
    hints: ['¿150 entre 0 y 100?'], good: 'Validación de rango.', confuse: '150>100 → 0.', steps: ['Falla → 0.'],
    remember: 'Validar rango: n >= min && n <= max.'
  },
  {
    type: 'output', concept: 'Calculadora con / y %',
    code:
`public class Main {
    public static void main(String[] args) {
        int total = 23;
        int billetes = total / 10;
        int sueltos = total % 10;
        System.out.print(billetes + " " + sueltos);
    }
}`,
    question: '¿Qué imprime?',
    accept: ['2 3', '23'], answer: '2 3',
    compare: { note: 'Igual que en C (en Java se concatena con +).', langs: [{ id: 'c', code: `printf("%d %d", total/10, total%10);   // C: "2 3"` }] },
    hints: ['23/10 y 23%10.'], good: 'Descompusiste con / y %.', confuse: '2 y 3.', steps: ['/=2, %=3.'],
    remember: '/ y % juntos descomponen un número.'
  },
  {
    type: 'output', concept: 'Contar múltiplos en un array',
    code:
`public class Main {
    public static void main(String[] args) {
        int[] a = {5, 10, 15, 20};
        int c = 0;
        for (int i = 0; i < a.length; i++) {
            if (a[i] % 10 == 0) c++;
        }
        System.out.print(c);
    }
}`,
    question: '¿Qué imprime?',
    accept: ['2'], answer: '2',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `// C: 10,20 → 2` }] },
    hints: ['10 y 20.'], good: 'Conteo por divisibilidad.', confuse: '2.', steps: ['10,20 múltiplos.'],
    remember: 'x % k == 0 indica múltiplo de k.'
  },
  {
    type: 'output', concept: 'Producto de un array',
    code:
`public class Main {
    public static void main(String[] args) {
        int[] a = {2, 4, 6};
        int p = 1;
        for (int i = 0; i < a.length; i++) {
            p *= a[i];
        }
        System.out.print(p);
    }
}`,
    question: '¿Qué imprime?',
    accept: ['48'], answer: '48',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `// C: 2·4·6 → 48` }] },
    hints: ['2·4·6.'], good: 'Acumulador de producto.', confuse: '48 (p inicia en 1).', steps: ['2·4·6 = 48.'],
    remember: 'Producto: el acumulador inicia en 1.'
  },
  {
    type: 'output', concept: 'Mini combate (método + while)',
    code:
`public class Main {
    static int dano(int f) { return f * 2; }
    public static void main(String[] args) {
        int vidaE = 20, turnos = 0;
        while (vidaE > 0) {
            vidaE -= dano(3);
            turnos++;
        }
        System.out.print(turnos);
    }
}`,
    question: '¿Cuántos turnos tarda en caer el enemigo?',
    accept: ['4'], answer: '4',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `// C: daño 6 → 20,14,8,2,-4 → 4` }] },
    hints: ['Daño 6 por turno.'], good: 'Integraste método, ciclo y condición.', confuse: '20→14→8→2→-4 → 4.', steps: ['4 turnos.'],
    remember: 'Método de daño + while modela un combate.'
  },
  {
    type: 'output', concept: 'Calculadora con operador elegido',
    code:
`public class Main {
    public static void main(String[] args) {
        int a = 8, b = 2, r;
        char op = '/';
        if (op == '+') r = a + b;
        else if (op == '-') r = a - b;
        else if (op == '*') r = a * b;
        else r = a / b;
        System.out.print(r);
    }
}`,
    question: '¿Qué imprime?',
    accept: ['4'], answer: '4',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `// C: op='/' → 8/2 = 4` }] },
    hints: ["op = '/'."], good: 'Cadena de decisiones por operador.', confuse: "Cae en else: 8/2=4.", steps: ['8/2 = 4.'],
    remember: 'Una cadena if/else if elige la operación.'
  },
  {
    type: 'output', concept: 'Contar válidos en rango',
    code:
`public class Main {
    public static void main(String[] args) {
        int[] a = {50, 150, 80, 200};
        int c = 0;
        for (int i = 0; i < a.length; i++) {
            if (a[i] <= 100) c++;
        }
        System.out.print(c);
    }
}`,
    question: '¿Qué imprime?',
    accept: ['2'], answer: '2',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `// C: <=100 → 50,80 → 2` }] },
    hints: ['50 y 80.'], good: 'Filtro por umbral.', confuse: '2.', steps: ['50,80 válidos.'],
    remember: 'Recorrer + umbral = contar válidos.'
  },
  {
    type: 'fill', concept: 'Completar: calcular el promedio',
    code:
`int s = 60;   // suma de 3 números
int n = 3;
System.out.print(s ___ n);   // promedio`,
    question: 'Escribe el operador que va en el espacio.',
    accept: ['/'], answer: '/',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `printf("%d", s / n);   // C` }] },
    hints: ['Suma / cantidad.'], good: 'Recordaste el promedio.', confuse: '60/3 = 20.', steps: ['s / n.'],
    remember: 'Promedio = suma / cantidad.'
  },
  {
    type: 'output', concept: 'Mini sistema (puntos y vidas)',
    code:
`public class Main {
    public static void main(String[] args) {
        int score = 0, vidas = 3;
        int[] monedas = {5, 10, 0, 15};
        for (int i = 0; i < monedas.length; i++) {
            score += monedas[i];
            if (monedas[i] == 0) vidas--;
        }
        System.out.print(score + " " + vidas);
    }
}`,
    question: '¿Qué imprime? (score y vidas)',
    accept: ['30 2', '302'], answer: '30 2',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `// C: score 30, vidas 2 → "30 2"` }] },
    hints: ['Suma monedas; un 0 quita vida.'], good: 'Manejaste dos estados a la vez.', confuse: 'score 30, vidas 2.', steps: ['"30 2".'],
    remember: 'Un ciclo puede actualizar varios estados.'
  },
  {
    type: 'output', concept: 'Máximo y luego transformar',
    code:
`public class Main {
    public static void main(String[] args) {
        int[] a = {4, 1, 7, 3};
        int max = a[0];
        for (int i = 1; i < a.length; i++) {
            if (a[i] > max) max = a[i];
        }
        int doble = max * 2;
        System.out.print(doble);
    }
}`,
    question: '¿Qué imprime?',
    accept: ['14'], answer: '14',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `// C: max 7 → 14` }] },
    hints: ['Máximo · 2.'], good: 'Encadenaste algoritmo y cálculo.', confuse: 'max=7, ·2 = 14.', steps: ['7·2 = 14.'],
    remember: 'Calcular algo y luego transformarlo.'
  },
  {
    type: 'output', concept: 'Mini juego de turnos (¿quién gana?)',
    code:
`public class Main {
    public static void main(String[] args) {
        int vJ = 30, vE = 25, dJ = 10, dE = 8, ganador = 0;
        while (true) {
            vE -= dJ;
            if (vE <= 0) { ganador = 1; break; }
            vJ -= dE;
            if (vJ <= 0) { ganador = 2; break; }
        }
        System.out.print(ganador);
    }
}`,
    question: '¿Quién gana? (1 jugador / 2 enemigo)',
    accept: ['1'], answer: '1',
    compare: { note: 'Igual que en C (while(true) en vez de while(1)).', langs: [{ id: 'c', code: `// C: vE cae primero → 1` }] },
    hints: ['El jugador ataca primero.'], good: 'Simulaste un combate por turnos.', confuse: 'vE: 15,5,-5 → gana 1.', steps: ['Gana el jugador (1).'],
    remember: 'while(true) + break: combates donde el orden importa.'
  },
  {
    type: 'code', concept: 'Mini validador',
    code: '// (dentro de la clase)',
    question: 'Escribe en Java un método static esValido(int n) que devuelva 1 si n está entre 1 y 10 (inclusive), 0 si no.',
    accept: [], answer:
`static int esValido(int n) {
    if (n >= 1 && n <= 10) return 1;
    return 0;
}`,
    selfCheck: true,
    compare: { note: 'Como en C, pero con static.', langs: [{ id: 'c', code: `int esValido(int n){ if(n>=1 && n<=10) return 1; return 0; }   // C` }] },
    hints: ['&& con los dos bordes.'], good: 'Validación de rango completa.', confuse: 'Incluye bordes con >= y <=.', steps: ['if (n>=1 && n<=10) return 1;'],
    remember: 'Validar rango inclusivo: n >= min && n <= max.'
  },
  {
    type: 'output', concept: 'Reto final integrador (oleada)',
    code:
`public class Main {
    public static void main(String[] args) {
        int vida = 100;
        int[] enemigos = {20, 15, 30, 10, 25};
        int oro = 0, i;
        for (i = 0; i < enemigos.length; i++) {
            vida -= enemigos[i];
            oro += 10;
            if (vida <= 0) break;
        }
        System.out.print(oro + " " + i);
    }
}`,
    question: '¿Qué imprime? (oro e i)',
    accept: ['50 4', '504'], answer: '50 4',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `// C: vida cae en i=4, oro 50 → "50 4"` }] },
    hints: ['Resta enemigos, +10 oro/ronda, rompe si vida<=0.'], good: '¡Integraste array, acumuladores, condición y break!',
    confuse: 'vida: 80,65,35,25,0 → en i=4 cae. oro 50.', steps: ['"50 4".'],
    remember: 'Un reto real combina recorrido, acumuladores y salida.'
  },
];
