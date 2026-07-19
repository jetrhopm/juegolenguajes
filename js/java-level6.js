/* =========================================================================
   LA MAZMORRA DEL CÓDIGO · Java · NIVEL 6 — Métodos / funciones (20 ejercicios)
   Espejo de C Nivel 6. Diferencia: en Java los métodos viven dentro de una
   clase y aquí van como 'static'; en C las funciones son libres.
   ========================================================================= */
CONTENT.java[6] = [
  {
    type: 'output', concept: 'Método que devuelve un valor',
    code:
`public class Main {
    static int doble(int x) {
        return x * 2;
    }
    public static void main(String[] args) {
        System.out.print(doble(4));
    }
}`,
    question: '¿Qué imprime?',
    accept: ['8'], answer: '8',
    compare: { note: 'Igual que en C, pero el método va dentro de la clase y se marca static.',
      langs: [{ id: 'c', code: `int doble(int x){ return x*2; }   // C: función libre` }] },
    hints: ['doble(4) = 4·2.'],
    good: 'Seguiste el valor que devuelve el método.',
    confuse: 'doble(4) = 8.',
    steps: ['x=4.', 'return 8.'],
    remember: 'Un método recibe argumentos y devuelve con return (en Java va en una clase).'
  },
  {
    type: 'output', concept: 'Método con dos parámetros',
    code:
`public class Main {
    static int suma(int a, int b) {
        return a + b;
    }
    public static void main(String[] args) {
        System.out.print(suma(3, 5));
    }
}`,
    question: '¿Qué imprime?',
    accept: ['8'], answer: '8',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `int suma(int a,int b){ return a+b; }   // C` }] },
    hints: ['a=3, b=5.'],
    good: 'Pasaste dos argumentos en orden.',
    confuse: '3+5 = 8.',
    steps: ['a=3, b=5 → 8.'],
    remember: 'Los argumentos se asignan a los parámetros en orden.'
  },
  {
    type: 'output', concept: 'Método void (no devuelve)',
    code:
`public class Main {
    static void saluda() {
        System.out.print("hola");
    }
    public static void main(String[] args) {
        saluda();
    }
}`,
    question: '¿Qué imprime?',
    accept: ['hola'], answer: 'hola',
    compare: { note: 'void es igual en C y Java.', langs: [{ id: 'c', code: `void saluda(){ printf("hola"); }   // C` }] },
    hints: ['void no devuelve, pero imprime.'],
    good: 'Un método void actúa sin devolver valor.',
    confuse: 'saluda() imprime "hola".',
    steps: ['main llama saluda().'],
    remember: 'void = no devuelve valor; igual en C y Java.'
  },
  {
    type: 'output', concept: 'Usar el retorno en una expresión',
    code:
`public class Main {
    static int cuadrado(int x) {
        return x * x;
    }
    public static void main(String[] args) {
        System.out.print(cuadrado(3) + 1);
    }
}`,
    question: '¿Qué imprime?',
    accept: ['10'], answer: '10',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `// C: cuadrado(3)+1 → 10` }] },
    hints: ['9 + 1.'],
    good: 'Usaste el retorno dentro de una operación.',
    confuse: '9+1 = 10.',
    steps: ['cuadrado(3)=9.', '9+1=10.'],
    remember: 'El valor devuelto se puede usar en operaciones.'
  },
  {
    type: 'value', concept: 'Guardar el resultado',
    code:
`static int triple(int x) {
    return x * 3;
}
// en main:
int r = triple(2);`,
    question: '¿Cuánto vale r?',
    accept: ['6'], answer: '6',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `int r = triple(2);   // C: 6` }] },
    hints: ['triple(2) = 6.'],
    good: 'Guardaste el retorno en una variable.',
    confuse: 'r = 6.',
    steps: ['triple(2) = 6.'],
    remember: 'Puedes almacenar lo que devuelve un método.'
  },
  {
    type: 'output', concept: 'Reutilizar el mismo método',
    code:
`public class Main {
    static int doble(int x) { return x * 2; }
    public static void main(String[] args) {
        System.out.print(doble(2) + doble(5));
    }
}`,
    question: '¿Qué imprime?',
    accept: ['14'], answer: '14',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `// C: doble(2)+doble(5) → 14` }] },
    hints: ['4 + 10.'],
    good: 'Reutilizaste un método varias veces.',
    confuse: '4+10 = 14.',
    steps: ['doble(2)=4, doble(5)=10.'],
    remember: 'Un método se puede llamar tantas veces como quieras.'
  },
  {
    type: 'output', concept: 'Resta con parámetros',
    code:
`public class Main {
    static int resta(int a, int b) { return a - b; }
    public static void main(String[] args) {
        System.out.print(resta(10, 4));
    }
}`,
    question: '¿Qué imprime?',
    accept: ['6'], answer: '6',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `// C: resta(10,4) → 6` }] },
    hints: ['10 - 4.'],
    good: 'Respetaste el orden de los argumentos.',
    confuse: '10-4 = 6.',
    steps: ['a=10, b=4 → 6.'],
    remember: 'En operaciones no conmutativas el orden importa.'
  },
  {
    type: 'output', concept: 'Método dentro de método',
    code:
`public class Main {
    static int inc(int x) { return x + 1; }
    public static void main(String[] args) {
        System.out.print(inc(inc(3)));
    }
}`,
    question: '¿Qué imprime?',
    accept: ['5'], answer: '5',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `// C: inc(inc(3)) → 5` }] },
    hints: ['Primero el interno.'],
    good: 'Resolviste llamadas anidadas de adentro hacia afuera.',
    confuse: 'inc(3)=4, inc(4)=5.',
    steps: ['inc(3)=4.', 'inc(4)=5.'],
    remember: 'En llamadas anidadas, primero la de adentro.'
  },
  {
    type: 'output', concept: 'Imprimir vs retornar (orden)',
    code:
`public class Main {
    static int f(int x) {
        System.out.print(x);
        return x + 1;
    }
    public static void main(String[] args) {
        System.out.print(f(2));
    }
}`,
    question: '¿Qué imprime? (en orden)',
    accept: ['23'], answer: '23',
    compare: { note: 'Igual que en C: imprimir y retornar son cosas distintas.', langs: [{ id: 'c', code: `// C: "23"` }] },
    hints: ['f imprime su x antes de devolver.'],
    good: 'Distinguiste imprimir de retornar.',
    confuse: 'f(2) imprime "2" y devuelve 3 → "23".',
    steps: ['f(2): imprime 2, return 3.', 'main imprime 3.'],
    remember: 'print muestra en pantalla; return entrega un valor.'
  },
  {
    type: 'output', concept: 'Variable local',
    code:
`public class Main {
    static int g() {
        int x = 5;
        x++;
        return x;
    }
    public static void main(String[] args) {
        System.out.print(g());
    }
}`,
    question: '¿Qué imprime?',
    accept: ['6'], answer: '6',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `// C: g() → 6` }] },
    hints: ['x nace en 5, sube a 6.'],
    good: 'Seguiste una variable local.',
    confuse: 'x = 5 → 6.',
    steps: ['x=5, x++ → 6.'],
    remember: 'Una variable local existe solo dentro de su método.'
  },
  {
    type: 'output', concept: 'Método con if (máximo)',
    code:
`public class Main {
    static int maximo(int a, int b) {
        if (a > b) return a;
        return b;
    }
    public static void main(String[] args) {
        System.out.print(maximo(3, 7));
    }
}`,
    question: '¿Qué imprime?',
    accept: ['7'], answer: '7',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `// C: maximo(3,7) → 7` }] },
    hints: ['¿3 o 7?'],
    good: 'Combinaste condición y return.',
    confuse: '3>7 falso → return 7.',
    steps: ['¿3>7? No.', 'return 7.'],
    remember: 'Un método puede tener varios return; corre el primero que se alcanza.'
  },
  {
    type: 'output', concept: 'Método con ciclo',
    code:
`public class Main {
    static int sumaHasta(int n) {
        int s = 0;
        for (int i = 1; i <= n; i++) s += i;
        return s;
    }
    public static void main(String[] args) {
        System.out.print(sumaHasta(3));
    }
}`,
    question: '¿Qué imprime?',
    accept: ['6'], answer: '6',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `// C: sumaHasta(3) → 6` }] },
    hints: ['1+2+3.'],
    good: 'Encapsulaste un ciclo en un método.',
    confuse: '6.',
    steps: ['1+2+3 = 6.'],
    remember: 'Los métodos pueden contener ciclos y devolver su resultado.'
  },
  {
    type: 'output', concept: 'Paso por valor (no cambia el original)',
    code:
`public class Main {
    static int duplica(int x) {
        x = x * 2;
        return x;
    }
    public static void main(String[] args) {
        int n = 5;
        duplica(n);
        System.out.print(n);
    }
}`,
    question: '¿Qué imprime?',
    accept: ['5'], answer: '5',
    compare: { note: 'Igual que en C: los tipos primitivos se pasan por valor (copia).',
      langs: [{ id: 'c', code: `// C: duplica(n) no cambia n → 5` }] },
    hints: ['No se guarda lo que devuelve.'],
    good: 'Los primitivos se pasan por valor en Java, igual que en C.',
    confuse: 'duplica recibe una copia; n sigue en 5.',
    steps: ['n=5.', 'duplica usa una copia.', 'n sigue 5.'],
    remember: 'En Java los tipos primitivos (int, etc.) se pasan por valor, como en C.'
  },
  {
    type: 'fill', concept: 'Completar: devolver el resultado',
    code:
`static int doble(int x) {
    ___ x * 2;   // entregar el resultado
}`,
    question: 'Escribe la palabra clave que va en el espacio.',
    accept: ['return'], answer: 'return',
    compare: { note: 'return es igual en C y Java.', langs: [{ id: 'c', code: `return x * 2;   // C` }] },
    hints: ['No es print.'],
    good: 'Recordaste cómo devuelve un método.',
    confuse: 'Para DEVOLVER se usa return.',
    steps: ['return x * 2;'],
    remember: 'return entrega el valor del método a quien lo llamó.'
  },
  {
    type: 'mc', concept: 'Falta el return',
    code:
`static int suma(int a, int b) {
    a + b;        // <-- algo está mal
}`,
    question: '¿Cuál es el problema?',
    options: [
      'Calcula a + b pero no lo devuelve: falta "return a + b;".',
      'Faltan los paréntesis.',
      'Los parámetros deben llamarse igual.',
      'Un método no puede sumar.'
    ],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Mismo error que en C (Java además da error de compilación por falta de return).',
      langs: [{ id: 'c', code: `int suma(int a,int b){ a+b; }   // C: tampoco devuelve` }] },
    hints: ['¿El método devuelve algo?'],
    good: 'Calcular no es lo mismo que devolver.',
    confuse: 'a+b se descarta; falta return.',
    steps: ['a+b no se retorna.', 'Falta: return a + b;'],
    remember: 'Un método que promete devolver un valor debe usar return.'
  },
  {
    type: 'output', concept: 'Encadenar métodos distintos',
    code:
`public class Main {
    static int doble(int x) { return x * 2; }
    static int mas3(int x) { return x + 3; }
    public static void main(String[] args) {
        System.out.print(doble(mas3(2)));
    }
}`,
    question: '¿Qué imprime?',
    accept: ['10'], answer: '10',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `// C: doble(mas3(2)) → 10` }] },
    hints: ['mas3(2) primero.'],
    good: 'Compusiste dos métodos.',
    confuse: 'mas3(2)=5, doble(5)=10.',
    steps: ['mas3(2)=5.', 'doble(5)=10.'],
    remember: 'El resultado de un método puede ser argumento de otro.'
  },
  {
    type: 'output', concept: 'Método que cuenta',
    code:
`public class Main {
    static int contarPares(int n) {
        int c = 0;
        for (int i = 1; i <= n; i++) {
            if (i % 2 == 0) c++;
        }
        return c;
    }
    public static void main(String[] args) {
        System.out.print(contarPares(6));
    }
}`,
    question: '¿Qué imprime?',
    accept: ['3'], answer: '3',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `// C: contarPares(6) → 3` }] },
    hints: ['2,4,6.'],
    good: 'Encapsulaste un conteo reutilizable.',
    confuse: '3.',
    steps: ['Pares: 2,4,6 → 3.'],
    remember: 'Encapsular lógica en métodos la vuelve reutilizable.'
  },
  {
    type: 'output', concept: 'Reutilizar para un total',
    code:
`public class Main {
    static int area(int b, int h) { return b * h; }
    public static void main(String[] args) {
        System.out.print(area(2, 3) + area(4, 1));
    }
}`,
    question: '¿Qué imprime?',
    accept: ['10'], answer: '10',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `// C: area(2,3)+area(4,1) → 10` }] },
    hints: ['6 + 4.'],
    good: 'Reutilizaste un método para combinar resultados.',
    confuse: '6+4 = 10.',
    steps: ['area(2,3)=6, area(4,1)=4.'],
    remember: 'Reutilizar un método evita repetir el mismo cálculo.'
  },
  {
    type: 'code', concept: 'Escribir un método',
    code: '// (dentro de la clase)',
    question: 'Escribe en Java un método static que reciba un int y devuelva su triple.',
    accept: [], answer:
`static int triple(int x) {
    return x * 3;
}`,
    selfCheck: true,
    compare: { note: 'Como en C, pero con static (vive en la clase).', langs: [{ id: 'c', code: `int triple(int x){ return x*3; }   // C` }] },
    hints: ['static int triple(int x).', 'return x * 3.'],
    good: 'Definiste tipo de retorno, parámetro y return.',
    confuse: 'En Java suele ir static para llamarlo desde main.',
    steps: ['static int triple(int x) { return x*3; }'],
    remember: 'Estructura: static tipo nombre(parámetros) { return resultado; }'
  },
  {
    type: 'output', concept: 'Mini reto de juego (método de ataque)',
    code:
`public class Main {
    static int ataque(int fuerza, int arma) {
        return fuerza + arma * 2;
    }
    public static void main(String[] args) {
        System.out.print(ataque(5, 3));
    }
}`,
    question: '¿Cuánto daño hace el ataque?',
    accept: ['11'], answer: '11',
    compare: { note: 'Misma fórmula que en C.', langs: [{ id: 'c', code: `// C: 5 + 3·2 → 11` }] },
    hints: ['fuerza + arma·2.'],
    good: 'Modelaste el daño con un método.',
    confuse: '5 + 6 = 11.',
    steps: ['arma·2=6.', '5+6=11.'],
    remember: 'Un método de ataque centraliza la fórmula de daño.'
  },
];
