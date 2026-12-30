#!/bin/bash
# Deja el HDMI-0 como salida de audio; al arrancar a veces queda con el perfil "off".
CARD=alsa_card.platform-107c701400.hdmi
SINK=alsa_output.platform-107c701400.hdmi.hdmi-stereo
for i in $(seq 20); do
  sleep 3
  pactl list short sinks | grep -q "$SINK" && break
  pactl set-card-profile $CARD output:hdmi-stereo 2>/dev/null && continue
  systemctl --user restart wireplumber
done
pactl set-default-sink $SINK
