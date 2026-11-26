import { createContext } from 'react';
import type { Heroe } from '../tipos/heroe';
import type { Objeto } from '../tipos/objetos';

/** Lo que comparte la partida con toda la aplicación. */
export interface ValorPartida {
  /** El héroe actual, con su vida de ahora. */
  heroe: Heroe;
  /** El mismo héroe con el bonus de su equipo (la mejor arma y la mejor armadura de la mochila). */
  heroeEquipado: Heroe;
  /** La mejor arma y la mejor armadura de la mochila. */
  equipo: { arma?: Objeto; armadura?: Objeto };
  /** Cambia el héroe por otro (al crear uno nuevo). */
  cambiarHeroe: (heroe: Heroe) => void;
  /** Cambia la vida del héroe por `vida`. */
  cambiarVida: (vida: number) => void;
  /** Lo que lleva en la mochila. */
  objetos: Objeto[];
  /** Cambia la lista entera de la mochila. */
  cambiarObjetos: (objetos: Objeto[]) => void;
  /** Mete un objeto en la mochila (por ejemplo, al comprarlo). */
  anadirObjeto: (objeto: Objeto) => void;
  /** Cuántas pociones hay en la mochila. */
  pociones: number;
  /** Saca de la mochila una poción (la de menos valor). */
  gastarPocion: () => void;
  /** Cofres que se pueden abrir (se gana uno con cada victoria) y cuántos se han abierto ya. */
  cofres: { disponibles: number; abiertos: number };
  /** Gasta un cofre (el componente Cofre da el objeto). */
  abrirCofre: () => void;
  /** Suma un cofre (al ganar un combate). */
  ganarCofre: () => void;
}

// Ya hecho. Fuera de un <PartidaProvider> vale null.
export const PartidaContext = createContext<ValorPartida | null>(null);
