# Campaign Ops Agent — n8n Workflow

A small portfolio prototype that turns one synthetic campaign brief into a validated booking row for human review.

**Live demo:** [campaign-ops-agent.lovable.app](https://campaign-ops-agent.lovable.app)  
**App source:** [harshpatil01/campaign-ops-agent](https://github.com/harshpatil01/campaign-ops-agent)

## What it demonstrates

The workflow receives a brief, uses the OpenAI Responses API to extract structured fields, runs deterministic validation, and appends valid submissions to a Google Sheets review queue. Invalid briefs stop before the booking row is created. A person makes the final approval decision manually in the sheet.

## Verification

On 9 December 2026, one synthetic brief was submitted through the live app. It passed validation, was queued as **BK-1042**, and n8n execution **#12** succeeded through the Google Sheets append step. This verifies one test path; it does not establish ongoing reliability or business use.

The Lovable app and the owner’s n8n workflow are published for this demo. This repository contains an importable workflow template. Add your own credentials and spreadsheet before running an imported copy.

## Data and boundaries

All advertiser, campaign, budget, date, placement, and KPI details are synthetic. The example uses the fictional advertiser **Fjord & Field**. No employer or client data is included. Nothing is sent to an ad platform or made live. Approval decisions are manual and are not synced back to the app.

## Run it

See the [n8n setup guide](docs/n8n-setup.md) for spreadsheet headers, credential setup, import steps, and a synthetic test. Never commit API keys, webhook tokens, or a personal spreadsheet ID.

## Project files

- `workflows/campaign-ops-mvp.n8n.json` — importable n8n workflow
- `examples/synthetic-brief-request.json` — synthetic webhook payload
- `schemas/campaign-brief.schema.json` — expected extracted fields
- `tests/check-workflow.mjs` — lightweight workflow checks

## Context

Personal portfolio learning prototype, built with AI assistance. The workflow pattern is inspired by common ad operations tasks and was not used in a business.

## License

MIT. See [LICENSE](LICENSE).
