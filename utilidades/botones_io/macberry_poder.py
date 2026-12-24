#!/usr/bin/env python3
"""MacBerry Pi G3: una pulsación del botón frontal (header J2) apaga la Pi.

La CRT la apaga el ATmega con la misma pulsación. Se toma el botón en
exclusiva para que el escritorio no muestre el menú de apagado.
Corre como servicio del sistema. Requiere: sudo apt install python3-evdev
"""
import subprocess
import sys

import evdev


def main():
    for ruta in evdev.list_devices():
        boton = evdev.InputDevice(ruta)
        if boton.name == "pwr_button":
            break
    else:
        sys.exit("No encontré el botón de encendido de la Pi 5 (pwr_button)")
    boton.grab()
    presionado = False
    for e in boton.read_loop():
        if e.type != evdev.ecodes.EV_KEY or e.code != evdev.ecodes.KEY_POWER:
            continue
        if e.value == 1:
            presionado = True
        elif e.value == 0 and presionado:     # al soltar, como el ATmega
            presionado = False
            subprocess.run(["systemctl", "poweroff"])


if __name__ == "__main__":
    main()
