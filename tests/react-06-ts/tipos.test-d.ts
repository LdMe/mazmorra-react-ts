// Tests de tipos del bonus react-06-ts. Se ejecutan con: npm run test:tipos
// Los nombres «describe > test» son los que IkasBot compara: no los cambies.
import type { useParams } from 'react-router';
import { describe, expectTypeOf, test } from 'vitest';
import type { MonstruoApi } from '../../src/tipos/api';
import type { FiltroFichas, ParamsFicha } from '../../src/tipos/rutas';

describe('Tipos de react-06', () => {
  test('ParamsFicha tiene un id de tipo texto', () => {
    expectTypeOf<ParamsFicha>().toEqualTypeOf<{ id: string }>();
  });

  test('con useParams<ParamsFicha>(), el id es texto o undefined', () => {
    expectTypeOf<ParamsFicha['id']>().toEqualTypeOf<string>();
    type Parametros = ReturnType<typeof useParams<ParamsFicha>>;
    expectTypeOf<Parametros['id']>().toEqualTypeOf<string | undefined>();
  });

  test('FiltroFichas recibe fichas y un texto y devuelve fichas', () => {
    expectTypeOf<FiltroFichas>().toEqualTypeOf<
      (fichas: MonstruoApi[], texto: string) => MonstruoApi[]
    >();
    expectTypeOf<FiltroFichas>().parameter(1).toEqualTypeOf<string>();
  });
});
