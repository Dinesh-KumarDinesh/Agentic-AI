#!/usr/bin/env bash
# Optional: installs Allure dependencies if missing and generates the Allure report.
# Requires the reporter ['allure-playwright', { resultsDir: 'reports/allure-results' }] in playwright.config.js.
# Usage: bash setup-allure.sh [project-directory]
set -euo pipefail
cd "${1:-.}"

npm ls allure-playwright >/dev/null 2>&1 || npm install -D allure-playwright
npm ls allure-commandline >/dev/null 2>&1 || npm install -D allure-commandline

if [ ! -d reports/allure-results ]; then
  echo "No reports/allure-results found. Run the tests first: npx playwright test --project=chromium" >&2
  exit 1
fi

npx allure generate reports/allure-results --clean -o reports/allure-report
echo "Allure report: reports/allure-report (open with: npx allure open reports/allure-report)"
