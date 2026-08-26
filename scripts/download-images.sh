#!/bin/bash
set -e
OUT="$(dirname "$0")/../images"
mkdir -p "$OUT"
UA="Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36"

dl() {
  local id="$1" name="$2" w="$3"
  curl -sL -A "$UA" "https://images.unsplash.com/photo-${id}?w=${w}&q=80&fm=jpg&fit=crop&auto=format" -o "$OUT/${name}.jpg"
  sz=$(wc -c < "$OUT/${name}.jpg" | tr -d ' ')
  echo "${name}.jpg  <-  ${id}  (${sz} bytes)"
}

# Neo-Tokyo
dl 1601042879364-f3947d3f9c16 hero-crosswalk 2400
dl 1604604994333-f1b0e9471186 hero-karaoke 1800
dl 1671877321315-e114825a475c shibuya-aerial 1800
dl 1528360983277-13d401cdc186 lantern-alley 1400
dl 1534214526114-0ea4d47b04f2 neon-alley-bike 1400
dl 1596713109885-c94bdfd7f19d cherry-lanterns 1400
dl 1628850627071-42b3fb16533d teal-alley 1400
dl 1701888281351-b9f44b3250bc akihabara-crowd 1800
dl 1524889777220-eae0b973ec80 neon-silhouettes 1400

# Automotive / Cinema
dl 1629934844513-df3e988a0157 car-latest-work 2400
dl 1596639410348-8470f7fa9f84 car-garage-red 1400
dl 1533106418989-88406c7cc8ca car-mustang 1400
dl 1623346483743-b968a27ed34c car-motion-black 1400
dl 1666032956671-5cc9a6bcf7a4 car-fog-muscle 1400

# Food
dl 1692197275441-40c874f40385 food-lamb 1400
dl 1533050487297-09b450131914 food-dessert-strawberry 1400
dl 1692197276434-b735de29b49b food-crepe 1400
dl 1693163107937-2a200de0d733 food-charcuterie 1400
dl 1692197275931-0793e08efcc1 food-burger 1400
dl 1781952444571-bf55f85b5775 food-pomegranate 1400
dl 1643101570532-88c8ecc07c1f food-table-elegant 1400
dl 1469234496837-d0101f54be3e food-restaurant-interior 1400
dl 1541508159146-2ab9c877e804 food-banquet 1400
dl 1770736929333-4fb8cd5a1657 food-ambient 1400

# Brand
dl 1772191399367-91ed8d95664b brand-perfume 1400
dl 1698593975704-f415e32689fa brand-cosmetics-lbl 1400
dl 1660165190457-d25becce7eb4 brand-bottles-dark 1400
dl 1705176248626-e8b60a602794 brand-flatlay-desk 1400

# Portraits
dl 1666426892592-405cae05388f portrait-green-man 900
dl 1689982529449-f24c098b4e5a portrait-teal-woman 900
dl 1777146536285-e70e21c953eb portrait-duotone-woman 900

echo "DONE: $(ls "$OUT" | wc -l) files"
