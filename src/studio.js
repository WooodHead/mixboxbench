/**
 * MixBoxBench 四页签工作台：槽位托盘与最差毛利压力测试、MX01–MX10 与三年成本、5,000 行 CSV 审核、零脚本 HTML 礼盒卡与 90 天简报。
 */
import { BOX_PRESETS, CLEAN_BOX_CSV, ISSUE_BOX_CSV } from './presets.js';
import {
  evaluateBoxMix,
  auditBoxCsv,
  exportSafeCsv,
  renderBoxCardHtml,
  buildCostMatrix,
  runBoxChecks,
  escapeHtml,
} from './calculations.js';
import { fetchAccountState, startCheckout } from './login.js';
import { SITE } from './identity.js';

function initStudio() {
  const app = document.querySelector('#mb-studio');
  if (!app) return;
  const isZh = document.documentElement.lang.startsWith('zh');

  const state = {
    preset: structuredClone(BOX_PRESETS[0]),
    attachDisclaimer: true,
    csvText: CLEAN_BOX_CSV,
    csvAudit: null,
    account: { signedIn: false, pro: false, user: null, token: '' },
  };

  function maxAllowedRows() {
    return state.account.pro ? SITE.proMaxRows : SITE.freeMaxRows;
  }

  function renderTray() {
    const ev = evaluateBoxMix(state.preset.config, state.preset.items);
    const pills = [];
    for (let i = 0; i < ev.maxSlots; i += 1) pills.push(`<span class="mb-slot${i < ev.selectedUnits ? ' is-filled' : ''}">${i + 1}</span>`);
    app.querySelector('#st-tray').innerHTML = pills.join('');

    const badge = app.querySelector('#st-verdict');
    badge.textContent = ev.worstCase.netProfit >= 0 ? (isZh ? '最差仍盈利' : 'STRESS SAFE') : (isZh ? '最差亏损风险' : 'LOSS RISK');
    badge.className = `mb-pill ${ev.worstCase.netProfit >= 0 ? 'mb-pill-ok' : 'mb-pill-no'}`;

    app.querySelector('#st-avg-m').textContent = `${ev.avgMarginPct}%`;
    app.querySelector('#st-worst-m').textContent = `${ev.worstCase.marginPct}%`;
    app.querySelector('#st-worst-p').textContent = `$${ev.worstCase.netProfit.toFixed(2)}`;
    app.querySelector('#st-min-p').textContent = `$${ev.worstCase.suggestedMinPrice.toFixed(2)}`;
    app.querySelector('#st-worst-wt').textContent = `${ev.worstCase.weightOz}/${ev.maxWeightOz} oz`;

    app.querySelector('#st-picks').textContent = ev.worstCase.picks.map((p) => `${p.name} ×${p.qty}`).join(' · ');

    app.querySelector('#st-items-tbody').innerHTML = state.preset.items.map((it, i) => `
      <tr>
        <td><strong>${escapeHtml(it.name)}</strong><br><small style="color:var(--ink-3)">${escapeHtml(it.sku)}</small></td>
        <td class="mb-num"><input class="mb-mini-in" data-field="unitCogs" data-idx="${i}" type="number" step="0.1" value="${it.unitCogs}"></td>
        <td class="mb-num"><input class="mb-mini-in" data-field="weightOz" data-idx="${i}" type="number" step="0.1" value="${it.weightOz}"></td>
        <td class="mb-num"><input class="mb-mini-in" data-field="perBoxCap" data-idx="${i}" type="number" step="1" min="0" value="${it.perBoxCap}"></td>
      </tr>`).join('');

    app.querySelectorAll('.mb-mini-in').forEach((inp) => {
      inp.addEventListener('input', () => {
        const idx = Number(inp.dataset.idx);
        const f = inp.dataset.field;
        state.preset.items[idx][f] = Math.max(0, Number(inp.value) || 0);
        renderAllExceptInputs();
      });
    });
  }

  function renderAllExceptInputs() {
    const ev = evaluateBoxMix(state.preset.config, state.preset.items);
    const badge = app.querySelector('#st-verdict');
    badge.textContent = ev.worstCase.netProfit >= 0 ? (isZh ? '最差仍盈利' : 'STRESS SAFE') : (isZh ? '最差亏损风险' : 'LOSS RISK');
    badge.className = `mb-pill ${ev.worstCase.netProfit >= 0 ? 'mb-pill-ok' : 'mb-pill-no'}`;
    app.querySelector('#st-avg-m').textContent = `${ev.avgMarginPct}%`;
    app.querySelector('#st-worst-m').textContent = `${ev.worstCase.marginPct}%`;
    app.querySelector('#st-worst-p').textContent = `$${ev.worstCase.netProfit.toFixed(2)}`;
    app.querySelector('#st-min-p').textContent = `$${ev.worstCase.suggestedMinPrice.toFixed(2)}`;
    app.querySelector('#st-worst-wt').textContent = `${ev.worstCase.weightOz}/${ev.maxWeightOz} oz`;
    app.querySelector('#st-picks').textContent = ev.worstCase.picks.map((p) => `${p.name} ×${p.qty}`).join(' · ');
    renderQaAndCost();
    renderCard();
  }

  function renderQaAndCost() {
    if (!state.csvAudit) state.csvAudit = auditBoxCsv(state.csvText, maxAllowedRows(), state.preset.config);
    const checks = runBoxChecks(state.preset.config, state.preset.items, state.csvAudit, state.attachDisclaimer);
    const passed = checks.filter((c) => c.pass).length;
    app.querySelector('#st-qa-score').textContent = `${passed}/10 (${passed * 10}%)`;
    app.querySelector('#st-qa-list').innerHTML = checks.map((c) =>
      `<div class="mb-qa-row"><span class="mb-qa-id">${c.id}</span><span class="mb-qa-txt">${escapeHtml(isZh ? c.zh : c.en)}</span><span class="mb-pill ${c.pass ? 'mb-pill-ok' : 'mb-pill-warn'}">${c.pass ? (isZh ? '通过' : 'PASS') : (isZh ? '待修' : 'CHECK')}</span></div>`,
    ).join('');
    app.querySelector('#st-cost-tbody').innerHTML = buildCostMatrix().map((row, idx) =>
      `<tr class="${idx === 3 ? 'mb-cost-best' : ''}"><td><strong>${escapeHtml(row.name)}</strong></td><td>${escapeHtml(row.priceLabel)}</td>${row.totals.map((v) => `<td class="mb-num">$${v.toLocaleString('en-US')}</td>`).join('')}</tr>`,
    ).join('');
  }

  function renderCsv() {
    const res = auditBoxCsv(state.csvText, maxAllowedRows(), state.preset.config);
    state.csvAudit = res;
    app.querySelector('#csv-total').textContent = String(res.processedRows);
    app.querySelector('#csv-issues').textContent = String(res.issueCount);
    app.querySelector('#csv-formula').textContent = String(res.formulaCount);
    app.querySelector('#csv-clean').textContent = `${res.cleanPct}%`;

    app.querySelector('#csv-tbody').innerHTML = res.rows.slice(0, 30).map((r) => {
      const chips = r.flags.length
        ? r.flags.map((f) => `<span class="mb-flag">${escapeHtml(f)}</span>`).join(' ')
        : `<span class="mb-pill mb-pill-ok">${isZh ? '正常' : 'OK'}</span>`;
      return `<tr><td class="mb-num">${r.rowNum}</td><td><strong>${escapeHtml(r.sku || '—')}</strong></td><td>${escapeHtml(r.name || '—')}</td><td class="mb-num">${escapeHtml(r.unitCogsRaw || '—')}</td><td class="mb-num">${escapeHtml(r.perBoxCapRaw || '0')}</td><td>${chips}</td></tr>`;
    }).join('');
  }

  function renderCard() {
    const card = renderBoxCardHtml(state.preset.config, state.preset.items, state.attachDisclaimer);
    const bytes = new TextEncoder().encode(card).length;
    app.querySelector('#card-bytes').textContent = `${bytes} B`;
    app.querySelector('#card-preview').innerHTML = card;
    app.querySelector('#card-code').value = card;
  }

  function renderAll() {
    renderTray();
    renderCsv();
    renderQaAndCost();
    renderCard();
  }

  function downloadFile(name, content, type) {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function requirePro(btn, fn) {
    if (state.account.pro) { fn(); return; }
    startCheckout(btn);
  }

  app.querySelectorAll('[data-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const t = btn.dataset.tab;
      app.querySelectorAll('[data-tab]').forEach((b) => b.classList.toggle('is-active', b === btn));
      app.querySelectorAll('[data-panel]').forEach((p) => { p.hidden = p.dataset.panel !== t; });
      renderAll();
    });
  });

  app.querySelectorAll('[data-st-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const p = BOX_PRESETS.find((x) => x.id === btn.dataset.stPreset);
      if (!p) return;
      state.preset = structuredClone(p);
      app.querySelector('#in-price').value = String(p.config.boxPrice);
      app.querySelector('#in-ship').value = String(p.config.packShipCost);
      app.querySelector('#in-slots').value = String(p.config.maxSlots);
      app.querySelector('#in-weight').value = String(p.config.maxWeightOz);
      app.querySelector('#in-card-title').value = p.config.title;
      app.querySelectorAll('[data-st-preset]').forEach((b) => b.classList.toggle('is-active', b === btn));
      renderAll();
    });
  });

  [['#in-price', 'boxPrice'], ['#in-ship', 'packShipCost'], ['#in-slots', 'maxSlots'], ['#in-weight', 'maxWeightOz']].forEach(([sel, key]) => {
    app.querySelector(sel).addEventListener('input', (e) => {
      const v = Math.max(0, Number(e.target.value) || 0);
      state.preset.config[key] = v;
      if (key === 'maxSlots') state.preset.config.minSlots = Math.max(2, Math.floor(v));
      renderAll();
    });
  });

  app.querySelector('#in-disclaimer').addEventListener('change', (e) => {
    state.attachDisclaimer = e.target.checked;
    renderQaAndCost();
    renderCard();
  });

  app.querySelector('#in-card-title').addEventListener('input', (e) => {
    state.preset.config.title = e.target.value || 'Custom Box';
    renderCard();
  });

  const csvBox = app.querySelector('#csv-input');
  csvBox.value = state.csvText;
  csvBox.addEventListener('input', () => {
    state.csvText = csvBox.value;
    renderCsv();
    renderQaAndCost();
  });
  app.querySelector('#btn-load-clean').addEventListener('click', () => {
    state.csvText = CLEAN_BOX_CSV;
    csvBox.value = CLEAN_BOX_CSV;
    renderCsv();
    renderQaAndCost();
  });
  app.querySelector('#btn-load-issue').addEventListener('click', () => {
    state.csvText = ISSUE_BOX_CSV;
    csvBox.value = ISSUE_BOX_CSV;
    renderCsv();
    renderQaAndCost();
  });
  app.querySelector('#csv-file').addEventListener('change', async (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    const text = await f.text();
    state.csvText = text;
    csvBox.value = text.slice(0, 60000);
    renderCsv();
    renderQaAndCost();
  });

  app.querySelector('#btn-export-safe').addEventListener('click', (e) => {
    requirePro(e.currentTarget, () => downloadFile('mixbox-audited-safe.csv', exportSafeCsv(state.csvAudit), 'text/csv;charset=utf-8'));
  });
  app.querySelector('#btn-copy-card').addEventListener('click', async (e) => {
    const btn = e.currentTarget;
    requirePro(btn, async () => {
      await navigator.clipboard.writeText(app.querySelector('#card-code').value);
      btn.textContent = isZh ? '已复制' : 'Copied';
      setTimeout(() => { btn.textContent = isZh ? '复制礼盒卡 HTML' : 'Copy Card HTML'; }, 1500);
    });
  });
  app.querySelector('#btn-dl-json').addEventListener('click', (e) => {
    requirePro(e.currentTarget, () => {
      const ev = evaluateBoxMix(state.preset.config, state.preset.items);
      downloadFile('mixbox-spec.json', JSON.stringify({ config: state.preset.config, summary: ev, items: state.preset.items }, null, 2), 'application/json');
    });
  });
  app.querySelector('#btn-create-share').addEventListener('click', async (e) => {
    const btn = e.currentTarget;
    requirePro(btn, async () => {
      const ev = evaluateBoxMix(state.preset.config, state.preset.items);
      const res = await fetch('/api/shares', {
        method: 'POST',
        headers: { Authorization: `Bearer ${state.account.token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: state.preset.config.title, teamLabel: 'Merchandising', payload: { config: state.preset.config, worstMarginPct: ev.worstCase.marginPct, avgMarginPct: ev.avgMarginPct } }),
      });
      const data = await res.json().catch(() => null);
      const out = app.querySelector('#share-result');
      if (res.ok && data?.shareUrl) { out.textContent = data.shareUrl; out.hidden = false; }
      else { out.textContent = isZh ? '生成失败，请稍后重试。' : 'Could not create share link. Please try again.'; out.hidden = false; }
    });
  });

  renderAll();
  fetchAccountState().then((acc) => {
    state.account = acc;
    const chip = app.querySelector('#st-tier-chip');
    if (acc.pro) {
      chip.textContent = isZh ? '专业版 · 5,000 行' : 'Pro · 5,000 rows';
      chip.className = 'mb-pill mb-pill-ok';
    }
    renderAll();
  });
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initStudio);
else initStudio();
