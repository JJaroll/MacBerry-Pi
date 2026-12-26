#!/bin/bash
# MacBerry Pi G3: instala los programas de los botones en la Raspberry Pi 5.
#   bash instalar.sh        botón frontal y sonido de arranque
#   bash instalar.sh io     además, el botón 2 del panel IO (necesita el enlace serie)
set -euo pipefail
[ "$EUID" -ne 0 ] || { echo "Ejecútalo sin sudo: el script lo pide cuando hace falta."; exit 1; }
modo="${1:-frontal}"
[ "$modo" = frontal ] || [ "$modo" = io ] || { echo "Uso: bash instalar.sh [io]"; exit 1; }
cd "$(dirname "$0")"

paquetes="python3-evdev"
[ "$modo" = io ] && paquetes="$paquetes python3-serial python3-gpiozero libnotify-bin"
sudo apt-get update
sudo apt-get install -y $paquetes

# Botón frontal: mantener 2 s apaga la Pi
sudo install -D -m 644 macberry_poder.py /usr/local/lib/macberry/macberry_poder.py
sudo install -m 644 macberry-poder.service /etc/systemd/system/
sudo systemctl daemon-reload
sudo systemctl enable macberry-poder

# Sonido de arranque (no reemplaza un arranque.wav propio)
mkdir -p ~/macberry ~/.config/systemd/user
[ -f ~/macberry/arranque.wav ] || cp arranque.wav ~/macberry/
cp macberry-chime.service ~/.config/systemd/user/
systemctl --user enable macberry-chime

if [ "$modo" = io ]; then
  cp macberry_botones.py ~/macberry/
  cp macberry-botones.service ~/.config/systemd/user/
  systemctl --user enable macberry-botones
  sudo install -D -m 644 50-macberry-reposo.rules /etc/polkit-1/rules.d/50-macberry-reposo.rules
  grep -qs deep /sys/power/mem_sleep ||
    echo "AVISO: el reposo (▶ dos veces) necesita activar la suspensión a RAM; ver LEEME.md."
  grep -q '^dtparam=uart0=on' /boot/firmware/config.txt ||
    printf '\n[all]\ndtparam=uart0=on\n' | sudo tee -a /boot/firmware/config.txt >/dev/null
  sudo cp -n /boot/firmware/cmdline.txt /boot/firmware/cmdline.txt.bak
  sudo sed -i 's/console=serial0,[0-9]* //' /boot/firmware/cmdline.txt
fi

# La Pi no arranca al enchufarla: espera el botón frontal
fecha=$(vcgencmd bootloader_version | head -n1 | grep -o '^[0-9/]*' | tr -d /)
if [ "${fecha:-0}" -lt 20250122 ]; then
  echo "AVISO: actualiza el bootloader (sudo rpi-eeprom-update -a), reinicia y repite el script."
  exit 1
fi
conf=$(mktemp)
sudo rpi-eeprom-config > "$conf"
for par in POWER_OFF_ON_HALT=1 WAIT_FOR_POWER_BUTTON=1; do
  clave=${par%=*}
  if grep -q "^$clave=" "$conf"; then sed -i "s/^$clave=.*/$par/" "$conf"; else echo "$par" >> "$conf"; fi
done
sudo rpi-eeprom-config --apply "$conf"
rm -f "$conf"
echo "Listo. Reinicia con: sudo reboot"
