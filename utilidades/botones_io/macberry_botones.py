#!/usr/bin/env python3
"""MacBerry Pi G3: botón 2 del panel IO (GPIO17) -> presets y ajuste de la CRT.

Botón ▶: lo atiende el ATmega (PB0, J5-4). Con dos pulsaciones cortas apaga
la CRT y avisa por serie ("MB:REPOSO") para que la Pi entre en reposo.

Normal:  corto = siguiente preset · mantener 1 s = modo ajuste
Ajuste:  toque = +1 · doble toque = -1 · mantener 1-3 s y soltar = siguiente
         parámetro · mantener 3 s = guardar y salir

Requiere: sudo apt install python3-serial python3-gpiozero libnotify-bin
"""
import json
import subprocess
import time
from pathlib import Path

GPIO_BOTON = 17
PUERTO = "/dev/ttyAMA0"          # pines 8 y 10
ARCHIVO = Path.home() / ".config" / "macberry" / "presets.json"
NOMBRES = ["Normal", "Juegos", "Noche"]

LARGO, MUY_LARGO, DOBLE = 1.0, 3.0, 0.35   # segundos
SONDEO = 2.0                               # cada cuánto se pregunta al ATmega

# (nombre, número de registro en el firmware)
PARAMETROS = [
    ("Brillo", 0x11), ("Contraste", 0x00), ("Posición horizontal", 0x07),
    ("Posición vertical", 0x09), ("Ancho", 0x0D), ("Alto", 0x08),
    ("Rotación", 0x12), ("Paralelogramo", 0x0F), ("Trapecio", 0x0B),
    ("Cojín", 0x0C),
]
N_CONFIG = 20   # 19 registros + suma de verificación
AVISO_REPOSO = b"MB:REPOSO"


def suspender():
    print("Reposo", flush=True)
    subprocess.run(["systemctl", "suspend"])


class ATmega:
    """Protocolo binario de 9 bytes del sketch imacG3IvadInit."""

    def __init__(self, puerto):
        self.s = puerto
        self.recibido = b""
        self.reposo = False

    def escuchar(self):
        """Lee lo que haya llegado sin pedirlo; True si se pidió reposo."""
        if self.s.in_waiting:
            self._anotar(self.s.read(self.s.in_waiting))
        pedido, self.reposo = self.reposo, False
        return pedido

    def _anotar(self, datos):
        self.recibido += datos
        if AVISO_REPOSO in self.recibido:
            self.recibido, self.reposo = b"", True
        self.recibido = self.recibido[-len(AVISO_REPOSO):]

    def _enviar(self, cmd, a=0, b=0):
        if self.s.in_waiting:   # que no se pierda un aviso pendiente
            self._anotar(self.s.read(self.s.in_waiting))
        self.s.write(bytes([0x07, 0x01, cmd, a, b, 0, 0, 0, 0x0A]))

    def leer(self):
        """Ajustes actuales, o None si no responde (CRT apagada)."""
        self._enviar(0x02)
        r = self.s.read(N_CONFIG + 7)
        i = r.find(bytes([0x06, 0x01, N_CONFIG]))
        r = r[i:i + N_CONFIG + 7] if i >= 0 else b""
        if len(r) != N_CONFIG + 7 or r[N_CONFIG + 3] != 0x03:
            return None
        if r[N_CONFIG + 4] != (-(1 + sum(r[:N_CONFIG + 4]))) & 0xFF:
            return None
        return list(r[3:3 + N_CONFIG])

    def fijar(self, registro, valor):
        self._enviar(0x03, registro, max(0, min(255, valor)))
        self.s.read(7)          # confirmación
        time.sleep(0.02)


class OSD:
    """Texto en pantalla mediante una notificación que se reemplaza."""

    def __init__(self):
        self.id = None

    def __call__(self, texto, segundos=2):
        print(texto, flush=True)
        orden = ["notify-send", "-p", "-t", str(int(segundos * 1000)), "CRT", texto]
        if self.id:
            orden[1:1] = ["-r", self.id]
        try:
            r = subprocess.run(orden, capture_output=True, text=True, timeout=2)
            self.id = r.stdout.strip() or self.id
        except (OSError, subprocess.TimeoutExpired):
            pass


class Controlador:
    def __init__(self, atmega, osd, archivo=ARCHIVO):
        self.at, self.osd, self.archivo = atmega, osd, archivo
        self.presets, self.actual = [], 0
        self.ajuste, self.param = False, 0
        self.desde = None        # instante en que se presionó
        self.consumido = False   # la pulsación ya provocó una acción
        self.toque = None        # toque pendiente (posible doble)
        self.encendida = False
        self.sondeo = 0.0
        if archivo.exists():
            d = json.loads(archivo.read_text())
            self.presets, self.actual = d["presets"], d["actual"]

    def guardar(self):
        self.archivo.parent.mkdir(parents=True, exist_ok=True)
        tmp = self.archivo.with_suffix(".tmp")
        tmp.write_text(json.dumps({"actual": self.actual, "presets": self.presets}, indent=2))
        tmp.replace(self.archivo)

    def aplicar(self):
        config = self.at.leer()
        if config is None:
            self.osd("La CRT no responde")
            return False
        p = self.presets[self.actual]
        for _, reg in PARAMETROS:
            if config[reg] != p[str(reg)]:
                self.at.fijar(reg, p[str(reg)])
        return True

    def vigilar(self):
        """Detecta el encendido de la CRT y vuelve a aplicar el preset."""
        config = self.at.leer()
        if config is None:
            self.encendida, self.ajuste = False, False
            return
        if not self.presets:     # primera vez: parte de lo que ya se ve
            actual = {str(reg): config[reg] for _, reg in PARAMETROS}
            self.presets = [dict(actual, nombre=n) for n in NOMBRES]
            self.guardar()
        if not self.encendida:
            self.encendida = True
            self.aplicar()

    def mostrar_param(self):
        nombre, reg = PARAMETROS[self.param]
        config = self.at.leer()
        if config is None:
            self.ajuste = False
            self.osd("La CRT no responde")
        else:
            self.osd(f"Ajuste · {nombre}: {config[reg]}", 30)

    def cambiar(self, paso):
        reg = PARAMETROS[self.param][1]
        config = self.at.leer()
        if config is not None:
            self.at.fijar(reg, config[reg] + paso)
        self.mostrar_param()

    def paso(self, presionado, ahora):
        """Se llama unas 100 veces por segundo con el estado del botón."""
        if presionado and self.desde is None:
            self.desde, self.consumido = ahora, False
        dura = 0 if self.desde is None else ahora - self.desde

        if presionado and not self.consumido:
            if not self.ajuste and dura >= LARGO:
                self.consumido = True
                self.vigilar()
                if self.encendida:
                    self.ajuste, self.param = True, 0
                    self.mostrar_param()
                else:
                    self.osd("La CRT no responde")
            elif self.ajuste and dura >= MUY_LARGO:
                self.consumido, self.ajuste, self.toque = True, False, None
                config = self.at.leer()
                if config is not None:
                    for _, reg in PARAMETROS:
                        self.presets[self.actual][str(reg)] = config[reg]
                    self.guardar()
                    self.osd(f"Guardado en «{self.presets[self.actual]['nombre']}»")
                else:
                    self.osd("No se guardó: la CRT no responde")

        if not presionado and self.desde is not None:     # se soltó
            self.desde = None
            if not self.consumido:
                if not self.ajuste:
                    self.vigilar()
                    if self.encendida:
                        self.actual = (self.actual + 1) % len(self.presets)
                        if self.aplicar():
                            self.guardar()
                            self.osd(f"Preset: {self.presets[self.actual]['nombre']}")
                    else:
                        self.osd("La CRT no responde")
                elif dura >= LARGO:
                    self.toque = None
                    self.param = (self.param + 1) % len(PARAMETROS)
                    self.mostrar_param()
                elif self.toque is not None:
                    self.toque = None
                    self.cambiar(-1)
                else:
                    self.toque = ahora

        if self.toque is not None and not presionado and ahora - self.toque > DOBLE:
            self.toque = None
            self.cambiar(+1)

        if self.desde is None and self.toque is None and ahora >= self.sondeo:
            self.sondeo = ahora + SONDEO
            if not self.ajuste:
                self.vigilar()


def main():
    import serial
    from gpiozero import Button

    boton = Button(GPIO_BOTON, pull_up=True, bounce_time=0.03)
    with serial.Serial(PUERTO, 115200, timeout=0.3) as s:
        c = Controlador(ATmega(s), OSD())
        while True:
            if c.at.escuchar():
                c.ajuste, c.toque, c.encendida = False, None, False
                suspender()
            c.paso(boton.is_pressed, time.monotonic())
            time.sleep(0.01)


if __name__ == "__main__":
    main()
