// Tests de tipos del bonus react-04-ts. Se ejecutan con: npm run test:tipos
// Los nombres «describe > test» son los que IkasBot compara: no los cambies.
import { describe, expectTypeOf, test } from 'vitest';
import type { CrearHeroeProps, DatosFormulario, Errores } from '../../src/tipos/formulario';
import type { ClaseHeroe, Heroe } from '../../src/tipos/heroe';

describe('Tipos de react-04', () => {
  test('DatosFormulario guarda los números como texto', () => {
    expectTypeOf<DatosFormulario>().toEqualTypeOf<{
      nombre: string;
      clase: ClaseHeroe;
      avatar: string;
      ataque: string;
      defensa: string;
    }>();
  });

  test('Errores puede tener mensaje de nombre y de puntos, ambos opcionales', () => {
    expectTypeOf<Errores>().toEqualTypeOf<{ nombre?: string; puntos?: string }>();
    expectTypeOf<{}>().toExtend<Errores>();
  });

  test('onCrear recibe un Heroe', () => {
    expectTypeOf<CrearHeroeProps>().toEqualTypeOf<{ onCrear: (heroe: Heroe) => void }>();
    expectTypeOf<CrearHeroeProps>().not.toBeAny();
  });
});
