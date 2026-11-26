// Tests de tipos del bonus react-05-ts. Se ejecutan con: npm run test:tipos
// Los nombres «describe > test» son los que IkasBot compara: no los cambies.
import { describe, expectTypeOf, test } from 'vitest';
import type { BestiarioProps, MonstruoApi } from '../../src/tipos/api';
import type { Monstruo } from '../../src/tipos/combate';

describe('Tipos de react-05', () => {
  test('MonstruoApi tiene los campos de Monstruo más id y descripcion', () => {
    expectTypeOf<MonstruoApi>().toEqualTypeOf<{
      id: number;
      nombre: string;
      avatar: string;
      vidaMax: number;
      ataque: number;
      defensa: number;
      descripcion: string;
    }>();
  });

  test('un MonstruoApi sirve donde se espera un Monstruo', () => {
    expectTypeOf<MonstruoApi>().toExtend<Monstruo>();
    expectTypeOf<MonstruoApi>().not.toBeAny();
  });

  test('onElegir recibe un MonstruoApi', () => {
    expectTypeOf<BestiarioProps>().toEqualTypeOf<{ onElegir: (monstruo: MonstruoApi) => void }>();
    expectTypeOf<BestiarioProps['onElegir']>().parameter(0).not.toBeAny();
  });
});
