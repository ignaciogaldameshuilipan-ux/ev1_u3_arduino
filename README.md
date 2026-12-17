# Casa LED

Control independiente de 4 LED (uno por habitación) con React.

## Ejecutar (modo simulación)
Requiere Node.js 18 o superior.

    npm install
    npm run dev

Abre http://localhost:5173

## Conectar LED reales (ESP32)

| Habitación         | Pin     |
|--------------------|---------|
| Sala con Comedor   | GPIO 23 |
| Habitación Pequeña | GPIO 22 |
| Habitación Grande  | GPIO 21 |
| Baño               | GPIO 19 |

Cada LED: GPIO -> resistencia de 220 Ω -> pata larga (ánodo); pata corta -> GND.

1. En Arduino IDE instala el soporte para placas ESP32.
2. Abre `esp32/casa_led/casa_led.ino`, escribe tu red WiFi y clave, y súbelo.
3. Abre el Monitor Serie (115200) y copia la IP.
4. Copia `.env.example` como `.env` y pon esa IP.
5. Reinicia `npm run dev`. El computador y el ESP32 deben estar en la misma red.

El servidor del ESP32 no tiene contraseña: úsalo solo en una red de confianza.
