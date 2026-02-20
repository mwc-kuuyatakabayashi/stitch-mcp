#!/bin/bash
# Fetch images and code for Stitch project screens
# Project: Contact - Project Inquiry (ID: 8964497696393951268)

set -e
# API key: STITCH_API_KEY env var, or from .cursor/mcp.json
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT_DIR="$(cd "$SCRIPT_DIR/.." && pwd)"
if [ -n "$STITCH_API_KEY" ]; then
  API_KEY="$STITCH_API_KEY"
elif [ -f "$ROOT_DIR/.cursor/mcp.json" ]; then
  API_KEY=$(python3 -c "
import json, sys
with open(\"$ROOT_DIR/.cursor/mcp.json\") as f:
    d = json.load(f)
    h = d.get('mcpServers',{}).get('stitch',{}).get('headers',{})
    print(h.get('X-Goog-Api-Key',''))
" 2>/dev/null)
fi
if [ -z "$API_KEY" ]; then
  echo "Error: Set STITCH_API_KEY or add API key to .cursor/mcp.json"
  exit 1
fi
PROJECT_ID="8964497696393951268"
API_URL="https://stitch.googleapis.com/mcp"
OUTPUT_DIR="stitch-screens"

# Screen IDs and slugs (id:slug)
SCREENS=(
  "0d78907731ed4aa58301840bd7cac89c:news-updates-insights"
  "1eb1257195694a05b8e9781ec0b2e1ad:contact-project-inquiry"
  "97ad209f3bf74bde971f8a476a644c16:about-us-corporate-profile"
  "afe080c2288c4c5396434bbdf5743400:home-web-production-agency"
  "d10a9bc80c6b4e14ad5a1ad3c9773f44:works-portfolio-gallery"
  "d37c2da5884a4f8a81f645746f50a6ff:services-strategic-web-solutions"
)

mkdir -p "$OUTPUT_DIR"

for ENTRY in "${SCREENS[@]}"; do
  SCREEN_ID="${ENTRY%%:*}"
  SLUG="${ENTRY##*:}"
  echo "Fetching screen: $SLUG ($SCREEN_ID)..."

  # Get screen data from API
  RESPONSE=$(curl -s -X POST "$API_URL" \
    -H "Content-Type: application/json" \
    -H "X-Goog-Api-Key: $API_KEY" \
    -d "{\"jsonrpc\":\"2.0\",\"id\":1,\"method\":\"tools/call\",\"params\":{\"name\":\"get_screen\",\"arguments\":{\"name\":\"projects/$PROJECT_ID/screens/$SCREEN_ID\",\"projectId\":\"$PROJECT_ID\",\"screenId\":\"$SCREEN_ID\"}}}")

  # Extract URLs using python
  SCREENSHOT_URL=$(echo "$RESPONSE" | python3 -c "
import json, sys
try:
    data = json.load(sys.stdin)
    content = data.get('result', {}).get('content', [{}])[0].get('text', '{}')
    screen = json.loads(content)
    print(screen.get('screenshot', {}).get('downloadUrl', ''))
except: print('')
" 2>/dev/null)

  HTML_URL=$(echo "$RESPONSE" | python3 -c "
import json, sys
try:
    data = json.load(sys.stdin)
    content = data.get('result', {}).get('content', [{}])[0].get('text', '{}')
    screen = json.loads(content)
    print(screen.get('htmlCode', {}).get('downloadUrl', ''))
except: print('')
" 2>/dev/null)

  if [ -n "$SCREENSHOT_URL" ]; then
    echo "  Downloading image..."
    curl -sL -o "$OUTPUT_DIR/${SLUG}.png" "$SCREENSHOT_URL" || curl -sL -o "$OUTPUT_DIR/${SLUG}.jpg" "$SCREENSHOT_URL" || true
  fi

  if [ -n "$HTML_URL" ]; then
    echo "  Downloading HTML..."
    curl -sL -o "$OUTPUT_DIR/${SLUG}.html" "$HTML_URL" || true
  fi

  echo "  Done."
done

echo ""
echo "All screens fetched to $OUTPUT_DIR/"
