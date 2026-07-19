/* =========================================================================
   LA MAZMORRA DEL CÓDIGO · Java · NIVEL 13 — Cadenas (String como objeto)
   En Java, String es un OBJETO con métodos (.length(), .charAt(), .equals(),
   .substring(), .toUpperCase(), .indexOf()). Muchas cosas no existen igual en
   C (donde una cadena es char[] con strlen/strcmp y acceso manual).
   El campo "explica" da una explicación breve y NO técnica (se ve en Explícalo).
   ========================================================================= */
CONTENT.java[13] = [
  {
    type: 'output', concept: 'Declarar e imprimir un String',
    code:
`public class Main {
    public static void main(String[] args) {
        String s = "Sol";
        System.out.print(s);
    }
}`,
    question: '¿Qué imprime?',
    accept: ['sol'], answer: 'Sol',
    compare: { note: 'En Java, String es un tipo propio (objeto). En C, una cadena es char[].',
      langs: [{ id: 'c', code: `char s[] = "Sol";\nprintf("%s", s);   // C` }] },
    explica: 'Una cadena (String) es un texto: una palabra o frase escrita entre comillas. Aquí guardamos "Sol" en la variable s y lo mostramos tal cual.',
    hints: ['Imprime la cadena completa.'], good: 'String se imprime directo.', confuse: '"Sol".', steps: ['print s → "Sol".'],
    remember: 'En Java String es un objeto; en C es un arreglo de char.'
  },
  {
    type: 'output', concept: 'Longitud con .length()',
    code:
`public class Main {
    public static void main(String[] args) {
        String s = "Hola";
        System.out.print(s.length());
    }
}`,
    question: '¿Qué imprime?',
    accept: ['4'], answer: '4',
    compare: { note: 'En Java se pide la longitud con el MÉTODO s.length(). En C se usa la función strlen(s).',
      langs: [{ id: 'c', code: `printf("%d", strlen(s));   // C (necesita string.h)` }] },
    explica: 'Una cadena es una serie de letras. length() cuenta cuántas letras tiene. "Hola" tiene 4 letras (H, o, l, a), así que length() devuelve 4.',
    hints: ['"Hola" tiene 4 letras.'], good: 'Usaste el método .length().', confuse: 'length() es un método (con paréntesis).', steps: ['s.length() = 4.'],
    remember: 'Java: s.length() (método). C: strlen(s) (función).'
  },
  {
    type: 'output', concept: 'Carácter con .charAt()',
    code:
`public class Main {
    public static void main(String[] args) {
        String s = "Hola";
        System.out.print(s.charAt(0));
    }
}`,
    question: '¿Qué imprime?',
    accept: ['h'], answer: 'H',
    compare: { note: 'En Java se accede a un carácter con s.charAt(i). En C se usa s[i].',
      langs: [{ id: 'c', code: `printf("%c", s[0]);   // C: índice directo` }] },
    explica: 'Cada letra de la palabra tiene una posición, y se empieza a contar desde 0 (no desde 1). En "Hola": posición 0 = H, posición 1 = o, posición 2 = l, posición 3 = a. charAt(0) pide la letra de la posición 0, que es la H.',
    hints: ['charAt(0) = primer carácter.'], good: 'Accediste a un carácter por método.', confuse: 'H.', steps: ['charAt(0) = H.'],
    remember: 'Java: s.charAt(i). C: s[i].'
  },
  {
    type: 'output', concept: 'Segundo carácter',
    code:
`public class Main {
    public static void main(String[] args) {
        String s = "Hola";
        System.out.print(s.charAt(1));
    }
}`,
    question: '¿Qué imprime?',
    accept: ['o'], answer: 'o',
    compare: { note: 'El índice empieza en 0, igual que en C.', langs: [{ id: 'c', code: `printf("%c", s[1]);   // C: o` }] },
    explica: 'Como las posiciones empiezan en 0, la posición 1 NO es la primera letra sino la segunda. En "Hola": 0=H, 1=o, 2=l, 3=a. charAt(1) devuelve la o.',
    hints: ['charAt(1) = segundo carácter.'], good: 'Índices desde 0.', confuse: 'o.', steps: ['charAt(1) = o.'],
    remember: 'El índice 1 es el segundo carácter.'
  },
  {
    type: 'output', concept: 'Concatenar con +',
    code:
`public class Main {
    public static void main(String[] args) {
        String a = "Hola";
        String b = "Mundo";
        System.out.print(a + " " + b);
    }
}`,
    question: '¿Qué imprime?',
    accept: ['hola mundo'], answer: 'Hola Mundo',
    compare: { note: 'Exclusivo de Java: el operador + une cadenas directamente. En C hay que usar strcat() y buffers; no se pueden "sumar" cadenas.' },
    explica: 'Concatenar significa pegar textos uno tras otro. Aquí se pegan "Hola", un espacio " " y "Mundo", formando "Hola Mundo".',
    hints: ['+ une las cadenas.'], good: 'Concatenaste con +, algo que C no permite así.', confuse: 'a + " " + b = "Hola Mundo".', steps: ['"Hola"+" "+"Mundo".'],
    remember: 'Java une cadenas con +; C necesita strcat().'
  },
  {
    type: 'output', concept: 'Longitud de otra cadena',
    code:
`public class Main {
    public static void main(String[] args) {
        String s = "abc";
        System.out.print(s.length());
    }
}`,
    question: '¿Qué imprime?',
    accept: ['3'], answer: '3',
    compare: { note: 'Igual idea que strlen en C.', langs: [{ id: 'c', code: `strlen("abc") // C: 3` }] },
    explica: 'length() solo cuenta cuántas letras hay. "abc" tiene 3 letras (a, b, c), así que devuelve 3.',
    hints: ['3 letras.'], good: 'Mediste otra cadena.', confuse: '3.', steps: ['length() = 3.'],
    remember: 's.length() cuenta los caracteres.'
  },
  {
    type: 'output', concept: 'Modificar... no: comparar con .equals()',
    code:
`public class Main {
    public static void main(String[] args) {
        String a = "abc", b = "abc";
        System.out.print(a.equals(b));
    }
}`,
    question: '¿Qué imprime? (true / false)',
    accept: ['true'], answer: 'true',
    compare: { note: 'En Java las cadenas se comparan con .equals() (devuelve true/false). En C con strcmp() (devuelve 0 si son iguales).',
      langs: [{ id: 'c', code: `if (strcmp(a, b) == 0) ...   // C` }] },
    explica: 'equals() pregunta si dos cadenas tienen exactamente el mismo texto, letra por letra. Como a y b son "abc", son iguales y devuelve true (verdadero).',
    hints: ['equals devuelve true/false.'], good: 'Comparaste contenido con .equals().', confuse: 'Son iguales → true.', steps: ['"abc".equals("abc") → true.'],
    remember: 'Java compara cadenas con .equals(); C con strcmp.'
  },
  {
    type: 'mc', concept: '¿Por qué .equals() y no ==?',
    code:
`String a = "hola", b = "hola";
// ¿a == b  o  a.equals(b)?`,
    question: 'Para comparar el CONTENIDO de dos String en Java, ¿qué se usa?',
    options: [
      'a.equals(b): compara el contenido. (== compara si son el MISMO objeto, no su texto.)',
      'a == b siempre.', 'strcmp(a, b).', 'a.length() == b.length().'
    ],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Exclusivo de Java: == entre objetos compara referencias (si son el mismo objeto), no el texto. Por eso se usa .equals(). En C ni siquiera hay objetos: se usa strcmp.' },
    explica: 'Para saber si dos textos dicen lo mismo se usa equals(), que mira las letras una por una. El == solo mira si son el mismo objeto guardado en memoria, no lo que dicen.',
    hints: ['== compara objetos, no su contenido.'], good: 'Entendiste el clásico de Java.', confuse: '== puede fallar; usa .equals().', steps: ['Contenido → .equals().'],
    remember: 'Compara contenido de String con .equals(), no con ==.'
  },
  {
    type: 'output', concept: 'Subcadena con .substring()',
    code:
`public class Main {
    public static void main(String[] args) {
        String s = "programa";
        System.out.print(s.substring(0, 3));
    }
}`,
    question: '¿Qué imprime?',
    accept: ['pro'], answer: 'pro',
    compare: { note: 'Exclusivo de Java: substring(inicio, fin) extrae una porción (fin no incluido). En C tendrías que copiar carácter por carácter.' },
    explica: 'substring saca un pedazo de la palabra usando posiciones (que empiezan en 0). substring(0, 3) toma desde la posición 0 hasta la 3 SIN incluir la 3, o sea las posiciones 0, 1 y 2. En "programa" eso es "pro".',
    hints: ['Del índice 0 al 3 (sin incluir el 3).'], good: 'Extrajiste una subcadena.', confuse: 'Toma índices 0,1,2 → "pro".', steps: ['substring(0,3) = "pro".'],
    remember: 'substring(a, b) toma de a hasta b-1.'
  },
  {
    type: 'output', concept: 'Mayúsculas con .toUpperCase()',
    code:
`public class Main {
    public static void main(String[] args) {
        String s = "hola";
        System.out.print(s.toUpperCase());
    }
}`,
    question: '¿Qué imprime?',
    accept: ['hola'], answer: 'HOLA',
    compare: { note: 'Exclusivo de Java: .toUpperCase() convierte toda la cadena. En C habría que recorrer y restar 32 a cada letra.' },
    explica: 'toUpperCase() convierte todas las letras de la palabra a mayúsculas de un solo paso. "hola" se vuelve "HOLA".',
    hints: ['Convierte todo a mayúsculas.'], good: 'Usaste un método cómodo de String.', confuse: '"hola" → "HOLA".', steps: ['toUpperCase() → "HOLA".'],
    remember: 'Java trae métodos listos como toUpperCase(); en C lo harías a mano.'
  },
  {
    type: 'output', concept: 'Contar una letra (recorrido)',
    code:
`public class Main {
    public static void main(String[] args) {
        String s = "banana";
        int c = 0;
        for (int i = 0; i < s.length(); i++) {
            if (s.charAt(i) == 'a') c++;
        }
        System.out.print(c);
    }
}`,
    question: '¿Qué imprime?',
    accept: ['3'], answer: '3',
    compare: { note: 'Mismo recorrido que en C, pero con s.length() y s.charAt(i).', langs: [{ id: 'c', code: `for (i=0; s[i]!='\\0'; i++) if (s[i]=='a') c++;   // C` }] },
    explica: 'Recorremos la palabra letra por letra, desde la posición 0 hasta el final (length()), y cada vez que la letra es una "a" sumamos 1. En "banana" hay 3 letras a.',
    hints: ["Cuenta las 'a'."], good: 'Recorriste con length() y charAt().', confuse: '"banana" → 3 a.', steps: ['a en 1,3,5 → 3.'],
    remember: 'Recorrer un String: for (i=0; i<s.length(); i++) usando s.charAt(i).'
  },
  {
    type: 'output', concept: 'Último carácter',
    code:
`public class Main {
    public static void main(String[] args) {
        String s = "luz";
        System.out.print(s.charAt(2));
    }
}`,
    question: '¿Qué imprime?',
    accept: ['z'], answer: 'z',
    compare: { note: 'Índice del último = length()-1, igual que en C.', langs: [{ id: 'c', code: `s[2]   // C: z` }] },
    explica: 'En "luz" las posiciones son l=0, u=1, z=2. charAt(2) pide la posición 2, que es la z (la última letra). El último siempre está en la posición length()-1.',
    hints: ['Índices 0,1,2.'], good: 'Último carácter por índice.', confuse: 'charAt(2) = z.', steps: ['s.charAt(2) = z.'],
    remember: 'El último carácter está en el índice length()-1.'
  },
  {
    type: 'output', concept: 'Concatenar número con texto',
    code:
`public class Main {
    public static void main(String[] args) {
        int edad = 25;
        System.out.print("Edad: " + edad);
    }
}`,
    question: '¿Qué imprime?',
    accept: ['edad: 25'], answer: 'Edad: 25',
    compare: { note: 'Exclusivo de Java: al concatenar texto + número, el número se convierte a texto automáticamente. En C usarías printf con %d o sprintf.' },
    explica: 'Cuando pegas un texto con un número usando +, el número se transforma en texto y se une. "Edad: " + 25 da "Edad: 25".',
    hints: ['El número se vuelve texto al unirlo.'], good: 'Java convierte el número a texto al concatenar.', confuse: '"Edad: " + 25 = "Edad: 25".', steps: ['texto + 25 → "Edad: 25".'],
    remember: 'En Java, texto + número convierte el número a texto automáticamente.'
  },
  {
    type: 'fill', concept: 'Completar: obtener la longitud',
    code:
`String s = "Hola";
int n = s.______;   // queremos la longitud (4)`,
    question: 'Escribe el método que falta (con paréntesis).',
    accept: ['length()', 'length'], answer: 'length()',
    compare: { note: 'En Java es un método: s.length(). En C, la función strlen(s).', langs: [{ id: 'c', code: `int n = strlen(s);   // C` }] },
    explica: 'Para saber cuántas letras tiene una cadena se usa el método length(), siempre con paréntesis: s.length().',
    hints: ['Es un método de String.'], good: 'Recordaste el método de longitud.', confuse: 'Lleva paréntesis: length().', steps: ['s.length() = 4.'],
    remember: 'La longitud de un String se obtiene con .length().'
  },
  {
    type: 'mc', concept: 'Bug: comparar cadenas con ==',
    code:
`String a = leerTexto();   // por ejemplo "hola"
String b = "hola";
if (a == b) {             // <-- bug
    System.out.print("iguales");
}`,
    question: '¿Cuál es el problema?',
    options: [
      'Las cadenas deben compararse con a.equals(b); == compara si son el mismo objeto, no el contenido.',
      'Falta declarar a.', 'No se puede imprimir texto.', 'b debe ser char[].'
    ],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Exclusivo de Java: el bug del == entre objetos. En C el problema es parecido (== compara direcciones), pero allá se usa strcmp.',
      langs: [{ id: 'c', code: `if (strcmp(a, b) == 0) ...   // C` }] },
    explica: 'Las cadenas se comparan con equals(), que revisa el contenido. Con == puedes obtener "no iguales" aunque el texto sea el mismo, porque == compara objetos, no letras.',
    hints: ['¿Qué compara == entre objetos?'], good: 'Detectaste el error clásico con String.', confuse: 'Usa a.equals(b).', steps: ['Contenido → .equals().'],
    remember: 'Compara el contenido de cadenas con .equals(), nunca con ==.'
  },
  {
    type: 'output', concept: 'Contar vocales',
    code:
`public class Main {
    public static void main(String[] args) {
        String s = "cielo";
        int v = 0;
        for (int i = 0; i < s.length(); i++) {
            char c = s.charAt(i);
            if (c=='a'||c=='e'||c=='i'||c=='o'||c=='u') v++;
        }
        System.out.print(v);
    }
}`,
    question: '¿Qué imprime?',
    accept: ['3'], answer: '3',
    compare: { note: 'Mismo algoritmo que en C, con charAt() y length().', langs: [{ id: 'c', code: `// C: con s[i] y bucle hasta '\\0'` }] },
    explica: 'Recorremos la palabra posición por posición y revisamos si cada letra es una vocal (a, e, i, o, u). En "cielo" las vocales son i, e, o, así que cuenta 3.',
    hints: ['Vocales de "cielo".'], good: 'Filtraste vocales con charAt().', confuse: 'i, e, o → 3.', steps: ['"cielo" → 3 vocales.'],
    remember: 'Con || se comprueban varias vocales en una condición.'
  },
  {
    type: 'output', concept: 'Buscar posición con .indexOf()',
    code:
`public class Main {
    public static void main(String[] args) {
        String s = "hola";
        System.out.print(s.indexOf("l"));
    }
}`,
    question: '¿Qué imprime?',
    accept: ['2'], answer: '2',
    compare: { note: 'Exclusivo de Java: indexOf() devuelve la posición donde aparece algo (o -1 si no está). En C lo buscarías con un bucle.' },
    explica: 'indexOf() dice en qué posición aparece una letra, recordando que se cuenta desde 0. En "hola": h=0, o=1, l=2, a=3. La "l" está en la posición 2.',
    hints: ['¿En qué índice está la "l"?'], good: 'Usaste indexOf() para buscar.', confuse: 'h=0,o=1,l=2 → 2.', steps: ['indexOf("l") = 2.'],
    remember: 'indexOf() encuentra la posición de un texto (o -1 si no está).'
  },
  {
    type: 'output', concept: 'Subcadena mayor',
    code:
`public class Main {
    public static void main(String[] args) {
        String s = "programacion";
        System.out.print(s.substring(0, 4));
    }
}`,
    question: '¿Qué imprime?',
    accept: ['prog'], answer: 'prog',
    compare: { note: 'Exclusivo de Java: substring extrae porciones fácilmente.' },
    explica: 'substring(0, 4) toma las posiciones 0, 1, 2 y 3 (sin incluir la 4). En "programacion" esas cuatro primeras letras son "prog".',
    hints: ['Índices 0 a 3.'], good: 'Extrajiste 4 caracteres.', confuse: 'p,r,o,g → "prog".', steps: ['substring(0,4) = "prog".'],
    remember: 'substring(a, b) toma de a hasta b-1.'
  },
  {
    type: 'code', concept: 'Método que devuelve la longitud',
    code: '// (dentro de la clase)',
    question: 'Escribe en Java un método static largo(String s) que devuelva su longitud.',
    accept: [], answer:
`static int largo(String s) {
    return s.length();
}`,
    selfCheck: true,
    compare: { note: 'En Java basta s.length(); en C usarías return strlen(s).', langs: [{ id: 'c', code: `int largo(char s[]){ return strlen(s); }   // C` }] },
    explica: 'El método length() ya viene incluido en String, así que solo hay que devolver lo que entrega: s.length() (el número de letras).',
    hints: ['Devuelve s.length().'], good: 'Reutilizaste el método de String.', confuse: 'return s.length();', steps: ['return s.length();'],
    remember: 'String trae .length() integrado.'
  },
  {
    type: 'output', concept: 'Mini reto de juego (puntos por nombre)',
    code:
`public class Main {
    public static void main(String[] args) {
        String nombre = "Link";
        int score = nombre.length() * 10;
        System.out.print(score);
    }
}`,
    question: '¿Cuántos puntos da el nombre?',
    accept: ['40'], answer: '40',
    compare: { note: 'Como en C, pero con nombre.length() en vez de strlen.', langs: [{ id: 'c', code: `score = strlen(nombre) * 10;   // C` }] },
    explica: 'Contamos las letras del nombre con length() y las multiplicamos por 10. "Link" tiene 4 letras, así que da 4 × 10 = 40 puntos.',
    hints: ['4 letras × 10.'], good: 'Usaste .length() para puntuar.', confuse: '"Link" = 4 → 40.', steps: ['4 × 10 = 40.'],
    remember: 'nombre.length() da el número de caracteres.'
  },
];
