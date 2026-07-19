/* =========================================================================
   LA MAZMORRA DEL CÓDIGO · PHP · NIVEL 11 — Recursividad
   Funciones con function, $, == y echo. Las simulaciones paso a paso las
   añade js/sims-recursion-php.js.
   ========================================================================= */
CONTENT.php[11] = [
  {
    type: 'mc', concept: '¿Qué es una función recursiva?',
    code:
`function f($n) {
  if ($n == 0) {
    return 0;
  }
  return $n + f($n - 1);   // se llama a sí misma
}`,
    question: '¿Qué define a una función recursiva?',
    options: ['Una función que se llama a sí misma.', 'Una función con muchos parámetros.', 'Una función que usa un for.', 'Una función sin return.'],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'El concepto es idéntico; en PHP la función lleva function y $ en los parámetros.',
      langs: [{ id: 'c', code: `int f(int n){ ... }   // C` }, { id: 'python', code: `def f(n): ...   # Python` }] },
    hints: ['f se llama a f.'], good: 'Identificaste la recursión.', confuse: 'Se invoca a sí misma.', steps: ['f usa f($n-1).'],
    remember: 'Una función recursiva se llama a sí misma con un problema más pequeño.'
  },
  {
    type: 'mc', concept: 'El caso base',
    code:
`function fact($n) {
  if ($n == 0) {     // <- ¿qué es?
    return 1;
  }
  return $n * fact($n - 1);
}`,
    question: '¿Para qué sirve "if ($n == 0) return 1"?',
    options: ['Es el caso base: detiene la recursión.', 'Es decorativa.', 'Imprime el resultado.', 'La vuelve un for.'],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Igual que en todos.', langs: [{ id: 'c', code: `if (n == 0) return 1;   // C` }, { id: 'python', code: `# Python: igual` }] },
    hints: ['¿Qué detiene las llamadas?'], good: 'Reconociste el caso base.', confuse: 'Sin él, recursión infinita.', steps: ['$n==0 → para.'],
    remember: 'El caso base detiene la recursión.'
  },
  {
    type: 'output', concept: 'Devolver el caso base',
    code:
`function fact($n) {
  if ($n == 0) {
    return 1;
  }
  return $n * fact($n - 1);
}
echo fact(0);`,
    question: '¿Qué imprime?',
    accept: ['1'], answer: '1',
    compare: { note: 'Igual que en todos.', langs: [{ id: 'c', code: `// C: 1` }, { id: 'js', code: `// JS: 1` }] },
    hints: ['Caso base.'], good: 'El caso base devuelve directo.', confuse: 'fact(0)=1.', steps: ['$n==0 → return 1.'],
    remember: 'Al llegar al caso base, devuelve sin volver a llamarse.'
  },
  {
    type: 'output', concept: 'Cuenta regresiva',
    code:
`function cuenta($n) {
  if ($n == 0) {
    return;
  }
  echo $n;
  cuenta($n - 1);
}
cuenta(3);`,
    question: '¿Qué imprime, en orden?',
    accept: ['321'], answer: '321',
    compare: { note: 'Igual que en todos.', langs: [{ id: 'c', code: `// C: 321` }, { id: 'js', code: `// JS: 321` }] },
    hints: ['Imprime y baja.'], good: 'Imprime al bajar.', confuse: '3,2,1.', steps: ['3,2,1 y para.'],
    remember: 'Imprimir antes de la llamada → orden descendente.'
  },
  {
    type: 'output', concept: 'Recursión con un paso',
    code:
`function fact($n) {
  if ($n == 0) {
    return 1;
  }
  return $n * fact($n - 1);
}
echo fact(1);`,
    question: '¿Qué imprime?',
    accept: ['1'], answer: '1',
    compare: { note: 'Igual que en todos.', langs: [{ id: 'c', code: `// C: 1` }, { id: 'js', code: `// JS: 1` }] },
    hints: ['1·fact(0).'], good: 'Un paso de recursión.', confuse: '1·1=1.', steps: ['1·fact(0)=1.'],
    remember: 'Cada llamada espera el resultado de la siguiente.'
  },
  {
    type: 'output', concept: 'Factorial de 3',
    code:
`function fact($n) {
  if ($n == 0) {
    return 1;
  }
  return $n * fact($n - 1);
}
echo fact(3);`,
    question: '¿Qué imprime?',
    accept: ['6'], answer: '6',
    compare: { note: 'Igual que en todos.', langs: [{ id: 'c', code: `// C: 6` }, { id: 'python', code: `# Python: 6` }] },
    hints: ['3·2·1.'], good: 'Cadena recursiva completa.', confuse: '6.', steps: ['3·2·1 = 6.'],
    remember: 'Baja al caso base y regresa multiplicando.'
  },
  {
    type: 'output', concept: 'Suma recursiva',
    code:
`function suma($n) {
  if ($n == 0) {
    return 0;
  }
  return $n + suma($n - 1);
}
echo suma(4);`,
    question: '¿Qué imprime?',
    accept: ['10'], answer: '10',
    compare: { note: 'Igual que en todos.', langs: [{ id: 'c', code: `// C: 10` }, { id: 'js', code: `// JS: 10` }] },
    hints: ['4+3+2+1.'], good: 'Acumulación recursiva.', confuse: '10.', steps: ['4+3+2+1 = 10.'],
    remember: '$n + suma($n-1) resuelve la suma 1..n.'
  },
  {
    type: 'output', concept: 'Potencia recursiva',
    code:
`function pot($base, $exp) {
  if ($exp == 0) {
    return 1;
  }
  return $base * pot($base, $exp - 1);
}
echo pot(2, 3);`,
    question: '¿Qué imprime?',
    accept: ['8'], answer: '8',
    compare: { note: 'Igual que en todos.', langs: [{ id: 'c', code: `// C: 8` }, { id: 'js', code: `// JS: 8` }] },
    hints: ['2·2·2.'], good: 'Potencia recursiva.', confuse: '8.', steps: ['2·2·2 = 8.'],
    remember: 'base^exp = base · base^(exp-1).'
  },
  {
    type: 'output', concept: 'Factorial de 4',
    code:
`function fact($n) {
  if ($n == 0) {
    return 1;
  }
  return $n * fact($n - 1);
}
echo fact(4);`,
    question: '¿Qué imprime?',
    accept: ['24'], answer: '24',
    compare: { note: 'Igual que en todos.', langs: [{ id: 'c', code: `// C: 24` }, { id: 'js', code: `// JS: 24` }] },
    hints: ['4·3·2·1.'], good: 'Factorial mayor.', confuse: '24.', steps: ['4·6 = 24.'],
    remember: '4! = 24.'
  },
  {
    type: 'mc', concept: 'Identificar el caso base',
    code:
`function suma($n) {
  if ($n == 0) {
    return 0;
  }
  return $n + suma($n - 1);
}`,
    question: '¿Cuál es el caso base?',
    options: ['El if que devuelve 0 sin volver a llamar a suma.', 'La línea return $n + suma($n - 1).', 'Ninguna.', 'Ambas.'],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Igual que en todos.', langs: [{ id: 'c', code: `// C: el if con return 0` }, { id: 'python', code: `# Python: igual` }] },
    hints: ['El que no se llama a sí mismo.'], good: 'Distinguiste base de recursivo.', confuse: 'El if con return 0.', steps: ['if return 0 → base.'],
    remember: 'Caso base = devuelve sin recursión.'
  },
  {
    type: 'output', concept: 'Imprimir al regresar (ascendente)',
    code:
`function sube($n) {
  if ($n == 0) {
    return;
  }
  sube($n - 1);
  echo $n;
}
sube(3);`,
    question: '¿Qué imprime, en orden?',
    accept: ['123'], answer: '123',
    compare: { note: 'Igual que en todos.', langs: [{ id: 'c', code: `// C: 123` }, { id: 'js', code: `// JS: 123` }] },
    hints: ['Llama antes de imprimir.'], good: 'Imprime al regresar.', confuse: 'Baja sin imprimir, sube imprimiendo: 123.', steps: ['1,2,3.'],
    remember: 'Imprimir después de la llamada → orden ascendente.'
  },
  {
    type: 'output', concept: 'Suma recursiva mayor',
    code:
`function suma($n) {
  if ($n == 0) {
    return 0;
  }
  return $n + suma($n - 1);
}
echo suma(5);`,
    question: '¿Qué imprime?',
    accept: ['15'], answer: '15',
    compare: { note: 'Igual que en todos.', langs: [{ id: 'c', code: `// C: 15` }, { id: 'js', code: `// JS: 15` }] },
    hints: ['5+4+3+2+1.'], good: 'Suma 1..5.', confuse: '15.', steps: ['5+10 = 15.'],
    remember: 'La recursión apila las sumas.'
  },
  {
    type: 'output', concept: 'Contar llamadas',
    code:
`function contar($n) {
  if ($n == 0) {
    return 0;
  }
  return 1 + contar($n - 1);
}
echo contar(5);`,
    question: '¿Qué imprime?',
    accept: ['5'], answer: '5',
    compare: { note: 'Igual que en todos.', langs: [{ id: 'c', code: `// C: 5` }, { id: 'js', code: `// JS: 5` }] },
    hints: ['Cada llamada suma 1.'], good: 'Cuenta la profundidad.', confuse: '5 llamadas.', steps: ['1+1+1+1+1 = 5.'],
    remember: 'Sumar 1 por llamada cuenta las repeticiones.'
  },
  {
    type: 'fill', concept: 'Completar el caso base',
    code:
`function fact($n) {
  if ($n ___ 0) {     // caso base
    return 1;
  }
  return $n * fact($n - 1);
}`,
    question: 'Escribe el operador (comparar con 0).',
    accept: ['==', '==='], answer: '==',
    compare: { note: 'Se compara con == (o el más estricto ===).', langs: [{ id: 'c', code: `if (n == 0) ...   // C` }, { id: 'js', code: `if (n === 0) ...   // JS` }] },
    hints: ['Comparar.'], good: 'Comparación correcta.', confuse: 'Es ==.', steps: ['if ($n == 0) {'],
    remember: 'El caso base se comprueba con == (o ===).'
  },
  {
    type: 'mc', concept: 'Bug: falta el caso base',
    code:
`function f($n) {
  return $n + f($n - 1);   // <-- bug
}`,
    question: '¿Cuál es el problema?',
    options: ['No hay caso base: f se llama sin parar hasta agotar la memoria (error de recursión).', 'Faltan paréntesis.', 'No se puede sumar en return.', '$n debe ser texto.'],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Sin caso base, la pila de llamadas crece sin fin: en C/JS es "stack overflow"; en Java, StackOverflowError; en PHP se agota la memoria/recursión.',
      langs: [{ id: 'c', code: `// C: stack overflow` }, { id: 'js', code: `// JS: Maximum call stack` }] },
    hints: ['¿Qué detiene las llamadas?'], good: 'Recursión infinita.', confuse: 'Falta if ($n == 0) return 0.', steps: ['Sin parada → desborda la pila.'],
    remember: 'Toda recursión necesita un caso base.'
  },
  {
    type: 'output', concept: 'Fibonacci',
    code:
`function fib($n) {
  if ($n < 2) {
    return $n;
  }
  return fib($n - 1) + fib($n - 2);
}
echo fib(5);`,
    question: '¿Qué imprime?',
    accept: ['5'], answer: '5',
    compare: { note: 'Igual que en todos.', langs: [{ id: 'c', code: `// C: 5` }, { id: 'js', code: `// JS: 5` }] },
    hints: ['0,1,1,2,3,5.'], good: 'Recursión en árbol.', confuse: 'fib(5)=5.', steps: ['fib(4)+fib(3)=3+2=5.'],
    remember: 'Fibonacci usa dos llamadas recursivas.'
  },
  {
    type: 'output', concept: 'Potencia mayor',
    code:
`function pot($base, $exp) {
  if ($exp == 0) {
    return 1;
  }
  return $base * pot($base, $exp - 1);
}
echo pot(3, 3);`,
    question: '¿Qué imprime?',
    accept: ['27'], answer: '27',
    compare: { note: 'Igual que en todos.', langs: [{ id: 'c', code: `// C: 27` }, { id: 'js', code: `// JS: 27` }] },
    hints: ['3·3·3.'], good: 'Potencia mayor.', confuse: '27.', steps: ['3·9 = 27.'],
    remember: '3³ = 27.'
  },
  {
    type: 'output', concept: 'Recursión con paso de 2',
    code:
`function misterio($n) {
  if ($n == 0) {
    return 0;
  }
  return $n + misterio($n - 2);
}
echo misterio(6);`,
    question: '¿Qué imprime?',
    accept: ['12'], answer: '12',
    compare: { note: 'Igual que en todos.', langs: [{ id: 'c', code: `// C: 12` }, { id: 'js', code: `// JS: 12` }] },
    hints: ['6,4,2,0.'], good: 'Paso de 2.', confuse: '6+4+2 = 12.', steps: ['6+4+2+0 = 12.'],
    remember: 'El paso recursivo puede ser $n-2.'
  },
  {
    type: 'code', concept: 'Escribir una función recursiva',
    code: '// (sin código previo)',
    question: 'Escribe en PHP una función recursiva factorial($n): si $n == 0 devuelve 1; si no, $n * factorial($n - 1).',
    accept: [], answer:
`function factorial($n) {
  if ($n == 0) {
    return 1;
  }
  return $n * factorial($n - 1);
}`,
    selfCheck: true,
    compare: { note: 'Con function, $ y ==.', langs: [{ id: 'c', code: `int factorial(int n){...}   // C` }, { id: 'python', code: `def factorial(n):   # Python` }] },
    hints: ['Caso base + caso recursivo.'], good: 'Las dos partes esenciales.', confuse: 'No olvides el caso base.', steps: ['if ($n == 0) return 1;', 'return $n * factorial($n - 1);'],
    remember: 'Recursión: caso base + caso recursivo.'
  },
  {
    type: 'output', concept: 'Mini reto de juego (daño por niveles)',
    code:
`function dano($nivel) {
  if ($nivel == 0) {
    return 0;
  }
  return $nivel * 10 + dano($nivel - 1);
}
echo dano(3);`,
    question: '¿Cuánto daño acumula?',
    accept: ['60'], answer: '60',
    compare: { note: 'Igual que en todos.', langs: [{ id: 'c', code: `// C: 60` }, { id: 'js', code: `// JS: 60` }] },
    hints: ['30+20+10.'], good: 'Acumulación recursiva por niveles.', confuse: '60.', steps: ['30+20+10 = 60.'],
    remember: 'La recursión acumula totales nivel por nivel.'
  },
];
