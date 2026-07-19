/* =========================================================================
   LA MAZMORRA DEL CÓDIGO · JavaScript · NIVEL 16 — Objetos
   En JS un objeto se crea directamente con { } (pares nombre: valor), sin
   definir una clase ni usar new. Puede tener datos Y funciones (métodos).
   Reemplaza a los struct de C y a las clases de Java para casos simples.
   ========================================================================= */
CONTENT.js[16] = [
  {
    type: 'output', concept: 'Objeto con propiedades',
    code:
`let p = { x: 3, y: 4 };
console.log(p.x);`,
    question: '¿Qué imprime?',
    accept: ['3'], answer: '3',
    compare: { note: 'Exclusivo de JS: el objeto se crea al instante con { } (pares nombre: valor), sin declarar una clase ni usar new. En C sería un struct; en Java, una clase con new.',
      langs: [{ id: 'c', code: `struct P { int x, y; }; ...   // C` }, { id: 'java', code: `class P {...} new P();   // Java` }] },
    explica: 'Un objeto en JS agrupa datos con nombre. Se crea directo con llaves: { x: 3, y: 4 }. Para leer un dato usas el punto: p.x da 3.',
    hints: ['p.x.'], good: 'Creaste un objeto con { }.', confuse: 'p.x = 3.', steps: ['{x:3,y:4}; p.x = 3.'],
    remember: 'En JS un objeto se crea con { nombre: valor } y se lee con objeto.propiedad.'
  },
  {
    type: 'output', concept: 'Otra propiedad',
    code:
`let p = { x: 3, y: 4 };
console.log(p.y);`,
    question: '¿Qué imprime?',
    accept: ['4'], answer: '4',
    compare: { note: 'Acceso con punto, como en structs de C u objetos de Java.', langs: [{ id: 'c', code: `// C: p.y` }, { id: 'java', code: `// Java: p.y` }] },
    hints: ['p.y.'], good: 'Accediste a una propiedad.', confuse: 'p.y = 4.', steps: ['p.y = 4.'],
    remember: 'Se accede con objeto.propiedad.'
  },
  {
    type: 'output', concept: 'Operar con propiedades',
    code:
`let p = { x: 3, y: 4 };
console.log(p.x + p.y);`,
    question: '¿Qué imprime?',
    accept: ['7'], answer: '7',
    compare: { note: 'Igual que con campos de un struct/clase.', langs: [{ id: 'c', code: `// C: 7` }, { id: 'java', code: `// Java: 7` }] },
    hints: ['3 + 4.'], good: 'Usaste varias propiedades.', confuse: '3+4 = 7.', steps: ['p.x+p.y = 7.'],
    remember: 'Las propiedades se usan como variables normales.'
  },
  {
    type: 'mc', concept: '¿Qué es un objeto en JS?',
    code:
`let jugador = { vida: 100, nivel: 5 };`,
    question: '¿Qué es este objeto?',
    options: ['Un grupo de datos con nombre (vida y nivel) creado al instante con { }.', 'Una función.', 'Un arreglo de 2.', 'Un número.'],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'En JS no necesitas definir una clase antes: el objeto se crea directo con { }.' },
    hints: ['Agrupa vida y nivel.'], good: 'Entendiste el objeto literal.', confuse: 'Datos con nombre.', steps: ['{ vida: 100, nivel: 5 }.'],
    remember: 'Un objeto JS agrupa datos con nombre, creado con { }.'
  },
  {
    type: 'output', concept: 'Crear y leer propiedades',
    code:
`let jugador = { vida: 100, nivel: 5 };
console.log(jugador.vida);`,
    question: '¿Qué imprime?',
    accept: ['100'], answer: '100',
    compare: { note: 'Como un struct/clase con campos.', langs: [{ id: 'c', code: `// C: 100` }, { id: 'java', code: `// Java: 100` }] },
    hints: ['jugador.vida.'], good: 'Leíste una propiedad.', confuse: '100.', steps: ['vida = 100.'],
    remember: 'Cada objeto guarda sus propias propiedades.'
  },
  {
    type: 'output', concept: 'Modificar una propiedad',
    code:
`let jugador = { vida: 100 };
jugador.vida -= 30;
console.log(jugador.vida);`,
    question: '¿Qué imprime?',
    accept: ['70'], answer: '70',
    compare: { note: 'Igual que con un campo de struct/clase.', langs: [{ id: 'c', code: `// C: 70` }, { id: 'java', code: `// Java: 70` }] },
    hints: ['100 - 30.'], good: 'Modificaste una propiedad.', confuse: '70.', steps: ['100 - 30 = 70.'],
    remember: 'Las propiedades se modifican como variables: objeto.prop -= 30.'
  },
  {
    type: 'output', concept: 'Objeto con un método (función)',
    code:
`let calc = {
    doble: function(n) {
        return n * 2;
    }
};
console.log(calc.doble(4));`,
    question: '¿Qué imprime?',
    accept: ['8'], answer: '8',
    compare: { note: 'Como en Java, un objeto puede tener funciones (métodos). En C un struct NO tiene métodos, solo datos.' },
    explica: 'Un objeto puede guardar también funciones, llamadas métodos. Aquí calc tiene un método doble; calc.doble(4) lo ejecuta y da 8.',
    hints: ['calc.doble(4).'], good: 'Un objeto puede tener métodos.', confuse: 'doble(4) = 8.', steps: ['calc.doble(4) = 8.'],
    remember: 'Un objeto JS puede tener datos Y funciones (métodos).'
  },
  {
    type: 'mc', concept: 'Objeto JS vs struct (C) vs clase (Java)',
    code:
`// C: struct (solo datos).  Java: class (con new).  JS: { } directo.`,
    question: '¿Qué tiene de especial el objeto de JS?',
    options: ['Se crea al instante con { }, sin definir una clase antes ni usar new; y puede tener datos y métodos.', 'Solo guarda números.', 'Es igual a un arreglo.', 'No puede tener funciones.'],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'En C defines un struct; en Java una clase y creas con new; en JS basta { }.' },
    hints: ['¿Necesitas definir una clase en JS?'], good: 'Entendiste lo directo de los objetos JS.', confuse: 'Se crea con { } al vuelo.', steps: ['JS: { } directo.'],
    remember: 'En JS los objetos se crean al vuelo con { }, sin clase ni new.'
  },
  {
    type: 'output', concept: 'Dos objetos independientes',
    code:
`let a = { x: 1 };
let b = { x: 2 };
console.log(a.x);`,
    question: '¿Qué imprime?',
    accept: ['1'], answer: '1',
    compare: { note: 'Cada { } crea un objeto distinto.' },
    hints: ['a y b son objetos distintos.'], good: 'Cada objeto es independiente.', confuse: 'a.x = 1.', steps: ['a.x = 1.'],
    remember: 'Cada { } crea un objeto independiente.'
  },
  {
    type: 'output', concept: 'Agregar una propiedad nueva',
    code:
`let p = {};
p.x = 5;
console.log(p.x);`,
    question: '¿Qué imprime?',
    accept: ['5'], answer: '5',
    compare: { note: 'Exclusivo de JS: puedes empezar con un objeto vacío {} y agregarle propiedades cuando quieras. En C/Java los campos se definen de antemano en el struct/clase.' },
    explica: 'En JS un objeto puede empezar vacío {} y luego le agregas propiedades sobre la marcha: p.x = 5 crea la propiedad x. En C o Java tendrías que declararla antes en el struct/clase.',
    hints: ['Se agrega p.x = 5.'], good: 'Agregaste una propiedad al vuelo.', confuse: 'p.x = 5.', steps: ['{} luego p.x = 5.'],
    remember: 'En JS puedes agregar propiedades a un objeto en cualquier momento.'
  },
  {
    type: 'output', concept: 'Método que usa this',
    code:
`let jugador = {
    vida: 100,
    dano: function(d) {
        this.vida -= d;
    }
};
jugador.dano(30);
console.log(jugador.vida);`,
    question: '¿Qué imprime?',
    accept: ['70'], answer: '70',
    compare: { note: 'this se refiere al propio objeto (como en Java). El método modifica su propia propiedad.' },
    explica: 'Dentro de un método, this significa "este mismo objeto". Así this.vida es la vida del jugador. dano(30) le resta 30 → 70.',
    hints: ['this.vida es la vida del objeto.'], good: 'Usaste this para modificar el objeto.', confuse: '100 - 30 = 70.', steps: ['this.vida -= 30 → 70.'],
    remember: 'Dentro de un método, this es el propio objeto.'
  },
  {
    type: 'output', concept: 'Arreglo de objetos',
    code:
`let ps = [{ x: 1 }, { x: 2 }];
console.log(ps[0].x + ps[1].x);`,
    question: '¿Qué imprime?',
    accept: ['3'], answer: '3',
    compare: { note: 'Como en Java: un arreglo puede guardar objetos.' },
    hints: ['ps[0].x + ps[1].x.'], good: 'Combinaste arreglos y objetos.', confuse: '1 + 2 = 3.', steps: ['ps[0].x=1, ps[1].x=2.'],
    remember: 'Puedes tener arreglos de objetos: ps[i].propiedad.'
  },
  {
    type: 'output', concept: 'Dos variables, un mismo objeto',
    code:
`let a = { x: 1 };
let b = a;
b.x = 9;
console.log(a.x);`,
    question: '¿Qué imprime?',
    accept: ['9'], answer: '9',
    compare: { note: 'Los objetos se comparten por referencia: b = a NO copia, ambos apuntan al mismo objeto.' },
    explica: 'b = a no crea un objeto nuevo: a y b son el MISMO objeto. Por eso cambiar b.x también cambia a.x.',
    hints: ['b = a, ¿copia o comparte?'], good: 'Captaste el alias de objetos.', confuse: 'a y b son el mismo objeto.', steps: ['b.x = 9 → a.x = 9.'],
    remember: 'Los objetos se comparten por referencia (b = a no copia).'
  },
  {
    type: 'fill', concept: 'Completar el acceso a la propiedad',
    code:
`let p = { x: 0 };
p___x = 5;   // asignar 5 a la propiedad x`,
    question: 'Escribe el símbolo que va en el espacio.',
    accept: ['.'], answer: '.',
    compare: { note: 'Se accede con punto: p.x (como en structs/clases).', langs: [{ id: 'c', code: `p.x = 5;   // C` }, { id: 'java', code: `p.x = 5;   // Java` }] },
    hints: ['¿Cómo se accede a una propiedad?'], good: 'Usaste el punto.', confuse: 'p.x = 5.', steps: ['p.x = 5.'],
    remember: 'Se accede a una propiedad con objeto.propiedad (punto).'
  },
  {
    type: 'mc', concept: 'Propiedad que no existe (undefined)',
    code:
`let p = { x: 1 };
console.log(p.y);   // y no existe`,
    question: '¿Qué imprime?',
    options: ['undefined: el objeto no tiene la propiedad y, así que vale undefined.', 'Da error.', '0', 'null'],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Exclusivo de JS: pedir una propiedad que no existe da undefined (no error). En C/Java ni compilaría usar un campo inexistente.' },
    explica: 'Si pides una propiedad que el objeto no tiene, JS no se queja: simplemente devuelve undefined ("aquí no hay nada").',
    hints: ['¿p tiene la propiedad y?'], good: 'Propiedad inexistente → undefined.', confuse: 'p.y no existe → undefined.', steps: ['p.y = undefined.'],
    remember: 'Una propiedad inexistente en JS devuelve undefined.'
  },
  {
    type: 'output', concept: 'Método que devuelve según una propiedad',
    code:
`let jugador = {
    vida: 0,
    estado: function() {
        if (this.vida <= 0) return "muerto";
        return "vivo";
    }
};
console.log(jugador.estado());`,
    question: '¿Qué imprime?',
    accept: ['muerto'], answer: 'muerto',
    compare: { note: 'El método decide en base a una propiedad del objeto.' },
    hints: ['¿this.vida <= 0?'], good: 'El método usó una propiedad para decidir.', confuse: 'vida=0 → "muerto".', steps: ['vida<=0 → "muerto".'],
    remember: 'Un método puede devolver algo según el estado del objeto.'
  },
  {
    type: 'output', concept: 'Método que sube una propiedad',
    code:
`let jugador = {
    nivel: 1,
    subir: function() {
        this.nivel++;
    }
};
jugador.subir();
jugador.subir();
console.log(jugador.nivel);`,
    question: '¿Qué imprime?',
    accept: ['3'], answer: '3',
    compare: { note: 'El método modifica la propiedad del propio objeto en cada llamada.' },
    hints: ['subir() suma 1 a nivel.'], good: 'El método cambió el objeto dos veces.', confuse: 'nivel: 1 → 2 → 3.', steps: ['subir() ×2 → 3.'],
    remember: 'Un método puede modificar las propiedades de su objeto.'
  },
  {
    type: 'output', concept: 'Acceso con corchetes',
    code:
`let p = { x: 5 };
console.log(p["x"]);`,
    question: '¿Qué imprime?',
    accept: ['5'], answer: '5',
    compare: { note: 'Exclusivo de JS: además del punto (p.x), puedes acceder con corchetes y el nombre como texto: p["x"]. Útil cuando el nombre está en una variable.' },
    explica: 'En JS hay dos formas de leer una propiedad: con punto (p.x) o con corchetes y el nombre como texto (p["x"]). Las dos dan lo mismo: 5.',
    hints: ['p["x"] es como p.x.'], good: 'Conociste el acceso con corchetes.', confuse: 'p["x"] = 5.', steps: ['p["x"] = 5.'],
    remember: 'En JS: p.x o p["x"] acceden a la misma propiedad.'
  },
  {
    type: 'code', concept: 'Definir un objeto',
    code: '// (sin código previo)',
    question: 'Crea en JavaScript un objeto "jugador" con propiedades vida (100) y nivel (1).',
    accept: [], answer:
`let jugador = { vida: 100, nivel: 1 };`,
    selfCheck: true,
    compare: { note: 'En JS basta { }. En C sería un struct; en Java una clase con new.', langs: [{ id: 'c', code: `struct Jugador { int vida, nivel; };   // C` }, { id: 'java', code: `new Jugador(100, 1);   // Java` }] },
    hints: ['Usa { } con nombre: valor.'], good: 'Creaste un objeto literal.', confuse: '{ vida: 100, nivel: 1 }.', steps: ['let jugador = { vida: 100, nivel: 1 };'],
    remember: 'Un objeto JS: { propiedad: valor, ... }.'
  },
  {
    type: 'output', concept: 'Mini reto de juego (héroe vs enemigo)',
    code:
`let heroe = { vida: 100, ataque: 25 };
let enemigo = { vida: 80, ataque: 20 };
enemigo.vida -= heroe.ataque;
console.log(enemigo.vida);`,
    question: '¿Con cuánta vida queda el enemigo?',
    accept: ['55'], answer: '55',
    compare: { note: 'Modelaste personajes como objetos { }. En C serían structs; en Java, objetos de una clase.', langs: [{ id: 'c', code: `struct Heroe {...};   // C` }, { id: 'java', code: `new Heroe(...);   // Java` }] },
    hints: ['80 - 25.'], good: 'Modelaste personajes con objetos.', confuse: 'enemigo.vida = 80 - 25 = 55.', steps: ['80 - 25 = 55.'],
    remember: 'Los objetos { } modelan personajes (vida, ataque) y su comportamiento.'
  },
];
