import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const workflow = JSON.parse(await readFile(new URL('../workflows/campaign-ops-mvp.n8n.json', import.meta.url), 'utf8'));
const sample = JSON.parse(await readFile(new URL('../examples/synthetic-brief-request.json', import.meta.url), 'utf8'));
const node = (name) => workflow.nodes.find((item) => item.name === name);
assert.ok(node('Brief Intake Webhook'));
assert.ok(node('Manual Test Trigger'));
assert.ok(node('OpenAI — Extract Fields'));
assert.ok(node('Parse & Validate'));
assert.ok(node('Create Pending Booking Row'));
assert.equal(workflow.nodes.some((item) => item.type === 'n8n-nodes-base.slack'), false, 'sheet approval does not require Slack');
assert.equal(sample.brief_text.includes('SYNTHETIC PORTFOLIO EXAMPLE'), true);
assert.equal(workflow.nodes.some((item) => item.credentials), false, 'workflow export must not contain credentials');

const parseCode = node('Parse & Validate').parameters.jsCode;
const extractAndValidate = (brief) => Function('$input', parseCode)({
  first: () => ({ json: { output: [{ content: [{ type: 'output_text', text: JSON.stringify(brief) }] }] } }),
})[0].json;
const validBrief = {
  advertiser: 'Fjord & Field', campaign_name: 'Winter City Launch',
  start_date: '2027-01-05', end_date: '2027-01-26', budget_eur: 18500,
  targeting: 'Adults aged 25–44 in Hamburg', kpis: ['2,400,000 booked impressions', 'CTR'],
  placements: [
    { format: 'Display', size: '300x250', booked_impressions: 1500000 },
    { format: 'Video', size: '16:9', booked_impressions: 900000 },
  ],
};
const valid = extractAndValidate(validBrief);
assert.equal(valid.is_valid, true, JSON.stringify(valid.issues));
assert.equal(extractAndValidate({ ...validBrief, end_date: '2027-01-02' }).is_valid, false);
assert.equal(extractAndValidate({ ...validBrief, start_date: '2027-02-31' }).is_valid, false);
assert.equal(extractAndValidate({ ...validBrief, budget_eur: 0 }).is_valid, false);
assert.equal(extractAndValidate({ ...validBrief, placements: [{ format: 'Audio', size: '1x1', booked_impressions: 1000 }] }).is_valid, false);
assert.equal(extractAndValidate({ ...validBrief, placements: [{ format: 'Display', size: '300x250', booked_impressions: 2100000 }] }).is_valid, false);

const bookingCode = node('Prepare Booking Row').parameters.jsCode;
const booking = Function('$input', bookingCode)({ first: () => ({ json: valid }) })[0].json;
assert.equal(booking.approval_status, 'PENDING');
assert.equal(booking.validation_status, 'PASS');
assert.equal(JSON.parse(booking.placements_json).length, 2);
assert.equal(booking.approval_comment, '');
assert.equal(booking.decided_at, '');
assert.equal(booking.approved_by, '');
console.log('Workflow checks cover structure, synthetic sample, validation rules, and pending row.');
