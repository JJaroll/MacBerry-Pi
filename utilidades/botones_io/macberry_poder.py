#!/usr/bin/env python3
"""MacBerry Pi G3: mantener 2 s el botón frontal (header J2) apaga la Pi.

Una pulsación corta no hace nada aquí: enciende la CRT (ATmega) o despierta
la Pi del reposo. La CRT la apaga el ATmega con la misma pulsación larga. Se toma el botón en
exclusiva para que el escritorio no muestre el menú de apagado.
Corre como servicio del sistema. Requiere: sudo apt install python3-evdev
"""
import select
import subprocess
import sys
import time

import evdev

LARGO = 2.0   # segundos, igual que en el firmware


def main():
    for ruta in evdev.list_devices():
        boton = evdev.InputDevice(ruta)
        if boton.name == "pwr_button":
            break
    else:
        sys.exit("No encontré el botón de encendido de la Pi 5 (pwr_button)")
    boton.grab()
    desde = None   # instante en que se presionó
    while True:
        espera = None if desde is None else max(0, desde + LARGO - time.monotonic())
        if select.select([boton.fd], [], [], espera)[0]:
            for e in boton.read():
                if e.type == evdev.ecodes.EV_KEY and e.code == evdev.ecodes.KEY_POWER:
                    if e.value == 1:
                        desde = time.monotonic()
                    elif e.value == 0:
                        desde = None
        elif desde is not None:
            # se comprueba que siga presionado: al despertar puede perderse el "soltar"
            if evdev.ecodes.KEY_POWER in boton.active_keys():
                subprocess.run(["systemctl", "poweroff"])
            desde = None


if __name__ == "__main__":
    main()
