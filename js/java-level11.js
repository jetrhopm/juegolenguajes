/* =========================================================================
   LA MAZMORRA DEL CÓDIGO · Java · NIVEL 11 — Recursividad (20 ejercicios)
   Espejo de C Nivel 11. Métodos static, System.out.print, if con llaves.
   (Las simulaciones paso a paso las añade js/sims-recursion-java.js)
   ========================================================================= */
CONTENT.java[11] = [
  {
    type: 'mc', concept: '¿Qué es un método recursivo?',
    code:
`static int f(int n) {
    if (n == 0) {
        return 0;
    }
    return n + f(n - 1);   // se llama a sí mismo
}`,
    question: '¿Qué define a un método recursivo?',
    options: ['Un método que se llama a sí mismo.', 'Un método con muchos parámetros.', 'Un método que usa un for.', 'Un método sin return.'],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'El concepto es idéntico a C; solo cambia "static" y System.out.print.', langs: [{ id: 'c', code: `int f(int n){ ... return n + f(n-1); }   // C` }] },
    hints: ['f se llama a f.'], good: 'Identificaste la recursión.', confuse: 'Se invoca a sí mismo.', steps: ['f usa f(n-1).'],
    remember: 'Un método recursivo se llama a sí mismo con un problema más pequeño.'
  },
  {
    type: 'mc', concept: 'El caso base',
    code:
`static int fact(int n) {
    if (n == 0) {        // <- ¿qué es?
        return 1;
    }
    return n * fact(n - 1);
}`,
    question: '¿Para qué sirve "if (n == 0) { return 1; }"?',
    options: ['Es el caso base: detiene la recursión.', 'Es decorativa.', 'Imprime el resultado.', 'Lo vuelve un for.'],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `if (n == 0) return 1;   // C` }] },
    hints: ['¿Qué detiene las llamadas?'], good: 'Reconociste el caso base.', confuse: 'Sin él, recursión infinita.', steps: ['n==0 → para.'],
    remember: 'El caso base detiene la recursión.'
  },
  {
    type: 'output', concept: 'Devolver el caso base',
    code:
`public class Main {
    static int fact(int n) {
        if (n == 0) {
            return 1;
        }
        return n * fact(n - 1);
    }
    public static void main(String[] args) {
        System.out.print(fact(0));
    }
}`,
    question: '¿Qué imprime?',
    accept: ['1'], answer: '1',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `// C: fact(0) → 1` }] },
    hints: ['Caso base.'], good: 'El caso base devuelve directo.', confuse: 'fact(0)=1.', steps: ['n==0 → return 1.'],
    remember: 'Al llegar al caso base, devuelve sin volver a llamarse.'
  },
  {
    type: 'output', concept: 'Cuenta regresiva',
    code:
`public class Main {
    static void cuenta(int n) {
        if (n == 0) {
            return;
        }
        System.out.print(n);
        cuenta(n - 1);
    }
    public static void main(String[] args) {
        cuenta(3);
    }
}`,
    question: '¿Qué imprime?',
    accept: ['321'], answer: '321',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `// C: cuenta(3) → 321` }] },
    hints: ['Imprime y baja.'], good: 'Imprime al bajar.', confuse: '3,2,1.', steps: ['3,2,1 y para.'],
    remember: 'Imprimir antes de la llamada → orden descendente.'
  },
  {
    type: 'output', concept: 'Recursión con un paso',
    code:
`public class Main {
    static int fact(int n) {
        if (n == 0) { return 1; }
        return n * fact(n - 1);
    }
    public static void main(String[] args) {
        System.out.print(fact(1));
    }
}`,
    question: '¿Qué imprime?',
    accept: ['1'], answer: '1',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `// C: fact(1) → 1` }] },
    hints: ['1·fact(0).'], good: 'Un paso de recursión.', confuse: '1·1=1.', steps: ['1·fact(0)=1.'],
    remember: 'Cada llamada espera el resultado de la siguiente.'
  },
  {
    type: 'output', concept: 'Factorial de 3',
    code:
`public class Main {
    static int fact(int n) {
        if (n == 0) { return 1; }
        return n * fact(n - 1);
    }
    public static void main(String[] args) {
        System.out.print(fact(3));
    }
}`,
    question: '¿Qué imprime?',
    accept: ['6'], answer: '6',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `// C: fact(3) → 6` }] },
    hints: ['3·2·1.'], good: 'Cadena recursiva completa.', confuse: '6.', steps: ['3·2·1 = 6.'],
    remember: 'Baja al caso base y regresa multiplicando.'
  },
  {
    type: 'output', concept: 'Suma recursiva',
    code:
`public class Main {
    static int suma(int n) {
        if (n == 0) { return 0; }
        return n + suma(n - 1);
    }
    public static void main(String[] args) {
        System.out.print(suma(4));
    }
}`,
    question: '¿Qué imprime?',
    accept: ['10'], answer: '10',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `// C: suma(4) → 10` }] },
    hints: ['4+3+2+1.'], good: 'Acumulación recursiva.', confuse: '10.', steps: ['4+3+2+1 = 10.'],
    remember: 'n + suma(n-1) resuelve la suma 1..n.'
  },
  {
    type: 'output', concept: 'Potencia recursiva',
    code:
`public class Main {
    static int pot(int base, int exp) {
        if (exp == 0) { return 1; }
        return base * pot(base, exp - 1);
    }
    public static void main(String[] args) {
        System.out.print(pot(2, 3));
    }
}`,
    question: '¿Qué imprime?',
    accept: ['8'], answer: '8',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `// C: pot(2,3) → 8` }] },
    hints: ['2·2·2.'], good: 'Potencia recursiva.', confuse: '8.', steps: ['2·2·2 = 8.'],
    remember: 'base^exp = base · base^(exp-1).'
  },
  {
    type: 'output', concept: 'Factorial de 4',
    code:
`public class Main {
    static int fact(int n) {
        if (n == 0) { return 1; }
        return n * fact(n - 1);
    }
    public static void main(String[] args) {
        System.out.print(fact(4));
    }
}`,
    question: '¿Qué imprime?',
    accept: ['24'], answer: '24',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `// C: fact(4) → 24` }] },
    hints: ['4·3·2·1.'], good: 'Factorial mayor.', confuse: '24.', steps: ['4·6 = 24.'],
    remember: '4! = 24.'
  },
  {
    type: 'mc', concept: 'Identificar el caso base',
    code:
`static int suma(int n) {
    if (n == 0) {
        return 0;
    }
    return n + suma(n - 1);
}`,
    question: '¿Cuál es el caso base?',
    options: ['El if que devuelve 0 sin volver a llamar a suma.', 'La línea return n + suma(n - 1).', 'Ninguna.', 'Ambas.'],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `// C: el if con return 0` }] },
    hints: ['El que no se llama a sí mismo.'], good: 'Distinguiste base de recursivo.', confuse: 'El if con return 0.', steps: ['if return 0 → base.'],
    remember: 'Caso base = devuelve sin recursión.'
  },
  {
    type: 'output', concept: 'Imprimir al regresar (ascendente)',
    code:
`public class Main {
    static void sube(int n) {
        if (n == 0) {
            return;
        }
        sube(n - 1);
        System.out.print(n);
    }
    public static void main(String[] args) {
        sube(3);
    }
}`,
    question: '¿Qué imprime?',
    accept: ['123'], answer: '123',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `// C: sube(3) → 123` }] },
    hints: ['Llama antes de imprimir.'], good: 'Imprime al regresar.', confuse: 'Baja sin imprimir, sube imprimiendo: 123.', steps: ['1,2,3.'],
    remember: 'Imprimir después de la llamada → orden ascendente.'
  },
  {
    type: 'output', concept: 'Suma recursiva mayor',
    code:
`public class Main {
    static int suma(int n) {
        if (n == 0) { return 0; }
        return n + suma(n - 1);
    }
    public static void main(String[] args) {
        System.out.print(suma(5));
    }
}`,
    question: '¿Qué imprime?',
    accept: ['15'], answer: '15',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `// C: suma(5) → 15` }] },
    hints: ['5+4+3+2+1.'], good: 'Suma 1..5.', confuse: '15.', steps: ['5+10 = 15.'],
    remember: 'La recursión apila las sumas.'
  },
  {
    type: 'output', concept: 'Contar llamadas',
    code:
`public class Main {
    static int contar(int n) {
        if (n == 0) { return 0; }
        return 1 + contar(n - 1);
    }
    public static void main(String[] args) {
        System.out.print(contar(5));
    }
}`,
    question: '¿Qué imprime?',
    accept: ['5'], answer: '5',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `// C: contar(5) → 5` }] },
    hints: ['Cada llamada suma 1.'], good: 'Cuenta la profundidad.', confuse: '5 llamadas.', steps: ['1+1+1+1+1 = 5.'],
    remember: 'Sumar 1 por llamada cuenta las repeticiones.'
  },
  {
    type: 'fill', concept: 'Completar el caso base',
    code:
`static int fact(int n) {
    if (n ___ 0) {       // caso base
        return 1;
    }
    return n * fact(n - 1);
}`,
    question: 'Escribe el operador (comparar con 0).',
    accept: ['=='], answer: '==',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `if (n == 0) ...   // C` }] },
    hints: ['Comparar, no asignar.'], good: 'Comparación correcta.', confuse: 'Es ==.', steps: ['if (n == 0).'],
    remember: 'El caso base se comprueba con ==.'
  },
  {
    type: 'mc', concept: 'Bug: falta el caso base',
    code:
`static int f(int n) {
    return n + f(n - 1);   // <-- bug
}`,
    question: '¿Cuál es el problema?',
    options: ['No hay caso base: f se llama sin parar (StackOverflowError).', 'Faltan paréntesis.', 'No se puede sumar en return.', 'n debe ser double.'],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Igual que en C (en Java el error se llama StackOverflowError).', langs: [{ id: 'c', code: `// C: stack overflow también` }] },
    hints: ['¿Qué detiene las llamadas?'], good: 'Recursión infinita.', confuse: 'Falta if (n==0) return 0;', steps: ['Sin parada → desborda la pila.'],
    remember: 'Toda recursión necesita un caso base.'
  },
  {
    type: 'output', concept: 'Fibonacci',
    code:
`public class Main {
    static int fib(int n) {
        if (n < 2) {
            return n;
        }
        return fib(n - 1) + fib(n - 2);
    }
    public static void main(String[] args) {
        System.out.print(fib(5));
    }
}`,
    question: '¿Qué imprime?',
    accept: ['5'], answer: '5',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `// C: fib(5) → 5` }] },
    hints: ['0,1,1,2,3,5.'], good: 'Recursión en árbol.', confuse: 'fib(5)=5.', steps: ['fib(4)+fib(3)=3+2=5.'],
    remember: 'Fibonacci usa dos llamadas recursivas.'
  },
  {
    type: 'output', concept: 'Potencia mayor',
    code:
`public class Main {
    static int pot(int base, int exp) {
        if (exp == 0) { return 1; }
        return base * pot(base, exp - 1);
    }
    public static void main(String[] args) {
        System.out.print(pot(3, 3));
    }
}`,
    question: '¿Qué imprime?',
    accept: ['27'], answer: '27',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `// C: pot(3,3) → 27` }] },
    hints: ['3·3·3.'], good: 'Potencia mayor.', confuse: '27.', steps: ['3·9 = 27.'],
    remember: '3³ = 27.'
  },
  {
    type: 'output', concept: 'Recursión con paso de 2',
    code:
`public class Main {
    static int misterio(int n) {
        if (n == 0) { return 0; }
        return n + misterio(n - 2);
    }
    public static void main(String[] args) {
        System.out.print(misterio(6));
    }
}`,
    question: '¿Qué imprime?',
    accept: ['12'], answer: '12',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `// C: misterio(6) → 12` }] },
    hints: ['6,4,2,0.'], good: 'Paso de 2.', confuse: '6+4+2 = 12.', steps: ['6+4+2+0 = 12.'],
    remember: 'El paso recursivo puede ser n-2.'
  },
  {
    type: 'code', concept: 'Escribir un método recursivo',
    code: '// (dentro de la clase)',
    question: 'Escribe en Java un método static recursivo factorial(int n): si n == 0 devuelve 1; si no, n * factorial(n - 1).',
    accept: [], answer:
`static int factorial(int n) {
    if (n == 0) {
        return 1;
    }
    return n * factorial(n - 1);
}`,
    selfCheck: true,
    compare: { note: 'Como en C, pero con static.', langs: [{ id: 'c', code: `int factorial(int n){ if(n==0) return 1; return n*factorial(n-1); }   // C` }] },
    hints: ['Caso base + caso recursivo.'], good: 'Las dos partes esenciales.', confuse: 'No olvides el caso base.', steps: ['if (n==0) return 1; return n*factorial(n-1);'],
    remember: 'Recursión: caso base + caso recursivo.'
  },
  {
    type: 'output', concept: 'Mini reto de juego (daño por niveles)',
    code:
`public class Main {
    static int dano(int nivel) {
        if (nivel == 0) { return 0; }
        return nivel * 10 + dano(nivel - 1);
    }
    public static void main(String[] args) {
        System.out.print(dano(3));
    }
}`,
    question: '¿Cuánto daño acumula?',
    accept: ['60'], answer: '60',
    compare: { note: 'Igual que en C.', langs: [{ id: 'c', code: `// C: dano(3) → 60` }] },
    hints: ['30+20+10.'], good: 'Acumulación recursiva por niveles.', confuse: '60.', steps: ['30+20+10 = 60.'],
    remember: 'La recursión acumula totales nivel por nivel.'
  },
];
