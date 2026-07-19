/* =========================================================================
   LA MAZMORRA DEL CÓDIGO · C · NIVEL 11 — Recursividad (20 ejercicios)
   Nivel avanzado: funciones que se llaman a sí mismas.
   - Los if usan LLAVES indentadas: if (cond) { return ...; }  (más claro
     para quien empieza).
   - Varios ejercicios traen un campo "sim" con la simulación paso a paso.
   ========================================================================= */
CONTENT.c[11] = [
  {
    type: 'mc', concept: '¿Qué es una función recursiva?',
    code:
`int f(int n) {
    if (n == 0) {
        return 0;
    }
    return n + f(n - 1);   // se llama a sí misma
}`,
    question: '¿Qué define a una función recursiva?',
    options: [
      'Una función que se llama a sí misma.',
      'Una función con muchos parámetros.',
      'Una función que usa un for.',
      'Una función sin return.'
    ],
    accept: ['a', '1'], answer: 'a',
    hints: ['Fíjate en la última línea: f llama a f.', '"Recursión" = repetirse a sí misma.'],
    good: 'Identificaste la idea central de la recursión.',
    confuse: 'Lo característico es que la función se invoca a sí misma (con un problema más pequeño).',
    steps: ['f(n) usa f(n-1).', 'La función se llama a sí misma.', 'Eso es recursión.'],
    remember: 'Una función recursiva se llama a sí misma para resolver un problema más pequeño.'
  },
  {
    type: 'mc', concept: 'El caso base',
    code:
`int fact(int n) {
    if (n == 0) {        // <- ¿qué es esto?
        return 1;
    }
    return n * fact(n - 1);
}`,
    question: '¿Para qué sirve la línea "if (n == 0) { return 1; }"?',
    options: [
      'Es el caso base: detiene la recursión para que no siga llamándose sin fin.',
      'Es solo decorativa, se puede quitar.',
      'Sirve para imprimir el resultado.',
      'Convierte la función en un ciclo for.'
    ],
    accept: ['a', '1'], answer: 'a',
    hints: ['¿Qué pasaría si la función nunca dejara de llamarse?', 'Necesita una condición de parada.'],
    good: 'Reconociste el caso base, la pieza que evita la recursión infinita.',
    confuse: 'Sin caso base, la función se llamaría para siempre (desbordamiento de pila).',
    steps: ['n==0 es la condición de parada.', 'Devuelve un valor sin volver a llamarse.', 'Eso es el caso base.'],
    remember: 'El caso base detiene la recursión; sin él, la función se llamaría infinitamente.'
  },
  {
    type: 'output', concept: 'Devolver el caso base',
    code:
`#include <stdio.h>

int fact(int n) {
    if (n == 0) {
        return 1;
    }
    return n * fact(n - 1);
}

int main() {
    printf("%d", fact(0));
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['1'], answer: '1',
    hints: ['Se llama con 0.', '¿Qué devuelve el caso base?'],
    good: 'Viste que el caso base devuelve directo, sin más llamadas.',
    confuse: 'fact(0) entra al caso base y devuelve 1 de inmediato.',
    steps: ['n = 0.', 'Se cumple n==0.', 'return 1.'],
    remember: 'Cuando se alcanza el caso base, la función devuelve sin volver a llamarse.'
  },
  {
    type: 'output', concept: 'Cuenta regresiva',
    code:
`#include <stdio.h>

void cuenta(int n) {
    if (n == 0) {
        return;
    }
    printf("%d", n);
    cuenta(n - 1);
}

int main() {
    cuenta(3);
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['321'], answer: '321',
    hints: ['Imprime n y luego se llama con n-1.', 'Empieza en 3 y baja.'],
    good: 'Seguiste las llamadas recursivas hacia abajo.',
    confuse: 'Imprime ANTES de llamarse: 3, luego 2, luego 1, y para en 0.',
    steps: ['cuenta(3): imprime 3.', 'cuenta(2): imprime 2.', 'cuenta(1): imprime 1.', 'cuenta(0): caso base, para.'],
    remember: 'Si imprimes antes de la llamada recursiva, sale en orden descendente.',
    sim: {
      lines: [
        '#include <stdio.h>', '',
        'void cuenta(int n) {',
        '    if (n == 0) {',
        '        return;',
        '    }',
        '    printf("%d", n);',
        '    cuenta(n - 1);',
        '}', '',
        'int main() {',
        '    cuenta(3);',
        '    return 0;',
        '}'
      ],
      steps: [
        { l: 11, s: ['main'], n: 'main llama a cuenta(3)', o: '' },
        { l: 2, s: ['main', 'cuenta · n=3'], n: 'Entra cuenta con n = 3', o: '' },
        { l: 3, s: ['main', 'cuenta · n=3'], n: '¿n == 0? 3 ≠ 0 → no', o: '' },
        { l: 6, s: ['main', 'cuenta · n=3'], n: 'printf imprime 3', o: '3' },
        { l: 7, s: ['main', 'cuenta · n=3'], n: 'Llama a cuenta(2)', o: '3' },
        { l: 2, s: ['main', 'cuenta · n=3', 'cuenta · n=2'], n: 'Entra cuenta con n = 2', o: '3' },
        { l: 3, s: ['main', 'cuenta · n=3', 'cuenta · n=2'], n: '¿2 == 0? No', o: '3' },
        { l: 6, s: ['main', 'cuenta · n=3', 'cuenta · n=2'], n: 'printf imprime 2', o: '32' },
        { l: 7, s: ['main', 'cuenta · n=3', 'cuenta · n=2'], n: 'Llama a cuenta(1)', o: '32' },
        { l: 2, s: ['main', 'cuenta · n=3', 'cuenta · n=2', 'cuenta · n=1'], n: 'n = 1', o: '32' },
        { l: 3, s: ['main', 'cuenta · n=3', 'cuenta · n=2', 'cuenta · n=1'], n: '¿1 == 0? No', o: '32' },
        { l: 6, s: ['main', 'cuenta · n=3', 'cuenta · n=2', 'cuenta · n=1'], n: 'printf imprime 1', o: '321' },
        { l: 7, s: ['main', 'cuenta · n=3', 'cuenta · n=2', 'cuenta · n=1'], n: 'Llama a cuenta(0)', o: '321' },
        { l: 2, s: ['main', 'cuenta · n=3', 'cuenta · n=2', 'cuenta · n=1', 'cuenta · n=0'], n: 'n = 0', o: '321' },
        { l: 3, s: ['main', 'cuenta · n=3', 'cuenta · n=2', 'cuenta · n=1', 'cuenta · n=0'], n: '¿0 == 0? Sí → caso base', o: '321' },
        { l: 4, s: ['main', 'cuenta · n=3', 'cuenta · n=2', 'cuenta · n=1', 'cuenta · n=0'], n: 'return: cuenta(0) termina sin imprimir', o: '321' },
        { l: 11, s: ['main'], n: 'Todas las llamadas terminan. Consola: 321', o: '321' }
      ]
    }
  },
  {
    type: 'output', concept: 'Recursión con un paso',
    code:
`#include <stdio.h>

int fact(int n) {
    if (n == 0) {
        return 1;
    }
    return n * fact(n - 1);
}

int main() {
    printf("%d", fact(1));
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['1'], answer: '1',
    hints: ['fact(1) = 1 · fact(0).', 'fact(0) ya lo conoces.'],
    good: 'Resolviste una llamada recursiva de un solo paso.',
    confuse: 'fact(1) = 1 · fact(0) = 1 · 1 = 1.',
    steps: ['fact(1) = 1 · fact(0).', 'fact(0) = 1.', '1 · 1 = 1.'],
    remember: 'Cada llamada espera el resultado de la siguiente para completar su cuenta.'
  },
  {
    type: 'output', concept: 'Factorial de 3',
    code:
`#include <stdio.h>

int fact(int n) {
    if (n == 0) {
        return 1;
    }
    return n * fact(n - 1);
}

int main() {
    printf("%d", fact(3));
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['6'], answer: '6',
    hints: ['fact(3) = 3 · fact(2) = 3 · 2 · fact(1)...', 'Desarma hasta el caso base y vuelve.'],
    good: 'Desplegaste la cadena recursiva completa.',
    confuse: 'fact(3) = 3·2·1·1 = 6.',
    steps: ['fact(3)=3·fact(2).', 'fact(2)=2·fact(1).', 'fact(1)=1·fact(0)=1.', '3·2·1 = 6.'],
    remember: 'La recursión "baja" hasta el caso base y luego "regresa" multiplicando.',
    sim: {
      lines: [
        '#include <stdio.h>', '',
        'int fact(int n) {',
        '    if (n == 0) {',
        '        return 1;',
        '    }',
        '    return n * fact(n - 1);',
        '}', '',
        'int main() {',
        '    printf("%d", fact(3));',
        '    return 0;',
        '}'
      ],
      steps: [
        { l: 10, s: ['main'], n: 'main llama a fact(3)', o: '' },
        { l: 2, s: ['main', 'fact · n=3'], n: 'Entra fact con n = 3', o: '' },
        { l: 3, s: ['main', 'fact · n=3'], n: '¿3 == 0? No', o: '' },
        { l: 6, s: ['main', 'fact · n=3'], n: 'return 3 * fact(2): primero calcula fact(2)', o: '' },
        { l: 2, s: ['main', 'fact · n=3', 'fact · n=2'], n: 'n = 2', o: '' },
        { l: 3, s: ['main', 'fact · n=3', 'fact · n=2'], n: '¿2 == 0? No', o: '' },
        { l: 6, s: ['main', 'fact · n=3', 'fact · n=2'], n: 'return 2 * fact(1)', o: '' },
        { l: 2, s: ['main', 'fact · n=3', 'fact · n=2', 'fact · n=1'], n: 'n = 1', o: '' },
        { l: 3, s: ['main', 'fact · n=3', 'fact · n=2', 'fact · n=1'], n: '¿1 == 0? No', o: '' },
        { l: 6, s: ['main', 'fact · n=3', 'fact · n=2', 'fact · n=1'], n: 'return 1 * fact(0)', o: '' },
        { l: 2, s: ['main', 'fact · n=3', 'fact · n=2', 'fact · n=1', 'fact · n=0'], n: 'n = 0', o: '' },
        { l: 3, s: ['main', 'fact · n=3', 'fact · n=2', 'fact · n=1', 'fact · n=0'], n: '¿0 == 0? Sí → caso base', o: '' },
        { l: 4, s: ['main', 'fact · n=3', 'fact · n=2', 'fact · n=1', 'fact · n=0'], n: 'return 1 — fact(0) devuelve 1', o: '' },
        { l: 6, s: ['main', 'fact · n=3', 'fact · n=2', 'fact · n=1'], n: 'fact(1): return 1 * 1 = 1', o: '' },
        { l: 6, s: ['main', 'fact · n=3', 'fact · n=2'], n: 'fact(2): return 2 * 1 = 2', o: '' },
        { l: 6, s: ['main', 'fact · n=3'], n: 'fact(3): return 3 * 2 = 6', o: '' },
        { l: 10, s: ['main'], n: 'fact(3) devolvió 6 → printf imprime 6', o: '6' }
      ]
    }
  },
  {
    type: 'output', concept: 'Suma recursiva',
    code:
`#include <stdio.h>

int suma(int n) {
    if (n == 0) {
        return 0;
    }
    return n + suma(n - 1);
}

int main() {
    printf("%d", suma(4));
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['10'], answer: '10',
    hints: ['suma(4) = 4 + suma(3).', '4+3+2+1.'],
    good: 'Aplicaste recursión para acumular una suma.',
    confuse: 'suma(4) = 4+3+2+1+0 = 10.',
    steps: ['suma(4)=4+suma(3).', '...=4+3+2+1+0.', 'Total: 10.'],
    remember: 'La suma 1..n se puede resolver recursivamente: n + suma(n-1).',
    sim: {
      lines: [
        '#include <stdio.h>', '',
        'int suma(int n) {',
        '    if (n == 0) {',
        '        return 0;',
        '    }',
        '    return n + suma(n - 1);',
        '}', '',
        'int main() {',
        '    printf("%d", suma(4));',
        '    return 0;',
        '}'
      ],
      steps: [
        { l: 10, s: ['main'], n: 'main llama a suma(4)', o: '' },
        { l: 2, s: ['main', 'suma · n=4'], n: 'Entra suma con n = 4', o: '' },
        { l: 3, s: ['main', 'suma · n=4'], n: '¿n == 0? 4 ≠ 0 → no se cumple', o: '' },
        { l: 6, s: ['main', 'suma · n=4'], n: 'return 4 + suma(3): primero hay que calcular suma(3)', o: '' },
        { l: 2, s: ['main', 'suma · n=4', 'suma · n=3'], n: 'Entra suma con n = 3', o: '' },
        { l: 3, s: ['main', 'suma · n=4', 'suma · n=3'], n: '¿3 == 0? No', o: '' },
        { l: 6, s: ['main', 'suma · n=4', 'suma · n=3'], n: 'return 3 + suma(2)', o: '' },
        { l: 2, s: ['main', 'suma · n=4', 'suma · n=3', 'suma · n=2'], n: 'Entra suma con n = 2', o: '' },
        { l: 3, s: ['main', 'suma · n=4', 'suma · n=3', 'suma · n=2'], n: '¿2 == 0? No', o: '' },
        { l: 6, s: ['main', 'suma · n=4', 'suma · n=3', 'suma · n=2'], n: 'return 2 + suma(1)', o: '' },
        { l: 2, s: ['main', 'suma · n=4', 'suma · n=3', 'suma · n=2', 'suma · n=1'], n: 'Entra suma con n = 1', o: '' },
        { l: 3, s: ['main', 'suma · n=4', 'suma · n=3', 'suma · n=2', 'suma · n=1'], n: '¿1 == 0? No', o: '' },
        { l: 6, s: ['main', 'suma · n=4', 'suma · n=3', 'suma · n=2', 'suma · n=1'], n: 'return 1 + suma(0)', o: '' },
        { l: 2, s: ['main', 'suma · n=4', 'suma · n=3', 'suma · n=2', 'suma · n=1', 'suma · n=0'], n: 'Entra suma con n = 0', o: '' },
        { l: 3, s: ['main', 'suma · n=4', 'suma · n=3', 'suma · n=2', 'suma · n=1', 'suma · n=0'], n: '¿0 == 0? Sí → ¡caso base!', o: '' },
        { l: 4, s: ['main', 'suma · n=4', 'suma · n=3', 'suma · n=2', 'suma · n=1', 'suma · n=0'], n: 'return 0 — suma(0) devuelve 0', o: '' },
        { l: 6, s: ['main', 'suma · n=4', 'suma · n=3', 'suma · n=2', 'suma · n=1'], n: 'suma(1): return 1 + 0 = 1', o: '' },
        { l: 6, s: ['main', 'suma · n=4', 'suma · n=3', 'suma · n=2'], n: 'suma(2): return 2 + 1 = 3', o: '' },
        { l: 6, s: ['main', 'suma · n=4', 'suma · n=3'], n: 'suma(3): return 3 + 3 = 6', o: '' },
        { l: 6, s: ['main', 'suma · n=4'], n: 'suma(4): return 4 + 6 = 10', o: '' },
        { l: 10, s: ['main'], n: 'suma(4) devolvió 10 → printf imprime 10', o: '10' }
      ]
    }
  },
  {
    type: 'output', concept: 'Potencia recursiva',
    code:
`#include <stdio.h>

int pot(int base, int exp) {
    if (exp == 0) {
        return 1;
    }
    return base * pot(base, exp - 1);
}

int main() {
    printf("%d", pot(2, 3));
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['8'], answer: '8',
    hints: ['pot(2,3) = 2 · pot(2,2).', '2·2·2.'],
    good: 'Modelaste la potencia como multiplicaciones recursivas.',
    confuse: 'pot(2,3) = 2·2·2·1 = 8.',
    steps: ['pot(2,3)=2·pot(2,2).', '...=2·2·2·1.', 'Resultado: 8.'],
    remember: 'baseᵉˣᵖ = base · base^(exp-1), con base⁰ = 1 (caso base).'
  },
  {
    type: 'output', concept: 'Factorial de 4',
    code:
`#include <stdio.h>

int fact(int n) {
    if (n == 0) {
        return 1;
    }
    return n * fact(n - 1);
}

int main() {
    printf("%d", fact(4));
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['24'], answer: '24',
    hints: ['fact(4) = 4 · fact(3).', '4·3·2·1.'],
    good: 'Calculaste un factorial mayor sin perderte.',
    confuse: 'fact(4) = 4·3·2·1 = 24.',
    steps: ['fact(4)=4·fact(3).', 'fact(3)=6.', '4·6 = 24.'],
    remember: '4! = 24; la recursión lo arma multiplicando al regresar de cada llamada.'
  },
  {
    type: 'mc', concept: 'Identificar el caso base',
    code:
`int suma(int n) {
    if (n == 0) {
        return 0;
    }
    return n + suma(n - 1);
}`,
    question: '¿Cuál es el caso base?',
    options: [
      'El if que devuelve 0 sin volver a llamar a suma.',
      'La línea return n + suma(n - 1).',
      'Ninguna de las dos.',
      'Las dos al mismo tiempo.'
    ],
    accept: ['a', '1'], answer: 'a',
    hints: ['El caso base NO vuelve a llamar a la función.', '¿Cuál parte no usa suma()?'],
    good: 'Distinguiste el caso base del caso recursivo.',
    confuse: 'El if (con return 0) para sin recursión (caso base); el otro return se llama a sí mismo (caso recursivo).',
    steps: ['if con return 0: para sin recursión → caso base.', 'return n + suma(n-1): vuelve a llamar → caso recursivo.'],
    remember: 'Caso base = devuelve sin recursión. Caso recursivo = vuelve a llamarse.'
  },
  {
    type: 'output', concept: 'Imprimir al regresar (orden ascendente)',
    code:
`#include <stdio.h>

void sube(int n) {
    if (n == 0) {
        return;
    }
    sube(n - 1);
    printf("%d", n);
}

int main() {
    sube(3);
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['123'], answer: '123',
    hints: ['Ojo: la llamada recursiva va ANTES del printf.', 'Imprime al "regresar" de cada llamada.'],
    good: 'Captaste que el orden cambia si imprimes después de la llamada.',
    confuse: 'Primero baja hasta 0 SIN imprimir; al regresar imprime 1, 2, 3.',
    steps: ['sube(3)→sube(2)→sube(1)→sube(0) (sin imprimir aún).', 'Al volver: imprime 1, luego 2, luego 3.', 'Resultado: "123".'],
    remember: 'printf después de la llamada recursiva produce orden ascendente (sale al regresar).',
    sim: {
      lines: [
        '#include <stdio.h>', '',
        'void sube(int n) {',
        '    if (n == 0) {',
        '        return;',
        '    }',
        '    sube(n - 1);',
        '    printf("%d", n);',
        '}', '',
        'int main() {',
        '    sube(3);',
        '    return 0;',
        '}'
      ],
      steps: [
        { l: 11, s: ['main'], n: 'main llama a sube(3)', o: '' },
        { l: 2, s: ['main', 'sube · n=3'], n: 'Entra sube con n = 3', o: '' },
        { l: 3, s: ['main', 'sube · n=3'], n: '¿3 == 0? No', o: '' },
        { l: 6, s: ['main', 'sube · n=3'], n: 'Llama a sube(2) ANTES de imprimir', o: '' },
        { l: 2, s: ['main', 'sube · n=3', 'sube · n=2'], n: 'n = 2', o: '' },
        { l: 3, s: ['main', 'sube · n=3', 'sube · n=2'], n: '¿2 == 0? No', o: '' },
        { l: 6, s: ['main', 'sube · n=3', 'sube · n=2'], n: 'Llama a sube(1) (aún no imprime nada)', o: '' },
        { l: 2, s: ['main', 'sube · n=3', 'sube · n=2', 'sube · n=1'], n: 'n = 1', o: '' },
        { l: 3, s: ['main', 'sube · n=3', 'sube · n=2', 'sube · n=1'], n: '¿1 == 0? No', o: '' },
        { l: 6, s: ['main', 'sube · n=3', 'sube · n=2', 'sube · n=1'], n: 'Llama a sube(0)', o: '' },
        { l: 2, s: ['main', 'sube · n=3', 'sube · n=2', 'sube · n=1', 'sube · n=0'], n: 'n = 0', o: '' },
        { l: 3, s: ['main', 'sube · n=3', 'sube · n=2', 'sube · n=1', 'sube · n=0'], n: '¿0 == 0? Sí → caso base', o: '' },
        { l: 4, s: ['main', 'sube · n=3', 'sube · n=2', 'sube · n=1', 'sube · n=0'], n: 'return: sube(0) termina y vuelve a sube(1)', o: '' },
        { l: 7, s: ['main', 'sube · n=3', 'sube · n=2', 'sube · n=1'], n: 'AHORA sube(1) imprime 1', o: '1' },
        { l: 7, s: ['main', 'sube · n=3', 'sube · n=2'], n: 'sube(2) imprime 2', o: '12' },
        { l: 7, s: ['main', 'sube · n=3'], n: 'sube(3) imprime 3', o: '123' },
        { l: 11, s: ['main'], n: 'Termina. Consola: 123 (¡al revés que la cuenta regresiva!)', o: '123' }
      ]
    }
  },
  {
    type: 'output', concept: 'Suma recursiva mayor',
    code:
`#include <stdio.h>

int suma(int n) {
    if (n == 0) {
        return 0;
    }
    return n + suma(n - 1);
}

int main() {
    printf("%d", suma(5));
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['15'], answer: '15',
    hints: ['5+4+3+2+1.'],
    good: 'Sumaste 1..5 recursivamente.',
    confuse: 'suma(5) = 5+4+3+2+1 = 15.',
    steps: ['suma(5)=5+suma(4).', 'suma(4)=10.', '5+10 = 15.'],
    remember: 'La recursión apila las sumas y las resuelve al llegar al caso base.'
  },
  {
    type: 'output', concept: 'Contar llamadas',
    code:
`#include <stdio.h>

int contar(int n) {
    if (n == 0) {
        return 0;
    }
    return 1 + contar(n - 1);
}

int main() {
    printf("%d", contar(5));
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['5'], answer: '5',
    hints: ['Cada llamada suma 1.', '¿Cuántas veces se llama hasta llegar a 0?'],
    good: 'Viste que sumar 1 por llamada cuenta la profundidad.',
    confuse: 'Cada nivel aporta 1: hay 5 llamadas antes del caso base → 5.',
    steps: ['contar(5)=1+contar(4).', '...=1+1+1+1+1+0.', 'Total: 5.'],
    remember: 'Sumar 1 en cada llamada recursiva cuenta cuántas veces se repitió.'
  },
  {
    type: 'fill', concept: 'Completar el caso base',
    code:
`int fact(int n) {
    if (n ___ 0) {       // caso base
        return 1;
    }
    return n * fact(n - 1);
}`,
    question: 'Escribe el operador que va en el espacio (comparar con 0).',
    accept: ['=='], answer: '==',
    hints: ['Queremos comparar n con 0, no asignarlo.', '¿= o ==?'],
    good: 'Usaste la comparación correcta para el caso base.',
    confuse: 'Es una comparación: == (con un solo = lo asignarías).',
    steps: ['El caso base pregunta si n llegó a 0.', 'Comparar es ==.', 'if (n == 0).'],
    remember: 'El caso base se comprueba con una comparación (==), no con una asignación.'
  },
  {
    type: 'mc', concept: 'Bug: falta el caso base (recursión infinita)',
    code:
`int f(int n) {
    return n + f(n - 1);   // <-- bug
}`,
    question: '¿Cuál es el problema?',
    options: [
      'No hay caso base: f se llama sin parar y desborda la pila (stack overflow).',
      'Faltan paréntesis en f.',
      'No se puede sumar dentro de un return.',
      'n debería ser float.'
    ],
    accept: ['a', '1'], answer: 'a',
    hints: ['¿Qué condición detiene las llamadas?', 'Si nunca para, ¿qué ocurre?'],
    good: 'Detectaste la recursión infinita por falta de caso base.',
    confuse: 'Sin un if que devuelva sin llamarse, f(n) llama a f(n-1) eternamente.',
    steps: ['No hay condición de parada.', 'f se llama infinitamente.', 'Falta: if (n == 0) { return 0; }'],
    remember: 'Toda recursión necesita un caso base; sin él, es el "ciclo infinito" de las funciones.'
  },
  {
    type: 'output', concept: 'Fibonacci',
    code:
`#include <stdio.h>

int fib(int n) {
    if (n < 2) {
        return n;
    }
    return fib(n - 1) + fib(n - 2);
}

int main() {
    printf("%d", fib(5));
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['5'], answer: '5',
    hints: ['fib: 0,1,1,2,3,5,...', 'fib(5) = fib(4)+fib(3).'],
    good: 'Resolviste una recursión con DOS llamadas (Fibonacci).',
    confuse: 'Serie: fib0=0,1=1,2=1,3=2,4=3,5=5.',
    steps: ['fib(5)=fib(4)+fib(3).', 'fib(4)=3, fib(3)=2.', '3+2 = 5.'],
    remember: 'Fibonacci usa dos llamadas recursivas: fib(n-1) + fib(n-2).'
  },
  {
    type: 'output', concept: 'Potencia mayor',
    code:
`#include <stdio.h>

int pot(int base, int exp) {
    if (exp == 0) {
        return 1;
    }
    return base * pot(base, exp - 1);
}

int main() {
    printf("%d", pot(3, 3));
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['27'], answer: '27',
    hints: ['3·3·3.'],
    good: 'Calculaste una potencia recursiva mayor.',
    confuse: 'pot(3,3) = 3·3·3 = 27.',
    steps: ['pot(3,3)=3·pot(3,2).', 'pot(3,2)=9.', '3·9 = 27.'],
    remember: '3³ = 27; cada llamada multiplica una vez más por la base.'
  },
  {
    type: 'output', concept: 'Recursión con paso de 2',
    code:
`#include <stdio.h>

int misterio(int n) {
    if (n == 0) {
        return 0;
    }
    return n + misterio(n - 2);
}

int main() {
    printf("%d", misterio(6));
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['12'], answer: '12',
    hints: ['Baja de 2 en 2: 6, 4, 2, 0.', '6+4+2.'],
    good: 'Seguiste una recursión que no baja de 1 en 1.',
    confuse: 'Suma 6+4+2+0 = 12 (llega justo a 0).',
    steps: ['misterio(6)=6+misterio(4).', '...=6+4+2+0.', 'Total: 12.'],
    remember: 'El paso recursivo no tiene que ser n-1; aquí es n-2.'
  },
  {
    type: 'code', concept: 'Escribir una función recursiva',
    code: '// (sin código previo)',
    question: 'Escribe en C una función recursiva factorial(int n): si n == 0 devuelve 1; si no, n * factorial(n - 1).',
    accept: [], answer:
`int factorial(int n) {
    if (n == 0) {
        return 1;
    }
    return n * factorial(n - 1);
}`,
    selfCheck: true,
    hints: ['Primero el caso base (n == 0).', 'Luego el caso recursivo: n * factorial(n-1).'],
    good: 'Escribiste caso base + caso recursivo, las dos partes esenciales.',
    confuse: 'No olvides el caso base, o será recursión infinita.',
    steps: ['Caso base: if (n == 0) { return 1; }', 'Caso recursivo: return n * factorial(n-1);'],
    remember: 'Toda función recursiva: 1) caso base que detiene, 2) caso recursivo que reduce el problema.'
  },
  {
    type: 'output', concept: 'Mini reto de juego (daño por niveles, recursivo)',
    code:
`#include <stdio.h>

int dano(int nivel) {
    if (nivel == 0) {
        return 0;
    }
    return nivel * 10 + dano(nivel - 1);
}

int main() {
    printf("%d", dano(3));
    return 0;
}`,
    question: '¿Cuánto daño acumula?',
    accept: ['60'], answer: '60',
    hints: ['Cada nivel suma nivel·10 y llama al anterior.', '30 + 20 + 10.'],
    good: 'Usaste recursión para acumular daño por niveles.',
    confuse: 'dano(3) = 30 + 20 + 10 + 0 = 60.',
    steps: ['dano(3)=30+dano(2).', 'dano(2)=20+dano(1).', 'dano(1)=10+dano(0)=10.', '30+20+10 = 60.'],
    remember: 'La recursión también sirve para acumular totales nivel por nivel.'
  },
];
