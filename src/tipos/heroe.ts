// Bonus de TypeScript de react-01 (tarea react-01-ts).
// Mientras no los completes, los tipos valen `any`: la aplicación funciona igual,
// pero TypeScript no te avisa de nada. Comprueba tu trabajo con `npm run test:tipos`.
import type { ReactNode } from 'react';

// TODO TS 1.a: Las clases de héroe posibles son exactamente 'Guerrera', 'Mago' y 'Pícaro'.
// Pista: una unión de literales de texto (capítulo de TypeScript, "Tipar props").
export type ClaseHeroe = any;

// TODO TS 1.b: Un héroe tiene nombre (texto), clase (ClaseHeroe), nivel, vida, vidaMax,
// ataque y defensa (números) y avatar (texto: un emoji). Mira src/datos/heroes.ts.
export type Heroe = any;

// TODO TS 1.c: Props de <Stat>: etiqueta (texto), valor (número) e icono (texto, OPCIONAL).
export type StatProps = any;

// TODO TS 1.d: Props de <Panel>: titulo (texto) y children (cualquier cosa que React pueda pintar).
export type PanelProps = any;

// TODO TS 1.e: Props de <HeroCard>: un único campo heroe de tipo Heroe.
export type HeroCardProps = any;
