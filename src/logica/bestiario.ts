import { fichas } from '../datos/bestiario';
import type { MonstruoApi } from '../tipos/api';
import type { FiltroFichas } from '../tipos/rutas';

/** Las fichas cuyo nombre contiene `texto`, sin distinguir mayúsculas de minúsculas. */
export const filtrarFichas: FiltroFichas = (lista: MonstruoApi[], texto: string): MonstruoApi[] => {
  const buscado = texto.trim().toLowerCase();
  return lista.filter((ficha: MonstruoApi) => ficha.nombre.toLowerCase().includes(buscado));
};

/** La ficha con ese id (que llega de la URL como texto), o undefined si no existe. */
export function buscarFicha(id: string | null | undefined) {
  return fichas.find((ficha) => String(ficha.id) === id);
}
