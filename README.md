# Campaign Ops Agent

A portfolio prototype for turning one synthetic campaign brief into a validated booking draft for human review.

## Why it exists

Campaign booking involves translating a brief into structured fields, checking those fields, preparing a booking record, and getting a person to review it. This demo makes that workflow visible and repeatable with synthetic data.

## Workflow prototype

1. Receive a brief through an n8n webhook or use the included manual trigger. Header authentication must be configured before webhook use.
2. Ask OpenAI to extract fields into a fixed JSON shape.
3. Run deterministic checks for required fields, dates, budget, formats, and synthetic inventory limits.
4. Add a `PENDING` review row to Google Sheets.
5. A reviewer changes `approval_status` in the sheet to `APPROVED` or `REJECTED` and fills in the decision details.

No campaign is sent to an ad platform or made live.

## Status

**Portfolio prototype.** The Lovable interface is public and runs as a client-side simulation. The n8n workflow export is included here, but the workflow has not been executed or activated. Webhook authentication still needs setup; no live workflow result is claimed.

## Demo

[Open the live Lovable demo](https://campaign-ops-agent.lovable.app/). Its actions run in the browser with synthetic data; it does not connect to n8n or Google Sheets. The n8n workflow remains a separate prototype and has not been run or activated.

## Stack

- n8n for orchestration and brief validation
- OpenAI Responses API for structured brief extraction
- Google Sheets for the review row and manual human approval
- JavaScript in n8n Code nodes for deterministic validation

## Data

The included example uses the fictional advertiser **Fjord & Field**. All sample names and campaign details are synthetic and are not based on real campaigns, clients, or employer documents.

## Run locally

1. Import [`workflows/campaign-ops-mvp.n8n.json`](workflows/campaign-ops-mvp.n8n.json) into n8n.
2. Create and select credentials inside n8n. Never add keys to this repository or exported workflow.
3. Create the Google Sheet with the headers in [the setup guide](docs/n8n-setup.md).
4. Use **Manual Test Trigger** with the included fixture; review the pending row in Google Sheets and set its approval status.
5. Run the local workflow checks with `node tests/check-workflow.mjs`.

The manual and webhook triggers both use the same OpenAI and approval path, so live workflow execution requires configured credentials.

## Project structure

```text
campaign-ops-agent-mvp/
├── docs/n8n-setup.md
├── examples/synthetic-brief-request.json
├── schemas/campaign-brief.schema.json
├── tests/check-workflow.mjs
└── workflows/campaign-ops-mvp.n8n.json
```

## Workflow

```mermaid
flowchart LR
    A[Authenticated webhook or manual fixture] --> B[OpenAI extracts fields]
    B --> C[Validate fields and mock inventory]
    C -->|Valid| D[Create PENDING Google Sheets row]
    D --> E[Reviewer chooses status in Google Sheets]
    C -->|Invalid| F[Issues remain visible in n8n execution data]
```

## Verification status

The Lovable site is a client-side simulation. The n8n workflow has not been executed, so the OpenAI extraction and Google Sheets write are not yet verified end to end.

## Limitations and next steps

- The first version uses one text brief and one campaign review row.
- The synthetic inventory limits are examples, not real availability.
- Approval is a reviewer’s manual edit in Google Sheets; n8n does not watch later status edits in this MVP.
- Add a rejection comment, decision time, and reviewer name in the matching sheet columns when deciding.
- Gmail/Drive intake, direct Lovable integration, monitoring, wrap-up reporting, and any production deployment are out of scope.
- Next: configure webhook authentication and run the synthetic case before describing the n8n path as working.

## Context

Personal project · synthetic-data prototype · not used in a business · built with AI assistance, with the workflow and validation to be reviewed and understood by the author.

## License

MIT. See [LICENSE](LICENSE).
