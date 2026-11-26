// Bonus de TypeScript de react-08 (tarea react-08-ts).
// Comprueba tu trabajo con `npm run test:tipos`.
import type { ReactNode } from 'react';

// TODO TS 8.a: Lo que devuelve la Action de la inscripción. Es una unión de tres objetos:
//   - { tipo: 'inicial' } (todavía no se ha enviado nada),
//   - { tipo: 'ok', mensaje: texto },
//   - { tipo: 'error', mensaje: texto }.
// Con la unión, TypeScript no te deja leer `mensaje` sin comprobar antes el tipo
// (tema 14, "Tipar useReducer": es una «unión discriminada»).
export type EstadoInscripcion = any;

// TODO TS 8.b: Un rumor del tablón: id y texto (texto) y enviando (booleano, OPCIONAL: solo lo
// llevan los rumores provisionales de useOptimistic).
export type Rumor = any;

// TODO TS 8.c: Props de <BotonEnviar>: children, cualquier cosa que React sepa pintar.
export type BotonEnviarProps = any;
