#!/usr/bin/env bash
# Dungeon Game installer for SteamOS (Legion Go S / Steam Deck).
# Run once in Desktop Mode:
#   curl -fsSL https://noxidgames.github.io/dungeon-game-release/install.sh | bash
# It downloads the latest game, adds it to the app menu and to Steam.
# After this the game updates itself every time it starts.
set -euo pipefail

REPO="noxidgames/dungeon-game-release"
SITE="https://noxidgames.github.io/dungeon-game-release"
DIR="$HOME/Applications"
APP="$DIR/DungeonGame.AppImage"
ICON_DIR="$HOME/.local/share/icons/hicolor/512x512/apps"
DESKTOP_FILE="$HOME/.local/share/applications/dungeon-game.desktop"

say() { printf '\n\033[1;33m%s\033[0m\n' "$*"; }
fail() { printf '\n\033[1;31mSomething went wrong: %s\033[0m\n' "$*"; exit 1; }

say "Dungeon Game installer"
FIRST_INSTALL=1
[ -f "$APP" ] && FIRST_INSTALL=0

say "1/4  Finding the latest version…"
JSON=$(curl -fsSL "https://api.github.com/repos/$REPO/releases/latest") || fail "could not reach GitHub. Check the Wi-Fi."
URL=$(printf '%s' "$JSON" | grep -o '"browser_download_url": *"[^"]*\.AppImage"' | head -n1 | sed 's/.*"\(https[^"]*\)"$/\1/')
VERSION=$(printf '%s' "$JSON" | grep -o '"tag_name": *"[^"]*"' | head -n1 | sed 's/.*"\([^"]*\)"$/\1/')
[ -n "$URL" ] || fail "no game download found yet. The first build may still be running."
echo "     Latest is $VERSION"

say "2/4  Downloading the game (about 130 MB)…"
mkdir -p "$DIR"
curl -fL --progress-bar -o "$APP.download" "$URL" || fail "download failed."
mv -f "$APP.download" "$APP"
chmod +x "$APP"

say "3/4  Adding it to the app menu…"
mkdir -p "$ICON_DIR" "$(dirname "$DESKTOP_FILE")"
curl -fsSL -o "$ICON_DIR/dungeon-game.png" "$SITE/icon.png" || true
cat > "$DESKTOP_FILE" <<DESKTOP
[Desktop Entry]
Type=Application
Name=Dungeon Game
Comment=Top-down dark fantasy dungeon game
Exec="$APP"
Icon=dungeon-game
Categories=Game;
Terminal=false
DESKTOP
update-desktop-database "$(dirname "$DESKTOP_FILE")" >/dev/null 2>&1 || true

say "4/4  Adding it to Steam…"
if [ "$FIRST_INSTALL" = 0 ]; then
  echo "     It was installed before, so it should already be in Steam. Skipping."
elif command -v steamos-add-to-steam >/dev/null 2>&1; then
  steamos-add-to-steam "$APP" >/dev/null 2>&1 \
    && echo "     Done. Steam may show a small confirmation." \
    || echo "     Could not add it automatically. See the guide for the manual way."
else
  echo "     This isn't SteamOS, so add it by hand: Steam > Games > Add a Non-Steam Game > Browse > $APP"
fi

say "All done! Version $VERSION is installed."
echo "Go back to Gaming Mode and find \"DungeonGame.AppImage\" in your Library under Non-Steam."
echo "(You can rename it to \"Dungeon Game\" in Steam: open it, press the gear icon, Properties.)"
