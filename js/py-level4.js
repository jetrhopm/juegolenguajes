/* =========================================================================
   LA MAZMORRA DEL CÓDIGO · Python · NIVEL 4 — Control de flujo
   break, continue, return. En Python las funciones se definen con def y :,
   con el cuerpo indentado. break/continue/return igual que en los otros.
   ========================================================================= */
CONTENT.python[4] = [
  {
    type: 'output', concept: 'break (salir del ciclo)',
    code:
`for i in range(10):
    if i == 3:
        break
    print(i)`,
    question: '¿Qué imprime, en orden?',
    accept: ['012', '0 1 2'], answer: '012',
    compare: { note: 'break es igual en todos.', langs: [{ id: 'c', code: `if (i == 3) break;   // C` }, { id: 'js', code: `if (i === 3) break;   // JS` }] },
    hints: ['break corta el ciclo.'], good: 'break detiene el ciclo.', confuse: 'En i==3 rompe.', steps: ['0,1,2.'],
    remember: 'break termina el ciclo de inmediato.'
  },
  {
    type: 'output', concept: 'continue (saltar una iteración)',
    code:
`for i in range(5):
    if i == 2:
        continue
    print(i)`,
    question: '¿Qué imprime, en orden?',
    accept: ['0134', '0 1 3 4'], answer: '0134',
    compare: { note: 'continue idéntico a los otros.', langs: [{ id: 'c', code: `// C: 0134` }, { id: 'js', code: `// JS: 0134` }] },
    hints: ['Salta el 2.'], good: 'continue salta solo esa vuelta.', confuse: 'Se omite el 2.', steps: ['0,1 luego 3,4.'],
    remember: 'continue salta el resto de ESA vuelta.'
  },
  {
    type: 'output', concept: 'break al final del cuerpo',
    code:
`for i in range(1, 6):
    print(i)
    if i == 2:
        break`,
    question: '¿Qué imprime, en orden?',
    accept: ['12', '1 2'], answer: '12',
    compare: { note: 'El orden print/break importa.', langs: [{ id: 'c', code: `// C: 1 2` }, { id: 'js', code: `// JS: 1 2` }] },
    hints: ['Imprime antes de romper.'], good: 'El orden importa.', confuse: 'El 2 sí sale.', steps: ['1, 2, luego break.'],
    remember: 'El efecto de break depende de su posición.'
  },
  {
    type: 'value', concept: '¿Dónde se detiene?',
    code:
`for i in range(100):
    if i == 7:
        break`,
    question: '¿Cuánto vale i al salir?',
    accept: ['7'], answer: '7',
    compare: { note: 'Igual que en los otros.', langs: [{ id: 'c', code: `// C: i = 7` }, { id: 'js', code: `// JS: 7` }] },
    hints: ['Rompe en i==7.'], good: 'i conserva el valor del break.', confuse: 'i = 7.', steps: ['Rompe en 7.'],
    remember: 'Tras break, el contador conserva su valor.'
  },
  {
    type: 'output', concept: 'continue para saltar pares',
    code:
`for i in range(1, 6):
    if i % 2 == 0:
        continue
    print(i)`,
    question: '¿Qué imprime, en orden?',
    accept: ['135', '1 3 5'], answer: '135',
    compare: { note: 'Igual que en los otros.', langs: [{ id: 'c', code: `// C: 1 3 5` }, { id: 'js', code: `// JS: 1 3 5` }] },
    hints: ['Quedan los impares.'], good: 'Filtraste con continue.', confuse: 'Salta 2 y 4.', steps: ['1,3,5.'],
    remember: 'continue + condición = procesar solo algunos.'
  },
  {
    type: 'output', concept: 'return termina la función',
    code:
`def valor():
    return 5
    # lo de abajo nunca corre

print(valor())`,
    question: '¿Qué imprime?',
    accept: ['5'], answer: '5',
    compare: { note: 'return corta la función igual que en los otros. En Python la función se define con def y : .',
      langs: [{ id: 'c', code: `int valor(){ return 5; }   // C` }, { id: 'js', code: `function valor(){ return 5; }   // JS` }] },
    hints: ['return entrega y sale.'], good: 'return corta la ejecución.', confuse: 'Lo posterior no corre.', steps: ['valor() = 5.'],
    remember: 'En Python las funciones se definen con def nombre(): y el cuerpo indentado.'
  },
  {
    type: 'output', concept: 'break en while True',
    code:
`i = 0
while True:
    if i >= 3:
        break
    print(i)
    i += 1`,
    question: '¿Qué imprime, en orden?',
    accept: ['012', '0 1 2'], answer: '012',
    compare: { note: 'En Python se escribe while True (con mayúscula); en C while(1), en JS while(true).',
      langs: [{ id: 'c', code: `while (1) {...}   // C` }, { id: 'js', code: `while (true) {...}   // JS` }] },
    hints: ['¿Cuándo rompe?'], good: 'Controlaste un while "infinito".', confuse: '0,1,2 y rompe.', steps: ['i>=3 → break.'],
    remember: 'while True + break: el break define la salida.'
  },
  {
    type: 'value', concept: 'Acumular hasta romper',
    code:
`s = 0
for i in range(1, 11):
    s += i
    if s >= 10:
        break`,
    question: '¿Cuánto vale s al salir?',
    accept: ['10'], answer: '10',
    compare: { note: 'Igual que en los otros.', langs: [{ id: 'c', code: `// C: 10` }, { id: 'js', code: `// JS: 10` }] },
    hints: ['1,3,6,10.'], good: 'Detuviste al llegar a la meta.', confuse: 'Rompe en 10.', steps: ['s=1,3,6,10.'],
    remember: 'break detiene al alcanzar una meta.'
  },
  {
    type: 'output', concept: 'continue antes de acumular',
    code:
`s = 0
for i in range(1, 6):
    if i == 3:
        continue
    s += i
print(s)`,
    question: '¿Qué imprime?',
    accept: ['12'], answer: '12',
    compare: { note: 'Igual que en los otros.', langs: [{ id: 'c', code: `// C: 12` }, { id: 'js', code: `// JS: 12` }] },
    hints: ['Salta el 3.'], good: 'continue salta el acumulador.', confuse: '12.', steps: ['1+2+4+5 = 12.'],
    remember: 'continue salta lo que viene después en esa vuelta.'
  },
  {
    type: 'output', concept: 'return de un contador',
    code:
`def contar():
    c = 0
    for i in range(4):
        c += 1
    return c

print(contar())`,
    question: '¿Qué imprime?',
    accept: ['4'], answer: '4',
    compare: { note: 'Igual que en los otros.', langs: [{ id: 'c', code: `// C: 4` }, { id: 'js', code: `// JS: 4` }] },
    hints: ['4 vueltas.'], good: 'Devolviste un valor calculado.', confuse: '4.', steps: ['c = 4.'],
    remember: 'Una función puede calcular en un ciclo y devolverlo.'
  },
  {
    type: 'output', concept: 'continue con varios valores',
    code:
`for i in range(1, 7):
    if i == 2 or i == 4:
        continue
    print(i)`,
    question: '¿Qué imprime, en orden?',
    accept: ['1356', '1 3 5 6'], answer: '1356',
    compare: { note: 'Igual que en los otros (con or).', langs: [{ id: 'c', code: `if (i==2 || i==4) continue;   // C` }, { id: 'js', code: `// JS: ||` }] },
    hints: ['Salta 2 y 4.'], good: 'Saltaste varios valores.', confuse: 'Quedan 1,3,5,6.', steps: ['Omite 2 y 4.'],
    remember: 'continue puede combinar casos con or.'
  },
  {
    type: 'output', concept: 'return temprano (función booleana)',
    code:
`def es_par(n):
    if n % 2 == 0:
        return 1
    return 0

print(es_par(7))`,
    question: '¿Qué imprime?',
    accept: ['0'], answer: '0',
    compare: { note: 'Igual que en los otros.', langs: [{ id: 'c', code: `// C: 0` }, { id: 'js', code: `// JS: 0` }] },
    hints: ['7 no es par.'], good: 'Seguiste los return.', confuse: '7%2≠0 → 0.', steps: ['return 0.'],
    remember: 'Un return temprano sale en cuanto se conoce la respuesta.'
  },
  {
    type: 'value', concept: 'Romper en el primero que cumple',
    code:
`for i in range(1, 21):
    if i * i >= 30:
        break`,
    question: '¿Cuánto vale i al salir?',
    accept: ['6'], answer: '6',
    compare: { note: 'Igual que en los otros.', langs: [{ id: 'c', code: `// C: i = 6 (6²=36)` }, { id: 'js', code: `// JS: 6` }] },
    hints: ['5²=25, 6²=36.'], good: 'break como búsqueda.', confuse: '6²=36 ≥ 30 → i=6.', steps: ['i=6.'],
    remember: 'break encuentra el "primero que cumple".'
  },
  {
    type: 'fill', concept: 'Completar: saltar múltiplos de 3',
    code:
`for i in range(1, 10):
    if i % 3 == 0:
        ___     # saltar 3, 6, 9
    print(i)`,
    question: 'Escribe la palabra clave que va en el espacio.',
    accept: ['continue'], answer: 'continue',
    compare: { note: 'Misma palabra clave que en los otros.', langs: [{ id: 'c', code: `continue;   // C` }, { id: 'js', code: `// JS: continue` }] },
    hints: ['Saltar esa vuelta, no cortar.'], good: 'Elegiste saltar sin terminar.', confuse: 'break cortaría todo.', steps: ['continue.'],
    remember: 'continue = saltar esta vuelta; break = terminar.'
  },
  {
    type: 'mc', concept: 'break vs continue (confusión)',
    code:
`# Objetivo: imprimir los impares 1 3 5
for i in range(1, 6):
    if i % 2 == 0:
        break   # <-- bug
    print(i)`,
    question: '¿Por qué NO imprime 1 3 5?',
    options: ['Usa break: en el primer par (2) corta el ciclo y nunca llega a 3 y 5; debería ser continue.', 'print solo imprime una vez.', 'El for empieza en 1.', 'Falta declarar i.'],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Mismo bug que en los otros.', langs: [{ id: 'c', code: `// C: igual` }, { id: 'js', code: `// JS: igual` }] },
    hints: ['¿Qué pasa en i==2?'], good: 'Distinguiste break de continue.', confuse: 'break aborta; continue saltaría.', steps: ['i=2 break.', 'Debió usar continue.'],
    remember: 'Para saltar y seguir usa continue; break aborta todo.'
  },
  {
    type: 'output', concept: 'continue y break juntos',
    code:
`s = 0
for i in range(1, 11):
    if i % 2 == 0:
        continue
    if i > 7:
        break
    s += i
print(s)`,
    question: '¿Qué imprime?',
    accept: ['16'], answer: '16',
    compare: { note: 'Igual que en los otros.', langs: [{ id: 'c', code: `// C: impares 1,3,5,7 → 16` }, { id: 'js', code: `// JS: 16` }] },
    hints: ['Impares 1,3,5,7.'], good: 'Coordinaste continue y break.', confuse: 'En i=9 rompe antes de sumar.', steps: ['1+3+5+7 = 16.'],
    remember: 'continue filtra, break define la salida.'
  },
  {
    type: 'output', concept: 'return de una suma',
    code:
`def suma(n):
    s = 0
    for i in range(1, n + 1):
        s += i
    return s

print(suma(4))`,
    question: '¿Qué imprime?',
    accept: ['10'], answer: '10',
    compare: { note: 'En Python range(1, n+1) da 1..n.', langs: [{ id: 'c', code: `// C: 10` }, { id: 'js', code: `// JS: 10` }] },
    hints: ['1+2+3+4.'], good: 'Ciclo + acumulador + return.', confuse: '10.', steps: ['suma(4) = 10.'],
    remember: 'Una función encapsula un ciclo y devuelve su resultado.'
  },
  {
    type: 'output', concept: 'break en ciclos anidados',
    code:
`c = 0
for i in range(5):
    for j in range(5):
        if i + j == 3:
            break
        c += 1
print(c)`,
    question: '¿Qué imprime?',
    accept: ['11'], answer: '11',
    compare: { note: 'break afecta solo al for interno, igual que en los otros.', langs: [{ id: 'c', code: `// C: 11` }, { id: 'js', code: `// JS: 11` }] },
    hints: ['break corta solo el interno.'], good: 'break afecta el ciclo más interno.', confuse: '3+2+1+0+5 = 11.', steps: ['Total 11.'],
    remember: 'break solo sale del ciclo más interno.'
  },
  {
    type: 'code', concept: 'Escribir un break',
    code: '# (sin código previo)',
    question: 'Escribe en Python: un for de i en range(10) que se detenga (break) cuando i sea 5.',
    accept: [], answer:
`for i in range(10):
    if i == 5:
        break
    print(i)`,
    selfCheck: true,
    compare: { note: 'Mismo patrón; con range y :.', langs: [{ id: 'c', code: `if (i == 5) break;   // C` }, { id: 'js', code: `// JS: if (i === 5) break;` }] },
    hints: ['if i == 5: break.'], good: 'Pusiste la condición de corte.', confuse: 'El break va dentro de un if.', steps: ['if i == 5:', '    break'],
    remember: 'Patrón: if condición: break (dentro del ciclo).'
  },
  {
    type: 'output', concept: 'Mini reto de juego (vidas y turnos)',
    code:
`vidas = 3
for turno in range(1, 11):
    vidas -= 1
    if vidas == 0:
        break
print(turno)`,
    question: '¿En qué turno termina?',
    accept: ['3'], answer: '3',
    compare: { note: 'Mismo mini-juego.', langs: [{ id: 'c', code: `// C: turno = 3` }, { id: 'js', code: `// JS: 3` }] },
    hints: ['Cada turno pierde una vida.'], good: 'Modelaste el fin con break.', confuse: 'vidas 3→2→1→0 en turno 3.', steps: ['turno = 3.'],
    remember: 'break termina la partida al cumplir la derrota.'
  },
];
