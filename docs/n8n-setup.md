# Campaign Ops MVP — n8n import guide

This is an importable **draft** for one synthetic brief. It receives text through a header-authenticated webhook (or a built-in manual test fixture), extracts fields with OpenAI, validates them in a Code node, and writes a `PENDING` review row to Google Sheets. A reviewer records the decision directly in the sheet. Invalid briefs stop before the booking row is created; inspect their issues in the n8n execution data.

## Before import

1. Create a Google spreadsheet and a tab named `Campaign Bookings` with these exact headers in row 1:

   `submission_id, advertiser, campaign_name, start_date, end_date, budget_eur, placements_json, kpis, validation_status, approval_status, approval_comment, submitted_at, decided_at, approved_by`
   Add a dropdown to `approval_status` cells (for example, `J2:J1000`) with `PENDING`, `APPROVED`, and `REJECTED`.
2. In n8n, create credentials (never paste keys into this workflow file):
   - OpenAI: an **HTTP Header Auth** credential with header `Authorization` and value `Bearer YOUR_OPENAI_API_KEY`. Keep the key in n8n; never add it to this file or the exported JSON.
   - Google Sheets OAuth2 credential.
   - Webhook Header Auth credential with a randomly generated header name/value pair, such as `x-campaign-ops-token`.
3. Import `workflows/campaign-ops-mvp.n8n.json` in n8n.
4. Open the relevant nodes and select the credentials. In the Google Sheets node, set the spreadsheet ID and select the `Campaign Bookings` tab.
5. Keep the workflow inactive until you have configured the credentials and checked the nodes.

## Try one synthetic brief

The `Manual Test Trigger` runs the included fictional brief without Gmail/Drive or Lovable access. Execute it in the editor after adding credentials. Confirm that a row appears with `approval_status` set to `PENDING`. A reviewer can then choose `APPROVED` or `REJECTED` in the sheet and fill in `approval_comment`, `decided_at`, and `approved_by` as appropriate. These later edits are manual and do not start another n8n run.

To test the Webhook trigger, use the test URL shown in n8n while listening for a test event. Send `examples/synthetic-brief-request.json` as JSON with the configured auth header. Example for local n8n:

```sh
curl -X POST 'http://localhost:5678/webhook-test/campaign-ops-intake' \
  -H 'Content-Type: application/json' \
  -H 'x-campaign-ops-token: YOUR_LOCAL_TEST_TOKEN' \
  --data-binary @examples/synthetic-brief-request.json
```

Replace the host and header name/value with your own n8n setup. Do not publish the workflow until access is configured. The workflow responds to the webhook immediately; monitor the execution in n8n and make the review decision in the sheet.

## MVP boundaries

- Synthetic example only; do not use RTL materials, campaign data, screenshots or internal process details.
- There is no Gmail/Drive trigger and no connection to either existing Lovable dashboard in this draft.
- The Google Sheet is a draft booking/review row. A reviewer edits its status; nothing is sent to an ad platform or made live.
- n8n does not watch or process later sheet edits in this MVP. The status cell is the approval record; comments, time, and reviewer are entered manually.
- The public Lovable demo sends valid briefs to the owner's n8n workflow through a protected server-side function. When adapting this pattern, keep webhook credentials in server-side secrets; never put them in browser code.
- If OpenAI returns malformed or missing data, validation stops the run before the booking row is created. Check the execution data for the validation issues.

## Credential and verification notes

The live demo uses credentials stored in the owner's n8n and Lovable environments; none are included in this repository. A synthetic submission on 9 December 2026 completed successfully through the Google Sheets append node and created booking BK-1042 for manual review. This is a single verified run, not a production reliability claim.

When importing the template, configure your own OpenAI and Google Sheets credentials, spreadsheet ID, and webhook authentication. Keep the workflow inactive until you have selected credentials and checked each node. Never add keys, webhook tokens, or spreadsheet IDs to the exported workflow or repository.
