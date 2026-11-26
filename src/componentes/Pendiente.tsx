// Marca visual para los TODO sin hacer. No hace falta tocarlo.
// Cuando completes un TODO, sustituye la línea que usa <Pendiente> por tu código.
interface PendienteProps {
  todo: string;
}

export default function Pendiente({ todo }: PendienteProps) {
  return (
    <span className="pendiente" title="Este trozo todavía no está hecho">
      🚧 Pendiente: TODO {todo}
    </span>
  );
}
