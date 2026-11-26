// Tests de tipos del bonus react-07-ts. Se ejecutan con: npm run test:tipos
// Los nombres «describe > test» son los que IkasBot compara: no los cambies.
import type { ReactNode } from 'react';
import { describe, expectTypeOf, test } from 'vitest';
import type {
  AccionMonedero,
  EstadoMonedero,
  MonederoProviderProps,
  ValorMonedero,
} from '../../src/tipos/monedero';
import type { Objeto } from '../../src/tipos/objetos';

describe('Tipos de react-07', () => {
  test('EstadoMonedero tiene el oro y las compras', () => {
    expectTypeOf<EstadoMonedero>().toEqualTypeOf<{ oro: number; compras: Objeto[] }>();
  });

  test('AccionMonedero es una unión de GANAR, COMPRAR y REINICIAR', () => {
    expectTypeOf<AccionMonedero>().toEqualTypeOf<
      | { type: 'GANAR'; payload: number }
      | { type: 'COMPRAR'; payload: Objeto }
      | { type: 'REINICIAR' }
    >();
  });

  test('según el type, el payload tiene su tipo', () => {
    expectTypeOf<Extract<AccionMonedero, { type: 'GANAR' }>['payload']>().toEqualTypeOf<number>();
    expectTypeOf<Extract<AccionMonedero, { type: 'COMPRAR' }>['payload']>().toEqualTypeOf<Objeto>();
  });

  test('ValorMonedero tiene el estado y las funciones ganar y comprar', () => {
    expectTypeOf<ValorMonedero>().toEqualTypeOf<{
      oro: number;
      compras: Objeto[];
      ganar: (cantidad: number) => void;
      comprar: (objeto: Objeto) => void;
    }>();
  });

  test('MonederoProvider recibe children', () => {
    expectTypeOf<MonederoProviderProps>().toEqualTypeOf<{ children: ReactNode }>();
  });
});
