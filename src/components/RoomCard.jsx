export default function RoomCard({ nombre, icono, encendido, pendiente, onCambiar }) {
  return (
    <article className={`card ${encendido ? 'activa' : ''}`}>
      <div className="bombillo" aria-hidden="true" />
      <h2><span aria-hidden="true">{icono}</span> {nombre}</h2>
      <p>{pendiente ? 'Enviando…' : encendido ? 'Encendido' : 'Apagado'}</p>
      <div className="botones">
        <button
          className="on"
          onClick={() => onCambiar(true)}
          disabled={pendiente}
          aria-pressed={encendido}
          aria-label={`Encender ${nombre}`}
        >
          Encender
        </button>
        <button
          className="off"
          onClick={() => onCambiar(false)}
          disabled={pendiente}
          aria-pressed={!encendido}
          aria-label={`Apagar ${nombre}`}
        >
          Apagar
        </button>
      </div>
    </article>
  )
}
