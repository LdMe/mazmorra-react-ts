// Componente ya hecho. Usa .map() para pintar una lista: lo veremos a fondo en el tema de listas.
import type { EntradaRegistro } from '../tipos/combate';

interface RegistroCombateProps {
  entradas: EntradaRegistro[];
}

export default function RegistroCombate({ entradas }: RegistroCombateProps) {
  if (entradas.length === 0) {
    return <p className="registro registro--vacio">El combate aún no ha empezado.</p>;
  }

  return (
    <ol className="registro" aria-label="Registro de combate">
      {entradas.map((entrada) => (
        <li key={entrada.id}>{entrada.texto}</li>
      ))}
    </ol>
  );
}
