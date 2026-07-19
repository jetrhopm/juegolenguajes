/* =========================================================================
   LA MAZMORRA DEL CÓDIGO · C · NIVEL 13 — Cadenas / strings (20 ejercicios)
   Conceptos: char[], el terminador '\0', %s, %c, índice de caracteres,
   recorrer hasta '\0', strlen, comparar, contar letras.
   ========================================================================= */
CONTENT.c[13] = [
  {
    type: 'output', concept: 'Imprimir una cadena (%s)',
    code:
`#include <stdio.h>

int main() {
    char nombre[] = "Sol";
    printf("%s", nombre);
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['sol'], answer: 'Sol',
    hints: ['%s imprime toda la cadena.'],
    good: 'Imprimiste una cadena completa con %s.',
    confuse: '%s muestra el texto entero: "Sol".',
    steps: ['nombre = "Sol".', '%s imprime "Sol".'],
    remember: 'Una cadena en C es un arreglo de char; se imprime con %s.'
  },
  {
    type: 'output', concept: 'Carácter por índice (%c)',
    code:
`#include <stdio.h>

int main() {
    char s[] = "Hola";
    printf("%c", s[0]);
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['h'], answer: 'H',
    hints: ['s[0] es el primer carácter.', '%c imprime un solo carácter.'],
    good: 'Accediste a un carácter por su índice.',
    confuse: 's[0] es la primera letra: H.',
    steps: ['s = "Hola".', 's[0] = H.', '%c imprime H.'],
    remember: 'Una cadena se indexa como un array: s[0] es el primer carácter.'
  },
  {
    type: 'output', concept: 'Segundo carácter',
    code:
`#include <stdio.h>

int main() {
    char s[] = "Hola";
    printf("%c", s[1]);
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['o'], answer: 'o',
    hints: ['s[1] es el segundo carácter.'],
    good: 'Contaste los índices desde 0.',
    confuse: 's[1] es la segunda letra: o.',
    steps: ['H=índice 0, o=índice 1.', 's[1] = o.'],
    remember: 'El índice empieza en 0, así que s[1] es el segundo carácter.'
  },
  {
    type: 'output', concept: 'Longitud con strlen',
    code:
`#include <stdio.h>
#include <string.h>

int main() {
    char s[] = "gato";
    printf("%d", strlen(s));
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['4'], answer: '4',
    hints: ['strlen cuenta los caracteres (sin el \\0).', '"gato".'],
    good: 'Usaste strlen para medir la cadena.',
    confuse: '"gato" tiene 4 letras.',
    steps: ['Cuenta g,a,t,o.', 'strlen = 4.'],
    remember: 'strlen(s) devuelve cuántos caracteres tiene la cadena (sin contar el \\0).'
  },
  {
    type: 'value', concept: 'Contar caracteres',
    code:
`char s[] = "Hola";`,
    question: '¿Cuántos caracteres (letras) tiene la cadena?',
    accept: ['4'], answer: '4',
    hints: ['Cuéntalas: H-o-l-a.'],
    good: 'Contaste los caracteres de la cadena.',
    confuse: '"Hola" = 4 letras (el \\0 final no se cuenta como letra visible).',
    steps: ['H,o,l,a → 4.'],
    remember: 'La longitud visible no incluye el terminador \\0 que C agrega al final.'
  },
  {
    type: 'output', concept: 'strlen de otra palabra',
    code:
`#include <stdio.h>
#include <string.h>

int main() {
    char s[] = "abc";
    printf("%d", strlen(s));
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['3'], answer: '3',
    hints: ['3 letras.'],
    good: 'Mediste otra cadena.',
    confuse: '"abc" → 3.',
    steps: ['a,b,c → 3.'],
    remember: 'strlen recorre la cadena hasta el \\0 contando caracteres.'
  },
  {
    type: 'output', concept: 'Modificar un carácter',
    code:
`#include <stdio.h>

int main() {
    char s[] = "cosa";
    s[0] = 'r';
    printf("%s", s);
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['rosa'], answer: 'rosa',
    hints: ['Se cambia la primera letra por r.', '"cosa" → ?'],
    good: 'Editaste un carácter dentro de la cadena.',
    confuse: 's[0]=\'r\' cambia "cosa" en "rosa".',
    steps: ["s = \"cosa\".", "s[0] = 'r'.", 'Ahora "rosa".'],
    remember: 'Puedes modificar una cadena carácter por carácter: s[i] = \'x\'.'
  },
  {
    type: 'output', concept: 'Recorrer hasta el terminador',
    code:
`#include <stdio.h>

int main() {
    char s[] = "aaa";
    int c = 0;
    for (int i = 0; s[i] != '\\0'; i++) {
        c++;
    }
    printf("%d", c);
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['3'], answer: '3',
    hints: ['El for para cuando encuentra \\0.', 'Cuenta las letras de "aaa".'],
    good: 'Recorriste una cadena usando su terminador como límite.',
    confuse: 'El \\0 marca el fin; antes hay 3 caracteres.',
    steps: ['Recorre mientras s[i] no sea \\0.', '"aaa" → 3 vueltas.', 'c = 3.'],
    remember: "Para recorrer una cadena: for (i=0; s[i] != '\\0'; i++)."
  },
  {
    type: 'mc', concept: "El terminador '\\0'",
    code:
`char s[] = "hola";   // C guarda: h o l a \\0`,
    question: "¿Qué es el '\\0' al final de una cadena en C?",
    options: [
      'El carácter nulo que marca el FIN de la cadena.',
      'Un espacio en blanco.',
      'La letra o mayúscula.',
      'Un error de C.'
    ],
    accept: ['a', '1'], answer: 'a',
    hints: ['¿Cómo sabe C dónde termina el texto?', 'Es un carácter especial invisible.'],
    good: 'Entendiste cómo C marca el final de una cadena.',
    confuse: 'C agrega \\0 automáticamente para saber dónde termina la cadena.',
    steps: ['Tras las letras hay un \\0.', 'Marca el fin de la cadena.', 'Por eso strlen sabe dónde parar.'],
    remember: "Toda cadena en C termina con el carácter nulo '\\0' (invisible)."
  },
  {
    type: 'output', concept: 'Último carácter',
    code:
`#include <stdio.h>

int main() {
    char s[] = "luz";
    printf("%c", s[2]);
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['z'], answer: 'z',
    hints: ['"luz": índices 0,1,2.', 's[2] es el último.'],
    good: 'Ubicaste el último carácter por índice.',
    confuse: 's[2] = z (el último de "luz").',
    steps: ['l=0, u=1, z=2.', 's[2] = z.'],
    remember: 'El último carácter de una cadena de n letras está en el índice n-1.'
  },
  {
    type: 'output', concept: 'Contar una letra',
    code:
`#include <stdio.h>

int main() {
    char s[] = "banana";
    int c = 0;
    for (int i = 0; s[i] != '\\0'; i++) {
        if (s[i] == 'a') c++;
    }
    printf("%d", c);
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['3'], answer: '3',
    hints: ["Cuenta cuántas 'a' hay en \"banana\".", 'b-a-n-a-n-a.'],
    good: 'Combinaste recorrido de cadena con una condición.',
    confuse: '"banana" tiene 3 letras a.',
    steps: ["Recorre comparando con 'a'.", 'a aparece en posiciones 1,3,5.', 'c = 3.'],
    remember: 'Recorrer la cadena + if compara cada carácter para contar.'
  },
  {
    type: 'output', concept: 'Comparar con strcmp',
    code:
`#include <stdio.h>
#include <string.h>

int main() {
    char a[] = "abc", b[] = "abc";
    printf("%d", strcmp(a, b));
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['0'], answer: '0',
    hints: ['strcmp devuelve 0 si las cadenas son iguales.', 'a y b son iguales.'],
    good: 'Recordaste cómo se comparan cadenas en C.',
    confuse: 'strcmp da 0 cuando las cadenas coinciden (no 1).',
    steps: ['"abc" == "abc".', 'strcmp devuelve 0.'],
    remember: 'strcmp(a,b) devuelve 0 si son iguales; ¡no se comparan con ==!'
  },
  {
    type: 'output', concept: 'Mayúscula con ASCII',
    code:
`#include <stdio.h>

int main() {
    char c = 'a';
    c = c - 32;
    printf("%c", c);
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['a'], answer: 'A',
    hints: ["'a' vale 97; las mayúsculas están 32 antes.", '97 - 32 = 65.'],
    good: 'Usaste aritmética ASCII para cambiar mayúsculas/minúsculas.',
    confuse: "'a' (97) - 32 = 65 = 'A'.",
    steps: ["'a' = 97.", '97 - 32 = 65.', "65 = 'A'."],
    remember: "En ASCII, una minúscula menos 32 da su mayúscula ('a'→'A')."
  },
  {
    type: 'fill', concept: 'Completar el recorrido de la cadena',
    code:
`for (int i = 0; s[i] ___ '\\0'; i++) {   // recorrer hasta el final
    printf("%c", s[i]);
}`,
    question: 'Escribe el operador que va en el espacio.',
    accept: ['!='], answer: '!=',
    hints: ['Queremos seguir MIENTRAS no sea el terminador.', '"distinto de".'],
    good: 'Definiste la condición de fin de cadena.',
    confuse: 'Se recorre mientras s[i] sea distinto (!=) de \\0.',
    steps: ['Parar al llegar a \\0.', 'Seguir mientras sea distinto.', 'Operador: !=.'],
    remember: "Recorrer una cadena = avanzar mientras s[i] != '\\0'."
  },
  {
    type: 'mc', concept: 'Bug: comparar cadenas con ==',
    code:
`char a[] = "hola", b[] = "hola";
if (a == b) {            // <-- bug
    printf("iguales");
}`,
    question: '¿Cuál es el problema?',
    options: [
      'Las cadenas no se comparan con ==; hay que usar strcmp(a, b) == 0.',
      'Falta inicializar a y b.',
      'printf no admite texto.',
      'a y b deben ser int.'
    ],
    accept: ['a', '1'], answer: 'a',
    hints: ['¿Qué compara realmente a == b en C?', '¿Cómo se comparan cadenas?'],
    good: 'Detectaste el error clásico al comparar cadenas.',
    confuse: 'a == b compara direcciones de memoria, no el contenido; usa strcmp.',
    steps: ['a y b son arreglos (direcciones).', '== compara direcciones, no texto.', 'Correcto: strcmp(a,b) == 0.'],
    remember: 'Para comparar el CONTENIDO de dos cadenas usa strcmp, no ==.'
  },
  {
    type: 'output', concept: 'Contar vocales',
    code:
`#include <stdio.h>

int main() {
    char s[] = "cielo";
    int v = 0;
    for (int i = 0; s[i] != '\\0'; i++) {
        char c = s[i];
        if (c=='a'||c=='e'||c=='i'||c=='o'||c=='u') v++;
    }
    printf("%d", v);
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['3'], answer: '3',
    hints: ['Cuenta vocales en "cielo".', 'i, e, o.'],
    good: 'Filtraste vocales con una condición compuesta.',
    confuse: '"cielo": vocales i, e, o → 3.',
    steps: ['c-i-e-l-o.', 'Vocales: i, e, o.', 'v = 3.'],
    remember: 'Con || se comprueban varias letras (vocales) en una sola condición.'
  },
  {
    type: 'output', concept: 'Contar caracteres distintos de una letra',
    code:
`#include <stdio.h>

int main() {
    char s[] = "casa";
    int c = 0;
    for (int i = 0; s[i] != '\\0'; i++) {
        if (s[i] != 'a') c++;
    }
    printf("%d", c);
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['2'], answer: '2',
    hints: ["Cuenta los que NO son 'a'.", 'c, s.'],
    good: 'Contaste por exclusión.',
    confuse: '"casa": no-a son c y s → 2.',
    steps: ['c-a-s-a.', "Distintos de 'a': c, s.", 'c = 2.'],
    remember: '!= dentro del recorrido cuenta los que NO cumplen.'
  },
  {
    type: 'output', concept: 'Longitud con espacios',
    code:
`#include <stdio.h>
#include <string.h>

int main() {
    char frase[] = "hola mundo";
    printf("%d", strlen(frase));
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['10'], answer: '10',
    hints: ['El espacio TAMBIÉN cuenta como carácter.', '"hola mundo".'],
    good: 'Recordaste que el espacio es un carácter más.',
    confuse: '"hola"(4) + espacio(1) + "mundo"(5) = 10.',
    steps: ['h,o,l,a = 4.', 'espacio = 1.', 'm,u,n,d,o = 5. Total 10.'],
    remember: 'strlen cuenta TODOS los caracteres, incluidos los espacios.'
  },
  {
    type: 'code', concept: 'Calcular longitud sin strlen',
    code:
`char s[] = "perro";
int c = 0;
// Cuenta la longitud recorriendo hasta '\\0':`,
    question: "Escribe el for que cuenta la longitud de s en c, hasta '\\0'.",
    accept: [], answer:
`for (int i = 0; s[i] != '\\0'; i++) {
    c++;
}`,
    selfCheck: true,
    hints: ["Recorre mientras s[i] != '\\0'.", 'Suma 1 por carácter.'],
    good: 'Reprodujiste lo que hace strlen por dentro.',
    confuse: 'El for se detiene al llegar al terminador.',
    steps: ["for (i=0; s[i] != '\\0'; i++).", 'c++ en cada vuelta.', 'c queda con la longitud.'],
    remember: 'strlen no es magia: recorre hasta \\0 contando caracteres.'
  },
  {
    type: 'output', concept: 'Mini reto de juego (puntos por letras del nombre)',
    code:
`#include <stdio.h>

int main() {
    char nombre[] = "Link";
    int score = 0;
    for (int i = 0; nombre[i] != '\\0'; i++) {
        score += 10;
    }
    printf("%d", score);
    return 0;
}`,
    question: '¿Cuántos puntos da el nombre?',
    accept: ['40'], answer: '40',
    hints: ['10 puntos por cada letra.', '"Link" tiene 4 letras.'],
    good: 'Usaste el recorrido de una cadena para puntuar.',
    confuse: '"Link" = 4 letras × 10 = 40.',
    steps: ['L,i,n,k → 4 letras.', '4 × 10 = 40.'],
    remember: 'Recorrer el nombre carácter a carácter permite, por ejemplo, puntuarlo.'
  },
];
