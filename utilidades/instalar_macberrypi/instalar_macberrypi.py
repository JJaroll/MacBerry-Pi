#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
instalar-macberrypi · Programa el ATmega328P-PU de la placa J20 (MacBerry Pi G3)

Qué hace, de principio a fin:
  1. Obtiene arduino-cli (o usa el que ya tengas en el PATH) en un entorno privado (~/.macberrypi).
  2. Instala el core arduino:avr y las librerías SoftwareWire y EEPROMWearLevel.
  3. Crea una copia privada de Wire con los buffers en 128 bytes (no toca tu instalación global).
  4. Descarga el sketch imacG3IvadInit (commit fijado) y comprueba su SHA-256.
  5. Compila el firmware.
  6. Carga ArduinoISP en tu Arduino y lo usa como programador.
  7. Comprueba la firma del chip (0x1e950f), graba la flash, la vuelve a leer y la compara byte a byte.

Solo usa la biblioteca estándar de Python (3.8 o superior).
Códigos de salida: 0 = todo comprobado, 1 = fallo, 2 = uso incorrecto, 130 = cancelado.
"""
from __future__ import annotations

import argparse
import datetime
import hashlib
import os
import platform
import re
import shutil
import stat
import subprocess
import sys
import tarfile
import time
import urllib.error
import urllib.request
import zipfile
from pathlib import Path

__version__ = "1.0.1"

# --------------------------------------------------------------------------------------
# Constantes del proyecto (todo fijado por commit y por hash: lo que se graba es reproducible)
# --------------------------------------------------------------------------------------
COMMIT_SKETCH = "af7c43ab8062c097aa8c219ddca78ca7661860ff"
URL_SKETCH = ("https://raw.githubusercontent.com/qbancoffee/imac_g3_ivad_board_init/"
              + COMMIT_SKETCH + "/imacG3IvadInit/")
ARCHIVOS_SKETCH = {
    "imacG3IvadInit.ino": "cf1942969817a592dcdad6ec42a60a6bfd7c1b90ee7bd5da742c188e4a860348",
    "imacG3IvadInit.h": "204b15f227c2045bb4931f179139d2fae0b077c1ab46427dcc0335bf6a6e168f",
    "ivad.h": "a32613b7c7498fa7d5958a64425e9ea2153614da7c54a6d7e928174fa771199f",
}
COMMIT_ISP = "50b66a3ce1e4e5e69cd96d3af5ca41a3383b311a"
URL_ISP = ("https://raw.githubusercontent.com/arduino/arduino-examples/" + COMMIT_ISP
           + "/examples/11.ArduinoISP/ArduinoISP/ArduinoISP.ino")
SHA_ISP = "9d6318e03dce7c12825fed3abe82a6c8a6d16842d2b38d64b278c37844d011e2"

LIBRERIAS = [("SoftwareWire", "1.6.0"), ("EEPROMWearLevel", "2.1.0")]
CORE = "arduino:avr"
FQBN_DESTINO = "arduino:avr:uno"          # ATmega328P a 16 MHz: igual que el chip de la J20
FIRMA_ESPERADA = "1e950f"                 # ATmega328P
FLASH_BYTES = 32768
BUFFER_WIRE = 128

# Fusibles para cristal de 16 MHz SIN bootloader (solo con --fusibles-cristal)
FUSIBLES_CRISTAL = {"lfuse": 0xFF, "hfuse": 0xD9, "efuse": 0xFD}
FUSIBLES_FABRICA = {"lfuse": 0x62, "hfuse": 0xD9, "efuse": 0xFF}

FQBN_PLACAS = {
    "uno": "arduino:avr:uno",
    "nano": "arduino:avr:nano:cpu=atmega328",
    "nano-old": "arduino:avr:nano:cpu=atmega328old",
}
VID_COMUNES = {"2341", "2a03", "1a86", "0403", "10c4"}   # Arduino, CH340, FTDI, CP210x

HOME = Path(os.environ.get("MACBERRYPI_HOME") or (Path.home() / ".macberrypi"))
ES_WINDOWS = os.name == "nt"


def rutas():
    """Rutas derivadas de HOME (se calculan al usarse para que MACBERRYPI_HOME funcione en pruebas)."""
    h = Path(os.environ.get("MACBERRYPI_HOME") or (Path.home() / ".macberrypi"))
    return {
        "home": h,
        "bin": h / "bin",
        "data": h / "arduino15",
        "user": h / "arduino-user",
        "libs_wire": h / "libs" / "Wire",
        "sketch": h / "sketch" / "imacG3IvadInit",
        "isp": h / "isp" / "ArduinoISP",
        "build": h / "build",
        "tmp": h / "tmp",
        "logs": h / "logs",
        "app": h / "app",
    }


# --------------------------------------------------------------------------------------
# Consola, registro y resultados
# --------------------------------------------------------------------------------------
class Fallo(Exception):
    def __init__(self, mensaje, ayuda=None, tipo="general"):
        super().__init__(mensaje)
        self.mensaje = mensaje
        self.ayuda = ayuda
        self.tipo = tipo


class Consola:
    def __init__(self):
        self.log = None
        self.ruta_log = None
        self.color = sys.stdout.isatty() and not os.environ.get("NO_COLOR")
        self.tty = sys.stdin.isatty() and sys.stdout.isatty()
        if ES_WINDOWS and self.color:
            os.system("")  # activa secuencias ANSI en la consola de Windows

    def abrir_log(self, carpeta: Path):
        carpeta.mkdir(parents=True, exist_ok=True)
        self.ruta_log = carpeta / ("instalacion-" + datetime.datetime.now().strftime("%Y%m%d-%H%M%S") + ".log")
        self.log = open(self.ruta_log, "w", encoding="utf-8", errors="replace")

    def escribir_log(self, texto):
        if self.log:
            marca = datetime.datetime.now().strftime("%H:%M:%S")
            for linea in str(texto).splitlines() or [""]:
                self.log.write("[" + marca + "] " + linea + "\n")
            self.log.flush()

    def _c(self, codigo, texto):
        return "\033[" + codigo + "m" + texto + "\033[0m" if self.color else texto

    def decir(self, texto=""):
        print(texto)
        self.escribir_log(texto)

    def paso(self, n, total, texto):
        self.decir("")
        self.decir(self._c("1;36", "[%d/%d] %s" % (n, total, texto)))

    def ok(self, texto):
        self.decir("  " + self._c("32", "✓") + " " + texto)

    def aviso(self, texto):
        self.decir("  " + self._c("33", "!") + " " + texto)

    def error(self, texto):
        self.decir("  " + self._c("31", "✗") + " " + texto)

    def info(self, texto):
        self.decir("    " + texto)

    def preguntar(self, texto):
        if not self.tty:
            return ""
        try:
            return input(texto)
        except EOFError:
            return ""


C = Consola()
RESULTADOS = []   # (nombre, estado, detalle) con estado True/False/None(omitido)


def comprobar(nombre, ok, detalle=""):
    RESULTADOS.append((nombre, ok, detalle))
    (C.ok if ok else C.error)(nombre + (" — " + detalle if detalle else ""))
    return ok


# --------------------------------------------------------------------------------------
# Utilidades: procesos, descargas, hashes
# --------------------------------------------------------------------------------------
def ejecutar(cmd, timeout=600, env=None, cwd=None, progreso=False):
    """Ejecuta un comando y devuelve (código, salida). Todo queda en el log."""
    cmd = [str(c) for c in cmd]
    C.escribir_log("$ " + " ".join(cmd))
    try:
        proc = subprocess.Popen(cmd, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True,
                                encoding="utf-8", errors="replace", env=env, cwd=cwd)
    except FileNotFoundError:
        C.escribir_log("(no se encontró el ejecutable)")
        return 127, "No se encontró el ejecutable: " + cmd[0]
    except OSError as e:
        return 126, "No se pudo ejecutar %s: %s" % (cmd[0], e)
    lineas = []
    inicio = time.time()
    try:
        assert proc.stdout is not None
        for linea in proc.stdout:
            linea = linea.rstrip("\r\n")
            lineas.append(linea)
            if progreso and C.tty and linea.strip():
                ancho = shutil.get_terminal_size((100, 20)).columns - 8
                sys.stdout.write("\r    " + linea.strip()[:ancho].ljust(ancho) + "\r")
                sys.stdout.flush()
            if time.time() - inicio > timeout:
                proc.kill()
                lineas.append("(tiempo de espera agotado tras %d s)" % timeout)
                break
        proc.wait(timeout=30)
    except KeyboardInterrupt:
        proc.kill()
        raise
    if progreso and C.tty:
        sys.stdout.write("\r" + " " * (shutil.get_terminal_size((100, 20)).columns - 1) + "\r")
    salida = "\n".join(lineas)
    C.escribir_log(salida)
    rc = proc.returncode if proc.returncode is not None else 1
    if "(tiempo de espera agotado" in salida:
        rc = 124
    return rc, salida


def sha256_de(ruta: Path) -> str:
    h = hashlib.sha256()
    with open(ruta, "rb") as f:
        for bloque in iter(lambda: f.read(1 << 20), b""):
            h.update(bloque)
    return h.hexdigest()


def descargar(url, destino: Path, sha256=None, intentos=3):
    destino.parent.mkdir(parents=True, exist_ok=True)
    ultimo = None
    for n in range(1, intentos + 1):
        try:
            C.escribir_log("GET " + url)
            req = urllib.request.Request(url, headers={"User-Agent": "instalar-macberrypi/" + __version__})
            with urllib.request.urlopen(req, timeout=60) as r, open(str(destino) + ".part", "wb") as f:
                shutil.copyfileobj(r, f)
            os.replace(str(destino) + ".part", destino)
            if sha256 and sha256_de(destino) != sha256:
                destino.unlink()
                raise Fallo("El archivo descargado no coincide con el SHA-256 esperado: " + destino.name,
                            "Se descartó por seguridad. Vuelve a intentarlo; si se repite, el repositorio pudo cambiar.")
            return
        except Fallo:
            raise
        except (urllib.error.URLError, OSError, TimeoutError) as e:
            ultimo = e
            C.escribir_log("intento %d fallido: %s" % (n, e))
            time.sleep(2 * n)
    raise Fallo("No se pudo descargar " + url, "Revisa tu conexión a Internet (último error: %s)." % ultimo)


# --------------------------------------------------------------------------------------
# Intel HEX
# --------------------------------------------------------------------------------------
def leer_hex(ruta: Path, tam=FLASH_BYTES):
    """Devuelve (imagen de `tam` bytes rellena con 0xFF, bytes con datos)."""
    img = bytearray(b"\xff" * tam)
    usados = 0
    base = 0
    fin = False
    with open(ruta, "r", encoding="ascii", errors="strict") as f:
        for n, linea in enumerate(f, 1):
            linea = linea.strip()
            if not linea:
                continue
            if not linea.startswith(":"):
                raise ValueError("línea %d: no es Intel HEX" % n)
            raw = bytes.fromhex(linea[1:])
            ln, addr, tipo = raw[0], (raw[1] << 8) | raw[2], raw[3]
            if len(raw) != ln + 5 or sum(raw) & 0xFF:
                raise ValueError("línea %d: suma de comprobación incorrecta" % n)
            datos = raw[4:4 + ln]
            if tipo == 0:
                a = base + addr
                if a + ln > tam:
                    raise ValueError("línea %d: el firmware excede los %d bytes de flash" % (n, tam))
                img[a:a + ln] = datos
                usados += ln
            elif tipo == 1:
                fin = True
                break
            elif tipo == 2:
                base = ((datos[0] << 8) | datos[1]) << 4
            elif tipo == 4:
                base = ((datos[0] << 8) | datos[1]) << 16
    if not fin:
        raise ValueError("falta el registro de fin de archivo")
    if usados == 0:
        raise ValueError("el HEX no contiene datos")
    return bytes(img), usados


def comparar(esperado: bytes, leido: bytes):
    """Devuelve (coincide, texto)."""
    # avrdude 7 puede omitir los 0xFF finales al volcar la flash a un archivo: equivalen a flash borrada.
    if len(leido) < len(esperado):
        leido = leido + b"\xff" * (len(esperado) - len(leido))
    if len(leido) != len(esperado):
        return False, "tamaño leído %d ≠ esperado %d" % (len(leido), len(esperado))
    dif = [i for i in range(len(esperado)) if esperado[i] != leido[i]]
    if not dif:
        return True, "%d bytes idénticos" % len(esperado)
    i = dif[0]
    return False, "%d bytes distintos; el primero en 0x%04X (esperado %02X, leído %02X)" % (
        len(dif), i, esperado[i], leido[i])


# --------------------------------------------------------------------------------------
# arduino-cli
# --------------------------------------------------------------------------------------
def entorno_cli():
    r = rutas()
    env = dict(os.environ)
    env["ARDUINO_DIRECTORIES_DATA"] = str(r["data"])
    env["ARDUINO_DIRECTORIES_USER"] = str(r["user"])
    env["ARDUINO_DIRECTORIES_DOWNLOADS"] = str(r["data"] / "staging")
    env["ARDUINO_METRICS_ENABLED"] = "false"
    env["ARDUINO_UPDATER_ENABLE_NOTIFICATION"] = "false"
    return env


def sufijo_descarga():
    s, m = platform.system(), platform.machine().lower()
    if s == "Linux":
        if m in ("x86_64", "amd64"):
            return "Linux_64bit", "tar.gz"
        if m in ("aarch64", "arm64"):
            return "Linux_ARM64", "tar.gz"
        if m.startswith("armv7"):
            return "Linux_ARMv7", "tar.gz"
        if m.startswith("armv6"):
            return "Linux_ARMv6", "tar.gz"
    elif s == "Darwin":
        return ("macOS_ARM64" if m in ("arm64", "aarch64") else "macOS_64bit"), "tar.gz"
    elif s == "Windows" and m in ("amd64", "x86_64"):
        return "Windows_64bit", "zip"
    return None, None


def obtener_cli() -> Path:
    r = rutas()
    nombre = "arduino-cli.exe" if ES_WINDOWS else "arduino-cli"
    candidatos = []
    en_path = shutil.which("arduino-cli")
    if en_path:
        candidatos.append(Path(en_path))
    candidatos.append(r["bin"] / nombre)
    for c in candidatos:
        if c.exists():
            rc, out = ejecutar([c, "version"], timeout=30, env=entorno_cli())
            if rc == 0:
                comprobar("arduino-cli disponible", True, out.strip().splitlines()[0] if out.strip() else str(c))
                return c
    sufijo, ext = sufijo_descarga()
    if not sufijo:
        raise Fallo("No hay arduino-cli precompilado para este sistema (%s %s)." % (platform.system(), platform.machine()),
                    "Instálalo a mano desde https://arduino.github.io/arduino-cli/ y vuelve a ejecutar.")
    url = "https://downloads.arduino.cc/arduino-cli/arduino-cli_latest_%s.%s" % (sufijo, ext)
    C.info("Descargando arduino-cli (%s)…" % sufijo)
    r["tmp"].mkdir(parents=True, exist_ok=True)
    arch = r["tmp"] / ("arduino-cli." + ext)
    try:
        descargar(url, arch)
    except Fallo as f:
        raise Fallo(f.mensaje, "Descarga arduino-cli a mano desde https://arduino.github.io/arduino-cli/ , "
                               "ponlo en el PATH y vuelve a ejecutar. (%s)" % (f.ayuda or ""))
    r["bin"].mkdir(parents=True, exist_ok=True)
    destino = r["bin"] / nombre
    try:
        if ext == "zip":
            with zipfile.ZipFile(arch) as z:
                miembro = next(n for n in z.namelist() if n.split("/")[-1] == nombre)
                with z.open(miembro) as o, open(destino, "wb") as d:
                    shutil.copyfileobj(o, d)
        else:
            with tarfile.open(arch) as t:
                miembro = next(m for m in t.getmembers() if m.isfile() and m.name.split("/")[-1] == nombre)
                f = t.extractfile(miembro)
                assert f is not None
                with f, open(destino, "wb") as d:
                    shutil.copyfileobj(f, d)
    except (StopIteration, tarfile.TarError, zipfile.BadZipFile, AssertionError):
        raise Fallo("El archivo descargado de arduino-cli no tiene el contenido esperado.")
    destino.chmod(destino.stat().st_mode | stat.S_IXUSR | stat.S_IXGRP | stat.S_IXOTH)
    arch.unlink(missing_ok=True) if sys.version_info >= (3, 8) else None
    rc, out = ejecutar([destino, "version"], timeout=30, env=entorno_cli())
    if rc != 0:
        raise Fallo("arduino-cli se descargó pero no se ejecuta.", out.strip()[:300])
    comprobar("arduino-cli disponible", True, out.strip().splitlines()[0])
    return destino


def cli(cmd_cli, *args, timeout=600, progreso=False):
    return ejecutar([cmd_cli] + list(args), timeout=timeout, env=entorno_cli(), progreso=progreso)


def dir_core_avr():
    base = rutas()["data"] / "packages" / "arduino" / "hardware" / "avr"
    if not base.is_dir():
        return None
    versiones = sorted((p for p in base.iterdir() if (p / "boards.txt").exists()),
                       key=lambda p: tuple(int(x) if x.isdigit() else 0 for x in re.split(r"[.\-]", p.name)))
    return versiones[-1] if versiones else None


def preparar_core(c):
    C.info("Actualizando el índice de placas…")
    rc, out = cli(c, "core", "update-index", timeout=300)
    if rc != 0:
        raise Fallo("No se pudo actualizar el índice de placas.", "¿Tienes Internet? Detalle: " + out.strip()[-300:])
    C.info("Instalando %s (la primera vez pesa unos cientos de MB y puede tardar varios minutos)…" % CORE)
    rc, out = cli(c, "core", "install", CORE, timeout=1800, progreso=True)
    d = dir_core_avr()
    if rc != 0 or d is None:
        raise Fallo("No se pudo instalar el core " + CORE + ".", out.strip()[-400:])
    comprobar("Core " + CORE + " instalado", True, "versión " + d.name)
    return d


def preparar_librerias(c):
    cli(c, "lib", "update-index", timeout=300)
    for nombre, version in LIBRERIAS:
        destino = rutas()["user"] / "libraries" / nombre
        if not (destino / "library.properties").exists():
            rc, out = cli(c, "lib", "install", "%s@%s" % (nombre, version), timeout=600)
            if rc != 0:
                C.aviso("%s %s no está disponible; pruebo con la última versión." % (nombre, version))
                rc, out = cli(c, "lib", "install", nombre, timeout=600)
        ok = (destino / "library.properties").exists()
        ver = ""
        if ok:
            m = re.search(r"^version=(.+)$", (destino / "library.properties").read_text(errors="replace"), re.M)
            ver = "versión " + (m.group(1).strip() if m else "?")
        comprobar("Librería " + nombre, ok, ver if ok else out.strip()[-200:])
        if not ok:
            raise Fallo("No se pudo instalar la librería " + nombre + ".")


def parchar_wire(core: Path):
    """Copia privada de Wire con BUFFER_LENGTH y TWI_BUFFER_LENGTH = 128."""
    r = rutas()
    origen = core / "libraries" / "Wire"
    destino = r["libs_wire"]
    if not origen.is_dir():
        raise Fallo("No se encontró la librería Wire dentro del core " + core.name + ".")
    if destino.exists():
        shutil.rmtree(destino)
    destino.parent.mkdir(parents=True, exist_ok=True)
    shutil.copytree(origen, destino)
    objetivos = [
        (destino / "src" / "Wire.h", r"^(\s*#\s*define\s+BUFFER_LENGTH\s+)(\d+)", "BUFFER_LENGTH"),
        (destino / "src" / "utility" / "twi.h", r"^(\s*#\s*define\s+TWI_BUFFER_LENGTH\s+)(\d+)", "TWI_BUFFER_LENGTH"),
    ]
    detalles = []
    for ruta, patron, nombre in objetivos:
        if not ruta.exists():
            raise Fallo("Wire del core no tiene la estructura esperada (falta %s)." % ruta.name)
        txt = ruta.read_text(encoding="utf-8", errors="replace")
        nuevo, n = re.subn(patron, r"\g<1>%d" % BUFFER_WIRE, txt, count=1, flags=re.M)
        if n != 1:
            raise Fallo("No se encontró #define %s en %s." % (nombre, ruta.name))
        ruta.write_text(nuevo, encoding="utf-8")
        m = re.search(patron, ruta.read_text(encoding="utf-8"), re.M)
        if not m or int(m.group(2)) != BUFFER_WIRE:
            raise Fallo("El parche de %s no quedó aplicado." % nombre)
        detalles.append("%s=%d" % (nombre, BUFFER_WIRE))
    comprobar("Wire privado parcheado", True, ", ".join(detalles))
    return destino


def preparar_sketch():
    local = Path(__file__).resolve().parents[2] / "firmware" / "imacG3IvadInit"
    if (local / "imacG3IvadInit.ino").exists():
        comprobar("Sketch imacG3IvadInit del repositorio", True, str(local))
        return local
    d = rutas()["sketch"]
    d.mkdir(parents=True, exist_ok=True)
    for nombre, sha in ARCHIVOS_SKETCH.items():
        ruta = d / nombre
        if not (ruta.exists() and sha256_de(ruta) == sha):
            descargar(URL_SKETCH + nombre, ruta, sha)
        if sha256_de(ruta) != sha:
            raise Fallo("SHA-256 incorrecto en " + nombre)
    comprobar("Sketch imacG3IvadInit verificado", True, "commit %s, %d archivos" % (COMMIT_SKETCH[:8], len(ARCHIVOS_SKETCH)))
    return d


def compilar(c, wire: Path, sketch: Path) -> Path:
    r = rutas()
    if r["build"].exists():
        shutil.rmtree(r["build"])
    C.info("Compilando el firmware (puede tardar un par de minutos)…")
    rc, out = cli(c, "compile", "--fqbn", FQBN_DESTINO, "--library", str(wire), "--output-dir", str(r["build"]),
                  "--clean", "--verbose", str(sketch), timeout=900, progreso=True)
    if rc != 0:
        raise Fallo("La compilación falló.", "\n".join(out.strip().splitlines()[-12:]))
    hexa = r["build"] / "imacG3IvadInit.ino.hex"
    if not hexa.exists():
        cand = sorted(r["build"].glob("*.hex"))
        cand = [p for p in cand if "bootloader" not in p.name]
        if not cand:
            raise Fallo("La compilación terminó pero no generó el archivo .hex.")
        hexa = cand[0]
    m = re.search(r"Sketch uses (\d+) bytes[^\n]*", out)
    comprobar("Compilación correcta", True, m.group(0) if m else hexa.name)
    # ¿Se compiló con el Wire parcheado?
    usos = re.findall(r"Using library Wire at version \S+ in folder: (.+?)(?:\s+\(legacy\))?\s*$", out, re.M)
    if usos:
        usado = Path(usos[-1].strip())
        comprobar("La compilación usó el Wire parcheado", usado.resolve() == wire.resolve(), str(usado))
        if usado.resolve() != wire.resolve():
            raise Fallo("arduino-cli usó otra copia de Wire; el firmware no tendría los buffers de 128 bytes.",
                        "Carpeta usada: " + str(usado))
    else:
        C.aviso("No pude confirmar en el log qué copia de Wire se usó (el resto de comprobaciones sigue).")
    try:
        _, usados = leer_hex(hexa)
    except ValueError as e:
        raise Fallo("El .hex generado no es válido: %s" % e)
    comprobar("HEX válido y cabe en la flash", True, "%d bytes de %d" % (usados, FLASH_BYTES))
    return hexa


# --------------------------------------------------------------------------------------
# Puerto y Arduino programador
# --------------------------------------------------------------------------------------
def _json(texto):
    import json
    try:
        return json.loads(texto)
    except ValueError:
        i = texto.find("{")
        j = texto.find("[")
        k = min(x for x in (i, j) if x >= 0) if (i >= 0 or j >= 0) else -1
        return json.loads(texto[k:]) if k >= 0 else None


def listar_puertos(c):
    rc, out = cli(c, "board", "list", "--format", "json", timeout=60)
    if rc != 0:
        return []
    data = _json(out)
    items = data.get("detected_ports", []) if isinstance(data, dict) else (data or [])
    res = []
    for it in items:
        p = it.get("port") or {}
        if p.get("protocol") != "serial":
            continue
        props = p.get("properties") or {}
        fqbns = [b.get("fqbn") for b in (it.get("matching_boards") or []) if b.get("fqbn")]
        nombres = [b.get("name") for b in (it.get("matching_boards") or []) if b.get("name")]
        res.append({
            "puerto": p.get("address"),
            "vid": str(props.get("vid", "")).lower().replace("0x", ""),
            "fqbns": fqbns,
            "nombre": nombres[0] if nombres else (p.get("label") or ""),
        })
    return res


def elegir_puerto(c, forzado=None):
    if forzado:
        for p in listar_puertos(c):
            if p["puerto"] == forzado:
                return p
        return {"puerto": forzado, "vid": "", "fqbns": [], "nombre": ""}
    lista = listar_puertos(c)
    fuertes = [p for p in lista if p["fqbns"]]
    medios = [p for p in lista if p["vid"] in VID_COMUNES]
    cand = fuertes or medios or lista
    if not cand:
        raise Fallo("No se detectó ningún puerto serie.",
                    "Conecta el Arduino por USB al PC (usa un cable de datos, no solo de carga). En Windows, un "
                    "clon con chip CH340 necesita su controlador. También puedes indicar el puerto con --puerto.")
    if len(cand) > 1:
        C.info("Hay varios puertos candidatos:")
        for i, p in enumerate(cand, 1):
            C.info("  %d) %s  %s" % (i, p["puerto"], p["nombre"]))
        resp = C.preguntar("    Elige el número del Arduino: ").strip()
        if not resp.isdigit() or not (1 <= int(resp) <= len(cand)):
            raise Fallo("Hay varios puertos y no pude elegir uno.", "Vuelve a ejecutar con --puerto <puerto>.")
        return cand[int(resp) - 1]
    return cand[0]


def comprobar_permisos_puerto(puerto):
    if os.name == "posix" and puerto and os.path.exists(puerto) and not os.access(puerto, os.R_OK | os.W_OK):
        raise Fallo("No tienes permiso para usar " + puerto + ".",
                    "En Linux añade tu usuario al grupo del puerto serie y vuelve a iniciar sesión:\n"
                    "  sudo usermod -aG dialout $USER     (en Arch/Fedora el grupo puede ser uucp o lock)")


def isp_ya_activo(av):
    """True si el puerto ya responde como ArduinoISP (hw 2, fw 1.x), tenga o no chip conectado.
    Así no se vuelve a subir ArduinoISP (útil cuando ya pusiste el condensador electrolítico de 1 a 10 µF en el Arduino)."""
    rc, out = av.ejecutar("-v", timeout=60)
    hw = re.search(r"(?:hardware|hw) version\s*:\s*(\d+)", out, re.I)
    fw = re.search(r"(?:firmware|fw) version\s*:\s*(\d+)\.", out, re.I)
    return bool(hw and fw and int(hw.group(1)) == 2 and int(fw.group(1)) == 1)


def cargar_arduinoisp(c, p, placa_arg):
    r = rutas()
    r["isp"].mkdir(parents=True, exist_ok=True)
    ino = r["isp"] / "ArduinoISP.ino"
    if not (ino.exists() and sha256_de(ino) == SHA_ISP):
        descargar(URL_ISP, ino, SHA_ISP)
    if placa_arg != "auto":
        orden = [FQBN_PLACAS[placa_arg]]
    else:
        orden = []
        for fq in p["fqbns"]:
            if fq.startswith("arduino:avr:uno"):
                orden.append(FQBN_PLACAS["uno"])
            elif fq.startswith("arduino:avr:nano"):
                orden += [FQBN_PLACAS["nano"], FQBN_PLACAS["nano-old"]]
        for fq in (FQBN_PLACAS["uno"], FQBN_PLACAS["nano-old"], FQBN_PLACAS["nano"]):
            if fq not in orden:
                orden.append(fq)
    ultimo = ""
    for fq in orden:
        C.info("Cargando ArduinoISP en %s como %s…" % (p["puerto"], fq))
        rc, out = cli(c, "compile", "--upload", "--port", p["puerto"], "--fqbn", fq, str(r["isp"]),
                      timeout=600, progreso=True)
        if rc == 0:
            comprobar("ArduinoISP cargado en el Arduino", True, "%s en %s" % (fq, p["puerto"]))
            time.sleep(2.5)   # el Arduino se reinicia y reaparece el puerto
            return fq
        ultimo = out
    raise Fallo("No se pudo cargar ArduinoISP en el Arduino.",
                "Cierra el Monitor Serie u otros programas que usen el puerto, prueba otro cable USB o indica la placa "
                "con --placa uno|nano|nano-old.\n" + "\n".join(ultimo.strip().splitlines()[-6:]))


# --------------------------------------------------------------------------------------
# avrdude (programación ISP)
# --------------------------------------------------------------------------------------
def buscar_avrdude():
    base = rutas()["data"] / "packages" / "arduino" / "tools" / "avrdude"
    exe = "avrdude.exe" if ES_WINDOWS else "avrdude"
    if base.is_dir():
        vers = sorted(base.iterdir(), key=lambda p: tuple(int(x) if x.isdigit() else 0 for x in re.split(r"[.\-_a-zA-Z]", p.name)))
        for v in reversed(vers):
            e = v / "bin" / exe
            conf = v / "etc" / "avrdude.conf"
            if e.exists():
                return e, (conf if conf.exists() else None)
    w = shutil.which("avrdude")
    if w:
        return Path(w), None
    raise Fallo("No se encontró avrdude (debería venir con el core arduino:avr).")


class Avrdude:
    def __init__(self, exe, conf, puerto):
        self.exe, self.conf, self.puerto = exe, conf, puerto
        self.tmp = rutas()["tmp"]
        self.tmp.mkdir(parents=True, exist_ok=True)

    def ejecutar(self, *extra, timeout=600, progreso=False):
        cmd = [self.exe] + (["-C", self.conf] if self.conf else []) + [
            "-p", "m328p", "-c", "stk500v1", "-P", self.puerto, "-b", "19200"] + list(extra)
        return ejecutar(cmd, timeout=timeout, cwd=self.tmp, progreso=progreso)


def diagnosticar(rc, out):
    """Convierte la salida de un avrdude fallido en un Fallo con ayuda concreta."""
    t = out.lower()
    if any(s in t for s in ("can't open device", "cannot open", "permission denied", "access is denied",
                            "resource busy", "no such file or directory", "can't open")):
        return Fallo("No se pudo abrir el puerto serie.",
                     "Cierra el Monitor Serie del IDE u otro programa que use el puerto y comprueba el permiso/puerto.",
                     "puerto")
    m = re.search(r"device signature = (?:0x)?([0-9a-f ]+)", t)
    firma = m.group(1).replace(" ", "") if m else None
    if firma and firma != FIRMA_ESPERADA:
        extra = ""
        if firma in ("1e9514",):
            extra = " Esa firma es de un ATmega328 SIN la P: no es el chip del proyecto."
        elif firma in ("1e9516",):
            extra = " Esa firma es de un ATmega328PB: no es el chip del proyecto."
        elif firma in ("000000", "ffffff"):
            extra = " Una firma de solo 0 o solo 1 significa que el chip no contesta (cableado o alimentación)."
        return Fallo("Firma leída 0x%s; se esperaba 0x%s.%s" % (firma, FIRMA_ESPERADA, extra), AYUDA_CHIP, "chip")
    if "not in sync" in t or "programmer is not responding" in t or "getsync" in t:
        return Fallo("El Arduino no responde como programador (ArduinoISP).",
                     "Comprueba el puerto y la placa; si el Arduino se reinicia al abrir el puerto, puede estar arrancando "
                     "su bootloader. Reintenta; si persiste, pon un condensador electrolítico de 1 a 10 µF entre RESET (+) y GND (−) del "
                     "Arduino y vuelve a ejecutar.", "isp")
    if "initialization failed" in t or "invalid device signature" in t or "yikes" in t or "target doesn't answer" in t:
        return Fallo("El ATmega no responde.", AYUDA_CHIP, "chip")
    return Fallo("avrdude terminó con error (código %s)." % rc, "\n".join(out.strip().splitlines()[-8:]), "general")


AYUDA_CHIP = ("Revisa el cableado y que el chip esté bien orientado (muesca/punto a la izquierda = pin 1):\n"
              "  D10→pin 1 · D11→pin 17 · D12→pin 18 · D13→pin 19 · 5V→pines 7 y 20 · GND→pines 8 y 22\n"
              "  Los Dupont flojos son la causa más frecuente: empuja cada uno hasta el fondo.\n"
              "  Debe ser un ATmega328P (no 328 sin P).")


def preflight(av: Avrdude):
    """Habla con el chip a través de ArduinoISP y confirma que lo que responde es ArduinoISP, no un bootloader."""
    rc, out = av.ejecutar("-v", timeout=120)
    if rc != 0:
        raise diagnosticar(rc, out)
    m = re.search(r"device signature = (?:0x)?([0-9a-f ]+)", out, re.I)
    firma = m.group(1).replace(" ", "").lower() if m else None
    if firma != FIRMA_ESPERADA:
        raise Fallo("No pude leer la firma del chip (leída: %s)." % firma, AYUDA_CHIP, "chip")
    hw = re.search(r"(?:hardware|hw) version\s*:\s*(\d+)", out, re.I)
    fw = re.search(r"(?:firmware|fw) version\s*:\s*(\d+)\.(\d+)", out, re.I)
    if hw and fw and (int(hw.group(1)) != 2 or int(fw.group(1)) != 1):
        raise Fallo("Estás hablando con el bootloader del Arduino, no con ArduinoISP (hardware %s, firmware %s.%s)."
                    % (hw.group(1), fw.group(1), fw.group(2)),
                    "Al abrir el puerto el Arduino se reinicia y su bootloader contesta primero. Pon un condensador "
                    "electrolítico de 1 a 10 µF (sirve uno de 1 µF) entre RESET (+) y GND (−) del Arduino, después de cargar ArduinoISP, y reintenta. "
                    "No se grabó nada.", "bootloader")
    prog = ("ArduinoISP (hw %s, fw %s.%s)" % (hw.group(1), fw.group(1), fw.group(2))) if hw and fw else "programador"
    return firma, prog


def _leer_byte(ruta: Path):
    try:
        t = ruta.read_text().strip()
        return int(t.split()[0], 16) if t else None
    except (OSError, ValueError):
        return None


def leer_fusibles(av: Avrdude):
    nombres = ("lfuse", "hfuse", "efuse", "lock")
    args = []
    for n in nombres:
        (av.tmp / (n + ".txt")).unlink(missing_ok=True)
        args += ["-U", "%s:r:%s.txt:h" % (n, n)]
    rc, out = av.ejecutar(*args, timeout=120)
    if rc != 0:
        raise diagnosticar(rc, out)
    res = {n: _leer_byte(av.tmp / (n + ".txt")) for n in nombres}
    if any(v is None for v in res.values()):
        raise Fallo("No se pudieron leer los fusibles.", out.strip()[-300:])
    if res["lfuse"] == res["hfuse"] == res["efuse"] == 0x00:
        raise Fallo("Los fusibles leen 00/00/00: lo más probable es que estés hablando con el bootloader del Arduino.",
                    "Pon un condensador electrolítico de 1 a 10 µF entre RESET (+) y GND (−) del Arduino y reintenta.", "bootloader")
    return res


def txt_fusibles(f):
    return "lfuse 0x%02X · hfuse 0x%02X · efuse 0x%02X · lock 0x%02X" % (f["lfuse"], f["hfuse"], (f["efuse"] & 0x07) | 0xF8, f["lock"])


def reloj_texto(f):
    if f["lfuse"] == FUSIBLES_FABRICA["lfuse"]:
        return "oscilador interno 8 MHz ÷ 8 = 1 MHz (valores de fábrica)"
    if f["lfuse"] == FUSIBLES_CRISTAL["lfuse"]:
        return "cristal externo de 16 MHz"
    return "configuración personalizada"


def conectar_con_reintentos(av: Avrdude):
    """preflight + lectura de fusibles; si el problema es de cableado ofrece reintentar."""
    for intento in range(1, 4):
        try:
            firma, prog = preflight(av)
            fus = leer_fusibles(av)
            return firma, prog, fus
        except Fallo as f:
            if f.tipo in ("general", "puerto") or not C.tty or intento == 3:
                raise
            C.error(f.mensaje)
            if f.ayuda:
                for l in f.ayuda.splitlines():
                    C.info(l)
            resp = C.preguntar("\n    Corrige lo indicado y pulsa Enter para reintentar (o escribe q para salir): ")
            if resp.strip().lower() in ("q", "s", "salir"):
                raise
    raise Fallo("No se pudo conectar con el chip.")


def programar_flash(av: Avrdude, hexa: Path, solo_comprobar=False):
    esperado, usados = leer_hex(hexa)
    shutil.copyfile(hexa, av.tmp / "firmware.hex")
    if not solo_comprobar:
        C.info("Grabando la flash (≈1 minuto a 19200 baudios; no desconectes nada)…")
        rc, out = av.ejecutar("-U", "flash:w:firmware.hex:i", timeout=900, progreso=True)
        verificado = bool(re.search(r"bytes of flash verified", out, re.I))
        if rc != 0 or not verificado:
            raise Fallo("La grabación o su verificación interna de avrdude falló.", "\n".join(out.strip().splitlines()[-8:]))
        comprobar("Flash grabada y verificada por avrdude", True, "%d bytes" % usados)
    C.info("Releyendo toda la flash para compararla con el HEX…")
    leido = av.tmp / "lectura.bin"
    leido.unlink(missing_ok=True)
    rc, out = av.ejecutar("-U", "flash:r:lectura.bin:r", timeout=900, progreso=True)
    if rc != 0 or not leido.exists():
        raise Fallo("No se pudo releer la flash.", "\n".join(out.strip().splitlines()[-8:]))
    igual, detalle = comparar(esperado, leido.read_bytes())
    comprobar("Flash releída = firmware compilado", igual, detalle)
    return igual


# --------------------------------------------------------------------------------------
# Presentación
# --------------------------------------------------------------------------------------
def mostrar_cableado():
    C.decir("")
    C.decir("Antes de empezar, conecta en el protoboard (el ATmega con la muesca/punto a la izquierda = pin 1):")
    C.decir("")
    C.decir("   Arduino   ATmega328P-PU")
    C.decir("   ───────   ─────────────────────────────")
    C.decir("   D10    →  pin 1   (RESET)")
    C.decir("   D11    →  pin 17  (MOSI)")
    C.decir("   D12    →  pin 18  (MISO)")
    C.decir("   D13    →  pin 19  (SCK)")
    C.decir("   5V     →  pin 7   (VCC)  y  pin 20 (AVCC)")
    C.decir("   GND    →  pin 8   (GND)  y  pin 22 (AGND)")
    C.decir("")
    C.decir("No hacen falta cristal, resistencias ni condensadores. El Arduino va por USB al PC.")
    C.decir("Ojo: el Arduino queda como programador (ArduinoISP); más adelante puedes volver a usarlo cargándole otro sketch.")


def resumen(titulo="Resumen"):
    C.decir("")
    C.decir("═" * 72)
    C.decir(titulo)
    C.decir("═" * 72)
    for nombre, ok, detalle in RESULTADOS:
        marca = "✓" if ok else ("✗" if ok is False else "–")
        C.decir(" %s %s%s" % (marca, nombre, (" — " + detalle) if detalle else ""))
    todo = bool(RESULTADOS) and all(ok for _, ok, _ in RESULTADOS)
    C.decir("─" * 72)
    return todo


# --------------------------------------------------------------------------------------
# Flujos
# --------------------------------------------------------------------------------------
def preparar_entorno_cli(args):
    r = rutas()
    for k in ("home", "bin", "data", "user", "tmp"):
        r[k].mkdir(parents=True, exist_ok=True)
    c = obtener_cli()
    core = preparar_core(c)
    return c, core


def flujo_instalar(args):
    total = 9
    mostrar_cableado()
    if not args.si:
        C.preguntar("\n  Pulsa Enter cuando todo esté conectado (Ctrl+C para cancelar)… ")
    C.paso(1, total, "arduino-cli")
    r = rutas()
    for k in ("home", "bin", "data", "user", "tmp"):
        r[k].mkdir(parents=True, exist_ok=True)
    c = obtener_cli()
    C.paso(2, total, "Core de Arduino AVR (compilador y avrdude)")
    core = preparar_core(c)
    C.paso(3, total, "Arduino conectado")
    p = elegir_puerto(c, args.puerto)
    comprobar_permisos_puerto(p["puerto"])
    comprobar("Arduino detectado", True, "%s %s" % (p["puerto"], p["nombre"]))
    C.paso(4, total, "Librerías")
    preparar_librerias(c)
    C.paso(5, total, "Wire con buffers de %d bytes (copia privada)" % BUFFER_WIRE)
    wire = parchar_wire(core)
    C.paso(6, total, "Sketch imacG3IvadInit")
    sketch = preparar_sketch()
    C.paso(7, total, "Compilación")
    hexa = compilar(c, wire, sketch)
    C.paso(8, total, "Arduino como programador (ArduinoISP)")
    exe, conf = buscar_avrdude()
    av = Avrdude(exe, conf, p["puerto"])
    if isp_ya_activo(av):
        comprobar("ArduinoISP ya está activo en el Arduino", True, p["puerto"])
    else:
        cargar_arduinoisp(c, p, args.placa)
    C.paso(9, total, "Programar y verificar el ATmega")
    firma, prog, fus = conectar_con_reintentos(av)
    comprobar("Firma del ATmega328P", True, "0x" + firma + " vía " + prog)
    comprobar("Fusibles leídos", True, txt_fusibles(fus))
    if fus["lock"] != 0xFF:
        C.aviso("El chip tiene bits de bloqueo activos (0x%02X); la grabación puede fallar." % fus["lock"])
    ok = programar_flash(av, hexa, solo_comprobar=args.solo_comprobar)
    fus2 = leer_fusibles(av)
    comprobar("Fusibles sin cambios tras grabar", fus2 == fus, txt_fusibles(fus2))
    return fus2, ok


def flujo_fusibles(args):
    C.decir("")
    C.decir("MODO FUSIBLES — configura el chip para un cristal externo de 16 MHz (sin bootloader).")
    C.decir("  Fusibles que se escribirán: lfuse 0xFF · hfuse 0xD9 · efuse 0xFD")
    C.decir("  ⚠ Después de esto el ATmega SOLO funciona (y solo se puede reprogramar) con el cristal de 16 MHz conectado.")
    C.decir("  ⚠ Hazlo solo con el cristal de 16 MHz conectado: en la J20 (por el conector ISP J3) o en el protoboard")
    C.decir("    con el cristal y sus dos condensadores de 22 pF montados (montaje completo).")
    C.decir("  ⚠ En un protoboard sin cristal el chip quedaría inaccesible.")
    if not args.confirmar_cristal:
        resp = C.preguntar("\n  Escribe CRISTAL para continuar: ")
        if resp.strip() != "CRISTAL":
            raise Fallo("Cancelado: no se confirmó.", "En modo no interactivo usa --confirmar-cristal.")
    c, core = preparar_entorno_cli(args)
    p = elegir_puerto(c, args.puerto)
    comprobar_permisos_puerto(p["puerto"])
    comprobar("Arduino detectado", True, "%s %s" % (p["puerto"], p["nombre"]))
    exe, conf = buscar_avrdude()
    av = Avrdude(exe, conf, p["puerto"])
    if isp_ya_activo(av):
        comprobar("ArduinoISP ya está activo en el Arduino", True, p["puerto"])
    else:
        cargar_arduinoisp(c, p, args.placa)
    firma, prog, antes = conectar_con_reintentos(av)
    comprobar("Firma del ATmega328P", True, "0x" + firma)
    comprobar("Fusibles actuales", True, txt_fusibles(antes) + " → " + reloj_texto(antes))
    objetivo = FUSIBLES_CRISTAL
    ya = all((antes[k] & (0x07 if k == "efuse" else 0xFF)) == (v & (0x07 if k == "efuse" else 0xFF)) for k, v in objetivo.items())
    if not ya:
        rc, out = av.ejecutar("-U", "lfuse:w:0x%02X:m" % objetivo["lfuse"], "-U", "hfuse:w:0x%02X:m" % objetivo["hfuse"],
                              "-U", "efuse:w:0x%02X:m" % objetivo["efuse"], timeout=180)
        if rc != 0:
            raise diagnosticar(rc, out)
    try:
        despues = leer_fusibles(av)
    except Fallo as f:
        comprobar("Fusibles releídos", False, "no responde: ¿está el cristal de 16 MHz conectado? " + f.mensaje)
        return None
    igual = all((despues[k] & (0x07 if k == "efuse" else 0xFF)) == (v & (0x07 if k == "efuse" else 0xFF)) for k, v in objetivo.items())
    comprobar("Fusibles para cristal de 16 MHz", igual, txt_fusibles(despues) + " → " + reloj_texto(despues))
    return despues


def registrar():
    """Crea el comando `instalar-macberrypi` sin necesidad de pip."""
    r = rutas()
    r["app"].mkdir(parents=True, exist_ok=True)
    copia = r["app"] / "instalar_macberrypi.py"
    shutil.copyfile(os.path.abspath(__file__), copia)
    py = sys.executable or "python3"
    if ES_WINDOWS:
        base = Path(os.environ.get("LOCALAPPDATA", str(Path.home()))) / "Microsoft" / "WindowsApps"
        base.mkdir(parents=True, exist_ok=True)
        lanzador = base / "instalar-macberrypi.cmd"
        lanzador.write_text('@echo off\r\n"%s" "%s" %%*\r\n' % (py, copia), encoding="utf-8")
        print("✓ Comando creado: " + str(lanzador))
        print("  Abre una consola NUEVA y ejecuta: instalar-macberrypi")
    else:
        base = Path.home() / ".local" / "bin"
        base.mkdir(parents=True, exist_ok=True)
        lanzador = base / "instalar-macberrypi"
        lanzador.write_text('#!/bin/sh\nexec "%s" "%s" "$@"\n' % (py, copia), encoding="utf-8")
        lanzador.chmod(0o755)
        print("✓ Comando creado: " + str(lanzador))
        if str(base) not in os.environ.get("PATH", "").split(os.pathsep):
            print("! %s no está en tu PATH. Añádelo con:" % base)
            print('    echo \'export PATH="$HOME/.local/bin:$PATH"\' >> ~/.bashrc && source ~/.bashrc')
        print("  Ejecuta: instalar-macberrypi")
    return 0


# --------------------------------------------------------------------------------------
# main
# --------------------------------------------------------------------------------------
def parsear(argv):
    ap = argparse.ArgumentParser(
        prog="instalar-macberrypi",
        description="Programa y verifica el ATmega328P-PU de la J20 (MacBerry Pi G3) usando un Arduino como programador ISP.")
    ap.add_argument("--puerto", help="puerto serie del Arduino (p. ej. /dev/ttyACM0 o COM3); por defecto se detecta solo")
    ap.add_argument("--placa", choices=["auto", "uno", "nano", "nano-old"], default="auto",
                    help="placa del Arduino programador (por defecto auto: prueba Uno y Nano)")
    ap.add_argument("-y", "--si", action="store_true", help="no esperar confirmación del cableado")
    ap.add_argument("--solo-comprobar", action="store_true",
                    help="no graba: compila y compara la flash actual del chip con el firmware")
    ap.add_argument("--fusibles-cristal", action="store_true",
                    help="(avanzado) configura fusibles para cristal de 16 MHz; solo con el cristal conectado (protoboard completo o J20)")
    ap.add_argument("--confirmar-cristal", action="store_true", help="confirma --fusibles-cristal sin preguntar")
    ap.add_argument("--registrar", action="store_true", help="crea el comando instalar-macberrypi y termina")
    ap.add_argument("--version", action="version", version="instalar-macberrypi " + __version__)
    return ap.parse_args(argv)


def main(argv=None) -> int:
    for flujo in (sys.stdout, sys.stderr):
        try:
            flujo.reconfigure(encoding="utf-8", errors="replace")   # type: ignore[attr-defined]
        except (AttributeError, ValueError):
            pass
    args = parsear(argv)
    if sys.version_info < (3, 8):
        print("Se necesita Python 3.8 o superior.")
        return 2
    if args.registrar:
        return registrar()
    r = rutas()
    C.abrir_log(r["logs"])
    C.decir("instalar-macberrypi %s — programación del ATmega328P-PU (J20)" % __version__)
    C.decir("Registro completo: " + str(C.ruta_log))
    codigo = 1
    try:
        if args.fusibles_cristal:
            res = flujo_fusibles(args)
            todo = resumen("Resumen (fusibles)")
            if todo and res:
                C.decir("RESULTADO: ✓ fusibles configurados y comprobados.")
                C.decir("Recuerda: ahora el ATmega solo arranca con el cristal de 16 MHz conectado.")
                codigo = 0
            else:
                C.decir("RESULTADO: ✗ la comprobación NO fue exitosa.")
        else:
            fus, _ = flujo_instalar(args)
            todo = resumen()
            if todo:
                C.decir("RESULTADO: ✓ INSTALACIÓN EXITOSA Y VERIFICADA" if not args.solo_comprobar
                        else "RESULTADO: ✓ el chip contiene exactamente el firmware esperado")
                C.decir("")
                C.decir("Siguiente: el chip sigue con " + reloj_texto(fus) + ".")
                if fus["lfuse"] == FUSIBLES_FABRICA["lfuse"]:
                    C.info("El firmware está compilado para 16 MHz. Con el cristal conectado (en el protoboard con el montaje")
                    C.info("completo, o en la J20 por el conector ISP J3) ejecuta  instalar-macberrypi --fusibles-cristal  antes de usarlo.")
                codigo = 0
            else:
                C.decir("RESULTADO: ✗ la comprobación NO fue exitosa (revisa las líneas ✗).")
    except Fallo as f:
        C.error(f.mensaje)
        if f.ayuda:
            for l in f.ayuda.splitlines():
                C.info(l)
        resumen("Resumen (se detuvo por un error)")
        C.decir("RESULTADO: ✗ la instalación NO se completó.")
        codigo = 1
    except KeyboardInterrupt:
        C.decir("\nCancelado por el usuario.")
        codigo = 130
    except Exception as e:   # error inesperado: se deja en el log
        import traceback
        C.escribir_log(traceback.format_exc())
        C.error("Error inesperado: %s: %s" % (type(e).__name__, e))
        codigo = 1
    C.decir("Registro: " + str(C.ruta_log))
    return codigo


if __name__ == "__main__":
    sys.exit(main())
