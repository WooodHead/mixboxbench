import test from 'node:test';
import assert from 'node:assert/strict';
import {
  evaluateBoxMix,
  auditBoxCsv,
  exportSafeCsv,
  renderBoxCardHtml,
  buildCostMatrix,
  runBoxChecks,
} from '../src/calculations.js';
import { BOX_PRESETS, CLEAN_BOX_CSV, ISSUE_BOX_CSV } from '../src/presets.js';

test('evaluateBoxMix computes selected, average, and worst-case capped COGS', () => {
  const p = BOX_PRESETS[0];
  const res = evaluateBoxMix(p.config, p.items);
  assert.equal(res.selectedUnits, 6);
  assert.equal(res.fillStatus, 'READY');
  // Worst case picks: 1 Panama Gesha (11.8) + 2 Ethiopia (16.8) + 3 Guatemala (19.5) = 48.1
  assert.equal(res.worstCase.cogs, 48.1);
  assert.equal(res.worstCase.netProfit, 18.9);
  assert.equal(res.worstCase.weightOver, false);
});

test('uncapped expensive SKU drops worst-case profit sharply', () => {
  const p = structuredClone(BOX_PRESETS[0]);
  p.items[4].perBoxCap = 0; // Uncap Panama Gesha ($11.80)
  const res = evaluateBoxMix(p.config, p.items);
  assert.equal(res.worstCase.cogs, 70.8);
  assert.equal(res.worstCase.netProfit, -3.8);
});

test('auditBoxCsv catches duplicates, uncapped high COGS, negative COGS, weight, missing, and formula risks', () => {
  const res = auditBoxCsv(ISSUE_BOX_CSV, 5000, BOX_PRESETS[0].config);
  const flags = new Set(res.rows.flatMap((r) => r.flags));
  assert.ok(flags.has('DUPLICATE_SKU'));
  assert.ok(flags.has('HIGH_COGS_UNCAPPED'));
  assert.ok(flags.has('NEGATIVE_OR_ZERO_COGS'));
  assert.ok(flags.has('WEIGHT_EXCEEDS_CAP'));
  assert.ok(flags.has('MISSING_FIELD'));
  assert.ok(flags.has('FORMULA_RISK'));
  assert.equal(res.formulaCount, 1);
});

test('exportSafeCsv escapes formula triggers with leading quote and UTF-8 BOM', () => {
  const audit = auditBoxCsv(ISSUE_BOX_CSV, 5000, BOX_PRESETS[0].config);
  const out = exportSafeCsv(audit);
  assert.ok(out.startsWith('\uFEFFsku,name,unit_cogs'));
  assert.ok(out.includes("'=CMD('risk')"));
});

test('renderBoxCardHtml stays strictly under 2048 bytes with zero script tags', () => {
  const html = renderBoxCardHtml(BOX_PRESETS[0].config, BOX_PRESETS[0].items, true);
  const bytes = new TextEncoder().encode(html).length;
  assert.ok(bytes < 2048, `Expected < 2048 bytes, got ${bytes}`);
  assert.equal(/<script/i.test(html), false);
  assert.ok(html.includes('Planning estimate only'));
});

test('runBoxChecks verifies clean coffee preset passes 10/10 and weight check works', () => {
  const cleanAudit = auditBoxCsv(CLEAN_BOX_CSV, 5000, BOX_PRESETS[0].config);
  assert.equal(cleanAudit.issueCount, 0);
  const checks = runBoxChecks(BOX_PRESETS[0].config, BOX_PRESETS[0].items, cleanAudit, true);
  assert.equal(checks.length, 10);
  assert.equal(checks.every((c) => c.pass), true);
});

test('buildCostMatrix returns 4x4 three-year totals saving up to $2,651', () => {
  const m = buildCostMatrix();
  assert.equal(m.length, 4);
  assert.deepEqual(m[0].totals, [267, 801, 1335, 2670]);
  assert.deepEqual(m[3].totals, [19, 19, 19, 19]);
});
