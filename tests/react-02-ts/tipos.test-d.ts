// Tests de tipos del bonus react-02-ts. Se ejecutan con: npm run test:tipos
// Los nombres «describe > test» son los que IkasBot compara: no los cambies.
import { describe, expectTypeOf, test } from 'vitest';
import type {
  BotonAccionProps,
  CombateProps,
  EntradaRegistro,
  Monstruo,
} from '../../src/tipos/combate';
import type { Heroe } from '../../src/tipos/heroe';

describe('Tipos de react-02', () => {
  test('Monstruo tiene todos sus campos con el tipo correcto', () => {
    expectTypeOf<Monstruo>().toEqualTypeOf<{
      nombre: string;
      avatar: string;
      vidaMax: number;
      ataque: number;
      defensa: number;
    }>();
  });

  test('EntradaRegistro tiene id y texto', () => {
    expectTypeOf<EntradaRegistro>().toEqualTypeOf<{ id: string; texto: string }>();
  });

  test('onAccion es una función sin parámetros que no devuelve nada', () => {
    expectTypeOf<BotonAccionProps['onAccion']>().toEqualTypeOf<() => void>();
  });

  test('BotonAccionProps tiene deshabilitado opcional', () => {
    expectTypeOf<BotonAccionProps>().toEqualTypeOf<{
      texto: string;
      icono: string;
      onAccion: () => void;
      deshabilitado?: boolean;
    }>();
  });

  test('CombateProps recibe el héroe, el monstruo, las pociones y las funciones para avisar al padre', () => {
    expectTypeOf<CombateProps>().toEqualTypeOf<{
      heroe: Heroe;
      monstruo: Monstruo;
      pociones: number;
      onCambiarVida: (vida: number) => void;
      onBeberPocion: () => void;
      onVictoria: () => void;
    }>();
    expectTypeOf<CombateProps['monstruo']>().not.toBeAny();
  });
});
