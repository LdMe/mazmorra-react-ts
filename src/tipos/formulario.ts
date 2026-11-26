// Bonus de TypeScript de react-04 (tarea react-04-ts).
// Comprueba tu trabajo con `npm run test:tipos`.
import type { ClaseHeroe, Heroe } from './heroe';

// TODO TS 4.a: Los datos del formulario: nombre, avatar, ataque y defensa son texto
// (¡también los números! Un <input> siempre da texto) y clase es una ClaseHeroe.
export type DatosFormulario = any;

// TODO TS 4.b: Los errores son un objeto que PUEDE tener un mensaje (texto) en `nombre` y otro
// en `puntos`, o ninguno. Pista: Partial<...> hace opcionales todos los campos.
export type Errores = any;

// TODO TS 4.c: Props de <CrearHeroe>: onCrear, una función que recibe un Heroe y no devuelve nada.
export type CrearHeroeProps = any;
