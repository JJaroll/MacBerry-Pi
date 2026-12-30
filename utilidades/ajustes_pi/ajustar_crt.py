#!/usr/bin/env python3
"""Ajuste de la CRT con controles deslizantes (mismo protocolo que macberry_botones)."""
import json
import tkinter as tk

import serial
import macberry_botones as m

GEOMETRIA = [("Posición vertical", 0x09, 0, 127), ("Posición horizontal", 0x07, 128, 255),
             ("Alto", 0x08, 128, 255), ("Ancho", 0x0D, 0, 127), ("Rotación", 0x12, 0, 127),
             ("Paralelogramo", 0x0F, 128, 255), ("Trapecio", 0x0B, 128, 255), ("Cojín", 0x0C, 128, 255)]
IMAGEN = [("Brillo", 0x11, 0, 10), ("Contraste", 0x00, 181, 255),
          ("Rojo (blancos)", 1, 0, 255), ("Verde (blancos)", 2, 0, 255), ("Azul (blancos)", 3, 0, 255),
          ("Rojo (oscuros)", 4, 0, 255), ("Verde (oscuros)", 5, 0, 255), ("Azul (oscuros)", 6, 0, 255)]

s = serial.Serial(m.PUERTO, 115200, timeout=0.3)
at = m.ATmega(s)
inicial = at.leer()

v = tk.Tk()
v.title("Ajustar CRT")
if inicial is None:
    tk.Label(v, text="La CRT no responde. Enciéndela y vuelve a abrir.", padx=30, pady=30).pack()
    v.mainloop()
    raise SystemExit(1)

controles, pendientes = {}, {}
estado = tk.StringVar(value="Los cambios se ven al momento. Guarda para conservarlos.")


def enviar(reg):
    pendientes.pop(reg, None)
    at.fijar(reg, controles[reg].get())


def cambio(reg):
    if reg in pendientes:
        v.after_cancel(pendientes[reg])
    pendientes[reg] = v.after(80, enviar, reg)


for col, (titulo, lista) in enumerate((("Geometría", GEOMETRIA), ("Imagen y color", IMAGEN))):
    marco = tk.LabelFrame(v, text=titulo, padx=8)
    marco.grid(row=0, column=col, padx=6, pady=4, sticky="n")
    for nombre, reg, a, b in lista:
        c = tk.Scale(marco, label=nombre, from_=a, to=b, orient="horizontal", length=300, width=12)
        c.set(inicial[reg])
        c.configure(command=lambda _, r=reg: cambio(r))
        c.pack()
        controles[reg] = c


def guardar():
    for reg in list(pendientes):
        v.after_cancel(pendientes[reg])
        enviar(reg)
    at._enviar(0x06)
    s.read(7)
    if m.ARCHIVO.exists():
        d = json.loads(m.ARCHIVO.read_text())
        geometria = {r for _, r, _, _ in GEOMETRIA}
        for i, p in enumerate(d["presets"]):
            for _, reg in m.PARAMETROS:
                if reg in geometria or i == d["actual"]:
                    p[str(reg)] = controles[reg].get()
        m.ARCHIVO.write_text(json.dumps(d, indent=2))
    estado.set("Guardado.")


def deshacer():
    for reg, c in controles.items():
        c.set(inicial[reg])
        cambio(reg)
    estado.set("Valores de cuando abriste (sin guardar).")


barra = tk.Frame(v)
barra.grid(row=1, column=0, columnspan=2, pady=4)
tk.Button(barra, text="Guardar", command=guardar).pack(side="left", padx=8)
tk.Button(barra, text="Deshacer cambios", command=deshacer).pack(side="left", padx=8)
tk.Label(barra, textvariable=estado).pack(side="left", padx=8)
v.mainloop()
