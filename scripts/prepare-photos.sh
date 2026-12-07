#!/usr/bin/env bash
# Фото-пайплайн «Прус Мерч»: momPhotos -> public/works/work-NN.{jpg,webp} + контакт-лист.
# Нумерация детерминирована LC_ALL=C; маппинг фиксируется в docs/photo-attribution.md.
set -euo pipefail
export LC_ALL=C

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
SRC="$ROOT/momPhotos"
OUT="$ROOT/public/works"
SHEET_DIR="$ROOT/docs/photo-attribution"

# Требуем WebP-делегат — без него пайплайн не продолжаем
if ! convert -list format 2>/dev/null | grep -qi webp; then
  echo "ОШИБКА: ImageMagick собран без WebP. Поставьте libwebp / imagemagick с webp." >&2
  exit 1
fi

mkdir -p "$OUT" "$SHEET_DIR"

# Сбор исходников: HEIC + JPG, сортировка по имени байтовая (LC_ALL=C)
mapfile -t files < <(find "$SRC" -maxdepth 1 -type f \( -iname '*.heic' -o -iname '*.jpg' \) -printf '%f\n' | sort)

total=${#files[@]}
echo "Исходников: $total"

n=0
thumbs=()
for f in "${files[@]}"; do
  n=$((n + 1))
  nn=$(printf 'work-%02d' "$n")
  src="$SRC/$f"
  # полный кадр 1200×1200 для лайтбокса
  convert "$src" -resize '1200x1200^' -gravity center -extent 1200x1200 \
    -modulate 112,105,100 -contrast-stretch 2%x2% -quality 82 "$OUT/$nn.jpg"
  # дубль для сетки
  convert "$OUT/$nn.jpg" -resize 800x800 -quality 78 "$OUT/$nn.webp"
  # превью для контакт-листа
  convert "$OUT/$nn.jpg" -resize 300x300 "$OUT/.thumb-$nn.jpg"
  thumbs+=("$OUT/.thumb-$nn.jpg")
  printf '%s <- %s\n' "$nn" "$f"
done

# Контакт-лист: по 12 превью, подпись = имя work-NN
sheet=1
i=0
while [ "$i" -lt "$n" ]; do
  batch=("${thumbs[@]:$i:12}")
  montage -label '%f' "${batch[@]}" -tile 3x4 -geometry 300x300+6+6 -pointsize 20 -background white \
    "$SHEET_DIR/contact-sheet-$sheet.jpg"
  i=$((i + 12))
  sheet=$((sheet + 1))
done

# Убираем временные превью
rm -f "$OUT"/.thumb-*.jpg

jpgs=$(find "$OUT" -maxdepth 1 -name 'work-*.jpg' | wc -l)
webps=$(find "$OUT" -maxdepth 1 -name 'work-*.webp' | wc -l)
echo "Готово: $jpgs jpg, $webps webp, контакт-листы в $SHEET_DIR"
[ "$jpgs" -eq "$total" ] && [ "$webps" -eq "$total" ]
