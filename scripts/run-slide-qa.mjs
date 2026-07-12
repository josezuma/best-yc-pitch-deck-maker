import { existsSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import path from 'node:path';

const mode = process.argv[2];
const skillDir = process.env.PRESENTATIONS_SKILL_DIR;
const deck = path.resolve('output', 'brandvirality-yc-deck.pptx');

if (!skillDir) {
  console.error('Set PRESENTATIONS_SKILL_DIR before running QA.');
  process.exit(1);
}
if (!existsSync(deck)) {
  console.error(`Build the deck first: ${deck}`);
  process.exit(1);
}

const tools = {
  overflow: ['slides_test.py', [deck]],
  render: ['render_slides.py', [deck]],
};
if (!tools[mode]) {
  console.error('Usage: node scripts/run-slide-qa.mjs <overflow|render>');
  process.exit(1);
}

const [script, args] = tools[mode];
const command = process.env.PRESENTATIONS_PYTHON || (process.platform === 'win32' ? 'python' : 'python3');
const result = spawnSync(command, [path.join(skillDir, 'container_tools', script), ...args], { stdio: 'inherit' });
if (result.error) {
  console.error(`Unable to start the QA Python runtime: ${result.error.message}`);
  console.error('Set PRESENTATIONS_PYTHON to a Python executable with the Presentations skill QA dependencies installed.');
  process.exit(1);
}
process.exit(result.status ?? 1);
