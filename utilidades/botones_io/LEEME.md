# Botones: programas de la Pi

El ATmega necesita el firmware actualizado de `firmware/imacG3IvadInit`. **Probado en el montaje de referencia** (Pi 5, placa J20 y panel IO).

```bash
sudo apt install -y git
git clone --depth 1 https://github.com/JJaroll/MacBerry-Pi.git
bash MacBerry-Pi/utilidades/botones_io/instalar.sh        # botón frontal y sonido
bash MacBerry-Pi/utilidades/botones_io/instalar.sh io     # además, botón 2 del panel IO
sudo reboot
```

## Cableado

| Desde | Hacia | Notas |
|---|---|---|
| J22 J2-4 (botón frontal) | J20 J1-1 | directo (sin D1) |
| J22 J2-4 (botón frontal) | Pi J2, señal | diodo Schottky D2, barra hacia el botón |
| ▶ (panel IO) | J20 J5-4 (PB0) y J3-6 (GND) | ya no va a J1-1 |
| J20 J5-5 (TX) | Pi pin 10 | con divisor; lo usan el botón 2 y el reposo |
| Pi pin 8 | J20 J5-3 (RX) | órdenes al ATmega |
| Pi pin 14 | J20 J3-6 (GND) | tierra común |
| Botón 2, onda (panel IO) | Pi pin 11 (GPIO17) | común de los botones a pin 9 (GND) |

Para identificar los hilos del conector del panel, mira el paso 7.7 de la guía.

## Qué hace cada botón

| Botón | Pulsación | Acción |
|---|---|---|
| Frontal | corta | enciende la CRT; arranca o despierta la Pi |
| Frontal | 2 s | apaga la CRT y la Pi (no la mantengas más de 5 s: apagado forzado) |
| ▶ | corta | enciende o apaga solo la CRT |
| ▶ | dos cortas seguidas | apaga la CRT y deja la Pi en reposo |
| ▶ | 2 s | reinicia la imagen (re-init de la IVAD) |
| Botón 2 | corta / 1 s | siguiente preset / modo ajuste |

En modo ajuste (botón 2): toque sube, doble toque baja, mantener 1 a 3 s y soltar pasa al siguiente parámetro, mantener 3 s guarda y sale.

Desde el reposo, despierta con una pulsación **corta** del botón frontal.

## Activar el reposo (suspensión a RAM)

**No está activo en el montaje de referencia** (no existe `/sys/power/mem_sleep`); sin él, ▶ dos veces solo apaga la CRT. Es una función preliminar de Raspberry Pi OS Trixie de 64 bits:

1. Graba con Raspberry Pi Imager la imagen de recuperación del bootloader en una microSD aparte y arranca una vez con ella.
2. `sudo raspi-config` → Advanced Options → Beta access → activar.
3. `sudo apt update && sudo apt full-upgrade`, y reinicia.
4. Comprueba que `cat /sys/power/mem_sleep` muestre `deep`.

El aviso de reposo lo recibe el programa del botón 2, así que necesita `instalar.sh io`.

Los presets se guardan en `~/.config/macberry/presets.json`. Para usar otro sonido, reemplaza `~/macberry/arranque.wav`.
