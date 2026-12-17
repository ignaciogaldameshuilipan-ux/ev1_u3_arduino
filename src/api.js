const URL_BASE = import.meta.env.VITE_ESP32_URL?.replace(/\/$/, '')

export const simulacion = !URL_BASE

async function pedir(ruta, opciones) {
  const res = await fetch(URL_BASE + ruta, {
    ...opciones,
    signal: AbortSignal.timeout(3000),
  })
  if (!res.ok) throw new Error(`Error ${res.status}`)
  return res.json()
}

export const leerEstados = () => pedir('/leds')

export const cambiarLed = (id, encendido) =>
  pedir(`/led?id=${id}&estado=${encendido ? 1 : 0}`, { method: 'POST' })
