#!/usr/bin/env node
/**
 * Writes src/config/company.json (the Impressum data) from environment variables.
 *
 * Used by .github/workflows/company-data.yml ("Update company data"); the
 * workflow passes each form field as an environment variable, never inline in
 * a shell script. It can also be run locally:
 *
 *   COMPANY_STREET="Musterstraße 1" COMPANY_POSTCODE=10115 node scripts/write-company.mjs
 *
 * Variable per field: COMPANY_ + the field name in UPPER_SNAKE_CASE
 * (companyName -> COMPANY_COMPANY_NAME, vatId -> COMPANY_VAT_ID, ...).
 *
 * Rules:
 *   - empty / unset variable  -> the current value is kept;
 *   - the literal "-"         -> the field is cleared (companyName and country cannot be cleared);
 *   - values are trimmed; control characters, "<" / ">" (HTML) and values longer
 *     than 200 characters are rejected;
 *   - format checks on the resulting data: postcode = 5 digits when the country is
 *     Deutschland, vatId = DE + 9 digits (spaces are removed), email = name@domain.tld;
 *   - when at least one field changes, lastReviewed is set to today (UTC).
 *
 * On any error nothing is written and the exit code is 1. The script prints the
 * changes, and in GitHub Actions also writes them to the job summary and sets the
 * step output `changed=true|false`.
 */
import { readFile, writeFile, appendFile } from 'node:fs/promises';

const FILE = new URL('../src/config/company.json', import.meta.url);
const MAX_LEN = 200;

/** Editable fields, in the order they are stored. lastReviewed is set by the script. */
const FIELDS = [
  'companyName',
  'legalForm',
  'street',
  'postcode',
  'city',
  'country',
  'managingDirector',
  'email',
  'phone',
  'registerCourt',
  'registerNumber',
  'vatId',
  'responsibleName',
  'responsibleAddress',
];
const NOT_CLEARABLE = new Set(['companyName', 'country']);

const envName = (field) => `COMPANY_${field.replace(/([a-z0-9])([A-Z])/g, '$1_$2').toUpperCase()}`;

// C0/C1 control characters, line/paragraph separators, zero-width and bidi controls.
const CONTROL = /[\u0000-\u001F\u007F-\u009F\u2028\u2029\u200B-\u200F\u202A-\u202E\u2066-\u2069\uFEFF]/;

const errors = [];
const current = JSON.parse(await readFile(FILE, 'utf8'));
const next = { ...current };

for (const field of FIELDS) {
  const raw = process.env[envName(field)];
  if (raw === undefined) continue;
  // Trim plain whitespace at the ends only; anything inside is checked below.
  const value = raw.replace(/^[ \t\r\n]+|[ \t\r\n]+$/g, '');
  if (value === '') continue; // empty -> keep current value
  if (value === '-') {
    if (NOT_CLEARABLE.has(field)) errors.push(`${field}: cannot be cleared`);
    else next[field] = '';
    continue;
  }
  if (CONTROL.test(value)) {
    errors.push(`${field}: contains a control character (line break, tab or invisible character)`);
    continue;
  }
  if (/[<>]/.test(value)) {
    errors.push(`${field}: "<" and ">" are not allowed (no HTML)`);
    continue;
  }
  if (value.length > MAX_LEN) {
    errors.push(`${field}: too long (${value.length} characters, maximum ${MAX_LEN})`);
    continue;
  }
  next[field] = field === 'vatId' ? value.replace(/\s+/g, '').toUpperCase() : value.replace(/\s{2,}/g, ' ');
}

// Format checks on the resulting data (only non-empty values are checked).
const isGermany = /^(deutschland|germany|de)$/i.test((next.country ?? '').trim());
if (next.postcode && isGermany && !/^\d{5}$/.test(next.postcode)) {
  errors.push(`postcode: "${next.postcode}" is not a 5-digit German postcode`);
}
if (next.vatId && !/^DE\d{9}$/.test(next.vatId)) {
  errors.push(`vatId: "${next.vatId}" must be DE followed by 9 digits, e.g. DE123456789`);
}
if (next.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(next.email)) {
  errors.push(`email: "${next.email}" is not a valid email address`);
}

if (errors.length) {
  console.error('Company data NOT written. Fix these fields and run again:');
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}

const changes = FIELDS.filter((f) => (current[f] ?? '') !== (next[f] ?? ''));
const ghOutput = process.env.GITHUB_OUTPUT;
const ghSummary = process.env.GITHUB_STEP_SUMMARY;

if (changes.length === 0) {
  console.log('No field changed; company.json left as it is.');
  if (ghOutput) await appendFile(ghOutput, 'changed=false\n');
  if (ghSummary) await appendFile(ghSummary, '### Company data\n\nNo field changed.\n');
  process.exit(0);
}

next.lastReviewed = new Date().toISOString().slice(0, 10);
const ordered = {};
for (const f of [...FIELDS, 'lastReviewed']) ordered[f] = next[f] ?? '';
for (const f of Object.keys(next)) if (!(f in ordered)) ordered[f] = next[f];
await writeFile(FILE, `${JSON.stringify(ordered, null, 2)}\n`);

const show = (v) => (v ? JSON.stringify(v) : '(empty)');
console.log(`company.json updated (${changes.length} field(s)):`);
for (const f of changes) console.log(`  ${f}: ${show(current[f])} -> ${show(next[f])}`);
console.log(`  lastReviewed: ${show(current.lastReviewed)} -> ${show(ordered.lastReviewed)}`);

if (ghOutput) await appendFile(ghOutput, 'changed=true\n');
if (ghSummary) {
  const cell = (v) => (v ? String(v).replace(/\|/g, '\\|') : '_(empty)_');
  const rows = [...changes, 'lastReviewed'].map((f) => `| ${f} | ${cell(current[f])} | ${cell(ordered[f])} |`);
  await appendFile(ghSummary, ['### Company data', '', '| Field | Before | After |', '|---|---|---|', ...rows, ''].join('\n'));
}
