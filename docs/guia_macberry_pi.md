> Traducción y adaptación al español de la documentación de [qbancoffee/imac_g3_ivad_board_init](https://github.com/qbancoffee/imac_g3_ivad_board_init) (LGPL-3.0), actualizada para **Raspberry Pi 5**. Las tablas de pines coinciden con la [guía de cableado](guia_cableado_pi5.md), que tiene el detalle de conexiones, jumpers, alimentación y pruebas. La guía interactiva está en [jjaroll.github.io/MacBerry-Pi](https://jjaroll.github.io/MacBerry-Pi/).

---

# Guía Completa de Implementación: MacBerry Pi
### Conversión de iMac G3 DV (Slot Loading) en Monitor VGA y Centro Multimedia con Raspberry Pi sin Modificaciones Destructivas

---

## 1. Introducción y Filosofía del Proyecto

El **iMac G3** es uno de los ordenadores más icónicos de la historia del diseño industrial. Su formato "todo en uno" en forma de gota de agua y su carcasa translúcida marcaron una época. Sin embargo, su hardware original ya no permite navegar por la web moderna ni ejecutar software actual.

Muchos proyectos optan por vaciar por completo el chasis, retirar el tubo de rayos catódicos (CRT) e instalar una pantalla plana LCD. Aunque es una solución válida cuando el tubo está roto, para los entusiastas de lo retro la calidez, nitidez en bajas resoluciones y respuesta de un tubo CRT original son insustituibles.

**El objetivo de esta guía ("MacBerry Pi")** es convertir un **iMac G3 DV (modelos Slot Loading de 350 a 700 MHz)** en un monitor VGA de alta calidad con sonido integrado, permitiendo alojar en su interior un ordenador monoplaca (SBC) como una **Raspberry Pi 5**, un PC x86 compacto o cualquier fuente de vídeo externa, **sin destruir el CRT y de forma 100% reversible** (pudiendo volver a montar la placa base original de Apple cuando se desee).

```
+-------------------------------------------------------------------------+
|                              iMac G3 DV                                 |
|                                                                         |
|   +-------------------+                     +-----------------------+   |
|   |                   |      24 VAC         |                       |   |
|   |  Placa Analógica  | ------------------> |    Placa Reductora    |   |
|   |       (CRT)       |                     |  (Down Converter/PAV) |   |
|   |                   | <------------------ |                       |   |
|   +-------------------+    DCO / Encendido  +-----------------------+   |
|             |                                        | +12V / +5V / +3.3V|
|             | I2C (Inicialización)                   v                   |
|             v                               +-----------------------+   |
|   +-------------------+                     |                       |   |
|   |    Placa IVAD     |                     |  Raspberry Pi / SBC   |   |
|   | (Cuello del CRT)  | <================== |   + Amplificador de   |   |
|   +-------------------+    RGB / HSync/VSync|         Audio         |   |
|                                             |                       |   |
|                                             +-----------------------+   |
+-------------------------------------------------------------------------+
```

---

## 2. Advertencias de Seguridad Críticas

> [!CAUTION]
> **ALTO VOLTAJE EN EL CRT:** El tubo CRT y la placa analógica acumulan miles de voltios (hasta 25.000 V) en el ánodo del tubo y condensadores grandes, **incluso cuando el iMac lleva días desenchufado de la corriente**.
> - Descarga siempre el tubo con una sonda de descarga a tierra antes de manipular cerca del ánodo o el flyback.
> - Si no estás seguro de cómo manipular un monitor CRT de forma segura, busca asistencia técnica o mantén tus manos alejadas de la placa analógica superior.

> [!WARNING]
> **FRAGILIDAD EXTREMA DE LOS PLÁSTICOS:** Con más de dos décadas de antigüedad, el plástico interior (especialmente el bisel interior o *inner bezel*) es extremadamente quebradizo y puede romperse ante la mínima torsión. Desmonta el chasis con suavidad siguiendo el [Manual de Servicio de Apple](https://www.ifixit.com/Document/OBF5tQG3oqWwfuaX/G3-Disassembly.pdf).

> [!IMPORTANT]
> **DESCARGA ELECTROSTÁTICA (ESD):** La electricidad estática de tus manos puede destruir los circuitos integrados y microcontroladores. Trabaja siempre sobre una superficie antiestática y conéctate a tierra.

---

## 3. Arquitectura y Funcionamiento Interno del iMac G3 Slot Loading

Para que el CRT funcione fuera del sistema original de Apple, es necesario comprender cómo se comunican sus componentes:

### 3.1. Las Placas Internas
1. **Placa Analógica:** Ubicada debajo del tubo CRT, se encarga de la alimentación general de alta y baja tensión, el transformador de líneas (*flyback*) y la deflexión horizontal/vertical.
2. **Placa IVAD (Interactive Video Adjustment Device):** Es la pequeña placa de circuito impreso conectada directamente al cuello del tubo CRT. Controla los cátodos RGB, el enfoque, la polarización y la geometría del haz a través de comandos digitales I2C.
3. **Placa Reductora (Down-Converter Board, «PAV»):** Conectada en la bandeja inferior. No es una fuente de alimentación completa conectada a la red; recibe 24 VAC de la placa analógica y genera los voltajes de corriente continua (+12V, +5V, +3.3V) para la placa base y los discos.

![Placa Analógica](traducciones/imagenes/analog_board.jpg "Placa Analógica y Placa IVAD con el CRT desmontado")

### 3.2. Secuencia de Encendido Original
1. **Modo de espera (Standby):** Al enchufar el iMac a la red eléctrica (110/220 VAC), la placa analógica se energiza parcialmente y entrega un voltaje residual (*trickle voltage*) de **5V DC** a través de la placa IVAD hacia el conector **J20**.
2. **Pulsación del botón de encendido:** Al pulsar el botón de encendido frontal (enrutado a través de **J22**), el circuito de control de la placa base une el pin 6 (*trickle voltage*) de J20 con los pines 10 (**PFW**) y 12 (**LP**).
3. **Arranque de la placa reductora:** Esta unión envía la señal de encendido a la placa reductora, que a su vez suministra +12V, +5V y +3.3V DC.
4. **Inicialización por I2C:** La CPU/controlador del iMac envía una secuencia de comandos digitales por el bus **I2C** (direcciones `0x46` y `0x53`) a través de los pines 1 (SDA) y 2 (SCL) del conector J20 hacia la placa IVAD.
5. **Apertura del vídeo:** Una vez inicializada la placa IVAD, el CRT "despierta" (emitiendo el característico sonido de desmagnetización y alta tensión) y queda listo para recibir las señales de vídeo analógicas RGB y sincronismos (HSync/VSync).

![Enrutamiento de Energía](traducciones/imagenes/logic_board_and_downconverter_board.jpg "Enrutamiento de energía a través de la placa base hacia la placa reductora")

---

## 4. Conectores del Chasis: J20 y J22

Al retirar la placa base (*logic board*) del chasis del iMac G3, quedan expuestos dos conectores clave que enlazan todo el sistema:

![Conectores del Chasis](traducciones/imagenes/connectors_and_boards.png "Diagrama de pines de los conectores J20 y J22")
![Chasis Expuesto](traducciones/imagenes/chassis.jpg "Chasis con la placa base retirada mostrando los conectores")

### Patillaje del Conector J20 (Vídeo, I2C y Control de Encendido)
| Pin J20 | Función | Destino en la placa J20 |
|:---:|:---|:---|
| **1 / 2** | **SDA / SCL** del IVAD | ATmega D4 / D5 |
| **3, 4** | **GND** | Masa |
| **5** | **DCO** (habilita la placa reductora) | J1-5 |
| **6** | **+5V Trickle** | ATmega, relé, J3-2 |
| **7** | **PROT** (5 V apaga todo) | J1-4 |
| **8** | **−10 V** | J1-3 |
| **9** | **H-SYNC** | VGA pin 13 |
| **10** | **PFW** | Relé LCC110 |
| **11** | **V-SYNC** | VGA pin 14 y ATmega D10 (JP3) |
| **12** | **LP** (*Logic Power On*) | Relé LCC110, J1-6 |
| **13 / 14** | **Azul** / GND azul | VGA pin 3 |
| **15 / 16** | **Verde** / GND verde | VGA pin 2 |
| **17 / 18** | **Rojo** / GND rojo | VGA pin 1 |
| **19** | **Line sense** | J1-2 |
| **20** | **GND** | Masa |

---

### Patillaje del Conector J22 (Audio, Botón de Encendido, LEDs y AC)
| Pin J22 | Función | Destino en la placa J22 |
|:---:|:---|:---|
| **1, 2** | Micrófono − y blindaje | GND |
| **3** | Micrófono + | JP2 → jack J3 |
| **4, 11** | GND de audífonos | GND |
| **5 – 10** | Audífonos (H1 y H2) | J4 |
| **13 / 15** | Altavoz derecho + / − | J2-10 / J2-9 |
| **14 / 16** | Altavoz izquierdo + / − | J2-8 / J2-7 |
| **17** | Botón de encendido | J2-4 |
| **18** | Común de botón y LEDs | GND |
| **19 / 20** | LED verde / ámbar | R1 / R2 220 Ω → J2-3 / J2-5 |
| **23, 25** | 24 VAC (−) | J2-2 |
| **24, 26** | 24 VAC (+) | J2-1 |
| **12, 21, 22** | Sin conexión | — |

---

## 5. Fabricación del Cable VGA y Arnés de Conexión

Si decides realizar la conversión cableando directamente sin las placas PCB personalizadas, deberás construir un cable adaptador entre el conector **DE15 (VGA estándar)** y el conector **J20**.

![Adaptador VGA](traducciones/imagenes/vga_adapter.png "Esquema de conexiones del cable VGA al conector J20")

### Procedimiento para Fabricar el Cable:
1. **Cortar un cable VGA de calidad:** Corta un extremo del cable dejando al menos uno de los núcleos de ferrita cilíndricos en el tramo útil.
2. **Pelar y verificar continuidad:** Pela la funda unos 8 a 10 cm. Con un multímetro en modo continuidad, identifica qué cable de color corresponde a cada pin del conector DE15.
3. **Mapeo DE15 a J20:**
   - **Pin 1 DE15 (Rojo)** $\rightarrow$ **Pin 17 J20** (masa coaxial a pin 18)
   - **Pin 2 DE15 (Verde)** $\rightarrow$ **Pin 15 J20** (masa coaxial a pin 16)
   - **Pin 3 DE15 (Azul)** $\rightarrow$ **Pin 13 J20** (masa coaxial a pin 14)
   - **Pin 13 DE15 (HSync)** $\rightarrow$ **Pin 9 J20**
   - **Pin 14 DE15 (VSync)** $\rightarrow$ **Pin 11 J20**
   - **Pin 5, 6, 7, 8, 10 DE15 (GND)** $\rightarrow$ **Pines de masa (GND) de J20**
   - **Pin 12 DE15 (SDA EDID)** $\rightarrow$ Conectar a pin SDA del microcontrolador emulador de EDID.
   - **Pin 15 DE15 (SCL EDID)** $\rightarrow$ Conectar a pin SCL del microcontrolador emulador de EDID.

![Arnés de Cables](traducciones/imagenes/harness.jpg "Arnés manual para conectar a J20 durante pruebas")

---

## 6. Placas de Circuito Impreso Personalizadas (PCBs)

Para una instalación limpia, profesional y libre de errores de cableado, se diseñaron tres placas de circuito impreso en **KiCad** usando componentes *through-hole* (orificio pasante):

![Placas Adaptadoras](../originales/imagenes/imac_g3_adapter_boards.png "Renderizado 3D de las tres placas en KiCad")

### 6.1. Placa Adaptadora J20 (VGA + Inicialización IVAD + Emulador EDID)
- **Función:** Es el "cerebro" del montaje. Contiene el microcontrolador **ATmega328-PU**, el puerto VGA hembra, la lógica de encendido/apagado, detección de VSYNC para modo reposo y el envío de EDID a la computadora anfitriona.
- [Descargar archivos Gerber de la Placa J20 (serigrafía en español)](../hardware/placas_individuales/J20_video/fabricacion/imac_g3_333mhz_slot_loading_J20_adapter_board_es_gerber.zip)
- [Ver Esquema en PDF de la Placa J20](../originales/esquemas_pdf/j20_schematic.pdf)
- [BOM interactiva de la Placa J20 en español](../hardware/placas_individuales/J20_video/ibom_es.html)

![Placa J20 Instalada](../originales/imagenes/J20_board_installed.jpg "Placa adaptadora J20 instalada en el chasis")

### 6.2. Placa Adaptadora J22 (Audio, Botón de Encendido y LEDs)
- **Función:** Conecta directamente a la tira de pines J22, dando acceso a los altavoces estéreo originales, botón de encendido, micrófono, LEDs frontales y conectores de auriculares.
- [Descargar archivos Gerber de la Placa J22 (serigrafía en español)](../hardware/placas_individuales/J22_frontal_audio/fabricacion/imac_g3_slot_loading_J22_adapter_board_es_gerber.zip)
- [Ver Esquema en PDF de la Placa J22](../originales/esquemas_pdf/j22_schematic.pdf)
- [BOM interactiva de la Placa J22 en español](../hardware/placas_individuales/J22_frontal_audio/ibom_es.html)

![Placa J22 Instalada](../originales/imagenes/J22_board_installed.jpg "Placa adaptadora J22 instalada")

### 6.3. Placa Reductora / Down Converter Breakout Board
- **Función:** Se conecta a la placa reductora original de Apple para extraer tensiones continuas reguladas (**+12V, +5V, +3.3V**) y alimentar un ventilador de refrigeración. El amplificador de audio se alimenta desde la Pi (pines 4 y 6). Es posible conectar el amplificador directamente a la Down Converter (J1-6 y J1-2), pero se requiere una placa capaz de manejar subidas de voltaje. Un módulo PAM8403 común admite 5,5 V como máximo de trabajo y puede quemarse.
- [Descargar archivos Gerber de la Placa Reductora (serigrafía en español)](../hardware/placas_individuales/DownConverter/fabricacion/imac_g3_down_converter_board_adapter_es_gerber.zip)
- [Ver Esquema en PDF de la Placa Reductora](../originales/esquemas_pdf/down_converter_breakout_board_schematic.pdf)
- [BOM interactiva de la Placa Reductora en español](../hardware/placas_individuales/DownConverter/ibom_es.html)

![Placa Reductora Instalada](../originales/imagenes/down_converter_breakout_board_installed.jpg "Placa adaptadora reductora instalada")

![Todas las Placas](../originales/imagenes/all_boards_installed.jpg "Vista de todas las placas instaladas y cableadas en el chasis")

---

### Placas soldadas del montaje de referencia

| J20 | J22 | Down Converter |
|---|---|---|
| ![J20 soldada](../sitio/img/fotos/j20-soldada.jpg) | ![J22 soldada](../sitio/img/fotos/j22-soldada.jpg) | ![Down Converter soldada](../sitio/img/fotos/down-converter-soldada.jpg) |

Fotos: JJaroll.

---

## 7. Programación del Microcontrolador ATmega328-PU

El microcontrolador de la placa J20 realiza dos tareas fundamentales:
1. Enviar la secuencia de inicialización I2C a la placa IVAD al pulsar el botón de encendido.
2. Responder a las solicitudes de EDID en la dirección I2C `0x50` desde la computadora conectada por VGA.

### 7.1. Modificación Obligatoria de Buffers I2C en Arduino IDE

> [!IMPORTANT]
> El bloque EDID completo tiene **128 bytes**. Por defecto, la biblioteca `Wire` de Arduino tiene un buffer máximo de 32 bytes. Debes modificar dos archivos en tu instalación del IDE de Arduino antes de compilar:

1. Abrir `.../hardware/arduino/avr/libraries/Wire/src/Wire.h` y cambiar:
   ```c
   #define BUFFER_LENGTH 128  // Originalmente 32
   ```
2. Abrir `.../hardware/arduino/avr/libraries/Wire/src/utility/twi.h` y cambiar:
   ```c
   #define TWI_BUFFER_LENGTH 128  // Originalmente 32
   ```

### 7.2. Métodos de Grabación del Firmware

#### Método 1: Grabar el chip en una placa Arduino Uno
1. Retira con cuidado el chip ATmega328P original de un Arduino Uno.
2. Inserta el chip virgen en el zócalo DIP del Arduino Uno.
3. Abre el archivo [imacG3IvadInit.ino](../firmware/imacG3IvadInit/imacG3IvadInit.ino).
4. Selecciona **Herramientas $\rightarrow$ Placa $\rightarrow$ Arduino Uno** y el puerto correspondiente.
5. Haz clic en **Herramientas $\rightarrow$ Grabar Bootloader** y luego en **Subir**.
6. Retira el chip programado y colócalo en el zócalo de la placa **J20**.

#### Método 2: Grabación In-Circuit (ICSP) en la placa J20
Puedes programar el microcontrolador directamente en la placa J20 conectando un Arduino Uno como programador ISP a la cabecera J3 (ISP):

![Arduino ISP](traducciones/imagenes/arduino_uno_isp.png "Conexión de Arduino Uno como ISP a la placa J20")

---

#### Método 3: Instalador automático en protoboard
El programa [`instalar_macberrypi`](../utilidades/instalar_macberrypi) instala las herramientas, compila, graba el ATmega y lo comprueba, sin modificar tu IDE (no requiere la sección 7.1). Ver el [paso a paso interactivo](https://jjaroll.github.io/MacBerry-Pi/#/fase/5).

---

## 8. Integración con Raspberry Pi (MacBerry Pi)

Para crear un sistema autónomo dentro de la carcasa del iMac, la **Raspberry Pi 5** se conecta a las placas (ver la [guía de cableado](guia_cableado_pi5.md)). La imagen siguiente es la del proyecto original, con Pi 4 y sin placa J20:

![Cableado Raspberry Pi](traducciones/imagenes/raspberry_pi_wiring.png "Esquema de cableado completo con Raspberry Pi")

### 8.1. Configuración de Raspberry Pi OS
1. Graba Raspberry Pi OS en una tarjeta microSD y habilita **SSH** con `sudo raspi-config`.
2. Con la placa J20 instalada, **la Pi no inicializa la IVAD**: lo hace el ATmega. No conectes el I2C de la Pi al cable J20.
3. Solo si montas sin placa J20 (método original, no probado con Pi 5), usa [init_ivad.py](../firmware/init_ivad.py).

### 8.2. Configuración de Resolución y Vídeo
En Raspberry Pi 5 las directivas HDMI clásicas se ignoran: el modo se fuerza al final de la única línea de `/boot/firmware/cmdline.txt`.
```
video=HDMI-A-1:1024x768@72 drm.edid_firmware=HDMI-A-1:edid/imac_g3_audio.bin
```
Y en `/boot/firmware/config.txt`:
```ini
dtoverlay=vc4-kms-v3d
```
La CRT solo acepta los modos de su EDID (1024×768@75, 800×600@95 y 640×480@117); 1024×768 a 60 Hz no funciona.

### 8.3. Soporte Impreso en 3D para la Raspberry Pi
Los modelos STL de Rudy (https://reng.ca) en [`stl/rpi_mount/`](../stl/rpi_mount) son para **Pi 4**: en la Pi 5 los agujeros coinciden, pero Ethernet y USB están intercambiados.
- `rpi_g3_spacer_v1.stl` (espaciador inferior)
- `rpi_g3_plate_v2.stl` (placa de fijación)
- `rpi_g3_bezel_v3.stl` (bisel adaptador de puertos: revisa el recorte)

---

## 9. Componentes y Accesorios Recomendados

| Componente | Función | Enlace / Referencia |
|:---|:---|:---|
| **Convertidor HDMI a VGA** | Adaptador de vídeo para conectar la salida HDMI de la Pi al puerto VGA | [Adaptador HDMI a VGA](https://www.amazon.com/gp/product/B074SD9RTF/) |
| **Fuente oficial Raspberry Pi 5** (opción F) | Alimenta la Pi por USB-C (base de la guía); la opción A usa el +5 V de la placa reductora | [Alternativas de alimentación](guia_cableado_pi5.md#6-otras-formas-de-alimentar-la-pi-5) |
| **Tarjeta de audio USB** (opcional) | Salida de audio y entrada para el micrófono del iMac | — |
| **Amplificador de Audio Estéreo** | Módulo amplificador de clase D (tipo PAM8403) | [Amplificador PAM8403](https://www.amazon.com/gp/product/B00LODGV64/) |
| **Aislador de Bucle de Masa** | Elimina ruidos y zumbidos parasitarios (*ground buzz*) en el audio | [Ground Loop Isolator](https://www.amazon.com/gp/product/B01L1NP7YI/) |
| **Altavoces de Reemplazo** | Altavoces de 1 pulgada 4Ω 4W compatibles con la carcasa acústica original | [Altavoces Harman/JBL 1" 4Ω](https://www.ebay.com/itm/162707444394) |
| **Conversor USB a Serie TTL** | Para conectar la PC a la placa J20 y calibrar los ajustes de imagen | [Conversor USB a TTL](https://www.amazon.com/gp/product/B00QT7LQ88/) |

---

## 10. Calibración de la Imagen: Utilidad Java y Control Serie

El microcontrolador de la placa J20 permite recibir órdenes por su puerto serie (**115200 baudios**) para ajustar en tiempo real la geometría, brillo y contraste del tubo CRT y guardarlos en la memoria EEPROM.

### 10.1. Mapeo de Teclas en Terminal Serie
Puedes abrir un emulador de terminal serie (como PuTTY, Minicom o el monitor serie de Arduino) y enviar los siguientes caracteres:

| Tecla | Acción | Tecla | Acción |
|:---:|:---|:---:|:---|
| `a` / `s` | Mover posición horizontal (Izq / Der) | `w` / `z` | Mover posición vertical (Arriba / Abajo) |
| `d` / `f` | Anchura de pantalla (Estrecho / Ancho) | `r` / `c` | Altura de pantalla (Alto / Bajo) |
| `g` / `h` | Contraste (Disminuir / Aumentar) | `j` / `k` | Brillo (Disminuir / Aumentar) |
| `x` / `v` | Inclinación paralelogramo (Izq / Der) | `b` / `n` | Corrección trapezoidal (Top / Bottom) |
| `t` / `y` | Rotación de imagen (Antihorario / Horario) | `u` / `i` | Efecto cojín / Pincushion (Expandir / Contraer) |
| `p` | Imprimir los valores iniciales del sketch (no los actuales) | `o` | Apagar circuitería CRT |

### 10.2. Ajuste gráfico (`ajustar-crt`)
Con la CRT encendida, ejecuta `ajustar-crt` en el escritorio de la Pi ([`utilidades/ajustes_pi`](../utilidades/ajustes_pi/LEEME.md)). La utilidad Java `ImacG3DVDisplayProperties` es del firmware original y **no funciona** con el de este repositorio.

---

## 11. Lista de Modos de Vídeo (Modelines para Linux/X11)

Para sistemas Linux tradicionales o configuraciones con `xrandr`, el archivo [imac_g3_modelines.txt](traducciones/imac_g3_modelines.txt) proporciona las temporizaciones nativas:

```text
Modeline "1024x768" 78.75 1024 1044 1140 1328 768 781 784 820 +hsync +vsync ratio=4:3
Modeline "800x600"  62.40  800  821  901 1040 600 609 612 644 +hsync +vsync ratio=4:3
Modeline "640x480"  49.90  640  657  721  832 480 481 484 514 +hsync +vsync ratio=4:3
```

---

## 12. Enlaces a Vídeos y Recursos del Proyecto

- [Vídeo: Inicialización de la placa IVAD con Arduino Uno](https://youtu.be/JLaHMjQ7idI)
- [Vídeo: Modificando el iMac G3 DV usando únicamente una Raspberry Pi](https://youtu.be/xSiqchucFE4)
- [Vídeo: Ensamblaje paso a paso de la placa J20](https://youtu.be/qILuajxscnE)
- [Vídeo: Ensamblaje paso a paso de la placa J22](https://youtu.be/JCPRYKbwKyk)
- [Vídeo: Funcionamiento de las tres placas instaladas](https://youtu.be/dqxeiFkvuYg)
- [Vídeo: Híbrido MacBerry Pi ejecutando RetroPie](https://youtu.be/CLCZFmmEnno)
- [Vídeo: Ajuste de parámetros de pantalla con la GUI en Java](https://youtu.be/zrzcvThxDeY)
- [Vídeo: Jugando en el iMac G3 con NES (Duck Hunt y Super Mario Bros)](https://youtu.be/wCEGIwrCOMQ)

---

## 13. Agradecimientos y Créditos
- **qbancoffee (Rocky Hill):** Creador del proyecto, ingeniería inversa de la placa IVAD y diseño de las placas PCB.
- **Rudy (https://reng.ca):** Diseño de los soportes 3D para Raspberry Pi 4 y módulos HAT.
- **sparpet & anotherelise (MacRumors):** Captura y análisis de las tramas de inicialización I2C.
- **oshimai:** Extracción de bloques EDID limpios y protocolo de comunicación VSYNC.
- **Eric Bylenga & ym58:** Mapeo inicial de pines de las placas PAV y conectores de vídeo.
