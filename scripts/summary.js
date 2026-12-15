// Prints ONE line summarising test-results/results.json, e.g. "passed=45 failed=1 flaky=0 skipped=0"
// Jenkins reads this line and puts it in the build description.
const fs = require('fs');
const file = 'test-results/results.json';
if (!fs.existsSync(file)) { console.log('no results found (tests did not run)'); process.exit(0); }
const s = JSON.parse(fs.readFileSync(file, 'utf8')).stats ?? {};
console.log(`passed=${s.expected ?? 0} failed=${s.unexpected ?? 0} flaky=${s.flaky ?? 0} skipped=${s.skipped ?? 0}`);
