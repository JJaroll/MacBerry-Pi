#!/bin/bash
# MacBerry Pi G3: video 1024x768@72 con audio HDMI y ajustador de la CRT (Raspberry Pi 5).
set -euo pipefail
[ "$EUID" -ne 0 ] || { echo "Ejecútalo sin sudo: el script lo pide cuando hace falta."; exit 1; }
cd "$(dirname "$0")"

sudo apt-get update
sudo apt-get install -y python3-serial python3-tk pulseaudio-utils

# Video: EDID que declara audio y modo 1024x768 a 72 Hz en HDMI 0
sudo install -D -m 644 imac_g3_audio.bin /lib/firmware/edid/imac_g3_audio.bin
# El EDID debe ir en el initramfs: sin él, el arranque usa otros tiempos y la imagen sale recortada
sudo install -D -m 755 /dev/stdin /etc/initramfs-tools/hooks/imac_g3_edid <<'HOOK'
#!/bin/sh
[ "$1" = prereqs ] && exit 0
. /usr/share/initramfs-tools/hook-functions
copy_file firmware /usr/lib/firmware/edid/imac_g3_audio.bin
HOOK
C=/boot/firmware/cmdline.txt
sudo cp -n $C $C.bak-video
sudo sed -i -E 's/ ?video=HDMI-A-1:[^ ]*//g; s/ ?drm\.edid_firmware=[^ ]*//g; 1s/$/ video=HDMI-A-1:1024x768@72 drm.edid_firmware=HDMI-A-1:edid\/imac_g3_audio.bin/' $C
sudo update-initramfs -u

# Enlace serie con el ATmega (lo usa ajustar-crt)
grep -q '^dtparam=uart0=on' /boot/firmware/config.txt ||
  printf '\n[all]\ndtparam=uart0=on\n' | sudo tee -a /boot/firmware/config.txt >/dev/null
sudo sed -i 's/console=serial0,[0-9]* //' $C

# Audio: HDMI como salida por defecto en cada inicio
install -D -m 755 audio-hdmi.sh ~/.local/bin/audio-hdmi.sh
install -D -m 644 audio-hdmi.service ~/.config/systemd/user/audio-hdmi.service
systemctl --user daemon-reload
systemctl --user enable audio-hdmi.service

# Ajustador de la CRT
install -D -m 755 ajustar-crt ~/.local/bin/ajustar-crt
install -D -m 644 ajustar_crt.py ~/macberry/ajustar_crt.py
install -D -m 644 ../botones_io/macberry_botones.py ~/macberry/macberry_botones.py

echo "Listo. Reinicia con: sudo reboot"
