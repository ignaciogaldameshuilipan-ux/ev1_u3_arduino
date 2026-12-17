import { useEffect, useRef, useState } from 'react'
import RoomCard from './components/RoomCard.jsx'
import { simulacion, leerEstados, cambiarLed } from './api.js'

const HABITACIONES = [
  { id: 'sala', nombre: 'Sala con Comedor', icono: '🛋️' },
  { id: 'pequena', nombre: 'Habitación Pequeña', icono: '🛏️' },
  { id: 'grande', nombre: 'Habitación Grande', icono: '🏠' },
  { id: 'bano', nombre: 'Baño', icono: '🛁' },
]

const APAGADOS = { sala: false, pequena: false, grande: false, bano: false }

export default function App() {
  const [leds, setLeds] = useState(APAGADOS)
  const [pendientes, setPendientes] = useState({})
  const [conectado, setConectado] = useState(simulacion)
  const [error, setError] = useState('')
  // Cuenta las órdenes enviadas, para descartar lecturas que quedaron antiguas
  const version = useRef(0)

  // Sincroniza con el ESP32 al abrir y cada 3 segundos
  useEffect(() => {
    if (simulacion) return
    const sincronizar = async () => {
      const antes = version.current
      try {
        const estados = await leerEstados()
        if (antes === version.current) setLeds(estados)
        setConectado(true)
      } catch {
        setConectado(false)
      }
    }
    sincronizar()
    const intervalo = setInterval(sincronizar, 3000)
    return () => clearInterval(intervalo)
  }, [])

  async function accionar(id, encendido) {
    setError('')
    if (simulacion) {
      setLeds((prev) => ({ ...prev, [id]: encendido }))
      return
    }
    version.current++
    setPendientes((prev) => ({ ...prev, [id]: true }))
    try {
      const respuesta = await cambiarLed(id, encendido)
      version.current++
      setLeds((prev) => ({ ...prev, [id]: respuesta.encendido }))
      setConectado(true)
    } catch {
      setConectado(false)
      setError('No se pudo comunicar con el ESP32. Revisa la IP y la red WiFi.')
    } finally {
      setPendientes((prev) => ({ ...prev, [id]: false }))
    }
  }

  const activas = Object.values(leds).filter(Boolean).length

  return (
    <main>
      <header>
        <h1>Control de Iluminación</h1>
        <p>{activas} de {HABITACIONES.length} luces encendidas</p>
        <span className={`estado ${simulacion ? 'sim' : conectado ? 'ok' : 'mal'}`}>
          {simulacion ? 'Modo simulación' : conectado ? 'ESP32 conectado' : 'Sin conexión'}
        </span>
      </header>

      {error && <p className="error" role="alert">{error}</p>}

      <section className="grid">
        {HABITACIONES.map((h) => (
          <RoomCard
            key={h.id}
            {...h}
            encendido={leds[h.id]}
            pendiente={pendientes[h.id]}
            onCambiar={(valor) => accionar(h.id, valor)}
          />
        ))}
      </section>
    </main>
  )
}
