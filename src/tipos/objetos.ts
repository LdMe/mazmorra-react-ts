// Bonus de TypeScript de react-03 (tarea react-03-ts).
// Comprueba tu trabajo con `npm run test:tipos`.

// TODO TS 3.a: Los tipos de objeto son 'arma', 'armadura', 'pocion' y 'tesoro'.
export type TipoObjeto = any;

// TODO TS 3.b: Las rarezas son 'comun', 'rara', 'epica' y 'legendaria'.
export type Rareza = any;

// TODO TS 3.c: Un objeto tiene id, nombre e icono (texto), tipo (TipoObjeto), rareza (Rareza)
// y valor (número). Mira src/datos/objetos.ts.
export type Objeto = any;

// TODO TS 3.d: El filtro del inventario puede ser cualquier TipoObjeto o 'todos'.
// Pista: une un tipo que ya tienes con un literal.
export type Filtro = any;

// TODO TS 3.e: Props de <ObjetoItem>: un objeto (Objeto) y onVender, una función que recibe
// el id del objeto (texto) y no devuelve nada.
export type ObjetoItemProps = any;

// TODO TS 3.f: Props de <Inventario>: una lista de objetos y la misma onVender.
// Pista: puedes reutilizar el tipo de onVender con ObjetoItemProps['onVender'].
export type InventarioProps = any;
