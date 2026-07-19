/* =========================================================================
   LA MAZMORRA DEL CÓDIGO · Java · NIVEL 16 — Clases y objetos
   Java usa CLASES en lugar de structs. Una clase agrupa datos (campos) Y
   comportamiento (métodos). Se crean objetos con "new". Los structs de C solo
   guardan datos, no tienen métodos ni constructores.
   ========================================================================= */
CONTENT.java[16] = [
  {
    type: 'output', concept: 'Clase con campos + new',
    code:
`class Punto {
    int x;
    int y;
}

public class Main {
    public static void main(String[] args) {
        Punto p = new Punto();
        p.x = 3;
        System.out.print(p.x);
    }
}`,
    question: '¿Qué imprime?',
    accept: ['3'], answer: '3',
    compare: { note: 'En Java se define una CLASE y se crea un objeto con new. En C usarías un struct (sin new).',
      langs: [{ id: 'c', code: `struct Punto { int x; int y; };\nstruct Punto p;\np.x = 3;   // C: sin new` }] },
    hints: ['Se crea el objeto con new y se accede con .'], good: 'Creaste un objeto y asignaste un campo.', confuse: 'p.x = 3.', steps: ['new Punto(); p.x=3 → 3.'],
    remember: 'Java: clase + new para crear objetos. C: struct (sin new).'
  },
  {
    type: 'output', concept: 'Acceder a otro campo',
    code:
`class Punto {
    int x;
    int y;
}

public class Main {
    public static void main(String[] args) {
        Punto p = new Punto();
        p.x = 3;
        p.y = 4;
        System.out.print(p.y);
    }
}`,
    question: '¿Qué imprime?',
    accept: ['4'], answer: '4',
    compare: { note: 'Acceso a campos con punto, igual que en un struct de C.', langs: [{ id: 'c', code: `p.y = 4;   // C` }] },
    hints: ['p.y.'], good: 'Accediste a un campo del objeto.', confuse: 'p.y = 4.', steps: ['p.y = 4.'],
    remember: 'Se accede a los campos con objeto.campo (igual que en structs).'
  },
  {
    type: 'output', concept: 'Operar con campos',
    code:
`class Punto {
    int x;
    int y;
}

public class Main {
    public static void main(String[] args) {
        Punto p = new Punto();
        p.x = 3;
        p.y = 4;
        System.out.print(p.x + p.y);
    }
}`,
    question: '¿Qué imprime?',
    accept: ['7'], answer: '7',
    compare: { note: 'Igual que con campos de un struct.', langs: [{ id: 'c', code: `// C: p.x + p.y = 7` }] },
    hints: ['3 + 4.'], good: 'Usaste varios campos.', confuse: '3+4 = 7.', steps: ['p.x+p.y = 7.'],
    remember: 'Los campos se usan como variables normales.'
  },
  {
    type: 'mc', concept: '¿Qué es una clase y un objeto?',
    code:
`class Punto { int x; int y; }
Punto p = new Punto();`,
    question: '¿Qué relación hay entre clase y objeto?',
    options: [
      'La clase es la PLANTILLA; el objeto (p) es una instancia creada con new a partir de esa plantilla.',
      'Son lo mismo.', 'El objeto es la plantilla.', 'La clase es una variable.'
    ],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'En C el struct es la plantilla y declaras variables de ese tipo; en Java creas objetos con new.' },
    hints: ['Una plantilla, muchas instancias.'], good: 'Distinguiste clase de objeto.', confuse: 'Clase = molde; objeto = instancia.', steps: ['new crea un objeto de la clase.'],
    remember: 'Clase = plantilla; objeto = instancia creada con new.'
  },
  {
    type: 'output', concept: 'Inicializar campos',
    code:
`class Jugador {
    int vida;
    int nivel;
}

public class Main {
    public static void main(String[] args) {
        Jugador j = new Jugador();
        j.vida = 100;
        j.nivel = 5;
        System.out.print(j.vida);
    }
}`,
    question: '¿Qué imprime?',
    accept: ['100'], answer: '100',
    compare: { note: 'Igual que asignar campos de un struct.', langs: [{ id: 'c', code: `// C: j.vida = 100` }] },
    hints: ['j.vida.'], good: 'Asignaste campos del objeto.', confuse: 'j.vida = 100.', steps: ['vida = 100.'],
    remember: 'Cada objeto guarda sus propios campos.'
  },
  {
    type: 'output', concept: 'Modificar un campo',
    code:
`class Jugador {
    int vida;
}

public class Main {
    public static void main(String[] args) {
        Jugador j = new Jugador();
        j.vida = 100;
        j.vida -= 30;
        System.out.print(j.vida);
    }
}`,
    question: '¿Qué imprime?',
    accept: ['70'], answer: '70',
    compare: { note: 'Igual que con un struct.', langs: [{ id: 'c', code: `// C: j.vida -= 30 → 70` }] },
    hints: ['100 - 30.'], good: 'Modificaste un campo.', confuse: '70.', steps: ['100 - 30 = 70.'],
    remember: 'Los campos se modifican como variables: j.vida -= 30.'
  },
  {
    type: 'output', concept: 'Método dentro de la clase',
    code:
`class Calc {
    int doble(int n) {
        return n * 2;
    }
}

public class Main {
    public static void main(String[] args) {
        Calc c = new Calc();
        System.out.print(c.doble(4));
    }
}`,
    question: '¿Qué imprime?',
    accept: ['8'], answer: '8',
    compare: { note: 'Exclusivo de Java: una clase puede tener MÉTODOS (comportamiento). Un struct de C solo guarda datos, no métodos.' },
    hints: ['c.doble(4).'], good: 'Una clase puede tener métodos, algo que un struct no.', confuse: 'doble(4) = 8.', steps: ['c.doble(4) = 8.'],
    remember: 'Las clases tienen datos Y métodos; los structs de C, solo datos.'
  },
  {
    type: 'mc', concept: 'struct (C) vs clase (Java)',
    code:
`// C: struct solo datos.   Java: clase con datos + métodos.`,
    question: '¿Cuál es la diferencia principal?',
    options: [
      'Un struct de C solo agrupa datos; una clase de Java agrupa datos Y comportamiento (métodos).',
      'No hay diferencia.', 'La clase no puede tener datos.', 'El struct tiene métodos y la clase no.'
    ],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Por eso Java es orientado a objetos: los datos y las acciones que operan sobre ellos viven juntos en la clase.' },
    hints: ['¿Cuál tiene métodos?'], good: 'Entendiste el salto a la POO.', confuse: 'Clase = datos + métodos.', steps: ['struct: datos. clase: datos + métodos.'],
    remember: 'Clase = datos + comportamiento; struct = solo datos.'
  },
  {
    type: 'output', concept: 'Dos objetos independientes',
    code:
`class Punto {
    int x;
}

public class Main {
    public static void main(String[] args) {
        Punto a = new Punto();
        Punto b = new Punto();
        a.x = 1;
        b.x = 2;
        System.out.print(a.x);
    }
}`,
    question: '¿Qué imprime?',
    accept: ['1'], answer: '1',
    compare: { note: 'Cada new crea un objeto distinto con sus propios campos.' },
    hints: ['a y b son objetos distintos.'], good: 'Cada objeto es independiente.', confuse: 'a.x = 1 (b.x no lo afecta).', steps: ['a.x = 1.'],
    remember: 'Cada new crea un objeto independiente.'
  },
  {
    type: 'output', concept: 'Constructor',
    code:
`class Punto {
    int x;
    int y;
    Punto(int x, int y) {
        this.x = x;
        this.y = y;
    }
}

public class Main {
    public static void main(String[] args) {
        Punto p = new Punto(3, 4);
        System.out.print(p.x);
    }
}`,
    question: '¿Qué imprime?',
    accept: ['3'], answer: '3',
    compare: { note: 'Exclusivo de Java: el CONSTRUCTOR inicializa el objeto al crearlo con new. Un struct de C no tiene constructores.' },
    hints: ['new Punto(3, 4) asigna x=3, y=4.'], good: 'Usaste un constructor para inicializar.', confuse: 'p.x = 3.', steps: ['constructor: this.x = 3.'],
    remember: 'El constructor inicializa el objeto al usar new (no existe en structs de C).'
  },
  {
    type: 'output', concept: 'Método que usa campos',
    code:
`class Rect {
    int b;
    int h;
    int area() {
        return b * h;
    }
}

public class Main {
    public static void main(String[] args) {
        Rect r = new Rect();
        r.b = 4;
        r.h = 5;
        System.out.print(r.area());
    }
}`,
    question: '¿Qué imprime?',
    accept: ['20'], answer: '20',
    compare: { note: 'El método usa los campos del propio objeto. En C harías una función aparte que recibe el struct.' },
    hints: ['area() = b * h.'], good: 'El método operó sobre los campos del objeto.', confuse: '4·5 = 20.', steps: ['r.area() = 4·5 = 20.'],
    remember: 'Un método puede usar los campos de su propio objeto.'
  },
  {
    type: 'output', concept: 'Método que modifica un campo',
    code:
`class Jugador {
    int vida;
    void dano(int d) {
        vida -= d;
    }
}

public class Main {
    public static void main(String[] args) {
        Jugador j = new Jugador();
        j.vida = 100;
        j.dano(30);
        System.out.print(j.vida);
    }
}`,
    question: '¿Qué imprime?',
    accept: ['70'], answer: '70',
    compare: { note: 'El objeto se modifica a sí mismo con su método. En C, una función recibiría el struct por puntero.' },
    hints: ['j.dano(30) resta 30.'], good: 'El método cambió el estado del objeto.', confuse: '100 - 30 = 70.', steps: ['j.dano(30): vida = 70.'],
    remember: 'Un método puede modificar los campos de su objeto.'
  },
  {
    type: 'output', concept: 'Dos variables, un mismo objeto',
    code:
`class Punto {
    int x;
}

public class Main {
    public static void main(String[] args) {
        Punto a = new Punto();
        a.x = 1;
        Punto b = a;
        b.x = 9;
        System.out.print(a.x);
    }
}`,
    question: '¿Qué imprime?',
    accept: ['9'], answer: '9',
    compare: { note: 'Como los arreglos: b = a NO copia el objeto, ambos apuntan al mismo. Cambiar b.x cambia a.x (referencias).' },
    hints: ['b = a, ¿copia o comparte?'], good: 'Captaste el alias de objetos.', confuse: 'a y b son el mismo objeto → a.x = 9.', steps: ['b = a: misma referencia.'],
    remember: 'Los objetos se comparten por referencia (b = a no copia).'
  },
  {
    type: 'fill', concept: 'Completar: crear el objeto',
    code:
`Punto p = ___ Punto();   // crear un objeto`,
    question: 'Escribe la palabra clave que falta.',
    accept: ['new'], answer: 'new',
    compare: { note: 'Exclusivo de Java: los objetos se crean con new. En C un struct se declara directamente.' },
    hints: ['¿Cómo se crea un objeto en Java?'], good: 'Recordaste new.', confuse: 'Se usa new.', steps: ['new Punto().'],
    remember: 'Los objetos se crean con new.'
  },
  {
    type: 'mc', concept: 'Olvidar new (objeto null)',
    code:
`Punto p;            // no se creó con new
p.x = 3;            // <-- ¿?`,
    question: '¿Qué ocurre?',
    options: [
      'Falla: p no apunta a ningún objeto (es null) → NullPointerException. Falta p = new Punto();',
      'p.x vale 0.', 'Funciona igual.', 'No se puede declarar Punto p.'
    ],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Exclusivo de Java: si no creas el objeto con new, la variable es null y usarla lanza NullPointerException.' },
    hints: ['¿Se creó el objeto?'], good: 'Detectaste el objeto sin crear.', confuse: 'Falta p = new Punto();', steps: ['Sin new, p es null.'],
    remember: 'Antes de usar un objeto, créalo con new.'
  },
  {
    type: 'output', concept: 'Constructor + método',
    code:
`class Rect {
    int b, h;
    Rect(int b, int h) {
        this.b = b;
        this.h = h;
    }
    int area() {
        return b * h;
    }
}

public class Main {
    public static void main(String[] args) {
        Rect r = new Rect(2, 6);
        System.out.print(r.area());
    }
}`,
    question: '¿Qué imprime?',
    accept: ['12'], answer: '12',
    compare: { note: 'Constructor para inicializar + método para operar: el corazón de la POO.' },
    hints: ['2 · 6.'], good: 'Combinaste constructor y método.', confuse: '2·6 = 12.', steps: ['Rect(2,6); area() = 12.'],
    remember: 'Constructor inicializa; los métodos operan sobre el objeto.'
  },
  {
    type: 'output', concept: 'Método que devuelve según un campo',
    code:
`class Jugador {
    int vida;
    String estado() {
        if (vida <= 0) return "muerto";
        return "vivo";
    }
}

public class Main {
    public static void main(String[] args) {
        Jugador j = new Jugador();
        j.vida = 0;
        System.out.print(j.estado());
    }
}`,
    question: '¿Qué imprime?',
    accept: ['muerto'], answer: 'muerto',
    compare: { note: 'El método decide en base al campo del objeto.' },
    hints: ['¿vida <= 0?'], good: 'El método usó el campo para decidir.', confuse: 'vida=0 → "muerto".', steps: ['vida<=0 → "muerto".'],
    remember: 'Un método puede devolver algo según el estado del objeto.'
  },
  {
    type: 'output', concept: 'Método que sube un campo',
    code:
`class Jugador {
    int nivel;
    void subir() {
        nivel++;
    }
}

public class Main {
    public static void main(String[] args) {
        Jugador j = new Jugador();
        j.nivel = 1;
        j.subir();
        j.subir();
        System.out.print(j.nivel);
    }
}`,
    question: '¿Qué imprime?',
    accept: ['3'], answer: '3',
    compare: { note: 'El método modifica el campo del propio objeto cada vez que se llama.' },
    hints: ['subir() suma 1 a nivel.', 'Se llama dos veces.'],
    good: 'El método cambió el estado del objeto en cada llamada.',
    confuse: 'nivel: 1 → 2 → 3.',
    steps: ['j.nivel = 1.', 'subir() → 2.', 'subir() → 3.'],
    remember: 'Un método puede modificar los campos de su objeto en cada llamada.'
  },
  {
    type: 'code', concept: 'Definir una clase con constructor',
    code: '// (clase aparte)',
    question: 'Define en Java una clase Jugador con campos int vida y int nivel, y un constructor que reciba ambos.',
    accept: [], answer:
`class Jugador {
    int vida;
    int nivel;
    Jugador(int vida, int nivel) {
        this.vida = vida;
        this.nivel = nivel;
    }
}`,
    selfCheck: true,
    compare: { note: 'En C sería un struct (solo campos, sin constructor). En Java, una clase con constructor.', langs: [{ id: 'c', code: `struct Jugador { int vida; int nivel; };   // C: sin constructor` }] },
    hints: ['Campos + constructor con this.', 'El constructor se llama igual que la clase.'],
    good: 'Definiste una clase con su constructor.',
    confuse: 'El constructor usa this.campo = parametro.',
    steps: ['class Jugador { int vida, nivel; Jugador(...) { this.vida=...; } }'],
    remember: 'Clase: campos + constructor (this.campo = valor).'
  },
  {
    type: 'output', concept: 'Mini reto de juego (héroe vs enemigo)',
    code:
`class Heroe {
    int vida;
    int ataque;
    Heroe(int vida, int ataque) {
        this.vida = vida;
        this.ataque = ataque;
    }
}

public class Main {
    public static void main(String[] args) {
        Heroe h = new Heroe(100, 25);
        Heroe enemigo = new Heroe(80, 20);
        enemigo.vida -= h.ataque;
        System.out.print(enemigo.vida);
    }
}`,
    question: '¿Con cuánta vida queda el enemigo?',
    accept: ['55'], answer: '55',
    compare: { note: 'Modelaste personajes como objetos (clase Heroe) con constructor. En C serían structs y funciones aparte.', langs: [{ id: 'c', code: `struct Heroe { int vida, ataque; };   // C: struct + funciones` }] },
    hints: ['80 - 25.'], good: 'Modelaste personajes con objetos.', confuse: 'enemigo.vida = 80 - 25 = 55.', steps: ['80 - h.ataque(25) = 55.'],
    remember: 'Las clases modelan personajes (vida, ataque) y su comportamiento.'
  },
];
