// Tests de tipos del bonus react-01-ts. Se ejecutan con: npm run test:tipos
// Los nombres «describe > test» son los que IkasBot compara: no los cambies.
import type { ReactNode } from 'react';
import { describe, expectTypeOf, test } from 'vitest';
import type {
  ClaseHeroe,
  HeroCardProps,
  Heroe,
  PanelProps,
  StatProps,
} from '../../src/tipos/heroe';

describe('Tipos de react-01', () => {
  test('ClaseHeroe solo admite Guerrera, Mago o Pícaro', () => {
    expectTypeOf<ClaseHeroe>().toEqualTypeOf<'Guerrera' | 'Mago' | 'Pícaro'>();
  });

  test('Heroe tiene todos sus campos con el tipo correcto', () => {
    expectTypeOf<Heroe>().toEqualTypeOf<{
      nombre: string;
      clase: ClaseHeroe;
      nivel: number;
      avatar: string;
      vida: number;
      vidaMax: number;
      ataque: number;
      defensa: number;
    }>();
  });

  test('StatProps tiene el icono opcional', () => {
    expectTypeOf<StatProps>().toEqualTypeOf<{ etiqueta: string; valor: number; icono?: string }>();
  });

  test('PanelProps acepta cualquier contenido como children', () => {
    expectTypeOf<PanelProps>().toEqualTypeOf<{ titulo: string; children: ReactNode }>();
  });

  test('HeroCardProps recibe un Heroe', () => {
    expectTypeOf<HeroCardProps>().toEqualTypeOf<{ heroe: Heroe }>();
    expectTypeOf<HeroCardProps['heroe']>().not.toBeAny();
  });
});
