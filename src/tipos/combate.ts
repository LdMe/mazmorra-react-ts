// Bonus de TypeScript de react-02 (tarea react-02-ts).
// Comprueba tu trabajo con `npm run test:tipos`.
import type { Heroe } from './heroe';

// TODO TS 2.a: Un monstruo tiene nombre y avatar (texto) y vidaMax, ataque y defensa (números).
// Mira src/datos/monstruos.ts.
export type Monstruo = any;

// TODO TS 2.b: Cada línea del registro de combate tiene un id y un texto (los dos, texto).
export type EntradaRegistro = any;

// TODO TS 2.c: Props de <BotonAccion>: texto e icono (texto), onAccion (una función que no
// recibe nada y no devuelve nada) y deshabilitado (booleano, OPCIONAL).
export type BotonAccionProps = any;

// TODO TS 2.d: Props de <Combate>: un heroe (Heroe), un monstruo (Monstruo), pociones (número)
// y tres funciones que no devuelven nada: onCambiarVida, que recibe la vida nueva del héroe
// (número), y onBeberPocion y onVictoria, que no reciben nada.
export type CombateProps = any;
