#!/usr/bin/env bash
# Creates the predefined framework folders and starter files.
# Usage: bash scaffold-folders.sh [target-directory]
set -euo pipefail
TARGET="${1:-.}"

mkdir -p "$TARGET"/{tests,implementation,pages,utils}

[ -f "$TARGET/utils/testdata.json" ] || echo '{}' > "$TARGET/utils/testdata.json"
[ -f "$TARGET/utils/locators.json" ] || echo '{}' > "$TARGET/utils/locators.json"
[ -f "$TARGET/utils/common.js" ] || cat > "$TARGET/utils/common.js" <<'JS'
export function GetEnvVariable(name) {
    const value = process.env[name];
    if (!value) {
        throw new Error(`Missing environment variable: ${name}`);
    }
    return value;
}
JS

[ -f "$TARGET/.gitignore" ] || printf 'node_modules/\ntest-results/\nreports/\n.env\n' > "$TARGET/.gitignore"

echo "Folders ready in: $TARGET"
echo "Next: set \"type\": \"module\" in package.json, npm i -D @playwright/test, npx playwright install chromium"
