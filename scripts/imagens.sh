#!/bin/sh
# Gera as imagens do site (AVIF + WebP, várias larguras) em public/img a partir de assets/fotos-originais.
# Para trocar uma foto: substitua o original, ajuste a linha da lista e rode  npm run imagens  (precisa de ffmpeg).
# nome | original | filtro ffmpeg (ou -) | larguras
set -e
cd "$(dirname "$0")/.."
mkdir -p public/img
so="$1" # opcional: gera só o nome indicado
while IFS='|' read -r nome original filtro larguras; do
  case "$nome" in ''|\#*) continue ;; esac
  [ -n "$so" ] && [ "$so" != "$nome" ] && continue
  f=""; [ "$filtro" != "-" ] && f="$filtro,"
  for w in $larguras; do
    ffmpeg -nostdin -loglevel error -y -i "assets/fotos-originais/$original" -vf "${f}scale='min($w,iw)':-2:flags=lanczos" \
      -c:v libwebp -quality 72 -compression_level 6 "public/img/$nome-$w.webp"
    ffmpeg -nostdin -loglevel error -y -i "assets/fotos-originais/$original" -vf "${f}scale='min($w,iw)':-2:flags=lanczos,format=yuv420p" \
      -c:v libaom-av1 -still-picture 1 -crf 32 -b:v 0 -cpu-used 5 -threads 4 "public/img/$nome-$w.avif"
  done
  echo "ok  $nome"
done <<'LISTA'
# Hero: fundo e retrato (celular: cabeça inteira acima do título mesmo com a barra do navegador aberta)
lobo-fundo|lobo-fundo.webp|crop=1580:1250:0:0|900 1580
lobo-retrato|lobo-pinheiros.webp|crop=1100:1150:440:60|480 750 900
# Sobre
trilha|cao-trilha.jpg|crop=1280:1440:560:0|480 760
entardecer|silhueta-entardecer.webp|crop=790:854:60:0|480 760
relaxado|cao-relaxado.jpg|crop=700:800:300:0|480 700
# Especialidades
janela|cao-janela.webp|crop=853:853:427:0|640 853
latido|cao-latindo.webp|crop=1113:853:167:0|480 900
sentado|cao-sentado.jpg|crop=1000:770:0:500|480 900
adotado|filhote-resgatado.webp|crop=1240:950:40:0|480 900
husky|husky-fulvo.webp|crop=1113:856:0:0|480 900
# Contato (tom de fim de tarde)
araucarias|araucarias.webp|colorbalance=rm=0.10:gm=0.01:bm=-0.16:rh=0.06:bh=-0.18,eq=saturation=1.08:contrast=1.04|750 1280
LISTA
# Camadas com transparência: só WebP
if [ -z "$so" ] || [ "$so" = lobo-recorte ]; then
  for w in 900 1580; do
    ffmpeg -nostdin -loglevel error -y -i assets/fotos-originais/lobo-recorte.webp -vf "crop=1580:1250:0:0,scale=$w:-2:flags=lanczos" \
      -c:v libwebp -quality 74 -compression_level 6 "public/img/lobo-recorte-$w.webp"
  done
  echo "ok  lobo-recorte"
fi
if [ -z "$so" ] || [ "$so" = araucaria ]; then
  ffmpeg -nostdin -loglevel error -y -i assets/fotos-originais/araucaria-silhueta.webp -vf "scale=440:-2:flags=lanczos,lutrgb=r=0:g=0:b=0:a='trunc((val+16)/32)*36'" \
    -c:v libwebp -lossless 1 -compression_level 6 -quality 100 public/img/araucaria.webp
  echo "ok  araucaria"
fi
