import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Presentation, PresentationFile } from '@oai/artifact-tool';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const TMP = path.join(ROOT, 'tmp');
const OUT = path.join(ROOT, 'output');
const PPTX = path.join(OUT, 'brandvirality-yc-deck.pptx');
const COLORS = {
  background: '#F8F7F3', ink: '#121212', muted: '#5C5C58',
  line: '#D9D7CF', accent: '#F05A28', accentSoft: '#FDE8DF', white: '#FFFFFF',
};
const LOGO = path.join(ROOT, 'assets', 'logo.png');

async function bytes(file) {
  const data = await fs.readFile(file);
  return data.buffer.slice(data.byteOffset, data.byteOffset + data.byteLength);
}
async function saveBlob(file, value) {
  await fs.writeFile(file, new Uint8Array(await value.arrayBuffer()));
}
function rect(slide, position, fill = COLORS.white, line = COLORS.line, geometry = 'roundRect') {
  return slide.shapes.add({
    geometry, position, fill,
    line: { style: 'solid', fill: line, width: 1 },
    borderRadius: 'rounded-xl',
  });
}
function text(slide, value, position, fontSize = 24, options = {}) {
  const shape = slide.shapes.add({
    geometry: 'textbox', position, fill: 'none',
    line: { style: 'solid', fill: 'none', width: 0 },
  });
  shape.text = value;
  shape.text.style = {
    fontFace: 'Aptos', fontSize, color: options.color || COLORS.ink,
    bold: Boolean(options.bold), alignment: options.align || 'left',
    verticalAlignment: options.valign || 'top', marginLeft: 0, marginRight: 0,
    marginTop: 0, marginBottom: 0, breakLine: false,
  };
  return shape;
}
function base(deck, number, title, subtitle = '') {
  const slide = deck.slides.add();
  slide.background.fill = COLORS.background;
  rect(slide, { left: 48, top: 36, width: 30, height: 6 }, COLORS.accent, COLORS.accent, 'rect');
  text(slide, String(number).padStart(2, '0'), { left: 1170, top: 36, width: 56, height: 24 }, 14, { color: COLORS.muted, align: 'right' });
  if (title) text(slide, title, { left: 64, top: 74, width: 1100, height: 82 }, 40, { bold: true });
  if (subtitle) text(slide, subtitle, { left: 64, top: 150, width: 1060, height: 34 }, 18, { color: COLORS.muted });
  return slide;
}
function footer(slide, value) {
  text(slide, `Source: ${value}`, { left: 160, top: 671, width: 1040, height: 20 }, 12, { color: COLORS.muted });
}
function note(slide, value) {
  slide.speakerNotes.textFrame.setText(value);
  slide.speakerNotes.setVisible(false);
}
function card(slide, left, top, width, heading, body, featured = false) {
  rect(slide, { left, top, width, height: 220 }, featured ? COLORS.accentSoft : COLORS.white, featured ? COLORS.accentSoft : COLORS.line);
  text(slide, heading, { left: left + 24, top: top + 28, width: width - 48, height: 36 }, 20, { bold: true, color: featured ? COLORS.accent : COLORS.ink });
  text(slide, body, { left: left + 24, top: top + 88, width: width - 48, height: 105 }, 25, { bold: true });
}

const deck = Presentation.create({ slideSize: { width: 1280, height: 720 } });

{
  const slide = base(deck, 1, '');
  slide.images.add({ blob: await bytes(LOGO), contentType: 'image/png', alt: 'BrandVirality logo', fit: 'contain', position: { left: 64, top: 64, width: 236, height: 50 } });
  text(slide, '[ONE-LINE COMPANY THESIS]', { left: 64, top: 190, width: 720, height: 170 }, 58, { bold: true });
  text(slide, '[Specific customer, outcome, and mechanism - supported by approved evidence.]', { left: 66, top: 390, width: 700, height: 92 }, 26, { color: COLORS.muted });
  rect(slide, { left: 870, top: 150, width: 290, height: 290 }, COLORS.ink, COLORS.ink);
  text(slide, '[BEST PROOF]', { left: 900, top: 225, width: 230, height: 60 }, 38, { bold: true, color: COLORS.white, align: 'center' });
  text(slide, '[definition + period + denominator]', { left: 905, top: 305, width: 220, height: 74 }, 19, { color: '#D8D8D2', align: 'center' });
  footer(slide, 'private evidence ledger entry [ID]');
  note(slide, 'Open with the strongest verified fact. Replace every bracketed field before external delivery.');
}
{
  const slide = base(deck, 2, '[CUSTOMER] still cannot reliably [DESIRED OUTCOME].');
  text(slide, 'The buyer problem', { left: 64, top: 205, width: 300, height: 30 }, 18, { bold: true, color: COLORS.accent });
  text(slide, '[Describe the costly current-state failure in the buyer\'s language.]', { left: 64, top: 250, width: 520, height: 150 }, 32, { bold: true });
  card(slide, 670, 220, 500, 'Current workaround', '[What customers use today, and why it stops short.]');
  footer(slide, 'approved discovery notes [ID]');
  note(slide, 'State the problem without inventing a quantified cost.');
}
{
  const slide = base(deck, 3, '[PRODUCT] runs the loop that changes the outcome.', 'One recurring system: diagnose -> execute -> distribute -> measure.');
  const headings = ['1  Diagnose', '2  Execute', '3  Distribute', '4  Measure'];
  const bodies = ['[input]', '[work shipped]', '[channel]', '[result]'];
  headings.forEach((heading, index) => card(slide, 64 + index * 284, 230, 244, heading, bodies[index], index === 1));
  footer(slide, 'private product brief [ID]');
  note(slide, 'Show the mechanism, not a feature inventory.');
}
{
  const slide = base(deck, 4, '[VERIFIED TRACTION CLAIM]', '[metric] by [period] | cohort: [definition]');
  card(slide, 64, 230, 326, '[PERIOD 1]', '[VERIFIED VALUE]');
  card(slide, 432, 230, 326, '[PERIOD 2]', '[VERIFIED VALUE]', true);
  card(slide, 800, 230, 326, '[PERIOD 3]', '[VERIFIED VALUE]');
  text(slide, '[Honest interpretation, including the most important denominator.]', { left: 64, top: 520, width: 1060, height: 62 }, 26, { bold: true });
  footer(slide, 'private evidence ledger entries [ID, ID, ID]');
  note(slide, 'Use collected, reconciled figures. Do not imply retention unless a defined cohort supports it.');
}
{
  const slide = base(deck, 5, '[OPERATING LEVERAGE CLAIM]', 'Use verified or explicitly labeled operating metrics.');
  card(slide, 64, 230, 326, '[METRIC A]', '[VALUE + DEFINITION]', true);
  card(slide, 432, 230, 326, '[METRIC B]', '[VALUE + DEFINITION]');
  card(slide, 800, 230, 326, '[METRIC C]', '[VALUE + DEFINITION]');
  text(slide, 'Next proof: [what must be measured across a broader cohort].', { left: 64, top: 520, width: 1060, height: 62 }, 26, { bold: true, color: COLORS.accent });
  footer(slide, 'private cost ledger and workflow logs [IDs]');
  note(slide, 'Keep measured, estimated, and projected values visibly distinct.');
}
{
  const slide = base(deck, 6, '[WHY DELIVERY CAN SCALE]');
  card(slide, 64, 230, 326, 'Structured state', '[customer + workflow inputs]');
  card(slide, 432, 230, 326, 'Repeatable execution', '[automated steps + QA]');
  card(slide, 800, 230, 326, 'Exception handling', '[human review + escalation]', true);
  footer(slide, 'private workflow design and measured logs [IDs]');
  note(slide, 'Defensibility should come from data, reliability, distribution, or proprietary workflow depth - not generic AI language.');
}
{
  const slide = base(deck, 7, '[CUSTOMER-APPROVED OUTCOME OR DELIVERY PROOF]');
  rect(slide, { left: 64, top: 220, width: 760, height: 380 });
  text(slide, 'INSERT SANITIZED, APPROVED PROOF', { left: 130, top: 330, width: 630, height: 42 }, 24, { bold: true, color: COLORS.accent, align: 'center' });
  text(slide, '[Never commit the private source asset.]', { left: 160, top: 400, width: 570, height: 42 }, 20, { color: COLORS.muted, align: 'center' });
  text(slide, 'Proves', { left: 870, top: 240, width: 250, height: 28 }, 18, { bold: true, color: COLORS.accent });
  text(slide, '[precise supported conclusion]', { left: 870, top: 285, width: 300, height: 100 }, 26, { bold: true });
  text(slide, 'Does not prove', { left: 870, top: 440, width: 250, height: 28 }, 18, { bold: true, color: COLORS.muted });
  text(slide, '[remaining evidence gap]', { left: 870, top: 485, width: 300, height: 80 }, 22, { bold: true });
  footer(slide, 'customer approval record and evidence ledger [IDs]');
  note(slide, 'A screenshot proves only what is visible. Do not convert delivery activity into an outcome claim.');
}
{
  const slide = base(deck, 8, '[BOTTOM-UP VENTURE-SCALE TEST]', 'Formula only - insert verified inputs in a private working copy.');
  card(slide, 64, 230, 326, 'Reachable accounts', '[ICP account count]');
  card(slide, 432, 230, 326, 'Annual contract value', '[verified ACV]', true);
  card(slide, 800, 230, 326, 'Scale test', '[accounts] x [ACV] = [ARR]');
  text(slide, 'Scenario math is not TAM, demand, pipeline, or a forecast.', { left: 64, top: 520, width: 1060, height: 62 }, 26, { bold: true, color: COLORS.accent });
  footer(slide, 'private ICP research and evidence ledger [IDs]');
  note(slide, 'Use formula-only placeholders here until every input is defensible.');
}
{
  const slide = base(deck, 9, '[WHY THIS COMPANY CAN WIN]');
  card(slide, 64, 230, 326, 'Alternatives', '[what buyers do today]');
  card(slide, 432, 230, 326, 'Initial wedge', '[specific advantage]', true);
  card(slide, 800, 230, 326, 'Expansion path', '[how the wedge compounds]');
  text(slide, 'Current risk: [strongest credible counterargument].', { left: 64, top: 520, width: 1060, height: 62 }, 26, { bold: true, color: COLORS.accent });
  footer(slide, 'dated competitive analysis [ID]');
  note(slide, 'Name the risk. Unsupported adjectives are not differentiation.');
}
{
  const slide = base(deck, 10, '[WHY THIS TEAM]');
  card(slide, 64, 230, 500, '[FOUNDER A]', '[role + specific relevant outcome]');
  card(slide, 620, 230, 500, '[FOUNDER B]', '[role + specific relevant outcome]');
  text(slide, '[VERIFIED WORKING HISTORY] | [PRIOR SHIPPED OUTCOME] | [CURRENT OPERATING CADENCE]', { left: 64, top: 520, width: 1060, height: 62 }, 24, { bold: true });
  footer(slide, 'private founder evidence [IDs]');
  note(slide, 'Use specific outcomes and dates. Do not rely on generic pedigree.');
}
{
  const slide = base(deck, 11, '[THE ASK AND NEXT EVIDENCE MILESTONES]');
  card(slide, 64, 220, 326, 'Ask', '[specific next conversation or financing ask]');
  card(slide, 432, 220, 326, 'Milestone', '[evidence this enables]', true);
  card(slide, 800, 220, 326, 'Decision', '[what success unlocks]');
  text(slide, '[Financing amount, runway, and milestones must reconcile to the private plan.]', { left: 64, top: 520, width: 1060, height: 62 }, 24, { bold: true, color: COLORS.accent });
  footer(slide, 'private financing plan and evidence ledger [IDs]');
  note(slide, 'End with a concrete next step. Never invent financing terms.');
}

await Promise.all([
  fs.mkdir(OUT, { recursive: true }),
  fs.mkdir(path.join(TMP, 'preview'), { recursive: true }),
  fs.mkdir(path.join(TMP, 'layout'), { recursive: true }),
  fs.mkdir(path.join(TMP, 'qa'), { recursive: true }),
]);
for (const [index, slide] of deck.slides.items.entries()) {
  await saveBlob(path.join(TMP, 'preview', `slide-${index + 1}.png`), await deck.export({ slide, format: 'png', scale: 2 }));
  await fs.writeFile(path.join(TMP, 'layout', `slide-${index + 1}.json`), await (await slide.export({ format: 'layout' })).text());
}
await saveBlob(path.join(TMP, 'qa', 'montage.webp'), await deck.export({ format: 'webp', montage: true, scale: 1 }));
await (await PresentationFile.exportPptx(deck)).save(PPTX);
console.log(PPTX);
