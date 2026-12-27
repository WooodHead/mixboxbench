/**
 * MixBoxBench 纯浏览器核心计算引擎：自选混搭礼盒槽位核验、最差高成本组合压力测试、
 * MX01–MX10 十项检查、4×4 插件三年成本对比、5,000 行 CSV 审核与不足 2 KB 零脚本礼盒说明卡。
 */
const FORMULA_PREFIX_RE = /^[=+\-@\t\r]/;

export function round2(v) {
  return Math.round((Number(v) || 0) * 100) / 100;
}

export function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function hasFormulaRisk(value) {
  return FORMULA_PREFIX_RE.test(String(value ?? ''));
}

export function neutralizeFormulaCell(value) {
  const s = String(value ?? '');
  return hasFormulaRisk(s) ? `'${s}` : s;
}

function greedyPick(items, targetCount, sortKey) {
  const pool = items
    .map((it) => ({
      sku: it.sku,
      name: it.name,
      unitCogs: Math.max(0, Number(it.unitCogs) || 0),
      weightOz: Math.max(0, Number(it.weightOz) || 0),
      cap: Number(it.perBoxCap) > 0 ? Math.floor(Number(it.perBoxCap)) : targetCount,
    }))
    .sort((a, b) => b[sortKey] - a[sortKey]);

  let rem = targetCount;
  let cogs = 0;
  let weight = 0;
  const picks = [];
  for (const it of pool) {
    if (rem <= 0) break;
    const take = Math.min(rem, it.cap);
    if (take > 0) {
      cogs += take * it.unitCogs;
      weight += take * it.weightOz;
      picks.push({ sku: it.sku, name: it.name, qty: take });
      rem -= take;
    }
  }
  return { cogs: round2(cogs), weightOz: round2(weight), filled: targetCount - rem, picks };
}

export function evaluateBoxMix(boxCfg = {}, items = []) {
  const minSlots = Math.max(1, Math.floor(Number(boxCfg.minSlots) || 6));
  const maxSlots = Math.max(minSlots, Math.floor(Number(boxCfg.maxSlots) || minSlots));
  const boxPrice = Math.max(0, Number(boxCfg.boxPrice) || 0);
  const packShipCost = Math.max(0, Number(boxCfg.packShipCost) || 0);
  const maxWeightOz = Math.max(0, Number(boxCfg.maxWeightOz) || 0);

  const selectedUnits = items.reduce((s, it) => s + Math.max(0, Math.floor(Number(it.qty) || 0)), 0);
  const selectedCogs = round2(items.reduce((s, it) => s + Math.max(0, Math.floor(Number(it.qty) || 0)) * Math.max(0, Number(it.unitCogs) || 0), 0));
  const selectedWeightOz = round2(items.reduce((s, it) => s + Math.max(0, Math.floor(Number(it.qty) || 0)) * Math.max(0, Number(it.weightOz) || 0), 0));
  const selectedNetProfit = round2(boxPrice - packShipCost - selectedCogs);
  const selectedMarginPct = boxPrice > 0 ? round2((selectedNetProfit / boxPrice) * 100) : 0;

  let fillStatus = 'READY';
  if (selectedUnits < minSlots) fillStatus = 'UNDERFILLED';
  else if (selectedUnits > maxSlots) fillStatus = 'OVERFILLED';

  const avgUnitCogs = items.length ? items.reduce((s, it) => s + Math.max(0, Number(it.unitCogs) || 0), 0) / items.length : 0;
  const avgCogs = round2(avgUnitCogs * maxSlots);
  const avgNetProfit = round2(boxPrice - packShipCost - avgCogs);
  const avgMarginPct = boxPrice > 0 ? round2((avgNetProfit / boxPrice) * 100) : 0;

  const worstCostPick = greedyPick(items, maxSlots, 'unitCogs');
  const worstWeightPick = greedyPick(items, maxSlots, 'weightOz');
  const worstNetProfit = round2(boxPrice - packShipCost - worstCostPick.cogs);
  const worstMarginPct = boxPrice > 0 ? round2((worstNetProfit / boxPrice) * 100) : 0;
  const suggestedMinPrice = round2((packShipCost + worstCostPick.cogs) / 0.75);

  return {
    minSlots,
    maxSlots,
    boxPrice,
    packShipCost,
    maxWeightOz,
    selectedUnits,
    fillStatus,
    selectedCogs,
    selectedWeightOz,
    weightOver: maxWeightOz > 0 && selectedWeightOz > maxWeightOz,
    selectedNetProfit,
    selectedMarginPct,
    avgCogs,
    avgNetProfit,
    avgMarginPct,
    worstCase: {
      cogs: worstCostPick.cogs,
      netProfit: worstNetProfit,
      marginPct: worstMarginPct,
      weightOz: worstWeightPick.weightOz,
      weightOver: maxWeightOz > 0 && worstWeightPick.weightOz > maxWeightOz,
      picks: worstCostPick.picks,
      suggestedMinPrice,
    },
  };
}

export function parseCsv(csvText) {
  const rows = [];
  let row = [];
  let field = '';
  let inQuotes = false;
  const text = String(csvText ?? '').replace(/^\uFEFF/, '');
  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    if (inQuotes) {
      if (ch === '"' && text[i + 1] === '"') { field += '"'; i += 1; }
      else if (ch === '"') inQuotes = false;
      else field += ch;
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      row.push(field.trim());
      field = '';
    } else if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && text[i + 1] === '\n') i += 1;
      row.push(field.trim());
      if (row.some((c) => c !== '')) rows.push(row);
      row = [];
      field = '';
    } else {
      field += ch;
    }
  }
  row.push(field.trim());
  if (row.some((c) => c !== '')) rows.push(row);
  return rows;
}

function findCol(headers, candidates) {
  const norm = headers.map((h) => String(h).toLowerCase().trim().replace(/[^a-z0-9]+/g, '_'));
  for (const c of candidates) {
    const idx = norm.indexOf(c);
    if (idx >= 0) return idx;
  }
  return -1;
}

export function auditBoxCsv(csvText, maxRows = 5000, boxCfg = { maxSlots: 6, boxPrice: 78, maxWeightOz: 76 }) {
  const matrix = parseCsv(csvText);
  if (matrix.length < 2) {
    return { rows: [], totalRows: 0, processedRows: 0, truncated: false, issueCount: 0, formulaCount: 0, cleanPct: 100 };
  }
  const headers = matrix[0];
  const iSku = findCol(headers, ['sku', 'item_code', 'id']);
  const iName = findCol(headers, ['name', 'title', 'product_name']);
  const iCogs = findCol(headers, ['unit_cogs', 'cogs', 'cost']);
  const iWt = findCol(headers, ['weight_oz', 'weight', 'oz']);
  const iCap = findCol(headers, ['per_box_cap', 'cap', 'max_per_box']);
  const iAct = findCol(headers, ['active', 'enabled', 'status']);

  const allData = matrix.slice(1);
  const truncated = allData.length > maxRows;
  const slice = allData.slice(0, maxRows);
  const maxSlots = Math.max(1, Number(boxCfg.maxSlots) || 6);
  const boxPrice = Math.max(1, Number(boxCfg.boxPrice) || 78);
  const avgAllowedCogs = boxPrice / maxSlots;
  const maxWt = Math.max(0, Number(boxCfg.maxWeightOz) || 0);

  const seenSku = new Set();
  let formulaCount = 0;
  const audited = [];

  for (let i = 0; i < slice.length; i += 1) {
    const cols = slice[i];
    const sku = iSku >= 0 ? cols[iSku] ?? '' : '';
    const name = iName >= 0 ? cols[iName] ?? '' : '';
    const cogsRaw = iCogs >= 0 ? cols[iCogs] ?? '' : '';
    const wtRaw = iWt >= 0 ? cols[iWt] ?? '' : '';
    const capRaw = iCap >= 0 ? cols[iCap] ?? '0' : '0';
    const act = iAct >= 0 ? cols[iAct] ?? 'yes' : 'yes';

    const cogs = Number(cogsRaw);
    const wt = Number(wtRaw);
    const cap = Number(capRaw);
    const flags = [];

    if ([sku, name, capRaw, act].some((c) => hasFormulaRisk(c))
      || [cogsRaw, wtRaw].some((c) => hasFormulaRisk(c) && !/^-\d+(\.\d+)?$/.test(String(c)))) {
      flags.push('FORMULA_RISK');
      formulaCount += 1;
    }
    if (!sku || !name || cogsRaw === '' || wtRaw === '') {
      flags.push('MISSING_FIELD');
    }
    if (sku) {
      const k = sku.toLowerCase();
      if (seenSku.has(k)) flags.push('DUPLICATE_SKU');
      else seenSku.add(k);
    }
    if (cogsRaw !== '' && (!Number.isFinite(cogs) || cogs <= 0)) {
      flags.push('NEGATIVE_OR_ZERO_COGS');
    }
    if (capRaw !== '' && Number.isFinite(cap) && cap > maxSlots) {
      flags.push('CAP_EXCEEDS_BOX');
    }
    if (Number.isFinite(cogs) && cogs > avgAllowedCogs * 0.72 && (!cap || cap >= maxSlots)) {
      flags.push('HIGH_COGS_UNCAPPED');
    }
    if (maxWt > 0 && Number.isFinite(wt) && wt * maxSlots > maxWt * 1.4) {
      flags.push('WEIGHT_EXCEEDS_CAP');
    }

    audited.push({
      rowNum: i + 1,
      sku,
      name,
      unitCogsRaw: cogsRaw,
      weightOzRaw: wtRaw,
      perBoxCapRaw: capRaw,
      active: act,
      flags,
    });
  }

  const issueCount = audited.filter((r) => r.flags.length > 0).length;
  const cleanPct = audited.length ? Math.round(((audited.length - issueCount) / audited.length) * 100) : 100;
  return { rows: audited, totalRows: allData.length, processedRows: audited.length, truncated, issueCount, formulaCount, cleanPct };
}

function csvEscape(value) {
  const safe = neutralizeFormulaCell(value);
  return /[",\r\n]/.test(safe) ? `"${safe.replace(/"/g, '""')}"` : safe;
}

export function exportSafeCsv(auditResult) {
  const header = 'sku,name,unit_cogs,weight_oz,per_box_cap,active,audit_flags';
  const lines = (auditResult.rows || []).map((r) =>
    [r.sku, r.name, r.unitCogsRaw, r.weightOzRaw, r.perBoxCapRaw, r.active, (r.flags || []).join('|')].map(csvEscape).join(','),
  );
  return `\uFEFF${[header, ...lines].join('\r\n')}\r\n`;
}

export function renderBoxCardHtml(boxCfg = {}, items = [], attachDisclaimer = true) {
  const ev = evaluateBoxMix(boxCfg, items);
  const rowsHtml = items.slice(0, 6).map((it) =>
    `<tr><td>${escapeHtml(it.name)}</td><td class="n">${it.perBoxCap > 0 ? `Max ${it.perBoxCap}` : 'Any'}</td><td class="n">${escapeHtml(it.weightOz)} oz</td></tr>`,
  ).join('');
  const note = attachDisclaimer ? '<p>Planning estimate only. Verify weights &amp; item caps before launch.</p>' : '';
  return `<section class="mbc"><style>.mbc{font:12px/1.4 sans-serif;color:#1b4332;border:1px solid #d7d2c6;border-radius:6px;padding:10px;max-width:440px}.mbc b{display:block;margin-bottom:4px}.mbc small{display:block;color:#4f6459;margin-bottom:6px}.mbc table{width:100%;border-collapse:collapse}.mbc td{padding:4px 5px;border-bottom:1px solid #ece8de}.mbc .n{text-align:right;font-family:monospace;font-weight:700}.mbc p{margin:6px 0 0;font-size:11px;color:#5b6b62}</style><b>${escapeHtml(boxCfg.title || 'Custom Box')}</b><small>${ev.minSlots}–${ev.maxSlots} items · $${ev.boxPrice.toFixed(2)} · Max ${ev.maxWeightOz} oz</small><table>${rowsHtml}</table>${note}</section>`;
}

export function buildCostMatrix() {
  return [
    { name: 'Mix and Match Products', priceLabel: '$89/yr', totals: [267, 801, 1335, 2670] },
    { name: 'Custom Mix & Match Boxes', priceLabel: '$79/yr', totals: [237, 711, 1185, 2370] },
    { name: 'Bundle Builder', priceLabel: '$79/yr', totals: [237, 711, 1185, 2370] },
    { name: 'MixBoxBench Pro', priceLabel: '$19 once', totals: [19, 19, 19, 19] },
  ];
}

export function runBoxChecks(boxCfg = {}, items = [], csvAudit = null, attachDisclaimer = true) {
  const ev = evaluateBoxMix(boxCfg, items);
  const avgUnitAllowed = ev.boxPrice / ev.maxSlots;
  const highCogsUncapped = items.some((it) => Number(it.unitCogs) > avgUnitAllowed * 0.72 && (!it.perBoxCap || Number(it.perBoxCap) >= ev.maxSlots));
  const card = renderBoxCardHtml(boxCfg, items, attachDisclaimer);
  const cardBytes = typeof TextEncoder !== 'undefined' ? new TextEncoder().encode(card).length : card.length;
  const csvClean = !csvAudit || (csvAudit.issueCount === 0 && csvAudit.formulaCount === 0);

  return [
    { id: 'MX01', pass: ev.minSlots >= 2 && ev.minSlots <= ev.maxSlots, en: 'Valid slot capacity (min ≥ 2 and min ≤ max)', zh: '礼盒槽位合法（下限不小于 2 且不高于上限）' },
    { id: 'MX02', pass: ev.boxPrice > ev.packShipCost && ev.boxPrice > 0, en: 'Box price covers fixed packaging & shipping', zh: '礼盒售价足以覆盖固定打包与运费成本' },
    { id: 'MX03', pass: items.length >= 2 && items.every((it) => Number(it.unitCogs) > 0 && Number(it.weightOz) > 0), en: 'At least 2 eligible items with valid COGS & weight', zh: '至少 2 款可选单品且成本与克重均大于 0' },
    { id: 'MX04', pass: ev.worstCase.netProfit >= 0, en: 'Worst-case highest-COGS buyer pick stays profitable', zh: '最差全选高成本组合仍保持正向净毛利' },
    { id: 'MX05', pass: ev.worstCase.marginPct >= 20, en: `Worst-case pick clears 20% floor margin (${ev.worstCase.marginPct}%)`, zh: `最差组合满足 20% 底线毛利（当前 ${ev.worstCase.marginPct}%）` },
    { id: 'MX06', pass: !ev.worstCase.weightOver, en: `Heaviest pick fits parcel cap (${ev.worstCase.weightOz}/${ev.maxWeightOz} oz)`, zh: `最重组合未超出快递限重（${ev.worstCase.weightOz}/${ev.maxWeightOz} 盎司）` },
    { id: 'MX07', pass: !highCogsUncapped, en: 'High-COGS premium items carry per-box caps', zh: '高成本旗舰单品已设置单盒限选上限' },
    { id: 'MX08', pass: cardBytes < 2048 && !/<script/i.test(card), en: `Zero-JS box spec HTML stays under 2 KB (${cardBytes} B)`, zh: `零脚本 HTML 礼盒卡低于 2 KB（当前 ${cardBytes} B）` },
    { id: 'MX09', pass: csvClean, en: 'Zero duplicate SKUs, blanks, or formula triggers in CSV', zh: 'CSV 审核表无重复编号、缺项或公式符号风险' },
    { id: 'MX10', pass: Boolean(attachDisclaimer), en: 'Planning disclaimer attached to exported card', zh: '导出礼盒卡已附加估算参考提示' },
  ];
}
