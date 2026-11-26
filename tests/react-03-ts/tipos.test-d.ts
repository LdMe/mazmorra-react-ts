// Tests de tipos del bonus react-03-ts. Se ejecutan con: npm run test:tipos
// Los nombres «describe > test» son los que IkasBot compara: no los cambies.
import { describe, expectTypeOf, test } from 'vitest';
import type {
  Filtro,
  InventarioProps,
  Objeto,
  ObjetoItemProps,
  Rareza,
  TipoObjeto,
} from '../../src/tipos/objetos';

describe('Tipos de react-03', () => {
  test('TipoObjeto admite los cuatro tipos', () => {
    expectTypeOf<TipoObjeto>().toEqualTypeOf<'arma' | 'armadura' | 'pocion' | 'tesoro'>();
  });

  test('Rareza admite las cuatro rarezas', () => {
    expectTypeOf<Rareza>().toEqualTypeOf<'comun' | 'rara' | 'epica' | 'legendaria'>();
  });

  test('Objeto tiene todos sus campos con el tipo correcto', () => {
    expectTypeOf<Objeto>().toEqualTypeOf<{
      id: string;
      nombre: string;
      icono: string;
      tipo: TipoObjeto;
      rareza: Rareza;
      valor: number;
    }>();
  });

  test('Filtro es un tipo de objeto o todos', () => {
    expectTypeOf<Filtro>().toEqualTypeOf<TipoObjeto | 'todos'>();
    expectTypeOf<Filtro>().not.toBeAny();
  });

  test('onVender recibe un id de texto', () => {
    expectTypeOf<ObjetoItemProps>().toEqualTypeOf<{
      objeto: Objeto;
      onVender: (id: string) => void;
    }>();
  });

  test('InventarioProps recibe una lista de objetos', () => {
    expectTypeOf<InventarioProps>().toEqualTypeOf<{
      objetos: Objeto[];
      onVender: (id: string) => void;
    }>();
  });
});
