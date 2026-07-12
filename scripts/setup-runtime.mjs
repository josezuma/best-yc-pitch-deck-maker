import { existsSync, readFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import path from 'node:path';

const skillDir = process.env.PRESENTATIONS_SKILL_DIR;
if (!skillDir) {
  console.error('Set PRESENTATIONS_SKILL_DIR to the installed OpenAI Presentations skill directory.');
  process.exit(1);
}

const setup = path.join(skillDir, 'container_tools', 'setup_artifact_tool_workspace.mjs');
if (!existsSync(setup)) {
  console.error(`Presentation runtime setup script not found: ${setup}`);
  process.exit(1);
}

const result = spawnSync(process.execPath, [setup, '--workspace', process.cwd()], { stdio: 'inherit' });
if (result.status !== 0) {
  console.error('Artifact runtime setup failed. Confirm PRESENTATIONS_SKILL_DIR points to a compatible installed Presentations skill.');
  process.exit(result.status ?? 1);
}

const expected = JSON.parse(readFileSync(path.join(process.cwd(), 'runtime.json'), 'utf8'));
const installedPackage = path.join(process.cwd(), 'node_modules', '@oai', 'artifact-tool', 'package.json');
if (!existsSync(installedPackage)) {
  console.error(`Runtime setup completed but @oai/artifact-tool was not linked at ${installedPackage}`);
  process.exit(1);
}
const installed = JSON.parse(readFileSync(installedPackage, 'utf8'));
if (installed.version !== expected.artifactToolVersion) {
  console.error(`Incompatible @oai/artifact-tool: expected ${expected.artifactToolVersion}, found ${installed.version}.`);
  console.error('Use the compatible Presentations skill release recorded in runtime.json or deliberately update and revalidate the project.');
  process.exit(1);
}
console.log(`Validated @oai/artifact-tool ${installed.version}.`);
