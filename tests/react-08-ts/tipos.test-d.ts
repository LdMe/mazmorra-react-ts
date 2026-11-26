// Tests de tipos del bonus react-08-ts. Se ejecutan con: npm run test:tipos
// Los nombres «describe > test» son los que IkasBot compara: no los cambies.
import type { ReactNode } from 'react';
import { describe, expectTypeOf, test } from 'vitest';
import type { BotonEnviarProps, EstadoInscripcion, Rumor } from '../../src/tipos/gremio';

describe('Tipos de react-08', () => {
  test('EstadoInscripcion es una unión de inicial, ok y error', () => {
    expectTypeOf<EstadoInscripcion>().toEqualTypeOf<
      { tipo: 'inicial' } | { tipo: 'ok'; mensaje: string } | { tipo: 'error'; mensaje: string }
    >();
  });

  test('un Rumor tiene id y texto, y enviando es opcional', () => {
    expectTypeOf<Rumor>().toEqualTypeOf<{ id: string; texto: string; enviando?: boolean }>();
    expectTypeOf<{ id: string; texto: string }>().toExtend<Rumor>();
  });

  test('BotonEnviar recibe children', () => {
    expectTypeOf<BotonEnviarProps>().toEqualTypeOf<{ children: ReactNode }>();
  });
});
