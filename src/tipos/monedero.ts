// Bonus de TypeScript de react-07 (tarea react-07-ts).
// Comprueba tu trabajo con `npm run test:tipos`.
import type { ReactNode } from 'react';
import type { Objeto } from './objetos';

// TODO TS 7.a: El estado del monedero: el oro (número) y las compras (una lista de Objeto).
export type EstadoMonedero = any;

// TODO TS 7.b: Las acciones del reducer. Es una unión de tres objetos, y `type` dice cuál es:
//   - { type: 'GANAR', payload: número }
//   - { type: 'COMPRAR', payload: Objeto }
//   - { type: 'REINICIAR' } (sin payload)
// Con esta unión, dentro de cada `case` del switch TypeScript sabe qué tipo tiene el payload
// (tema 14, "Tipar useReducer": es una «unión discriminada»).
export type AccionMonedero = any;

// TODO TS 7.c: Lo que comparte el contexto: oro y compras (como en EstadoMonedero), y dos
// funciones que no devuelven nada: ganar, que recibe una cantidad (número), y comprar, que
// recibe un Objeto.
// Pista: puedes reutilizar EstadoMonedero con `interface ValorMonedero extends EstadoMonedero`.
export type ValorMonedero = any;

// TODO TS 7.d: Props de <MonederoProvider>: children, cualquier cosa que React sepa pintar.
export type MonederoProviderProps = any;
