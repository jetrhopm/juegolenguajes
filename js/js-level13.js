/* =========================================================================
   LA MAZMORRA DEL CÓDIGO · JavaScript · NIVEL 13 — Cadenas (texto)
   Diferencias propias de JS: .length es una PROPIEDAD (sin paréntesis, a
   diferencia de Java .length()), se accede con corchetes "Hola"[0], se
   comparan con === (no con .equals como Java ni strcmp como C), y hay
   plantillas `texto ${variable}`.
   ========================================================================= */
CONTENT.js[13] = [
  {
    type: 'output', concept: 'Declarar e imprimir texto',
    code:
`let s = "Sol";
console.log(s);`,
    question: '¿Qué imprime?',
    accept: ['sol'], answer: 'Sol',
    compare: { note: 'En JS el texto es de tipo string (con let). En C es char[], en Java un objeto String.',
      langs: [{ id: 'c', code: `char s[] = "Sol";   // C` }, { id: 'java', code: `String s = "Sol";   // Java` }] },
    hints: ['Imprime el texto.'], good: 'Texto guardado y mostrado.', confuse: '"Sol".', steps: ['print s → "Sol".'],
    remember: 'En JS el texto se guarda con let y se imprime con console.log.'
  },
  {
    type: 'output', concept: 'Longitud con .length (¡sin paréntesis!)',
    code:
`let s = "Hola";
console.log(s.length);`,
    question: '¿Qué imprime?',
    accept: ['4'], answer: '4',
    compare: { note: 'Diferencia clave: en JS .length es una PROPIEDAD (sin paréntesis). En Java es un MÉTODO: .length(). En C, la función strlen().',
      langs: [{ id: 'c', code: `strlen(s)   // C` }, { id: 'java', code: `s.length()   // Java (con paréntesis)` }] },
    explica: 'En JS, para saber cuántas letras tiene un texto se usa s.length SIN paréntesis (es un dato del texto, no una función). "Hola" tiene 4 letras → 4. Ojo: en Java sí lleva paréntesis (s.length()).',
    hints: ['"Hola" tiene 4 letras.'], good: 'Usaste .length sin paréntesis.', confuse: 'En JS es .length (sin paréntesis).', steps: ['s.length = 4.'],
    remember: 'En JS: s.length (propiedad, sin paréntesis). En Java: s.length().'
  },
  {
    type: 'output', concept: 'Carácter por posición con corchetes',
    code:
`let s = "Hola";
console.log(s[0]);`,
    question: '¿Qué imprime?',
    accept: ['h'], answer: 'H',
    compare: { note: 'Exclusivo de JS: puedes acceder a una letra con corchetes, como en un arreglo: s[0]. En Java se usa s.charAt(0); en C, s[0].',
      langs: [{ id: 'c', code: `s[0]   // C` }, { id: 'java', code: `s.charAt(0)   // Java` }] },
    explica: 'Cada letra tiene una posición que empieza en 0. En "Hola": posición 0 = H, 1 = o, 2 = l, 3 = a. En JS pides la letra con corchetes: s[0] da la H.',
    hints: ['s[0] = primera letra.'], good: 'Accediste con corchetes.', confuse: 's[0] = H.', steps: ['s[0] = H.'],
    remember: 'En JS, s[i] da la letra de la posición i (las posiciones empiezan en 0).'
  },
  {
    type: 'output', concept: 'Segundo carácter',
    code:
`let s = "Hola";
console.log(s[1]);`,
    question: '¿Qué imprime?',
    accept: ['o'], answer: 'o',
    compare: { note: 'El índice empieza en 0.', langs: [{ id: 'c', code: `s[1]   // C: o` }, { id: 'java', code: `s.charAt(1)   // Java: o` }] },
    explica: 'Como las posiciones empiezan en 0, la posición 1 es la segunda letra. En "Hola": 0=H, 1=o. s[1] da la o.',
    hints: ['s[1] = segunda letra.'], good: 'Índices desde 0.', confuse: 'o.', steps: ['s[1] = o.'],
    remember: 'El índice 1 es el segundo carácter.'
  },
  {
    type: 'output', concept: 'Concatenar con +',
    code:
`let a = "Hola";
let b = "Mundo";
console.log(a + " " + b);`,
    question: '¿Qué imprime?',
    accept: ['hola mundo'], answer: 'Hola Mundo',
    compare: { note: 'Como en Java, JS une textos con +. En C se usa strcat().', langs: [{ id: 'c', code: `strcat(...)   // C` }, { id: 'java', code: `a + " " + b   // Java: igual` }] },
    hints: ['+ une las cadenas.'], good: 'Concatenaste con +.', confuse: '"Hola Mundo".', steps: ['"Hola"+" "+"Mundo".'],
    remember: 'JS y Java unen texto con +; C usa strcat().'
  },
  {
    type: 'output', concept: 'Longitud de otra cadena',
    code:
`let s = "abc";
console.log(s.length);`,
    question: '¿Qué imprime?',
    accept: ['3'], answer: '3',
    compare: { note: 'En JS .length va sin paréntesis.', langs: [{ id: 'c', code: `strlen("abc")   // C: 3` }, { id: 'java', code: `"abc".length()   // Java: 3` }] },
    hints: ['3 letras.'], good: 'Mediste otra cadena.', confuse: '3.', steps: ['length = 3.'],
    remember: 's.length cuenta los caracteres (sin paréntesis en JS).'
  },
  {
    type: 'output', concept: 'Comparar texto con ===',
    code:
`let a = "abc", b = "abc";
console.log(a === b);`,
    question: '¿Qué imprime? (true / false)',
    accept: ['true'], answer: 'true',
    compare: { note: 'Diferencia clave: en JS las cadenas se comparan directamente con === (devuelve true/false). En Java se usa a.equals(b); en C, strcmp.',
      langs: [{ id: 'c', code: `strcmp(a, b) == 0   // C` }, { id: 'java', code: `a.equals(b)   // Java` }] },
    explica: 'En JS, para saber si dos textos son iguales basta con ===, que compara su contenido y da true o false. Ojo: en Java NO funciona con ==, hay que usar .equals().',
    hints: ['¿"abc" === "abc"?'], good: 'Comparaste texto con ===.', confuse: 'JS: ===. Java: .equals(). C: strcmp.', steps: ['"abc" === "abc" → true.'],
    remember: 'En JS compara texto con ===; en Java con .equals(); en C con strcmp.'
  },
  {
    type: 'mc', concept: '¿Cómo comparar dos textos en JS?',
    code:
`let a = "hola", b = "hola";`,
    question: '¿Cómo se compara su contenido en JavaScript?',
    options: ['a === b: en JS el === compara el contenido de los textos y da true/false.', 'a.equals(b) como en Java.', 'strcmp(a, b) como en C.', 'No se pueden comparar.'],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'En JS el === sirve directamente para textos; en Java se usa .equals(); en C, strcmp.',
      langs: [{ id: 'c', code: `strcmp(a, b)   // C` }, { id: 'java', code: `a.equals(b)   // Java` }] },
    explica: 'Cada lenguaje compara texto distinto: JS con ===, Java con .equals(), C con strcmp. En JS es lo más simple: a === b.',
    hints: ['¿Qué usa JS para comparar?'], good: 'Sabes comparar texto en JS.', confuse: 'JS: ===.', steps: ['a === b.'],
    remember: 'En JS, el === compara el contenido de los textos.'
  },
  {
    type: 'output', concept: 'Plantilla de texto `${ }` (exclusivo de JS)',
    code:
`let nombre = "Ana";
console.log(\`Hola \${nombre}\`);`,
    question: '¿Qué imprime?',
    accept: ['hola ana'], answer: 'Hola Ana',
    compare: { note: 'Exclusivo de JS: las plantillas (entre comillas invertidas ` `) permiten meter variables dentro del texto con ${...}. No existen en C ni en Java básico.' },
    explica: 'Las comillas invertidas ` ` permiten escribir texto con "huecos": ${nombre} se reemplaza por el valor de la variable. Como nombre = "Ana", el resultado es "Hola Ana".',
    hints: ['${nombre} se reemplaza por su valor.'], good: 'Usaste una plantilla de JS.', confuse: '${nombre} → "Ana".', steps: ['`Hola ${nombre}` → "Hola Ana".'],
    remember: 'En JS, `texto ${variable}` mete el valor de la variable dentro del texto.'
  },
  {
    type: 'output', concept: 'Mayúsculas con .toUpperCase()',
    code:
`let s = "hola";
console.log(s.toUpperCase());`,
    question: '¿Qué imprime?',
    accept: ['hola'], answer: 'HOLA',
    compare: { note: 'Como en Java, JS trae .toUpperCase(). En C lo harías letra por letra.', langs: [{ id: 'c', code: `// C: a mano (-32)` }, { id: 'java', code: `s.toUpperCase()   // Java: igual` }] },
    hints: ['Todo a mayúsculas.'], good: 'Método cómodo de texto.', confuse: '"hola" → "HOLA".', steps: ['toUpperCase() → "HOLA".'],
    remember: '.toUpperCase() convierte todo a mayúsculas.'
  },
  {
    type: 'output', concept: 'Contar una letra (recorrido)',
    code:
`let s = "banana";
let c = 0;
for (let i = 0; i < s.length; i++) {
    if (s[i] === "a") c++;
}
console.log(c);`,
    question: '¿Qué imprime?',
    accept: ['3'], answer: '3',
    compare: { note: 'Mismo recorrido; en JS con s.length y s[i].', langs: [{ id: 'c', code: `s[i]   // C` }, { id: 'java', code: `s.charAt(i)   // Java` }] },
    explica: 'Recorremos el texto letra por letra (de 0 a length) y contamos las "a". En "banana" hay 3.',
    hints: ['Cuenta las "a".'], good: 'Recorriste con length y [i].', confuse: '3 a.', steps: ['a en 1,3,5 → 3.'],
    remember: 'Recorrer texto en JS: for (i=0; i<s.length; i++) usando s[i].'
  },
  {
    type: 'output', concept: 'Último carácter',
    code:
`let s = "luz";
console.log(s[2]);`,
    question: '¿Qué imprime?',
    accept: ['z'], answer: 'z',
    compare: { note: 'Índice del último = length-1.', langs: [{ id: 'c', code: `s[2]   // C: z` }, { id: 'java', code: `s.charAt(2)   // Java: z` }] },
    explica: 'En "luz" las posiciones son l=0, u=1, z=2. s[2] da la z, la última (el último siempre está en length-1).',
    hints: ['Índices 0,1,2.'], good: 'Último carácter.', confuse: 's[2] = z.', steps: ['s[2] = z.'],
    remember: 'El último carácter está en s.length-1.'
  },
  {
    type: 'output', concept: 'Texto con un número (plantilla)',
    code:
`let edad = 25;
console.log("Edad: " + edad);`,
    question: '¿Qué imprime?',
    accept: ['edad: 25'], answer: 'Edad: 25',
    compare: { note: 'Como en Java: al unir texto con número, el número se convierte a texto.', langs: [{ id: 'c', code: `printf("Edad: %d", edad);   // C` }, { id: 'java', code: `"Edad: " + edad   // Java` }] },
    hints: ['El número se vuelve texto.'], good: 'Concatenaste número y texto.', confuse: '"Edad: 25".', steps: ['"Edad: " + 25.'],
    remember: 'Texto + número convierte el número a texto.'
  },
  {
    type: 'fill', concept: 'Completar: obtener la longitud',
    code:
`let s = "Hola";
let n = s.______;   // longitud (4), ¡sin paréntesis en JS!`,
    question: 'Escribe lo que falta (en JS la longitud va sin paréntesis).',
    accept: ['length', 'length()'], answer: 'length',
    compare: { note: 'En JS es .length (propiedad). En Java sería .length() (método).', langs: [{ id: 'c', code: `strlen(s)   // C` }, { id: 'java', code: `s.length()   // Java` }] },
    explica: 'En JavaScript la longitud es una propiedad: se escribe s.length, SIN paréntesis. (En Java sí lleva paréntesis.)',
    hints: ['Sin paréntesis en JS.'], good: 'Recordaste .length sin paréntesis.', confuse: 'En JS: s.length.', steps: ['s.length = 4.'],
    remember: 'La longitud en JS es s.length (sin paréntesis).'
  },
  {
    type: 'mc', concept: 'Bug: .length() con paréntesis (error en JS)',
    code:
`let s = "Hola";
console.log(s.length());   // <-- ¿?`,
    question: '¿Qué pasa en JavaScript?',
    options: [
      'Da error: en JS .length es una PROPIEDAD (sin paréntesis); s.length() intenta llamarla como función y falla. Debe ser s.length.',
      'Imprime 4.', 'Imprime undefined.', 'Funciona igual que s.length.'
    ],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Error típico de quien viene de Java: allá SÍ es s.length(). En JS es s.length (sin paréntesis).', langs: [{ id: 'c', code: `// C: usa strlen` }, { id: 'java', code: `s.length()   // Java: correcto` }] },
    explica: 'En JS, .length es un dato (propiedad), no una función. Si le pones paréntesis (s.length()), JS intenta "llamarlo" y da error porque no es una función.',
    hints: ['¿.length lleva paréntesis en JS?'], good: 'Detectaste el error de paréntesis.', confuse: 'En JS: s.length (sin paréntesis).', steps: ['s.length() → error.', 'Correcto: s.length.'],
    remember: 'En JS .length NO lleva paréntesis (en Java sí).'
  },
  {
    type: 'output', concept: 'Contar vocales',
    code:
`let s = "cielo";
let v = 0;
for (let i = 0; i < s.length; i++) {
    let c = s[i];
    if (c==="a"||c==="e"||c==="i"||c==="o"||c==="u") v++;
}
console.log(v);`,
    question: '¿Qué imprime?',
    accept: ['3'], answer: '3',
    compare: { note: 'Mismo algoritmo; en JS con s[i] y ===.', langs: [{ id: 'c', code: `// C: s[i]` }, { id: 'java', code: `// Java: s.charAt(i)` }] },
    hints: ['Vocales de "cielo".'], good: 'Filtraste vocales.', confuse: 'i, e, o → 3.', steps: ['3 vocales.'],
    remember: 'Con || se comprueban varias vocales en una condición.'
  },
  {
    type: 'output', concept: 'Buscar posición con .indexOf()',
    code:
`let s = "hola";
console.log(s.indexOf("l"));`,
    question: '¿Qué imprime?',
    accept: ['2'], answer: '2',
    compare: { note: 'Como en Java, JS trae .indexOf() (devuelve la posición o -1).', langs: [{ id: 'c', code: `// C: con un bucle` }, { id: 'java', code: `s.indexOf("l")   // Java: igual` }] },
    explica: 'indexOf() dice en qué posición aparece algo (contando desde 0). En "hola": h=0, o=1, l=2. La "l" está en la posición 2.',
    hints: ['¿Dónde está la "l"?'], good: 'Usaste indexOf().', confuse: 'h=0,o=1,l=2 → 2.', steps: ['indexOf("l") = 2.'],
    remember: '.indexOf() encuentra la posición (o -1 si no está).'
  },
  {
    type: 'output', concept: 'Subcadena con .substring()',
    code:
`let s = "programacion";
console.log(s.substring(0, 4));`,
    question: '¿Qué imprime?',
    accept: ['prog'], answer: 'prog',
    compare: { note: 'Como en Java, JS trae .substring(inicio, fin) (fin no incluido).', langs: [{ id: 'c', code: `// C: copiar a mano` }, { id: 'java', code: `s.substring(0,4)   // Java: igual` }] },
    explica: 'substring(0, 4) toma las posiciones 0, 1, 2 y 3 (sin incluir la 4). En "programacion" eso es "prog".',
    hints: ['Posiciones 0 a 3.'], good: 'Extrajiste una subcadena.', confuse: 'p,r,o,g → "prog".', steps: ['substring(0,4) = "prog".'],
    remember: 'substring(a, b) toma de a hasta b-1.'
  },
  {
    type: 'code', concept: 'Método que devuelve la longitud',
    code: '// (sin código previo)',
    question: 'Escribe en JavaScript una función largo(s) que devuelva la longitud del texto s.',
    accept: [], answer:
`function largo(s) {
    return s.length;
}`,
    selfCheck: true,
    compare: { note: 'En JS s.length (sin paréntesis); en Java s.length(); en C strlen(s).', langs: [{ id: 'c', code: `return strlen(s);   // C` }, { id: 'java', code: `return s.length();   // Java` }] },
    hints: ['Devuelve s.length (sin paréntesis).'], good: 'Usaste la propiedad length.', confuse: 'return s.length;', steps: ['return s.length;'],
    remember: 'En JS la longitud es s.length (sin paréntesis).'
  },
  {
    type: 'output', concept: 'Mini reto de juego (puntos por nombre)',
    code:
`let nombre = "Link";
let score = nombre.length * 10;
console.log(score);`,
    question: '¿Cuántos puntos da el nombre?',
    accept: ['40'], answer: '40',
    compare: { note: 'Como en Java/C, pero con nombre.length (sin paréntesis).', langs: [{ id: 'c', code: `strlen(nombre)*10   // C` }, { id: 'java', code: `nombre.length()*10   // Java` }] },
    hints: ['4 letras × 10.'], good: 'Usaste .length para puntuar.', confuse: '"Link" = 4 → 40.', steps: ['4 × 10 = 40.'],
    remember: 'nombre.length da el número de caracteres (sin paréntesis en JS).'
  },
];
