#!/usr/bin/env bash
# Erzeugt die Web-Fassungen der Videos aus der Sicherung (../assets/videos) nach public/videos.
#
# Die Originale in der Sicherung bleiben unverändert. Die Web-Fassungen liegen im Repo,
# der Build auf GitHub braucht deshalb kein ffmpeg. Dieses Skript nur laufen lassen,
# wenn sich ein Video in der Sicherung ändert oder ein neues dazukommt:
#
#   cd site && bash scripts/compress-videos.sh
#
# Braucht ffmpeg (macOS: brew install ffmpeg).
set -euo pipefail
cd "$(dirname "$0")/.."
src=../assets/videos
out=public/videos
mkdir -p "$out"

# "+faststart" legt das Inhaltsverzeichnis an den Anfang der Datei. Ohne das muss der Browser
# erst das Dateiende laden, bevor das Video startet.

# Hintergrundvideos: laufen stumm in Schleife hinter einem dunklen Verlauf.
# Deshalb ohne Tonspur und stärker komprimiert.
hintergrund() {
  ffmpeg -y -loglevel error -i "$src/$1" -an \
    -c:v libx264 -preset slow -crf 28 -pix_fmt yuv420p -movflags +faststart "$out/$1"
}

# Film mit Bedienleiste: Ton bleibt, Bild schonender komprimiert.
film() {
  ffmpeg -y -loglevel error -i "$src/$1" \
    -c:v libx264 -preset slow -crf 26 -pix_fmt yuv420p -c:a aac -b:a 96k -movflags +faststart "$out/$1"
}

hintergrund startseite-hero-cabin-kurzvideo.mp4
hintergrund mustang-survival-hintergrund.mp4
film mustang-survival-marine.mp4

# MUNIN ist schon klein (0,5 MB): Bild unverändert, nur die ungenutzte Tonspur entfernen.
ffmpeg -y -loglevel error -i "$src/munin-2-0-pro.mp4" -an -c:v copy -movflags +faststart "$out/munin-2-0-pro.mp4"

echo "Fertig:"
for f in "$out"/*.mp4; do
  printf '  %-45s %6s kB  (Original %6s kB)\n' "$(basename "$f")" \
    "$(( $(wc -c < "$f") / 1024 ))" "$(( $(wc -c < "$src/$(basename "$f")") / 1024 ))"
done
