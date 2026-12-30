# Ajustes de la Raspberry Pi 5

Deja la Pi como la del montaje de referencia (Raspberry Pi OS Trixie, adaptador micro-HDMI a VGA con salida de audio en el puerto HDMI 0).

```bash
git clone --depth 1 https://github.com/JJaroll/MacBerry-Pi.git
bash MacBerry-Pi/utilidades/ajustes_pi/instalar.sh
sudo reboot
```

El instalador:

- Fija `1024x768@72` con un EDID que declara audio (`imac_g3_audio.bin`). Deja copia en `cmdline.txt.bak-video`.
- Deja el audio en HDMI en cada arranque (`audio-hdmi.service`). Sin él, la Pi puede arrancar con el perfil HDMI apagado y usar la tarjeta USB.
- Instala `ajustar-crt`: controles deslizantes para geometría, brillo, contraste y color. Ejecútalo en una terminal del escritorio, con la CRT encendida. **Guardar** escribe en la EEPROM del ATmega y en los presets.

`calibracion_referencia.json` tiene los valores del montaje de referencia. No se aplican solos.

La utilidad Java `ImacG3DVDisplayProperties` **no funciona** con el firmware de este repositorio: envía letras sueltas a 9600 baudios.
