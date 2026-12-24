# Botones del panel IO: programa de la Pi

El botón ▶ lo atiende el ATmega con el firmware original. `macberry_botones.py` atiende el **botón 2** (GPIO17) en la Raspberry Pi: cambia de preset y ajusta la imagen por serie. **Probado solo con un ATmega simulado, no en hardware.**

Instalación, con el botón y el enlace serie ya cableados:

```bash
sudo apt install python3-serial python3-gpiozero libnotify-bin
mkdir -p ~/macberry ~/.config/systemd/user
cp macberry_botones.py ~/macberry/
cp macberry-botones.service ~/.config/systemd/user/
echo "dtparam=uart0=on" | sudo tee -a /boot/firmware/config.txt
sudo sed -i 's/console=serial0,[0-9]* //' /boot/firmware/cmdline.txt
systemctl --user enable macberry-botones
sudo reboot
```

| Modo | Gesto | Acción |
|---|---|---|
| Normal | corto | Siguiente preset |
| Normal | mantener 1 s | Modo ajuste |
| Ajuste | toque / doble toque | Subir / bajar |
| Ajuste | mantener 1 a 3 s y soltar | Siguiente parámetro |
| Ajuste | mantener 3 s | Guardar y salir |

Los presets (Normal, Juegos, Noche) se guardan en `~/.config/macberry/presets.json` y se vuelven a aplicar al encender la CRT. El texto en pantalla son notificaciones del escritorio: puede no verse sobre programas a pantalla completa.
