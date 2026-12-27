/**
 * MixBoxBench 首页交互：预设切换、可视化礼盒槽位条、口味加减计数与平均/最差组合毛利实时对比。
 */
import { BOX_PRESETS } from './presets.js';
import { evaluateBoxMix, escapeHtml } from './calculations.js';

function initLanding() {
  const root = document.querySelector('#mb-hero-sim');
  if (!root) return;
  const isZh = document.documentElement.lang.startsWith('zh');
  let preset = structuredClone(BOX_PRESETS[0]);

  function render() {
    const ev = evaluateBoxMix(preset.config, preset.items);
    const tray = root.querySelector('#h-tray');
    const filledPills = [];
    for (let i = 0; i < ev.maxSlots; i += 1) {
      filledPills.push(`<span class="mb-slot${i < ev.selectedUnits ? ' is-filled' : ''}">${i + 1}</span>`);
    }
    tray.innerHTML = filledPills.join('');

    const badge = root.querySelector('#h-status');
    const labelMap = {
      READY: isZh ? `已装满 (${ev.selectedUnits}/${ev.maxSlots})` : `READY (${ev.selectedUnits}/${ev.maxSlots})`,
      UNDERFILLED: isZh ? `未满 (${ev.selectedUnits}/${ev.maxSlots})` : `ADD ${ev.minSlots - ev.selectedUnits}`,
      OVERFILLED: isZh ? `超额 (${ev.selectedUnits}/${ev.maxSlots})` : `OVER (${ev.selectedUnits}/${ev.maxSlots})`,
    };
    badge.textContent = labelMap[ev.fillStatus];
    badge.className = `mb-pill ${ev.fillStatus === 'READY' && ev.worstCase.netProfit >= 0 ? 'mb-pill-ok' : 'mb-pill-warn'}`;

    root.querySelector('#h-avg-margin').textContent = `${ev.avgMarginPct}%`;
    root.querySelector('#h-worst-margin').textContent = `${ev.worstCase.marginPct}%`;
    root.querySelector('#h-worst-profit').textContent = `$${ev.worstCase.netProfit.toFixed(2)}`;
    root.querySelector('#h-weight').textContent = `${ev.selectedWeightOz}/${ev.maxWeightOz} oz`;

    const list = root.querySelector('#h-items');
    list.innerHTML = preset.items.map((it, idx) => `
      <div class="mb-item-row">
        <div class="mb-item-info">
          <strong>${escapeHtml(it.name)}</strong>
          <span>$${it.unitCogs.toFixed(2)} COGS · ${it.weightOz} oz · ${it.perBoxCap > 0 ? (isZh ? `限选 ${it.perBoxCap}` : `cap ${it.perBoxCap}`) : (isZh ? '不限' : 'uncapped')}</span>
        </div>
        <div class="mb-stepper">
          <button type="button" class="mb-step-btn" data-act="dec" data-idx="${idx}" aria-label="Decrease">−</button>
          <span class="mb-step-val">${it.qty}</span>
          <button type="button" class="mb-step-btn" data-act="inc" data-idx="${idx}" aria-label="Increase">+</button>
        </div>
      </div>`).join('');

    list.querySelectorAll('[data-act]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const i = Number(btn.dataset.idx);
        const it = preset.items[i];
        if (!it) return;
        if (btn.dataset.act === 'inc') {
          const cap = it.perBoxCap > 0 ? it.perBoxCap : ev.maxSlots;
          if (it.qty < cap && ev.selectedUnits < ev.maxSlots) it.qty += 1;
        } else if (it.qty > 0) {
          it.qty -= 1;
        }
        render();
      });
    });
  }

  document.querySelectorAll('[data-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const found = BOX_PRESETS.find((x) => x.id === btn.dataset.preset);
      if (!found) return;
      preset = structuredClone(found);
      document.querySelectorAll('[data-preset]').forEach((b) => b.classList.toggle('is-active', b === btn));
      render();
    });
  });

  render();
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initLanding);
else initLanding();
