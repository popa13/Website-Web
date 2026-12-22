#!/bin/sh
# Mondial 4 Roues on the Mathopo website — puts the latest version of the game into apps/mondial-4-roues/ and rebuilds the site.
#   sh update-mondial-4-roues.sh [--push] [folder of the game]
# Default folder: ~/Documents/6-Informatique/0-jeu 4 roues (where the game is developed).
# Only what the game needs is copied (index.html, css/, js/, img/); apps/mondial-4-roues/captures/ holds the screenshots of the page and is left alone.
# Without --push: look at public/fr/mondial-4-roues.html, then commit and push as usual (the commands are printed at the end).
# With --push: also commits the Mondial 4 Roues files and pushes (Netlify then publishes the new version).
# The first time (game not yet in git), the commit also takes what puts the game on the Miscellaneous page: its entry in
# projects.yml, the two Miscellaneous pages, the thumbnail, build.py, .gitignore and this script.
set -e
cd "$(dirname "$0")"
PUSH=""
if [ "$1" = "--push" ]; then
  PUSH=1
  shift
fi
SRC="${1:-$HOME/Documents/6-Informatique/0-jeu 4 roues}"
DST="apps/mondial-4-roues"
if [ ! -f "$SRC/index.html" ] || [ ! -d "$SRC/css" ] || [ ! -d "$SRC/js" ] || [ ! -d "$SRC/img" ]; then
  echo "The game (index.html, css/, js/, img/) was not found in: $SRC" >&2
  exit 1
fi
mkdir -p "$DST/captures"
# 1. the game itself — played at /apps/mondial-4-roues/index.html (a file removed from the game is removed here too)
rm -rf "$DST/css" "$DST/js" "$DST/img"
cp "$SRC/index.html" "$DST/index.html"
cp -R "$SRC/css" "$SRC/js" "$SRC/img" "$DST/"
# 2. the site
python3 build.py > /dev/null
echo "Mondial 4 Roues updated: $DST/ ($(du -sh "$DST" | cut -f1)) — the site is rebuilt in public/."
# 3. git (public/apps/mondial-4-roues/ is in .gitignore: Netlify's build copies it from apps/mondial-4-roues/)
FILES="$DST content/en/mondial-4-roues.md content/fr/mondial-4-roues.md public/mondial-4-roues.html public/fr/mondial-4-roues.html"
MSG="Mondial 4 Roues update"
if ! git cat-file -e HEAD:"$DST/index.html" 2>/dev/null; then
  FILES="$FILES content/data/projects.yml content/en/miscellaneous.md content/fr/miscellaneous.md public/miscellaneous.html public/fr/miscellaneous.html public/images/thumbs/mondial-4-roues.jpg build.py .gitignore update-mondial-4-roues.sh"
  MSG="Add Mondial 4 Roues"
fi
if [ -n "$PUSH" ]; then
  git add $FILES
  if git diff --cached --quiet -- $FILES; then
    echo "No new Mondial 4 Roues changes to commit."
  else
    git commit -q -m "$MSG" -- $FILES
    echo "Committed: $MSG"
  fi
  git push   # also sends a commit left behind by an earlier push that failed
  echo "Done — Netlify publishes each push in a minute or two."
else
  echo "Check public/fr/mondial-4-roues.html in a browser, then:"
  echo "  git add $FILES"
  echo "  git commit -m \"$MSG\" && git push"
  echo "(or next time: sh update-mondial-4-roues.sh --push)"
fi
