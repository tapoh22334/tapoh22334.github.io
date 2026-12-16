#!/usr/bin/env bash
# 受入の段のランナ(.value-forge.yml の acceptance_runner)。vf-acceptance の run-acceptance.sh が VF_RESULT_DIR を渡す。
set -u
D="${VF_RESULT_DIR:?VF_RESULT_DIR が必要}"
mkdir -p "$D/evidence"
rc=0
npm run build > "$D/evidence/build.log" 2>&1 || rc=1
node scripts/check-all.mjs dist > "$D/evidence/check.log" 2>&1 || rc=1
node --test --test-concurrency=1 --test-reporter=tap --test-reporter-destination="$D/evidence/unit.tap" "tests/unit/*.test.mjs" > "$D/evidence/unit.log" 2>&1 || rc=1
PLAYWRIGHT_JSON_OUTPUT_NAME="$D/evidence/e2e.json" npx playwright test --reporter=list,json > "$D/evidence/e2e.log" 2>&1 || rc=1
node tests/acceptance/to-results.mjs "$D" || rc=1
exit $rc
