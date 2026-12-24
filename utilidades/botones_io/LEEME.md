# Botones: programas de la Pi

El ATmega **no necesita código nuevo**: el botón frontal y ▶ funcionan con su firmware original. **Probado solo con simulaciones, no en hardware.**

```bash
sudo apt install -y git
git clone --depth 1 https://github.com/JJaroll/MacBerry-Pi.git
bash MacBerry-Pi/utilidades/botones_io/instalar.sh        # botón frontal y sonido
bash MacBerry-Pi/utilidades/botones_io/instalar.sh io     # además, botón 2 del panel IO
sudo reboot
```

## Cableado del botón frontal

| Desde | Hacia | Diodo Schottky |
|---|---|---|
| J22 J2-4 (botón frontal) | Pi J2, señal | D2, con la barra hacia el botón |
| J22 J2-4 (botón frontal) | J20 J1-1 | D1, con la barra hacia el botón; solo si conectas ▶ |

## Qué hace cada botón

- **Frontal:** con todo apagado, enciende la CRT y arranca la Pi. Con todo encendido, apaga ambas.
- **▶:** enciende y apaga solo la CRT. Si la apagaste con ▶, enciéndela con ▶: el botón frontal apagaría la Pi.
- **Botón 2:** corto = siguiente preset; mantener 1 s = ajuste. En ajuste: toque sube, doble toque baja, mantener 1 a 3 s y soltar pasa al siguiente parámetro, mantener 3 s guarda y sale.

Los presets se guardan en `~/.config/macberry/presets.json`. Para usar otro sonido, reemplaza `~/macberry/arranque.wav`.
