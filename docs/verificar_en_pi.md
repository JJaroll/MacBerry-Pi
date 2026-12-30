# Verificación e instalación completa en la Raspberry Pi (para Claude Code)

Este documento es un encargo para **Claude Code ejecutándose dentro de la Raspberry Pi 5** de MacBerry Pi G3. Su objetivo: comprobar que todo está instalado y configurado, instalar lo que falte y dejar el equipo funcionando.

## Cómo usarlo

En la Pi, con Claude Code instalado:

```bash
git clone https://github.com/JJaroll/MacBerry-Pi.git
cd MacBerry-Pi
claude
```

Y pide: **«Lee docs/verificar_en_pi.md y ejecútalo completo»**.

---

## 0. Reglas para Claude Code

1. Responde en español, con tuteo estándar (nada de voseo), de forma concisa.
2. **Primero diagnostica todo, después instala.** Antes de instalar, muestra la lista de qué vas a instalar o cambiar y dónde, y espera el sí.
3. No desinstales ni reemplaces nada que ya estuviera en el equipo (escritorio, RetroPie, Pi Connect, ROMs, configuración personal).
4. Antes de editar un archivo de `/boot/firmware` o del sistema, deja una copia `.bak`.
5. **Pide permiso antes de reiniciar.** Nunca ejecutes `poweroff`.
6. No hagas `git commit` ni `git push`.
7. Si `sudo` pide contraseña, no la pidas en el chat: indica al usuario el comando para que lo ejecute él.
8. No conectes, muevas ni pruebes cables por tu cuenta: lo físico lo hace el usuario. Pídele **una comprobación a la vez** y espera su respuesta.
9. No escribas en la EEPROM del ATmega ni cambies ajustes de la CRT durante el diagnóstico.
10. Si existe la skill Graphify, úsala según las reglas del usuario; `graphify-out/` ya está en `.gitignore`.
11. Si un dato de este documento no coincide con lo que ves en el equipo, dilo; no lo fuerces. **No todo está probado en hardware** (ver el paso 0.5 de la guía).

### Registro de avance

La Pi se reiniciará durante el proceso. Guarda el avance en `~/macberry/verificacion.md` (una línea por comprobación: estado y nota). Al empezar, léelo si existe y continúa desde ahí.

Estados: `OK` · `FALTA` (instalable por software) · `FÍSICO` (depende del usuario) · `NO APLICA` · `SIN VERIFICAR`.

## 1. Pregunta antes de empezar

No lo deduzcas; pregunta:

1. ¿La Pi se alimenta con su fuente oficial USB-C? (opción F, la base del proyecto)
2. ¿Está soldado el diodo D2 (frontal → J2)? ▶, si existe, va a J5-4 sin diodo.
3. ¿Están conectados los botones del panel IO? (opcionales)
4. ¿Está cableado el enlace serie con la J20, con su divisor?
5. ¿El audio sale por el adaptador HDMI→VGA o por una tarjeta USB?
6. ¿Ya está la Pi conectada a la CRT, o trabajas con un monitor normal o por SSH?
7. ¿El ATmega ya está grabado? ¿Tienes un Arduino para verificarlo?

## 2. Sistema base

```bash
tr -d '\0' < /proc/device-tree/model; echo
grep PRETTY /etc/os-release; uname -m
vcgencmd bootloader_version
vcgencmd get_throttled; vcgencmd measure_temp
df -h /; free -h
systemctl --failed
systemctl get-default
```

| Comprobación | Esperado | Si falla |
|---|---|---|
| Modelo | Raspberry Pi 5 | detente: este documento es solo para Pi 5 |
| Arquitectura | `aarch64` | avisa al usuario |
| Fecha del bootloader | 2025-01-22 o posterior | `sudo apt update && sudo apt full-upgrade`, luego `sudo rpi-eeprom-update -a` y reiniciar |
| `get_throttled` | `throttled=0x0` | `FÍSICO`: revisar fuente y cable |
| Servicios fallidos | ninguno de `macberry-*` | ver `journalctl -u <servicio>` |

Herramientas necesarias: `git`, `python3`. Si faltan: `sudo apt install -y git python3`.

Actualiza el repositorio antes de seguir: `git -C <ruta del repo> pull --ff-only`.

## 3. Video

La CRT solo acepta 1024×768@75, 800×600@95 y 640×480@117. **1024×768 a 60 Hz no funciona.**

```bash
cat /boot/firmware/cmdline.txt
grep -nE '^(dtoverlay|dtparam|\[)' /boot/firmware/config.txt
for c in /sys/class/drm/card*-HDMI-A-*; do echo "$c: $(cat $c/status)"; head -n3 $c/modes; done
```

| Comprobación | Esperado | Si falta |
|---|---|---|
| Controlador | `dtoverlay=vc4-kms-v3d` | añádelo a `config.txt` |
| Modo forzado | `video=HDMI-A-1:1024x768@72 drm.edid_firmware=HDMI-A-1:edid/imac_g3_audio.bin` en `cmdline.txt` (instalador: `utilidades/ajustes_pi/instalar.sh`) | añádelo **al final de la única línea**, separado por un espacio |
| Sin sincronía | — | prueba `1024x768M@75D` y luego `800x600@95D` |

Verifica que `cmdline.txt` siga teniendo una sola línea (`wc -l` debe dar 0 o 1).

Pregunta al usuario: ¿se ve la imagen estable en la CRT?

## 4. ATmega de la J20

El ATmega usa el firmware original `firmware/imacG3IvadInit`. **No necesita código nuevo** para los botones. La Pi **no puede grabarlo por sus GPIO** en este diseño: J3 trabaja a 5 V y dañaría la Pi. Se necesita un Arduino como programador.

Verifica en este orden y detente en el primer nivel que confirme.

### 4.1 Por el enlace serie (si está cableado)

Requiere la sección 5 y la **CRT encendida** (el ATmega solo atiende el puerto así). Detén antes el servicio del botón 2 para liberar el puerto. Es de solo lectura:

```bash
systemctl --user stop macberry-botones 2>/dev/null
python3 - <<'EOF'
import serial
with serial.Serial("/dev/ttyAMA0", 115200, timeout=1) as s:
    s.reset_input_buffer()
    s.write(bytes([0x07, 0x01, 0x01, 0, 0, 0, 0, 0, 0x0A]))
    r = s.read(8)
    print("respuesta:", r.hex(" "))
    print("FIRMWARE OK" if len(r) == 8 and r[:4] == bytes([0x06, 0x01, 0x01, 0x03]) else "SIN RESPUESTA VÁLIDA")
EOF
```

Ajustes actuales de la imagen (20 valores), desde la raíz del repo:

```bash
PYTHONPATH=utilidades/botones_io python3 -c '
import serial, macberry_botones as m
with serial.Serial(m.PUERTO, 115200, timeout=0.5) as s:
    print(m.ATmega(s).leer())'
```

Sin respuesta, revisa en orden: CRT encendida, UART habilitado, J3-6 ↔ GND de la Pi, TX/RX cruzados, divisor.

No uses la tecla `p` para anotar ajustes: en el código actual imprime los valores iniciales del sketch, no los que estén en uso. Usa la lectura anterior.

### 4.2 Por el EDID (indicio)

```bash
for c in /sys/class/drm/card*-HDMI-A-*; do strings $c/edid | grep -i imac && echo "EDID del iMac en $c"; done
```

Si aparece `iMac`, el ATmega está grabado y responde. Si no aparece, **no prueba nada**: depende de JP1/JP2 y de que el adaptador deje pasar el EDID.

### 4.3 Con un Arduino conectado a la Pi por USB (comparación byte a byte)

Solo si el usuario tiene el Arduino y montó el chip (protoboard, ver la fase 5 de la guía). El comando carga ArduinoISP en ese Arduino.

```bash
sudo usermod -aG dialout $USER      # si faltaba; requiere volver a iniciar sesión
cd utilidades/instalar_macberrypi
python3 instalar_macberrypi.py --solo-comprobar    # no graba el chip
```

Si el chip no coincide, muestra el resultado y pide permiso antes de grabar:

```bash
python3 instalar_macberrypi.py
```

No uses `--fusibles-cristal` sin un cristal de 16 MHz conectado.

### 4.4 Sin serie ni Arduino

Pregunta: al pulsar el botón, ¿la CRT enciende y se ilumina el LED verde? Si sí, `OK` por funcionamiento. Si no, `FÍSICO`: seguir la fase 5 de la guía.

## 5. Enlace serie (solo para el botón 2 y para calibrar)

```bash
grep -n '^dtparam=uart0=on' /boot/firmware/config.txt
grep -o 'console=serial0[^ ]*' /boot/firmware/cmdline.txt
ls -l /dev/ttyAMA0; id -nG
systemctl is-active serial-getty@ttyAMA0
```

| Comprobación | Esperado | Si falta |
|---|---|---|
| UART | `dtparam=uart0=on` | lo añade `instalar.sh io` |
| Consola serie | sin `console=serial0` | lo quita `instalar.sh io` |
| `serial-getty@ttyAMA0` | `inactive` | `sudo systemctl disable --now serial-getty@ttyAMA0` |
| Grupo | `dialout` | `sudo usermod -aG dialout $USER` |

Pregunta antes de usarlo: el TX del ATmega (5 V) **debe** llegar a la Pi por el divisor. Si no está, no sigas.

| Pi | J20 |
|---|---|
| pin 8 (TXD) | J5-3 |
| pin 10 (RXD) | J5-5, con 2,2 kΩ en serie y 2,2 kΩ a GND |
| pin 9 o 14 (GND) | J3-6 |

## 6. Botón frontal

Antes de probar, confirma con el usuario: D2 entre J22 J2-4 y la señal del header J2 de la Pi, con la barra hacia el botón. **Nunca J2 directo a J20 J1-1.**

```bash
dpkg -s python3-evdev | grep Status
ls -l /usr/local/lib/macberry/macberry_poder.py
systemctl is-enabled macberry-poder; systemctl is-active macberry-poder
sudo python3 -c 'import evdev; [print(p, evdev.InputDevice(p).name) for p in evdev.list_devices()]'
journalctl -u macberry-poder -n 20 --no-pager
vcgencmd bootloader_config | grep -E 'POWER_OFF_ON_HALT|WAIT_FOR_POWER_BUTTON'
```

| Comprobación | Esperado | Si falta |
|---|---|---|
| Programa y servicio | `enabled` y `active` | instalador (sección 9) |
| Dispositivo | existe `pwr_button` | si tiene otro nombre, avisa al usuario y ajusta `macberry_poder.py` en el repo |
| EEPROM | `POWER_OFF_ON_HALT=1` y `WAIT_FOR_POWER_BUTTON=1` | instalador; surte efecto tras reiniciar |

Si el instalador se ejecutó y aún no se reinició, los valores nuevos pueden no aparecer.

## 7. Sonido

```bash
systemctl --user is-active pipewire wireplumber
wpctl status
wpctl get-volume @DEFAULT_AUDIO_SINK@
ls -l ~/macberry/arranque.wav
systemctl --user is-enabled macberry-chime
journalctl --user -u macberry-chime -n 20 --no-pager
```

| Comprobación | Esperado | Si falta |
|---|---|---|
| PipeWire | `active` | `sudo apt install -y pipewire wireplumber pipewire-pulse pipewire-bin alsa-utils` |
| Salida por defecto | HDMI, o la tarjeta USB si se usa | `wpctl set-default <ID>` |
| Volumen | sin `[MUTED]`, cerca de 40 % | `wpctl set-mute @DEFAULT_AUDIO_SINK@ 0`; `wpctl set-volume @DEFAULT_AUDIO_SINK@ 40%` |
| Sonido de arranque | archivo y servicio `enabled` | instalador |
| Inicio de sesión | automático | en sistema sin escritorio: `sudo loginctl enable-linger $USER` |

Pruebas, con el amplificador alimentado desde la Pi (pin 4 +5 V y pin 6 GND):

```bash
speaker-test -c2 -t wav -l 1        # izquierda y derecha
systemctl --user start macberry-chime
```

Pregunta: ¿se oyó en ambos parlantes, sin zumbido?

Con tarjeta USB y micrófono del iMac:

```bash
arecord -l
arecord -D plughw:<tarjeta>,0 -f cd -d 5 /tmp/prueba.wav && aplay /tmp/prueba.wav
```

## 8. Botones del panel IO (opcionales)

Si el usuario no los instaló, marca `NO APLICA`.

- **▶** va a J20 J5-4 y lo atiende el ATmega; con dos pulsaciones cortas pide a la Pi que entre en reposo.
- **Botón 2** va al pin 11 (GPIO17); COM a J20 J3-6.

```bash
dpkg -s python3-serial python3-gpiozero libnotify-bin | grep -E 'Package|Status'
systemctl --user is-enabled macberry-botones; systemctl --user is-active macberry-botones
journalctl --user -u macberry-botones -n 30 --no-pager
notify-send "MacBerry" "Prueba de texto en pantalla"
pinctrl get 17
cat ~/.config/macberry/presets.json
```

- `pinctrl get 17` debe leer nivel alto en reposo y bajo mientras el usuario mantiene el botón 2.
- Si `notify-send` no muestra nada en el escritorio, falta un servicio de notificaciones: propón instalar uno sin cambiar el escritorio.
- `presets.json` aparece tras la primera vez que el programa habla con la CRT encendida.

## 9. Instalar lo que falte

Desde la raíz del repo, **tras mostrar la lista y recibir el sí**. Ejecuta sin `sudo` delante:

```bash
bash utilidades/botones_io/instalar.sh        # botón frontal y sonido
bash utilidades/botones_io/instalar.sh io     # además, botón 2 (con enlace serie)
```

Qué hace: instala paquetes con `apt`, copia los programas, habilita los servicios, con `io` configura el UART, y ajusta la EEPROM de la Pi. Es seguro repetirlo y no reemplaza un `arranque.wav` propio.

Después, pide permiso para `sudo reboot`. Avisa: tras este cambio la Pi **no arranca sola al enchufarla**; se enciende con el botón. Si el botón aún no está cableado, se puede encender con el botón propio de la Pi.

Al volver, repite las secciones 3 a 8.

## 10. Pruebas físicas finales

Guía al usuario **de una en una** y anota cada resultado. La prueba 5 apaga la Pi: guarda el avance antes.

1. Con la CRT encendida, se ve el escritorio a 1024×768.
2. Los parlantes suenan.
3. ▶ corto apaga solo la CRT y la Pi sigue accesible por SSH (si está conectado).
4. ▶ corto, o el botón frontal corto, vuelve a encenderla.
5. El botón frontal mantenido 2 s apaga la CRT y la Pi, sin menú de confirmación.
6. Con todo apagado y enchufado, la Pi no arranca sola.
7. Una pulsación corta del botón frontal enciende la CRT, arranca la Pi y suena el chime.
8. Botón 2: corto cambia de preset; mantenido 1 s entra en ajuste; toque sube, doble toque baja, 3 s guarda (si está conectado).
9. Dos pulsaciones cortas en ▶ dejan la Pi en reposo; una corta del frontal despierta ambas (requiere `deep` en `/sys/power/mem_sleep`).

## 11. Informe final

Entrega una tabla con cada área (sistema, video, ATmega, serie, botón frontal, sonido, botones IO), su estado, qué instalaste o cambiaste y qué queda pendiente para el usuario. No marques `OK` algo que no comprobaste.

## Referencias del repositorio

- [Guía de cableado](guia_cableado_pi5.md)
- [Programas de los botones](../utilidades/botones_io/LEEME.md)
- [Instalador del ATmega](../utilidades/instalar_macberrypi)
- [Firmware](../firmware/LEEME.md)
