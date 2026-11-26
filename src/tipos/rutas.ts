// Bonus de TypeScript de react-06 (tarea react-06-ts).
// Comprueba tu trabajo con `npm run test:tipos`.
import type { MonstruoApi } from './api';

// TODO TS 6.a: Los parámetros de la ruta de la ficha (`bestiario/:id`): un id de tipo texto.
// En la URL todo es texto, aunque sea un número. Úsalo en FichaMonstruo con useParams<ParamsFicha>().
// Pista: escríbelo con `type ParamsFicha = { ... }`, no con interface: useParams pide un tipo que
// encaje con Record<string, string | undefined>, y las interfaces no lo hacen.
export type ParamsFicha = any;

// TODO TS 6.b: El tipo de una función que recibe una lista de MonstruoApi y un texto, y devuelve
// otra lista de MonstruoApi. Mira cómo se usa en src/logica/bestiario.ts.
export type FiltroFichas = any;
