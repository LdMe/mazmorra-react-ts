import { createContext } from 'react';
import type { ValorMonedero } from '../tipos/monedero';

// El contexto del monedero. Ya está hecho: lo usan MonederoProvider (que le da valor) y el hook
// useMonedero (que lo lee). Empieza en null: fuera de un <MonederoProvider> no hay monedero.
// Está en su propio archivo para que cada archivo .tsx solo exporte componentes (así funciona
// mejor la recarga en caliente de Vite).
export const MonederoContext = createContext<ValorMonedero | null>(null);
