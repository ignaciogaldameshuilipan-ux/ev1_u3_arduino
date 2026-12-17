#include <WiFi.h>
#include <WebServer.h>

const char* SSID = "TU_RED_WIFI";      // red de 2.4 GHz
const char* CLAVE = "TU_CLAVE_WIFI";

struct Led { const char* id; int pin; bool encendido; };

Led leds[] = {
  {"sala",    23, false},
  {"pequena", 22, false},
  {"grande",  21, false},
  {"bano",    19, false},
};

WebServer server(80);

void cors() {
  server.sendHeader("Access-Control-Allow-Origin", "*");
}

void enviarEstados() {
  String json = "{";
  for (int i = 0; i < 4; i++) {
    if (i) json += ",";
    json += "\"" + String(leds[i].id) + "\":" + (leds[i].encendido ? "true" : "false");
  }
  json += "}";
  cors();
  server.send(200, "application/json", json);
}

void cambiarLed() {
  String id = server.arg("id");
  String estado = server.arg("estado");
  cors();
  if (estado == "0" || estado == "1") {
    for (Led &led : leds) {
      if (id == led.id) {
        led.encendido = estado == "1";
        digitalWrite(led.pin, led.encendido ? HIGH : LOW);
        server.send(200, "application/json",
                    String("{\"encendido\":") + (led.encendido ? "true}" : "false}"));
        return;
      }
    }
  }
  server.send(400, "application/json", "{\"error\":\"solicitud no valida\"}");
}

void setup() {
  Serial.begin(115200);
  for (Led &led : leds) {
    pinMode(led.pin, OUTPUT);
    digitalWrite(led.pin, LOW);
  }
  WiFi.begin(SSID, CLAVE);
  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }
  Serial.print("\nIP del ESP32: ");
  Serial.println(WiFi.localIP());

  server.on("/leds", HTTP_GET, enviarEstados);
  server.on("/led", HTTP_POST, cambiarLed);
  server.begin();
}

void loop() {
  server.handleClient();
}
