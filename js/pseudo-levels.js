/* =========================================================================
   LA MAZMORRA DEL CODIGO - PSEUDOCODIGO (NIVELES 1-32)
   -------------------------------------------------------------------------
   Contenido jugable de pseudocodigo. Sirve como puente mental entre lenguajes:
   primero se aprende la logica, despues se compara la sintaxis real.
   Cada nivel se genera con 5 conceptos x 4 ejercicios = 20 retos.
   ========================================================================= */

(function registerPseudoLevels() {
  if (typeof CONTENT === 'undefined') return;
  if (!CONTENT.pseudo) CONTENT.pseudo = {};

  function p(label, token, result, model, desc) {
    return { label, token, result, model, desc };
  }

  function alg(lines) {
    return ['ALGORITMO reto', ...lines.map(line => `  ${line}`), 'FIN_ALGORITMO'].join('\n');
  }

  const LEVELS = {
    1: {
      title: 'Variables y asignaciones',
      topics: [
        p('declarar una variable', 'VARIABLE', 'variable lista', alg(['VARIABLE monedas <- 5', 'ESCRIBIR monedas']), 'Una variable guarda un dato con nombre.'),
        p('asignar un valor', '<-', '8', alg(['puntos <- 8', 'ESCRIBIR puntos']), 'La asignacion guarda el valor del lado derecho.'),
        p('actualizar un contador', 'contador', '3', alg(['contador <- 0', 'contador <- contador + 1', 'contador <- contador + 2', 'ESCRIBIR contador']), 'Un contador aumenta por eventos.'),
        p('usar un acumulador', 'acumulador', '15', alg(['total <- 0', 'total <- total + 5', 'total <- total + 10', 'ESCRIBIR total']), 'Un acumulador suma valores sucesivos.'),
        p('guardar verdadero o falso', 'BOOLEANO', 'VERDADERO', alg(['activo <- VERDADERO', 'ESCRIBIR activo']), 'Un booleano representa una condicion.'),
      ],
    },
    2: {
      title: 'Condicionales',
      topics: [
        p('tomar una decision', 'SI', 'mayor', alg(['edad <- 18', 'SI edad >= 18 ENTONCES', '  ESCRIBIR "mayor"', 'FIN_SI']), 'SI ejecuta un bloque cuando la condicion se cumple.'),
        p('definir alternativa', 'SINO', 'bajo', alg(['nivel <- 2', 'SI nivel >= 5 ENTONCES', '  ESCRIBIR "alto"', 'SINO', '  ESCRIBIR "bajo"', 'FIN_SI']), 'SINO cubre el caso contrario.'),
        p('comparar valores', '>=', 'pasa', alg(['nota <- 80', 'SI nota >= 70 ENTONCES', '  ESCRIBIR "pasa"', 'FIN_SI']), 'Los comparadores crean condiciones.'),
        p('exigir dos condiciones', 'Y', 'valido', alg(['edad <- 20', 'activo <- VERDADERO', 'SI edad >= 18 Y activo ENTONCES', '  ESCRIBIR "valido"', 'FIN_SI']), 'Y requiere que ambas condiciones sean verdaderas.'),
        p('aceptar una alternativa', 'O', 'entra', alg(['clase <- "mago"', 'SI clase = "mago" O clase = "arquero" ENTONCES', '  ESCRIBIR "entra"', 'FIN_SI']), 'O acepta cualquiera de dos condiciones.'),
      ],
    },
    3: {
      title: 'Ciclos',
      topics: [
        p('repetir mientras se cumpla', 'MIENTRAS', '3', alg(['i <- 0', 'MIENTRAS i < 3 HACER', '  i <- i + 1', 'FIN_MIENTRAS', 'ESCRIBIR i']), 'MIENTRAS repite mientras la condicion sea verdadera.'),
        p('contar con rango', 'PARA', '6', alg(['suma <- 0', 'PARA i <- 1 HASTA 3 HACER', '  suma <- suma + i', 'FIN_PARA', 'ESCRIBIR suma']), 'PARA recorre una secuencia conocida.'),
        p('repetir al menos una vez', 'REPETIR', '1', alg(['intentos <- 0', 'REPETIR', '  intentos <- intentos + 1', 'HASTA QUE intentos = 1', 'ESCRIBIR intentos']), 'REPETIR ejecuta antes de comprobar la condicion.'),
        p('controlar contador', 'i <- i + 1', '4', alg(['i <- 1', 'MIENTRAS i < 4 HACER', '  i <- i + 1', 'FIN_MIENTRAS', 'ESCRIBIR i']), 'Actualizar el contador evita ciclos infinitos.'),
        p('terminar un ciclo', 'SALIR', 'fin', alg(['MIENTRAS VERDADERO HACER', '  ESCRIBIR "fin"', '  SALIR', 'FIN_MIENTRAS']), 'SALIR corta un ciclo cuando ya se logro el objetivo.'),
      ],
    },
    4: {
      title: 'Arreglos y recorridos',
      topics: [
        p('crear arreglo', 'ARREGLO', '3 datos', alg(['numeros <- [2, 4, 6]', 'ESCRIBIR "3 datos"']), 'Un arreglo guarda varios valores ordenados.'),
        p('leer por indice', 'indice', '4', alg(['numeros <- [2, 4, 6]', 'ESCRIBIR numeros[2]']), 'El indice elige una posicion del arreglo.'),
        p('conocer longitud', 'LONGITUD', '3', alg(['numeros <- [2, 4, 6]', 'ESCRIBIR LONGITUD(numeros)']), 'LONGITUD cuenta elementos.'),
        p('recorrer arreglo', 'PARA CADA', '246', alg(['numeros <- [2, 4, 6]', 'PARA CADA n EN numeros HACER', '  ESCRIBIR n', 'FIN_PARA']), 'PARA CADA visita cada elemento.'),
        p('sumar elementos', 'acumular arreglo', '12', alg(['total <- 0', 'PARA CADA n EN [2, 4, 6] HACER', '  total <- total + n', 'FIN_PARA', 'ESCRIBIR total']), 'Recorrer y acumular resume una lista.'),
      ],
    },
    5: {
      title: 'Funciones y procedimientos',
      topics: [
        p('definir una funcion', 'FUNCION', '9', alg(['FUNCION doble(x)', '  RETORNAR x * 2', 'FIN_FUNCION', 'ESCRIBIR doble(4) + 1']), 'Una funcion calcula y devuelve un valor.'),
        p('definir procedimiento', 'PROCEDIMIENTO', 'hola', alg(['PROCEDIMIENTO saludar()', '  ESCRIBIR "hola"', 'FIN_PROCEDIMIENTO', 'saludar()']), 'Un procedimiento ejecuta acciones sin devolver valor principal.'),
        p('usar parametros', 'PARAMETRO', '8', alg(['FUNCION sumar(a, b)', '  RETORNAR a + b', 'FIN_FUNCION', 'ESCRIBIR sumar(3, 5)']), 'Los parametros llevan datos hacia la funcion.'),
        p('devolver resultado', 'RETORNAR', '7', alg(['FUNCION siguiente(n)', '  RETORNAR n + 1', 'FIN_FUNCION', 'ESCRIBIR siguiente(6)']), 'RETORNAR entrega el resultado al llamador.'),
        p('llamar una funcion', 'llamada', '12', alg(['FUNCION triple(n)', '  RETORNAR n * 3', 'FIN_FUNCION', 'valor <- triple(4)', 'ESCRIBIR valor']), 'Una llamada ejecuta la funcion con argumentos concretos.'),
      ],
    },
    6: {
      title: 'Trazas de ejecucion',
      topics: [
        p('seguir variables', 'tabla de traza', '5', alg(['x <- 2', 'x <- x + 3', 'ESCRIBIR x']), 'La traza muestra como cambian las variables.'),
        p('predecir salida', 'salida', 'AB', alg(['ESCRIBIR "A"', 'ESCRIBIR "B"']), 'La salida se lee en orden.'),
        p('actualizar valor', 'valor final', '10', alg(['n <- 4', 'n <- n * 2', 'n <- n + 2', 'ESCRIBIR n']), 'El valor final es el ultimo valor guardado.'),
        p('respetar orden', 'secuencia', '3', alg(['a <- 1', 'b <- a + 1', 'a <- b + 1', 'ESCRIBIR a']), 'El orden cambia el resultado.'),
        p('trazar condicion', 'rama ejecutada', 'SINO', alg(['vida <- 0', 'SI vida > 0 ENTONCES', '  ESCRIBIR "SI"', 'SINO', '  ESCRIBIR "SINO"', 'FIN_SI']), 'La traza tambien indica que rama se ejecuta.'),
      ],
    },
    7: {
      title: 'Algoritmos clasicos',
      topics: [
        p('buscar maximo', 'maximo', '9', alg(['maximo <- 2', 'PARA CADA n EN [2, 9, 5] HACER', '  SI n > maximo ENTONCES maximo <- n FIN_SI', 'FIN_PARA', 'ESCRIBIR maximo']), 'El maximo se actualiza cuando aparece un valor mayor.'),
        p('buscar minimo', 'minimo', '1', alg(['minimo <- 7', 'PARA CADA n EN [7, 1, 4] HACER', '  SI n < minimo ENTONCES minimo <- n FIN_SI', 'FIN_PARA', 'ESCRIBIR minimo']), 'El minimo se actualiza con valores menores.'),
        p('calcular promedio', 'promedio', '5', alg(['suma <- 0', 'PARA CADA n EN [4, 6] HACER suma <- suma + n FIN_PARA', 'ESCRIBIR suma / 2']), 'Promedio es suma dividida entre cantidad.'),
        p('contar coincidencias', 'contador', '2', alg(['c <- 0', 'PARA CADA n EN [1, 2, 2] HACER', '  SI n = 2 ENTONCES c <- c + 1 FIN_SI', 'FIN_PARA', 'ESCRIBIR c']), 'Contar es aumentar cuando una regla se cumple.'),
        p('busqueda lineal', 'busqueda lineal', 'encontrado', alg(['objetivo <- 4', 'PARA CADA n EN [2, 4, 6] HACER', '  SI n = objetivo ENTONCES ESCRIBIR "encontrado" FIN_SI', 'FIN_PARA']), 'La busqueda lineal revisa uno por uno.'),
      ],
    },
    8: {
      title: 'Traduccion a lenguajes',
      topics: [
        p('traducir asignacion a C', 'int x = 5;', 'C', alg(['PSEUDO: x <- 5', 'C: int x = 5;', 'ESCRIBIR "C"']), 'La misma logica cambia de sintaxis en C.'),
        p('traducir variable a JavaScript', 'let x = 5;', 'JS', alg(['PSEUDO: x <- 5', 'JS: let x = 5;', 'ESCRIBIR "JS"']), 'JavaScript usa let para declarar variables.'),
        p('traducir bloque a Python', 'indentacion', 'Python', alg(['PSEUDO: SI x > 0 ENTONCES', 'PYTHON: if x > 0:', 'ESCRIBIR "Python"']), 'Python usa dos puntos e indentacion.'),
        p('traducir variable a PHP', '$x', 'PHP', alg(['PSEUDO: x <- 5', 'PHP: $x = 5;', 'ESCRIBIR "PHP"']), 'PHP usa signo de dolar en variables.'),
        p('comparar sintaxis', 'misma logica', 'igual idea', alg(['PSEUDO: ESCRIBIR total', 'C/JS/PHP/Python: imprimir total', 'ESCRIBIR "igual idea"']), 'La logica se conserva aunque cambie la sintaxis.'),
      ],
    },
    9: {
      title: 'Depuracion de pseudocodigo',
      topics: [
        p('inicializar variable', 'inicializar', 'sin error', alg(['total <- 0', 'total <- total + 5', 'ESCRIBIR "sin error"']), 'Usar una variable antes de asignarla produce errores logicos.'),
        p('evitar limite incorrecto', 'off-by-one', '3 vueltas', alg(['vueltas <- 0', 'PARA i <- 1 HASTA 3 HACER vueltas <- vueltas + 1 FIN_PARA', 'ESCRIBIR "3 vueltas"']), 'Los limites del ciclo deben revisarse con cuidado.'),
        p('corregir condicion', 'condicion', 'entra', alg(['nivel <- 5', 'SI nivel >= 5 ENTONCES ESCRIBIR "entra" FIN_SI']), 'Un comparador mal elegido cambia la rama.'),
        p('usar nombre consistente', 'nombre consistente', 'ok', alg(['puntos <- 10', 'ESCRIBIR "ok"']), 'Cambiar nombres sin querer crea variables distintas.'),
        p('evitar ciclo infinito', 'actualizar contador', 'termina', alg(['i <- 0', 'MIENTRAS i < 1 HACER i <- i + 1 FIN_MIENTRAS', 'ESCRIBIR "termina"']), 'Un ciclo necesita avanzar hacia su condicion de fin.'),
      ],
    },
    10: {
      title: 'Retos integradores',
      topics: [
        p('menu de opciones', 'MENU', 'opcion 1', alg(['opcion <- 1', 'SEGUN opcion HACER', '  CASO 1: ESCRIBIR "opcion 1"', 'FIN_SEGUN']), 'Un menu combina entrada y seleccion.'),
        p('totalizar compras', 'totalizar', '30', alg(['total <- 0', 'PARA CADA precio EN [10, 20] HACER total <- total + precio FIN_PARA', 'ESCRIBIR total']), 'Totalizar aplica acumulador a una lista.'),
        p('filtrar datos', 'filtrar', '2', alg(['c <- 0', 'PARA CADA n EN [1, 2, 3] HACER SI n >= 2 ENTONCES c <- c + 1 FIN_SI FIN_PARA', 'ESCRIBIR c']), 'Filtrar deja pasar solo elementos validos.'),
        p('buscar registro', 'buscar', 'Ada', alg(['nombres <- ["Ada", "Luis"]', 'ESCRIBIR nombres[1]']), 'Buscar recupera un dato especifico.'),
        p('generar reporte', 'reporte', 'listo', alg(['total <- 2', 'ESCRIBIR "listo"']), 'Un reporte resume resultados para el usuario.'),
      ],
    },
    11: {
      title: 'Recursividad',
      topics: [
        p('definir caso base', 'caso base', '1', alg(['FUNCION f(n)', '  SI n = 0 ENTONCES RETORNAR 1 FIN_SI', '  RETORNAR f(n - 1)', 'FIN_FUNCION', 'ESCRIBIR f(0)']), 'El caso base detiene la recursion.'),
        p('hacer llamada recursiva', 'llamada recursiva', '3', alg(['FUNCION cuenta(n)', '  SI n = 0 ENTONCES RETORNAR 0 FIN_SI', '  RETORNAR 1 + cuenta(n - 1)', 'FIN_FUNCION', 'ESCRIBIR cuenta(3)']), 'La funcion se llama a si misma con un problema menor.'),
        p('reducir problema', 'n - 1', 'menor', alg(['n <- 5', 'n <- n - 1', 'ESCRIBIR "menor"']), 'Cada llamada debe acercarse al caso base.'),
        p('entender pila', 'pila', 'vuelve', alg(['FUNCION eco(n)', '  SI n = 0 ENTONCES RETORNAR "vuelve" FIN_SI', '  RETORNAR eco(n - 1)', 'FIN_FUNCION', 'ESCRIBIR eco(2)']), 'La pila guarda llamadas pendientes.'),
        p('combinar retornos', 'RETORNAR', '6', alg(['FUNCION suma(n)', '  SI n = 0 ENTONCES RETORNAR 0 FIN_SI', '  RETORNAR n + suma(n - 1)', 'FIN_FUNCION', 'ESCRIBIR suma(3)']), 'Los retornos se combinan al regresar.'),
      ],
    },
    12: {
      title: 'Seleccion multiple',
      topics: [
        p('usar seleccion multiple', 'SEGUN', 'uno', alg(['opcion <- 1', 'SEGUN opcion HACER', '  CASO 1: ESCRIBIR "uno"', 'FIN_SEGUN']), 'SEGUN evita encadenar muchos SI.'),
        p('definir caso', 'CASO', 'dos', alg(['opcion <- 2', 'SEGUN opcion HACER', '  CASO 2: ESCRIBIR "dos"', 'FIN_SEGUN']), 'CASO define una opcion concreta.'),
        p('manejar defecto', 'DEFECTO', 'otro', alg(['opcion <- 9', 'SEGUN opcion HACER', '  DEFECTO: ESCRIBIR "otro"', 'FIN_SEGUN']), 'DEFECTO cubre valores no listados.'),
        p('comparar con SI', 'equivalencia', 'igual', alg(['opcion <- 1', 'SI opcion = 1 ENTONCES ESCRIBIR "igual" FIN_SI']), 'SEGUN y SI pueden expresar la misma decision.'),
        p('agrupar casos', 'casos agrupados', 'fin de semana', alg(['dia <- 6', 'SEGUN dia HACER', '  CASO 6, 7: ESCRIBIR "fin de semana"', 'FIN_SEGUN']), 'Varios casos pueden compartir accion.'),
      ],
    },
    13: {
      title: 'Cadenas y texto',
      topics: [
        p('medir texto', 'LONGITUD', '3', alg(['texto <- "Ada"', 'ESCRIBIR LONGITUD(texto)']), 'LONGITUD cuenta caracteres.'),
        p('unir texto', 'CONCATENAR', 'Hola Ada', alg(['saludo <- CONCATENAR("Hola ", "Ada")', 'ESCRIBIR saludo']), 'Concatenar junta cadenas.'),
        p('tomar parte', 'SUBCADENA', 'Ada', alg(['texto <- "Ada-1"', 'ESCRIBIR SUBCADENA(texto, 1, 3)']), 'SUBCADENA extrae una parte.'),
        p('normalizar texto', 'MAYUSCULAS', 'ADA', alg(['texto <- MAYUSCULAS("ada")', 'ESCRIBIR texto']), 'Normalizar facilita comparar.'),
        p('buscar dentro de texto', 'CONTIENE', 'si', alg(['SI CONTIENE("mazmorra", "mor") ENTONCES ESCRIBIR "si" FIN_SI']), 'CONTIENE verifica si aparece un fragmento.'),
      ],
    },
    14: {
      title: 'Referencias conceptuales',
      topics: [
        p('pasar por valor', 'por valor', '5', alg(['x <- 5', 'copia <- x', 'copia <- 9', 'ESCRIBIR x']), 'Por valor se trabaja con copia.'),
        p('pasar por referencia', 'por referencia', '9', alg(['x <- 5', 'REFERENCIA r <- x', 'r <- 9', 'ESCRIBIR x']), 'Por referencia se modifica el original.'),
        p('evitar efecto lateral', 'sin efecto lateral', '5', alg(['FUNCION doble(n)', '  RETORNAR n * 2', 'FIN_FUNCION', 'x <- 5', 'doble(x)', 'ESCRIBIR x']), 'Una funcion pura no cambia datos externos.'),
        p('mutar arreglo', 'arreglo mutable', '7', alg(['a <- [1]', 'a[1] <- 7', 'ESCRIBIR a[1]']), 'Los arreglos suelen cambiar por posicion.'),
        p('documentar contrato', 'contrato', 'claro', alg(['// contrato: recibe numero y retorna numero', 'ESCRIBIR "claro"']), 'Un contrato explica que entra y que sale.'),
      ],
    },
    15: {
      title: 'Matrices',
      topics: [
        p('crear matriz', 'MATRIZ', '2x2', alg(['m <- [[1,2],[3,4]]', 'ESCRIBIR "2x2"']), 'Una matriz organiza datos en filas y columnas.'),
        p('leer fila y columna', 'm[fila][columna]', '4', alg(['m <- [[1,2],[3,4]]', 'ESCRIBIR m[2][2]']), 'Dos indices localizan una celda.'),
        p('recorrer anidado', 'doble PARA', '4 celdas', alg(['c <- 0', 'PARA f <- 1 HASTA 2 HACER PARA col <- 1 HASTA 2 HACER c <- c + 1 FIN_PARA FIN_PARA', 'ESCRIBIR "4 celdas"']), 'Una matriz se recorre con ciclos anidados.'),
        p('sumar diagonal', 'diagonal', '5', alg(['m <- [[1,2],[3,4]]', 'ESCRIBIR m[1][1] + m[2][2]']), 'La diagonal usa indices iguales.'),
        p('sumar fila', 'fila', '3', alg(['m <- [[1,2],[3,4]]', 'ESCRIBIR m[1][1] + m[1][2]']), 'Una fila fija y recorre columnas.'),
      ],
    },
    16: {
      title: 'Registros y estructuras',
      topics: [
        p('definir registro', 'REGISTRO', 'jugador', alg(['REGISTRO Jugador', '  nombre', '  nivel', 'FIN_REGISTRO', 'ESCRIBIR "jugador"']), 'Un registro agrupa campos relacionados.'),
        p('leer campo', 'campo', 'Ada', alg(['jugador.nombre <- "Ada"', 'ESCRIBIR jugador.nombre']), 'Un campo es una propiedad del registro.'),
        p('lista de registros', 'lista de registros', '2', alg(['jugadores <- [{nombre:"Ada"}, {nombre:"Luis"}]', 'ESCRIBIR LONGITUD(jugadores)']), 'Una lista puede contener registros.'),
        p('buscar por id', 'id', 'encontrado', alg(['jugador.id <- 7', 'SI jugador.id = 7 ENTONCES ESCRIBIR "encontrado" FIN_SI']), 'El id identifica el registro buscado.'),
        p('actualizar campo', 'actualizar campo', 'nivel 2', alg(['jugador.nivel <- 1', 'jugador.nivel <- 2', 'ESCRIBIR "nivel 2"']), 'Actualizar un campo cambia parte del registro.'),
      ],
    },
    17: {
      title: 'Entrada, salida y entorno',
      topics: [
        p('leer dato', 'LEER', 'dato recibido', alg(['LEER nombre', 'ESCRIBIR "dato recibido"']), 'LEER representa entrada del usuario.'),
        p('mostrar dato', 'ESCRIBIR', 'hola', alg(['ESCRIBIR "hola"']), 'ESCRIBIR representa salida.'),
        p('controlar menu', 'MENU', 'jugar', alg(['opcion <- "jugar"', 'ESCRIBIR opcion']), 'Un menu organiza acciones disponibles.'),
        p('usar ruta conceptual', 'RUTA', 'archivo.txt', alg(['ruta <- "datos/archivo.txt"', 'ESCRIBIR "archivo.txt"']), 'Una ruta ubica un recurso externo.'),
        p('flujo principal', 'INICIO/FIN', 'flujo', alg(['INICIO', '  ESCRIBIR "flujo"', 'FIN']), 'Todo algoritmo tiene entrada, proceso y salida.'),
      ],
    },
    18: {
      title: 'Validacion de entrada',
      topics: [
        p('validar rango', 'rango valido', 'ok', alg(['edad <- 20', 'SI edad >= 0 Y edad <= 120 ENTONCES ESCRIBIR "ok" FIN_SI']), 'Validar rango evita datos absurdos.'),
        p('reintentar entrada', 'REPETIR HASTA', 'valido', alg(['n <- 5', 'REPETIR', '  valido <- n > 0', 'HASTA QUE valido', 'ESCRIBIR "valido"']), 'Reintentar obliga a obtener dato correcto.'),
        p('mostrar error claro', 'mensaje de error', 'corrige', alg(['valido <- FALSO', 'SI NO valido ENTONCES ESCRIBIR "corrige" FIN_SI']), 'Un error claro ayuda al usuario.'),
        p('normalizar entrada', 'normalizar', 'ada', alg(['nombre <- MINUSCULAS("ADA")', 'ESCRIBIR nombre']), 'Normalizar evita diferencias por formato.'),
        p('usar valor por defecto', 'valor por defecto', 'invitado', alg(['nombre <- ""', 'SI nombre = "" ENTONCES nombre <- "invitado" FIN_SI', 'ESCRIBIR nombre']), 'Un valor por defecto cubre entrada vacia.'),
      ],
    },
    19: {
      title: 'Estructuras de datos abstractas',
      topics: [
        p('usar pila', 'PILA', 'ultimo', alg(['PILA p', 'APILAR(p, "primero")', 'APILAR(p, "ultimo")', 'ESCRIBIR DESAPILAR(p)']), 'Una pila saca lo ultimo que entro.'),
        p('usar cola', 'COLA', 'primero', alg(['COLA c', 'ENCOLAR(c, "primero")', 'ENCOLAR(c, "ultimo")', 'ESCRIBIR DESENCOLAR(c)']), 'Una cola saca lo primero que entro.'),
        p('usar conjunto', 'CONJUNTO', 'sin duplicados', alg(['s <- {1, 1, 2}', 'ESCRIBIR "sin duplicados"']), 'Un conjunto evita duplicados.'),
        p('usar mapa', 'MAPA', '100', alg(['xp["Ada"] <- 100', 'ESCRIBIR xp["Ada"]']), 'Un mapa asocia claves con valores.'),
        p('lista enlazada conceptual', 'nodo.siguiente', 'cadena', alg(['nodo.valor <- "A"', 'nodo.siguiente.valor <- "B"', 'ESCRIBIR "cadena"']), 'Una lista enlazada conecta nodos.'),
      ],
    },
    20: {
      title: 'Errores y casos borde',
      topics: [
        p('lista vacia', 'caso vacio', '0', alg(['lista <- []', 'ESCRIBIR LONGITUD(lista)']), 'El caso vacio debe considerarse.'),
        p('valor nulo', 'NULO', 'sin dato', alg(['dato <- NULO', 'SI dato = NULO ENTONCES ESCRIBIR "sin dato" FIN_SI']), 'NULO representa ausencia de valor.'),
        p('division por cero', 'divisor distinto de cero', 'seguro', alg(['divisor <- 2', 'SI divisor != 0 ENTONCES ESCRIBIR "seguro" FIN_SI']), 'Antes de dividir se valida el divisor.'),
        p('indice fuera', 'indice valido', 'ok', alg(['a <- [5]', 'i <- 1', 'SI i >= 1 Y i <= LONGITUD(a) ENTONCES ESCRIBIR "ok" FIN_SI']), 'Validar indices evita salir del arreglo.'),
        p('limite numerico', 'limite', 'dentro', alg(['puntos <- 99', 'SI puntos <= 100 ENTONCES ESCRIBIR "dentro" FIN_SI']), 'Los limites evitan valores imposibles.'),
      ],
    },
    21: {
      title: 'Datos externos conceptuales',
      topics: [
        p('leer registros', 'LEER_REGISTROS', 'datos', alg(['registros <- LEER_REGISTROS("jugadores.csv")', 'ESCRIBIR "datos"']), 'Representa datos que vienen de fuera.'),
        p('parsear dato', 'parsear', 'numero', alg(['texto <- "42"', 'n <- ENTERO(texto)', 'ESCRIBIR "numero"']), 'Parsear transforma texto a dato util.'),
        p('validar registro', 'registro valido', 'ok', alg(['registro.nombre <- "Ada"', 'SI registro.nombre != "" ENTONCES ESCRIBIR "ok" FIN_SI']), 'Cada registro externo se valida.'),
        p('transformar datos', 'transformar', 'ADA', alg(['nombre <- MAYUSCULAS("ada")', 'ESCRIBIR nombre']), 'Transformar prepara los datos para uso.'),
        p('producir reporte', 'reporte', 'generado', alg(['total <- 3', 'ESCRIBIR "generado"']), 'Un reporte resume datos externos.'),
      ],
    },
    22: {
      title: 'Proyecto algoritmico aplicado',
      topics: [
        p('definir requisitos', 'requisitos', 'claros', alg(['requisito <- "gestionar inventario"', 'ESCRIBIR "claros"']), 'Los requisitos dicen que debe resolver el algoritmo.'),
        p('modulo de datos', 'modulo datos', 'datos listos', alg(['PROCEDIMIENTO cargarDatos()', '  ESCRIBIR "datos listos"', 'FIN_PROCEDIMIENTO', 'cargarDatos()']), 'Separar datos hace el proyecto mas claro.'),
        p('modulo de reglas', 'modulo reglas', 'regla ok', alg(['FUNCION puedeComprar(oro)', '  RETORNAR oro >= 10', 'FIN_FUNCION', 'SI puedeComprar(20) ENTONCES ESCRIBIR "regla ok" FIN_SI']), 'Las reglas concentran decisiones.'),
        p('interfaz de consola', 'menu', 'opciones', alg(['ESCRIBIR "1. Comprar"', 'ESCRIBIR "opciones"']), 'La interfaz muestra acciones.'),
        p('resumen final', 'resumen', 'entregado', alg(['ESCRIBIR "entregado"']), 'El resumen confirma el resultado del proyecto.'),
      ],
    },
    23: {
      title: 'Persistencia conceptual',
      topics: [
        p('guardar dato', 'GUARDAR', 'guardado', alg(['GUARDAR jugador EN "jugadores.dat"', 'ESCRIBIR "guardado"']), 'Persistir significa guardar para despues.'),
        p('cargar dato', 'CARGAR', 'cargado', alg(['jugadores <- CARGAR("jugadores.dat")', 'ESCRIBIR "cargado"']), 'Cargar recupera informacion guardada.'),
        p('actualizar dato', 'ACTUALIZAR', 'actualizado', alg(['ACTUALIZAR jugador.nivel <- 2', 'ESCRIBIR "actualizado"']), 'Actualizar modifica un dato existente.'),
        p('consultar dato', 'CONSULTAR', 'encontrado', alg(['resultado <- CONSULTAR jugador POR id', 'ESCRIBIR "encontrado"']), 'Consultar busca datos persistidos.'),
        p('eliminar dato', 'ELIMINAR', 'eliminado', alg(['ELIMINAR jugador CON id = 3', 'ESCRIBIR "eliminado"']), 'Eliminar quita datos cuando la regla lo permite.'),
      ],
    },
    24: {
      title: 'Robustez del algoritmo',
      topics: [
        p('definir precondicion', 'PRECONDICION', 'antes', alg(['PRECONDICION n >= 0', 'ESCRIBIR "antes"']), 'Una precondicion debe cumplirse antes de ejecutar.'),
        p('definir postcondicion', 'POSTCONDICION', 'despues', alg(['POSTCONDICION resultado >= 0', 'ESCRIBIR "despues"']), 'Una postcondicion describe que debe quedar cierto.'),
        p('mantener invariante', 'INVARIANTE', 'estable', alg(['INVARIANTE total >= 0', 'ESCRIBIR "estable"']), 'Un invariante se mantiene durante el proceso.'),
        p('usar fallback', 'fallback', 'alternativa', alg(['SI dato = NULO ENTONCES dato <- "alternativa" FIN_SI', 'ESCRIBIR dato']), 'Un fallback mantiene el flujo ante datos faltantes.'),
        p('fallar temprano', 'fail fast', 'rechazado', alg(['valido <- FALSO', 'SI NO valido ENTONCES ESCRIBIR "rechazado" FIN_SI']), 'Fallar temprano evita procesar datos invalidos.'),
      ],
    },
    25: {
      title: 'Seguridad logica',
      topics: [
        p('sanitizar entrada', 'SANITIZAR', 'limpio', alg(['entrada <- SANITIZAR(entrada)', 'ESCRIBIR "limpio"']), 'Sanitizar reduce riesgos en datos recibidos.'),
        p('proteger secreto', 'SECRETO', 'oculto', alg(['SECRETO claveApi', 'ESCRIBIR "oculto"']), 'Un secreto no debe mostrarse ni registrarse.'),
        p('verificar permiso', 'PERMISO', 'autorizado', alg(['SI usuario.TIENE_PERMISO("editar") ENTONCES ESCRIBIR "autorizado" FIN_SI']), 'El permiso decide si una accion procede.'),
        p('registrar auditoria', 'AUDITAR', 'auditado', alg(['AUDITAR(usuario, "cambio")', 'ESCRIBIR "auditado"']), 'Auditar deja rastro de acciones sensibles.'),
        p('salida segura', 'ESCAPAR_SALIDA', 'seguro', alg(['texto <- ESCAPAR_SALIDA(texto)', 'ESCRIBIR "seguro"']), 'Escapar salida evita mostrar contenido peligroso.'),
      ],
    },
    26: {
      title: 'Pruebas de escritorio',
      topics: [
        p('caso nominal', 'caso nominal', 'pasa', alg(['entrada <- 5', 'esperado <- 10', 'ESCRIBIR "pasa"']), 'El caso nominal prueba el flujo esperado.'),
        p('caso borde', 'caso borde', 'limite', alg(['entrada <- 0', 'ESCRIBIR "limite"']), 'El caso borde prueba extremos.'),
        p('resultado esperado', 'esperado', '8', alg(['esperado <- 8', 'ESCRIBIR esperado']), 'Una prueba necesita resultado esperado.'),
        p('prueba de regresion', 'regresion', 'sin volver', alg(['bug_corregido <- VERDADERO', 'SI bug_corregido ENTONCES ESCRIBIR "sin volver" FIN_SI']), 'La regresion evita que un error vuelva.'),
        p('cobertura', 'cobertura', 'ramas', alg(['ESCRIBIR "ramas"']), 'Cobertura indica que partes fueron probadas.'),
      ],
    },
    27: {
      title: 'Diseno modular',
      topics: [
        p('capa de entrada', 'capa entrada', 'entrada', alg(['PROCEDIMIENTO leerEntrada()', '  ESCRIBIR "entrada"', 'FIN_PROCEDIMIENTO', 'leerEntrada()']), 'La capa de entrada recibe datos.'),
        p('servicio de reglas', 'servicio', 'regla', alg(['FUNCION calcularTotal()', '  RETORNAR "regla"', 'FIN_FUNCION', 'ESCRIBIR calcularTotal()']), 'Un servicio concentra reglas de negocio.'),
        p('repositorio conceptual', 'repositorio', 'datos', alg(['PROCEDIMIENTO guardarJugador(jugador)', '  ESCRIBIR "datos"', 'FIN_PROCEDIMIENTO', 'guardarJugador(j)']), 'Un repositorio concentra acceso a datos.'),
        p('objeto de transferencia', 'DTO', 'simple', alg(['dto.nombre <- jugador.nombre', 'ESCRIBIR "simple"']), 'Un DTO mueve datos simples entre capas.'),
        p('configuracion', 'CONFIG', 'config lista', alg(['CONFIG maxIntentos <- 3', 'ESCRIBIR "config lista"']), 'La configuracion evita valores magicos.'),
      ],
    },
    28: {
      title: 'Complejidad y optimizacion',
      topics: [
        p('tiempo constante', 'O(1)', 'directo', alg(['arreglo <- [5, 8]', 'ESCRIBIR "directo"']), 'O(1) no crece con la cantidad de datos.'),
        p('tiempo lineal', 'O(n)', 'recorre', alg(['PARA CADA x EN lista HACER procesar(x) FIN_PARA', 'ESCRIBIR "recorre"']), 'O(n) crece con la lista.'),
        p('tiempo cuadratico', 'O(n^2)', 'doble ciclo', alg(['PARA CADA a EN lista HACER PARA CADA b EN lista HACER procesar(a,b) FIN_PARA FIN_PARA', 'ESCRIBIR "doble ciclo"']), 'Dos ciclos anidados suelen ser O(n^2).'),
        p('usar cache', 'CACHE', 'memorizado', alg(['SI CACHE.tiene(clave) ENTONCES ESCRIBIR "memorizado" FIN_SI']), 'Cache evita recalcular.'),
        p('medir antes de optimizar', 'MEDIR', 'dato real', alg(['tiempo <- MEDIR(algoritmo)', 'ESCRIBIR "dato real"']), 'Primero se mide, luego se optimiza.'),
      ],
    },
    29: {
      title: 'Permisos y reglas de negocio',
      topics: [
        p('definir rol', 'ROL', 'admin', alg(['usuario.rol <- "admin"', 'ESCRIBIR usuario.rol']), 'Un rol agrupa permisos.'),
        p('validar estado', 'ESTADO', 'activo', alg(['pedido.estado <- "activo"', 'ESCRIBIR pedido.estado']), 'El estado describe en que fase esta una entidad.'),
        p('permitir transicion', 'TRANSICION', 'pagado', alg(['SI pedido.estado = "pendiente" ENTONCES pedido.estado <- "pagado" FIN_SI', 'ESCRIBIR pedido.estado']), 'Una transicion cambia de estado con reglas.'),
        p('aplicar restriccion', 'RESTRICCION', 'cumple', alg(['SI stock >= cantidad ENTONCES ESCRIBIR "cumple" FIN_SI']), 'Una restriccion protege una regla del negocio.'),
        p('autorizar accion', 'AUTORIZAR', 'permitido', alg(['SI AUTORIZAR(usuario, "comprar") ENTONCES ESCRIBIR "permitido" FIN_SI']), 'Autorizar decide si se puede ejecutar.'),
      ],
    },
    30: {
      title: 'Patrones algoritmicos',
      topics: [
        p('usar estrategia', 'ESTRATEGIA', 'algoritmo elegido', alg(['ESTRATEGIA orden <- "rapido"', 'ESCRIBIR "algoritmo elegido"']), 'Estrategia permite cambiar algoritmo.'),
        p('crear objeto conceptual', 'FABRICA', 'creado', alg(['jugador <- FABRICA.crear("mago")', 'ESCRIBIR "creado"']), 'Fabrica centraliza creacion.'),
        p('adaptar interfaz', 'ADAPTADOR', 'compatible', alg(['dato <- ADAPTADOR.convertir(entrada)', 'ESCRIBIR "compatible"']), 'Adaptador traduce formatos.'),
        p('manejar estados', 'ESTADO', 'cambio', alg(['estado <- "pausado"', 'estado <- "jugando"', 'ESCRIBIR "cambio"']), 'El patron estado organiza comportamientos por fase.'),
        p('procesar en pipeline', 'PIPELINE', 'procesado', alg(['dato <- limpiar(dato)', 'dato <- validar(dato)', 'ESCRIBIR "procesado"']), 'Pipeline encadena pasos claros.'),
      ],
    },
    31: {
      title: 'Concurrencia conceptual',
      topics: [
        p('crear tarea', 'TAREA', 'pendiente', alg(['TAREA enviarCorreo', 'ESCRIBIR "pendiente"']), 'Una tarea representa trabajo que puede ejecutarse aparte.'),
        p('usar cola', 'COLA_TRABAJO', 'encolado', alg(['ENCOLAR(COLA_TRABAJO, tarea)', 'ESCRIBIR "encolado"']), 'Una cola organiza trabajo pendiente.'),
        p('proteger recurso', 'LOCK', 'bloqueado', alg(['LOCK inventario', 'ESCRIBIR "bloqueado"', 'UNLOCK inventario']), 'Un lock evita cambios simultaneos peligrosos.'),
        p('detectar carrera', 'condicion de carrera', 'riesgo', alg(['SI dos_tareas_modifican_mismo_dato ENTONCES ESCRIBIR "riesgo" FIN_SI']), 'Una carrera ocurre cuando el orden cambia el resultado.'),
        p('reintentar operacion', 'REINTENTAR', 'ok', alg(['REINTENTAR hasta 3 veces', 'ESCRIBIR "ok"']), 'Reintentar ayuda ante fallos temporales.'),
      ],
    },
    32: {
      title: 'Proyecto final en pseudocodigo',
      topics: [
        p('definir alcance', 'ALCANCE', 'definido', alg(['ALCANCE <- "gestor de progreso"', 'ESCRIBIR "definido"']), 'El alcance evita construir de mas.'),
        p('disenar modulos', 'MODULOS', 'modular', alg(['MODULOS <- ["entrada", "reglas", "datos"]', 'ESCRIBIR "modular"']), 'Los modulos separan responsabilidades.'),
        p('escribir algoritmo principal', 'ALGORITMO PRINCIPAL', 'flujo final', alg(['ALGORITMO PRINCIPAL', '  leerEntrada()', '  procesar()', '  mostrarSalida()', 'FIN_ALGORITMO', 'ESCRIBIR "flujo final"']), 'El algoritmo principal coordina todo.'),
        p('preparar pruebas finales', 'PRUEBAS', 'validado', alg(['PRUEBAS <- ["nominal", "borde", "error"]', 'ESCRIBIR "validado"']), 'Un proyecto final necesita pruebas variadas.'),
        p('entregar solucion', 'ENTREGA', 'listo', alg(['ENTREGA <- "documentada"', 'ESCRIBIR "listo"']), 'La entrega incluye algoritmo, pruebas y explicacion.'),
      ],
    },
  };

  function pseudoOutput(value, concept, desc) {
    return alg([`// ${concept}`, `// ${desc}`, `ESCRIBIR "${value}"`]);
  }

  function wrongOptions(index) {
    const groups = [
      ['Elimina la necesidad de pensar el algoritmo.', 'Solo cambia el color del texto.', 'Hace que todos los lenguajes usen la misma sintaxis.'],
      ['Borra automaticamente los datos.', 'Convierte errores en aciertos.', 'Solo sirve para el nivel facil.'],
      ['Ignora el orden de ejecucion.', 'Reemplaza las pruebas.', 'Evita validar entradas.'],
      ['Siempre mejora rendimiento sin medir.', 'Guarda contrasenas visibles.', 'Hace que los ciclos terminen solos.'],
      ['Impide traducir a un lenguaje real.', 'Duplica instrucciones sin razon.', 'No tiene relacion con la logica.'],
    ];
    return groups[index % groups.length];
  }

  function makeLevel(level, def) {
    const out = [];
    def.topics.forEach((topic, i) => {
      const concept = `${def.title}: ${topic.label}`;
      const correctMc = `${topic.token} representa "${topic.label}" dentro del pseudocodigo.`;
      const remember = `${topic.label} se aprende en pseudocodigo para separar la logica de la sintaxis de C, JavaScript, Python, PHP o MySQL.`;

      out.push({
        type: 'output',
        concept,
        code: pseudoOutput(topic.result, topic.label, topic.desc),
        question: 'Que imprime este pseudocodigo?',
        accept: [topic.result],
        answer: topic.result,
        hints: ['Busca la instruccion ESCRIBIR.', `El concepto del reto es: ${topic.label}.`],
        good: 'Seguiste la salida del algoritmo sin distraerte con la notacion.',
        confuse: 'En pseudocodigo importa el orden de ideas; la sintaxis exacta es flexible.',
        steps: [`Tema: ${def.title}.`, `Concepto: ${topic.label}.`, `La salida indicada por ESCRIBIR es: ${topic.result}.`],
        remember,
      });

      out.push({
        type: 'fill',
        concept,
        code: `// Completa la pieza principal para: ${topic.label}\n___\n\n${topic.model}`,
        question: `Que palabra, idea o patron completa "${topic.label}"?`,
        accept: [topic.token],
        answer: topic.token,
        hints: [`Piensa en el nombre logico del concepto: ${topic.label}.`, `La pieza esperada empieza por: ${topic.token[0]}.`],
        good: 'Identificaste la pieza logica que sostiene el algoritmo.',
        confuse: 'No necesitas copiar todo el algoritmo; solo la pieza solicitada.',
        steps: [`Concepto: ${topic.label}.`, `Pieza esperada: ${topic.token}.`, `Modelo: ${topic.model}`],
        remember,
      });

      out.push({
        type: 'mc',
        concept,
        code: topic.model,
        question: `Que describe mejor "${topic.token}"?`,
        options: [correctMc, ...wrongOptions(i)],
        accept: ['a', '1', correctMc],
        answer: 'a',
        hints: ['Descarta opciones que prometen magia o saltarse el razonamiento.', 'La correcta conecta la pieza con su funcion en el algoritmo.'],
        good: 'Relacionaste el nombre del concepto con su uso.',
        confuse: 'Pseudocodigo no depende de una palabra universal; aqui buscamos la intencion.',
        steps: [`Pieza: ${topic.token}.`, `Uso: ${topic.label}.`, `Descripcion correcta: ${correctMc}`],
        remember,
      });

      out.push({
        type: 'code',
        concept,
        code: '// Escribe tu pseudocodigo aqui',
        question: `Escribe un pseudocodigo breve que use "${topic.token}" para ${topic.label}.`,
        accept: [],
        answer: topic.model,
        selfCheck: true,
        hints: ['Hazlo pequeno: entrada, proceso y salida bastan para practicar.', `Incluye o representa esta pieza: ${topic.token}.`],
        good: 'Convertiste la idea en pasos claros.',
        confuse: 'No hace falta usar una sintaxis unica; compara tu logica con el modelo.',
        steps: [`Define la intencion: ${topic.label}.`, `Incluye: ${topic.token}.`, 'Revisa si tu flujo tiene orden claro y salida verificable.'],
        remember,
      });
    });

    if (out.length !== 20) throw new Error(`Pseudocodigo nivel ${level} debe tener 20 retos`);
    return out;
  }

  Object.keys(LEVELS).forEach(level => {
    CONTENT.pseudo[Number(level)] = makeLevel(Number(level), LEVELS[level]);
  });
})();
