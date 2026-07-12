# BrandVirality YC Deck System

> An evidence-first source system for building an editable YC-style seed deck, checking every claim, and verifying the rendered presentation before it reaches an investor.

[![Deck](https://img.shields.io/badge/deck-11%20slides-F05A28)](#the-story-system)
[![Source](https://img.shields.io/badge/source-editable-0E765D)](#editable-vs-portable)
[![Evidence](https://img.shields.io/badge/claims-traceable-121212)](#evidence-integrity)
[![Artifacts](https://img.shields.io/badge/generated-files-not%20committed-5C5C58)](#security-boundary)

This repository contains the **sanitized source system**, not a send-ready deck and not company diligence. It encodes the narrative, design language, evidence controls, build process, and QA path. Generated presentations and private evidence remain outside version control.

> This is not an official Y Combinator template or endorsement.

## Quick path

```bash
git clone https://github.com/itwrites/brandvirality-yc-deck.git
cd brandvirality-yc-deck

# Use the compatible installed OpenAI Presentations skill.
export PRESENTATIONS_SKILL_DIR="/absolute/path/to/presentations/skill"
# If system Python lacks the QA dependencies:
export PRESENTATIONS_PYTHON="/absolute/path/to/compatible/python"

npm run setup
npm run build
npm run qa
```

PowerShell:

```powershell
$env:PRESENTATIONS_SKILL_DIR = "C:\absolute\path\to\presentations\skill"
$env:PRESENTATIONS_PYTHON = "C:\absolute\path\to\python.exe"
npm run setup
npm run build
npm run qa
```

The editable deck is generated at `output/brandvirality-yc-deck.pptx`. The entire `output/` directory is ignored.

## Important reproducibility note

This project is **not standalone**. `@oai/artifact-tool` is supplied by the installed OpenAI Presentations skill rather than declared as a normal npm dependency.

The last verified compatibility pair is recorded in [`runtime.json`](runtime.json):

| Component | Verified version |
|---|---|
| Presentations skill release | `26.709.11516` |
| `@oai/artifact-tool` | `2.8.22` |

`npm run setup` links the bundled runtime, confirms the package exists, and rejects an incompatible artifact-tool version with an actionable error. If you intentionally upgrade the runtime, rebuild, rerun every QA step, visually inspect every slide, and then update `runtime.json`.

## Why this exists

Pitch decks usually fail before design matters. They mix facts with estimates, show activity as if it proves outcomes, hide weak denominators, or reduce a company to generic slide labels.

This system enforces a better order:

1. **Verify evidence.** Every consequential claim needs a definition, period or cohort, source, and confidence label.
2. **Choose the memorable facts.** The narrative reinforces a small number of defensible conclusions.
3. **Write assertion headlines.** Each slide has one investor question and one testable takeaway.
4. **Expose gaps.** Unknowns stay unknown; projections never masquerade as traction.
5. **Verify the artifact.** Code is not the deliverable. The rendered slides must survive structural and visual review.

## The story system

The 11-slide source is deliberately generic and contains no live company traction or customer facts:

| # | Investor question | Slide job |
|---:|---|---|
| 1 | What is this, and why should I care? | State the thesis and strongest verified proof. |
| 2 | What painful problem exists? | Describe the buyer's current-state failure. |
| 3 | How does the product change the outcome? | Show the recurring mechanism. |
| 4 | Is there traction? | Present a defined metric, period, and cohort. |
| 5 | Can delivery become economically attractive? | Separate measured economics from estimates. |
| 6 | Why can this scale? | Explain repeatable execution and exception handling. |
| 7 | Is there real customer proof? | Distinguish delivery evidence from outcome evidence. |
| 8 | Can this become venture-scale? | Use formula-only, bottom-up scenario placeholders. |
| 9 | Why will this company win? | Define the wedge, expansion path, and strongest risk. |
| 10 | Why this team? | Use verified outcomes and relevant working history. |
| 11 | What happens next? | Connect the ask to evidence milestones. |

## Architecture

```mermaid
flowchart LR
    A["Private primary records"] --> B["Private evidence ledger"]
    B --> C["Claim selection"]
    C --> D["Sanitized slide source"]
    E["Approved brand assets"] --> D
    D --> F["Editable PPTX"]
    F --> G["Overflow test"]
    F --> H["Full-size render review"]
    G --> I["Controlled delivery"]
    H --> I
```

## Prerequisites

- Node.js 20 or newer
- Python 3 with the Presentations skill QA dependencies (including `numpy`, `Pillow`, and `python-pptx`), or a compatible bundled Python selected with `PRESENTATIONS_PYTHON`
- A compatible OpenAI Presentations skill installation
- LibreOffice or Microsoft PowerPoint for final portability review
- Approved fonts and brand assets on the build machine

## Commands

| Command | Purpose | Expected result |
|---|---|---|
| `npm run setup` | Link and validate the bundled artifact runtime. | Artifact tool `2.8.22` resolves locally. |
| `npm run build` | Generate editable slides, notes, previews, diagnostics, and PPTX. | `output/brandvirality-yc-deck.pptx` exists. |
| `npm run qa:overflow` | Detect content outside the slide canvas. | No overflow is reported. |
| `npm run qa:render` | Render every slide for visual review. | A rendered slide directory is produced. |
| `npm run qa` | Run overflow and render checks. | Both commands exit successfully. |

Automated checks are necessary, not sufficient. Before delivery:

- inspect every slide at full size;
- inspect a montage for narrative rhythm;
- confirm no title wraps unexpectedly;
- reconcile every visible claim against the private evidence ledger;
- open the deck in the recipient's likely presentation software;
- check notes and footers for private paths or records.

## Evidence integrity

The evidence ledger is the contract between diligence and design:

```text
claim | value | definition | period/cohort | source | confidence | slide
```

Start from [`evidence/evidence-ledger.example.csv`](evidence/evidence-ledger.example.csv), but copy it to a private directory **outside this repository**, such as:

```text
../brandvirality-yc-deck-private/evidence-ledger.csv
```

Only `evidence/README.md` and the blank example ledger may be committed. All other `evidence/*` files are ignored.

### Confidence vocabulary

| Label | Meaning | Presentation rule |
|---|---|---|
| **Verified** | Reconciled to a primary record or approved evidence. | Show the definition and period. |
| **Measured** | Produced by a defined method with retained logs. | State the method in the slide or notes. |
| **Founder-stated** | Reported but not reconciled. | Label explicitly. |
| **Estimate** | Approximation based on named assumptions. | Show assumptions and useful ranges. |
| **Projection** | A future scenario, not observed traction. | Separate visually from actuals. |
| **Unknown** | Evidence does not support the claim yet. | Omit it or state the gap. |

### Non-negotiable rules

- Never invent, smooth, annualize, convert, or extrapolate a value without showing the operation and assumptions.
- Revenue requires currency, period, collection status, and customer denominator.
- Customer activity is not customer outcome.
- Cumulative charts must not hide weak periodic performance.
- Scenario math is not TAM, demand, pipeline, or a forecast.
- Every public customer reference requires approval and appropriate redaction.

## Editable vs portable

The build produces an **element-editable PPTX**. Text, shapes, and notes remain editable in PowerPoint. That is the correct review artifact while claims are evolving.

A team may separately create a **portable raster-backed PPTX** after visual verification. That improves rendering consistency but sacrifices element-level editing.

| Artifact | Strength | Tradeoff |
|---|---|---|
| `*-editable.pptx` | Native editing and review | Fonts and layout may vary across environments. |
| `*-portable.pptx` | Stable appearance | Slide content is effectively flattened. |

Never overwrite the editable source with a portable version.

## Customization

1. Copy the example ledger to the documented private path.
2. Replace bracketed fields only with traceable, approved claims.
3. Add only sanitized, approved assets under `assets/`; keep original customer records outside the repository.
4. Rewrite headlines as conclusions, not labels.
5. Put definitions, objections, transitions, and nuance in speaker notes rather than dense visible copy.
6. Rebuild and rerun the complete QA loop after every material change.

## Project structure

```text
.
|-- assets/
|   `-- logo.png
|-- evidence/
|   |-- README.md
|   `-- evidence-ledger.example.csv
|-- scripts/
|   |-- run-slide-qa.mjs
|   `-- setup-runtime.mjs
|-- src/
|   `-- build-deck.mjs
|-- .env.example
|-- .gitignore
|-- package.json
|-- runtime.json
`-- README.md
```

## Security boundary

This repository must contain no generated deck, customer record, invoice, contract, credential, data-room export, raw screenshot, or private working ledger. The ignore rules are defense in depth, not a substitute for keeping sensitive material outside the repository.

Before publishing:

```bash
git status --short
git ls-files | grep -Ei '\.(pptx|pdf|jpe?g)$|(^|/)(output|tmp|qa|preview)/'
```

Review every binary match. The approved logo is expected; private evidence is not.

## Limitations

- The checked-in source is a sanitized template and is intentionally not send-ready.
- The build depends on a compatible installed Presentations skill; cloning this repository alone is insufficient.
- A polished deck cannot compensate for missing outcomes, weak retention evidence, or unreconciled economics.
- Rendering varies with fonts, operating systems, and office suites.
- Fundraising outcomes cannot be guaranteed. The deck earns a conversation; evidence and execution earn conviction.

## Roadmap

- [ ] Move claims into a schema-validated private data input.
- [ ] Reject unresolved placeholders before external export.
- [ ] Generate explicitly named editable and portable variants.
- [ ] Add CI checks for secrets, forbidden artifacts, and structural QA.
- [ ] Track customer approval metadata for each external proof asset.

## Final review checklist

- [ ] Three memorable investor facts are explicit and defensible.
- [ ] Every claim reconciles to the private evidence ledger.
- [ ] Facts, estimates, and projections are visually distinct.
- [ ] No customer identity or confidential artifact appears without approval.
- [ ] Every slide answers one investor question in seconds.
- [ ] No unresolved placeholder reaches the external deck.
- [ ] Every slide passes overflow and full-size visual inspection.
- [ ] The final artifact opens correctly in PowerPoint and LibreOffice.

Build the investment case. Keep the evidence honest. Make the next conversation unavoidable.
