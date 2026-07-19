/* =========================================================================
   LA MAZMORRA DEL CÓDIGO · Java · NIVEL 7 — Combinaciones básicas (20 ej.)
   Espejo de C Nivel 7. Comparaciones con C donde aplica.
   ========================================================================= */
CONTENT.java[7] = [
  {
    type: 'output', concept: 'for + if (sumar pares)',
    code:
`public class Main {
    public static void main(String[] args) {
        int s = 0;
        for (int i = 1; i <= 8; i++) {
            if (i % 2 == 0) s += i;
        }
        System.out.print(s);
    }
}`,
    question: '¿Qué imprime?',
    accept: ['20'], answer: '20',
    compare: { note: 'for + if + acumulador, igual que en C.', langs: [{ id: 'c', code: `// C: 2+4+6+8 → 20` }] },
    hints: ['2+4+6+8.'], good: 'Combinaste ciclo, condición y acumulador.',
    confuse: 'Solo pares: 20.', steps: ['Pares 2,4,6,8 → 20.'],
    remember: 'for + if + acumulador = sumar solo lo que cumple.'
  },
  {
    type: 'output', concept: 'for + if (contar mayores)',
    code:
`public class Main {
    public static void main(String[] args) {
        int c = 0;
        for (int i = 1; i <= 10; i++) {
            if (i > 5) c++;
        }
        System.out.print(c);
    }
}`,
    question: '¿Qué imprime?',
    accept: ['5'], answer: '5',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `// C: >5 → 6..10 → 5` }] },
    hints: ['6,7,8,9,10.'], good: 'Contaste según una condición.',
    confuse: '5 valores.', steps: ['Mayores a 5: 5.'],
    remember: 'Un contador en un for cuenta cuántas veces se cumple algo.'
  },
  {
    type: 'output', concept: 'for + array (sumar positivos)',
    code:
`public class Main {
    public static void main(String[] args) {
        int[] a = {3, -2, 5, -1};
        int s = 0;
        for (int i = 0; i < a.length; i++) {
            if (a[i] > 0) s += a[i];
        }
        System.out.print(s);
    }
}`,
    question: '¿Qué imprime?',
    accept: ['8'], answer: '8',
    compare: { note: 'Igual que en C (Java usa a.length).', langs: [{ id: 'c', code: `// C: 3+5 → 8` }] },
    hints: ['3 + 5.'], good: 'Filtraste elementos del array.',
    confuse: 'Positivos: 8.', steps: ['3 y 5 → 8.'],
    remember: 'Recorrer + if procesa solo ciertos elementos.'
  },
  {
    type: 'output', concept: 'método + if (validar edad)',
    code:
`public class Main {
    static int esMayor(int edad) {
        if (edad >= 18) return 1;
        return 0;
    }
    public static void main(String[] args) {
        System.out.print(esMayor(20));
    }
}`,
    question: '¿Qué imprime?',
    accept: ['1'], answer: '1',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `// C: esMayor(20) → 1` }] },
    hints: ['¿20 >= 18?'], good: 'Encapsulaste una validación.',
    confuse: '20>=18 → 1.', steps: ['20>=18 verdadero → 1.'],
    remember: 'Los métodos de validación devuelven 1/0.'
  },
  {
    type: 'value', concept: 'Acumular con condición',
    code:
`int s = 0;
for (int i = 1; i <= 5; i++) {
    if (i != 3) s += i;
}`,
    question: '¿Cuánto vale s?',
    accept: ['12'], answer: '12',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `// C: 1+2+4+5 → 12` }] },
    hints: ['Todos menos el 3.'], good: 'Excluiste un valor al acumular.',
    confuse: '1+2+4+5 = 12.', steps: ['Salta el 3.'],
    remember: 'La condición decide qué se acumula.'
  },
  {
    type: 'output', concept: 'Recorrer hasta el primero que cumple',
    code:
`public class Main {
    public static void main(String[] args) {
        int[] a = {2, 4, 7, 8};
        for (int i = 0; i < a.length; i++) {
            if (a[i] % 2 != 0) {
                System.out.print(a[i]);
                break;
            }
        }
    }
}`,
    question: '¿Qué imprime?',
    accept: ['7'], answer: '7',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `// C: primer impar → 7` }] },
    hints: ['Primer impar.'], good: 'Recorrido + condición + break (búsqueda).',
    confuse: 'Primer impar: 7.', steps: ['2,4 pares.', '7 impar → break.'],
    remember: 'for + if + break = encontrar y detenerse en el primero que cumple.'
  },
  {
    type: 'output', concept: 'Total con descuento',
    code:
`public class Main {
    public static void main(String[] args) {
        int total = 100;
        if (total > 50) total -= 10;
        System.out.print(total);
    }
}`,
    question: '¿Qué imprime?',
    accept: ['90'], answer: '90',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `// C: 100-10 → 90` }] },
    hints: ['100 - 10.'], good: 'Aplicaste un descuento condicional.',
    confuse: '100>50 → -10 → 90.', steps: ['100>50 → -10.'],
    remember: 'Un if aplica reglas solo cuando se cumplen.'
  },
  {
    type: 'output', concept: 'while + contador de pasos',
    code:
`public class Main {
    public static void main(String[] args) {
        int n = 20, pasos = 0;
        while (n > 1) {
            n /= 2;
            pasos++;
        }
        System.out.print(pasos);
    }
}`,
    question: '¿Qué imprime?',
    accept: ['4'], answer: '4',
    compare: { note: 'Igual que en C (división entera).', langs: [{ id: 'c', code: `// C: 20→10→5→2→1 → 4` }] },
    hints: ['20,10,5,2,1.'], good: 'Contaste iteraciones de un proceso.',
    confuse: '4 divisiones.', steps: ['20/2=10,10/2=5,5/2=2,2/2=1 → 4.'],
    remember: 'Un while cuenta los pasos de una transformación.'
  },
  {
    type: 'output', concept: 'método + ciclo (factorial)',
    code:
`public class Main {
    static int factorial(int n) {
        int f = 1;
        for (int i = 1; i <= n; i++) f *= i;
        return f;
    }
    public static void main(String[] args) {
        System.out.print(factorial(3));
    }
}`,
    question: '¿Qué imprime?',
    accept: ['6'], answer: '6',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `// C: factorial(3) → 6` }] },
    hints: ['1·2·3.'], good: 'Encapsulaste un acumulador multiplicativo.',
    confuse: '6.', steps: ['1·2·3 = 6.'],
    remember: 'Un ciclo en un método reutiliza cálculos como el factorial.'
  },
  {
    type: 'output', concept: 'Contar elementos que cumplen',
    code:
`public class Main {
    public static void main(String[] args) {
        int[] a = {10, 3, 8, 1, 6};
        int c = 0;
        for (int i = 0; i < a.length; i++) {
            if (a[i] >= 5) c++;
        }
        System.out.print(c);
    }
}`,
    question: '¿Qué imprime?',
    accept: ['3'], answer: '3',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `// C: >=5 → 10,8,6 → 3` }] },
    hints: ['10,8,6.'], good: 'Conteo condicional sobre un array.',
    confuse: '3.', steps: ['10,8,6 cumplen.'],
    remember: 'Recorrer + comparar + contar.'
  },
  {
    type: 'output', concept: 'Contar aprobados (umbral)',
    code:
`public class Main {
    public static void main(String[] args) {
        int[] notas = {70, 40, 90, 60};
        int aprobados = 0;
        for (int i = 0; i < notas.length; i++) {
            if (notas[i] >= 60) aprobados++;
        }
        System.out.print(aprobados);
    }
}`,
    question: '¿Qué imprime?',
    accept: ['3'], answer: '3',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `// C: >=60 → 70,90,60 → 3` }] },
    hints: ['70,90,60.'], good: 'Modelaste una regla de aprobación.',
    confuse: '40 reprueba → 3.', steps: ['70,90,60 aprueban.'],
    remember: 'Un umbral convierte datos en una decisión.'
  },
  {
    type: 'output', concept: 'Acumular con dos condiciones',
    code:
`public class Main {
    public static void main(String[] args) {
        int s = 0;
        for (int i = 1; i <= 10; i++) {
            if (i % 2 == 0 && i > 4) s += i;
        }
        System.out.print(s);
    }
}`,
    question: '¿Qué imprime?',
    accept: ['24'], answer: '24',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `// C: pares>4 → 6,8,10 → 24` }] },
    hints: ['6+8+10.'], good: 'Filtraste con dos condiciones.',
    confuse: 'Pares >4: 24.', steps: ['6,8,10 → 24.'],
    remember: '&& exige cumplir AMBAS condiciones.'
  },
  {
    type: 'output', concept: 'Método + tarifa por edad',
    code:
`public class Main {
    static int precio(int edad) {
        if (edad < 12) return 5;
        return 10;
    }
    public static void main(String[] args) {
        System.out.print(precio(8) + precio(30));
    }
}`,
    question: '¿Qué imprime?',
    accept: ['15'], answer: '15',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `// C: 5 + 10 → 15` }] },
    hints: ['5 + 10.'], good: 'Reutilizaste un método con decisión.',
    confuse: 'precio(8)=5, precio(30)=10.', steps: ['5+10 = 15.'],
    remember: 'Un método con if centraliza reglas (tarifas).'
  },
  {
    type: 'fill', concept: 'Completar: sumar solo positivos',
    code:
`int[] a = {4, -3, 7};
int s = 0;
for (int i = 0; i < a.length; i++) {
    if (a[i] ___ 0) s += a[i];   // solo positivos
}`,
    question: 'Escribe el operador que va en el espacio.',
    accept: ['>'], answer: '>',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `if (a[i] > 0) ...   // C` }] },
    hints: ['Positivo = mayor que 0.'], good: 'Definiste "positivo".',
    confuse: 'Positivo es > 0.', steps: ['Operador >.'],
    remember: '> 0 filtra los positivos.'
  },
  {
    type: 'mc', concept: 'Bug: condición de paridad invertida',
    code:
`// Objetivo: contar PARES del 1 al 6
int c = 0;
for (int i = 1; i <= 6; i++) {
    if (i % 2 == 1) c++;   // <-- bug
}`,
    question: '¿Por qué cuenta mal?',
    options: [
      'i % 2 == 1 detecta IMPARES, no pares; para pares debe ser i % 2 == 0.',
      'El for debería empezar en 0.',
      'c debería iniciar en 1.',
      'No se puede usar % en un if.'
    ],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Mismo bug que en C.', langs: [{ id: 'c', code: `// C: mismo error de paridad` }] },
    hints: ['¿Qué es i%2==1?'], good: 'Detectaste la paridad invertida.',
    confuse: 'i%2==1 son impares.', steps: ['Se quería pares (i%2==0).'],
    remember: 'i%2==0 par; i%2==1 impar.'
  },
  {
    type: 'output', concept: 'Máximo de un array',
    code:
`public class Main {
    public static void main(String[] args) {
        int[] a = {4, 9, 2, 9, 5};
        int max = a[0];
        for (int i = 1; i < a.length; i++) {
            if (a[i] > max) max = a[i];
        }
        System.out.print(max);
    }
}`,
    question: '¿Qué imprime?',
    accept: ['9'], answer: '9',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `// C: max → 9` }] },
    hints: ['Hay dos 9.'], good: 'Patrón del máximo con repetidos.',
    confuse: 'El mayor es 9.', steps: ['max sube a 9.'],
    remember: 'El máximo funciona aunque haya repetidos.'
  },
  {
    type: 'output', concept: 'Descuento por cantidad',
    code:
`public class Main {
    public static void main(String[] args) {
        int precio = 20, cant = 5;
        int total = precio * cant;
        if (cant >= 3) total -= total / 10;
        System.out.print(total);
    }
}`,
    question: '¿Qué imprime?',
    accept: ['90'], answer: '90',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `// C: 100 - 10 → 90` }] },
    hints: ['100 menos 10%.'], good: 'Aplicaste descuento por volumen.',
    confuse: 'total=100, -10 → 90.', steps: ['100/10=10 → 90.'],
    remember: 'Cálculo + condición modela reglas reales.'
  },
  {
    type: 'output', concept: 'Monedas por nivel (par/impar)',
    code:
`public class Main {
    public static void main(String[] args) {
        int monedas = 0;
        for (int nivel = 1; nivel <= 5; nivel++) {
            if (nivel % 2 == 1) monedas += 10;
            else monedas += 20;
        }
        System.out.print(monedas);
    }
}`,
    question: '¿Cuántas monedas junta?',
    accept: ['70'], answer: '70',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `// C: 30 + 40 → 70` }] },
    hints: ['3 impares, 2 pares.'], good: 'Acumulaste con una decisión por iteración.',
    confuse: '30+40 = 70.', steps: ['Impares 30, pares 40.'],
    remember: 'if/else en un ciclo aplica reglas distintas por vuelta.'
  },
  {
    type: 'code', concept: 'Combinar for + if',
    code:
`int[] a = {1, 2, 3, 4, 5};
int s = 0;
// Suma SOLO los pares de a en s:`,
    question: 'Escribe el for con if que suma solo los pares de a en s.',
    accept: [], answer:
`for (int i = 0; i < a.length; i++) {
    if (a[i] % 2 == 0) s += a[i];
}`,
    selfCheck: true,
    compare: { note: 'Como en C, con a.length.', langs: [{ id: 'c', code: `for (int i=0;i<5;i++) if (a[i]%2==0) s+=a[i];   // C` }] },
    hints: ['for de 0 a length, if de paridad.'], good: 'Uniste recorrido, condición y acumulador.',
    confuse: 'Suma solo cuando a[i]%2==0.', steps: ['for + if + s += a[i].'],
    remember: 'Patrón combinado: recorrer + condición + acumular.'
  },
  {
    type: 'output', concept: 'Mini reto de juego (daño total + bono)',
    code:
`public class Main {
    public static void main(String[] args) {
        int[] enemigos = {3, 5, 2};
        int dano = 0;
        for (int i = 0; i < enemigos.length; i++) {
            dano += enemigos[i];
        }
        if (dano > 8) dano += 5;
        System.out.print(dano);
    }
}`,
    question: '¿Cuál es el daño final?',
    accept: ['15'], answer: '15',
    compare: { note: 'Mismo reto que en C.', langs: [{ id: 'c', code: `// C: 10 + bono 5 → 15` }] },
    hints: ['3+5+2, luego +5.'], good: 'Recorrido + acumulador + regla extra.',
    confuse: '10>8 → +5 → 15.', steps: ['3+5+2=10.', '10>8 → +5 → 15.'],
    remember: 'Acumular y luego un if para bonos: lógica de juego típica.'
  },
];
