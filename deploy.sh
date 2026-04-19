#!/bin/bash
set -e

VERSION=$(grep '"version"' extension/manifest.json | grep -o '[0-9.]*')
OUTPUT="azure-portal-hint-${VERSION}.zip"

rm -f "$OUTPUT"
cd extension
zip -r "../$OUTPUT" . --exclude '*.DS_Store'
cd ..

echo "Created: $OUTPUT"
