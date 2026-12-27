/**
 * MixBoxBench 页面渲染模板：居中编辑风头图 + 整宽可视化礼盒槽位托盘首页、四页签工作台、定价页、双语指南页与 90 天脱敏简报页。
 * 配色：植物冷杉绿（#1B4332）+ 陶土暖橙（#C05621）+ 燕麦暖白底（#FAF8F4）。
 */
import { SITE } from '../src/identity.js';
import { BOX_PRESETS } from '../src/presets.js';
import { escapeHtml, buildCostMatrix } from '../src/calculations.js';

const CSS = `
:root{
  --bg:#FAF8F4;
  --surface:#FFFFFF;
  --tint:#F1EDE4;
  --tint-sage:#EBF1ED;
  --ink:#1B4332;
  --ink-2:#435B50;
  --ink-3:#5E7369;
  --accent:#C05621;
  --accent-dark:#9C4318;
  --accent-soft:#FBECE5;
  --line:#E3DDD0;
  --ok:#166534;
  --ok-soft:#E2F2E8;
  --warn:#92400E;
  --warn-soft:#FEF2DA;
  --sans:system-ui,-apple-system,"Segoe UI",Roboto,"PingFang SC","Microsoft YaHei",sans-serif;
  --mono:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;
}
*{box-sizing:border-box}
html{overflow-x:clip}
body{margin:0;background:var(--bg);color:var(--ink);font-family:var(--sans);font-size:15px;line-height:1.6;-webkit-font-smoothing:antialiased}
a{color:var(--accent);text-decoration:none}
a:hover{text-decoration:underline}
.mb-wrap{max-width:1120px;margin:0 auto;padding:0 20px}
.mb-nav{background:var(--surface);border-bottom:1px solid var(--line)}
.mb-nav-in{max-width:1120px;margin:0 auto;padding:12px 20px;display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}
.mb-brand{display:flex;align-items:center;gap:10px;color:var(--ink);font-weight:800;font-size:17px;letter-spacing:-.02em}
.mb-brand:hover{text-decoration:none}
.mb-brand img{width:30px;height:30px;border-radius:6px;display:block}
.mb-links{display:flex;align-items:center;gap:18px;font-size:14px;font-weight:600}
.mb-links a{color:var(--ink-2)}
.mb-links a:hover{color:var(--ink);text-decoration:none}
.mb-nav-actions{display:flex;align-items:center;gap:8px;flex-wrap:wrap;max-width:100%}
.mb-btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:38px;padding:0 15px;border-radius:6px;font:inherit;font-size:14px;font-weight:600;cursor:pointer;border:1px solid var(--line);background:var(--surface);color:var(--ink);text-decoration:none;white-space:nowrap}
.mb-btn:hover{background:var(--tint);text-decoration:none}
.mb-btn-primary{background:var(--accent);color:#fff;border-color:var(--accent)}
.mb-btn-primary:hover{background:var(--accent-dark);border-color:var(--accent-dark)}
.mb-btn-sage{background:var(--ink);color:#fff;border-color:var(--ink)}
.mb-btn-sage:hover{background:#122D22;border-color:#122D22}
.mb-btn-sm{min-height:32px;padding:0 11px;font-size:13px}
.mb-pill{display:inline-flex;align-items:center;padding:3px 10px;border-radius:999px;font-size:12px;font-weight:700;background:var(--tint);color:var(--ink-2)}
.mb-pill-ok{background:var(--ok-soft);color:var(--ok)}
.mb-pill-no{background:var(--accent-soft);color:var(--accent)}
.mb-pill-warn{background:var(--warn-soft);color:var(--warn)}
.mb-hero-center{text-align:center;padding:42px 0 26px;max-width:780px;margin:0 auto}
.mb-eyebrow{display:inline-block;padding:4px 12px;border-radius:999px;background:var(--accent-soft);color:var(--accent);font-size:12px;font-weight:700;margin-bottom:14px}
.mb-hero-center h1{margin:0 0 12px;font-size:clamp(30px,4.2vw,44px);line-height:1.12;letter-spacing:-.03em;font-weight:800;color:var(--ink)}
.mb-lead{margin:0 auto 20px;color:var(--ink-2);font-size:16px;line-height:1.58;max-width:650px}
.mb-cta-row{display:flex;justify-content:center;flex-wrap:wrap;gap:10px;margin-bottom:16px}
.mb-presets{display:flex;justify-content:center;flex-wrap:wrap;gap:8px}
.mb-presets-left{justify-content:flex-start}
.mb-chip{min-height:34px;padding:0 13px;border-radius:999px;border:1px solid var(--line);background:var(--surface);color:var(--ink-2);font:inherit;font-size:13px;font-weight:600;cursor:pointer}
.mb-chip.is-active{background:var(--ink);border-color:var(--ink);color:#fff}
.mb-sheet{background:var(--surface);border:1px solid var(--line);border-radius:10px;padding:20px;min-width:0;max-width:100%}
.mb-sheet-flush{border:none;box-shadow:0 1px 3px rgba(27,67,50,.08)}
.mb-sheet-head{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:14px;flex-wrap:wrap}
.mb-sheet-title{font-weight:800;font-size:15.5px;color:var(--ink)}
.mb-tray{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:16px;padding:12px;background:var(--tint-sage);border-radius:8px}
.mb-slot{width:34px;height:34px;border-radius:6px;background:#fff;color:var(--ink-3);font-family:var(--mono);font-size:12.5px;font-weight:700;display:inline-flex;align-items:center;justify-content:center}
.mb-slot.is-filled{background:var(--ink);color:#fff}
.mb-sim-grid{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,0.8fr);gap:18px;align-items:start}
.mb-item-row{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 12px;border-radius:8px;background:var(--tint-sage);margin-bottom:8px;flex-wrap:wrap}
.mb-item-info strong{display:block;font-size:14px;color:var(--ink)}
.mb-item-info span{font-size:12.5px;color:var(--ink-2)}
.mb-stepper{display:inline-flex;align-items:center;gap:8px}
.mb-step-btn{width:30px;height:30px;border-radius:6px;border:1px solid var(--line);background:#fff;color:var(--ink);font-size:16px;font-weight:700;cursor:pointer;line-height:1}
.mb-step-val{min-width:18px;text-align:center;font-family:var(--mono);font-weight:800;font-size:14px}
.mb-kpi-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
.mb-kpi-4{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin-bottom:14px}
.mb-kpi{background:var(--tint);border-radius:8px;padding:12px}
.mb-kpi-lbl{font-size:11.5px;font-weight:700;color:var(--ink-3);text-transform:uppercase;letter-spacing:.03em}
.mb-kpi-val{font-family:var(--mono);font-size:20px;font-weight:800;color:var(--ink);margin-top:2px;overflow-wrap:anywhere}
.mb-kpi-val-accent{color:var(--accent)}
.mb-form-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-bottom:14px}
.mb-field label{display:block;font-size:12px;font-weight:700;color:var(--ink-2);margin-bottom:4px}
.mb-field input,.mb-textarea{width:100%;min-height:38px;padding:7px 10px;border:1px solid var(--line);border-radius:6px;background:#fff;color:var(--ink);font:inherit;font-size:14px}
.mb-mini-in{width:76px;min-height:32px;padding:4px 7px;border:1px solid var(--line);border-radius:5px;font-family:var(--mono);font-size:13px;text-align:right;background:#fff;color:var(--ink)}
.mb-textarea{min-height:130px;font-family:var(--mono);font-size:12.5px;line-height:1.5}
.mb-table-wrap{width:100%;max-width:100%;overflow-x:auto}
table.mb-tbl{width:100%;border-collapse:collapse;font-size:13.5px}
table.mb-tbl th,table.mb-tbl td{padding:9px 8px;border-bottom:1px solid var(--line);text-align:left;vertical-align:top}
table.mb-tbl th{font-size:11.5px;text-transform:uppercase;letter-spacing:.03em;color:var(--ink-3);background:var(--tint-sage);font-weight:700}
.mb-num{font-family:var(--mono);text-align:right;white-space:nowrap}
.mb-cost-best{background:var(--accent-soft)}
.mb-sec{padding:36px 0}
.mb-sec h2{margin:0 0 8px;font-size:24px;letter-spacing:-.02em;font-weight:800}
.mb-sec-sub{margin:0 0 20px;color:var(--ink-2)}
.mb-cards-3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}
.mb-card{background:var(--surface);border:1px solid var(--line);border-radius:10px;padding:20px;min-width:0}
.mb-card h3{margin:0 0 8px;font-size:16px;font-weight:800}
.mb-card p{margin:0;color:var(--ink-2);font-size:14px}
.mb-savings-strip{background:var(--ink);color:#fff;border-radius:10px;padding:22px 24px;display:flex;align-items:center;justify-content:space-between;gap:18px;flex-wrap:wrap}
.mb-savings-strip strong{font-size:20px}
.mb-savings-strip p{margin:4px 0 0;color:#D5E3DC;font-size:14px}
.mb-guides-list{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}
.mb-guide-item{background:var(--surface);border:1px solid var(--line);border-radius:8px;padding:16px;min-width:0}
.mb-guide-item h3{margin:0 0 6px;font-size:15.5px}
.mb-guide-item p{margin:0;color:var(--ink-2);font-size:13.5px}
.mb-studio-head{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;padding:26px 0 14px}
.mb-studio-head h1{margin:0;font-size:26px;letter-spacing:-.02em}
.mb-tabs{display:flex;gap:8px;flex-wrap:wrap;padding-bottom:14px;border-bottom:1px solid var(--line);margin-bottom:20px}
.mb-tab{min-height:38px;padding:0 14px;border-radius:6px;border:none;background:var(--tint);color:var(--ink-2);font:inherit;font-size:14px;font-weight:700;cursor:pointer}
.mb-tab.is-active{background:var(--ink);color:#fff}
.mb-panel-grid{display:grid;grid-template-columns:minmax(0,0.85fr) minmax(0,1.15fr);gap:18px}
.mb-qa-row{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 12px;border-radius:7px;background:var(--tint-sage);margin-bottom:8px}
.mb-qa-id{font-family:var(--mono);font-weight:800;font-size:12.5px;color:var(--accent);min-width:44px}
.mb-qa-txt{flex:1;font-size:14px}
.mb-flag{display:inline-block;padding:2px 7px;border-radius:4px;background:var(--accent-soft);color:var(--accent);font-family:var(--mono);font-size:11px;font-weight:700;margin:1px 2px 1px 0}
.mb-preview-tint{background:var(--tint-sage);border-radius:8px;padding:16px;margin:14px 0;overflow-x:auto}
.mb-pay-strip{background:var(--accent-soft);border-radius:8px;padding:12px 14px;display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:14px;font-size:13.5px}
.mb-price-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px;max-width:860px;margin:24px auto}
.mb-price-num{font-size:38px;font-weight:800;font-family:var(--mono);margin:8px 0}
.mb-article{max-width:780px;margin:0 auto;padding:34px 20px 44px}
.mb-article h1{font-size:30px;line-height:1.22;margin:0 0 12px;letter-spacing:-.02em}
.mb-article h2{font-size:21px;margin:28px 0 10px}
.mb-article p,.mb-article li{color:var(--ink-2);line-height:1.72}
.mb-article table{width:100%;border-collapse:collapse;margin:16px 0;font-size:13.5px;display:block;overflow-x:auto}
.mb-article th,.mb-article td{padding:9px 10px;border-bottom:1px solid var(--line);text-align:left;vertical-align:top}
.mb-article th{background:var(--tint-sage);font-weight:700;color:var(--ink)}
.mb-article details{background:var(--surface);border:1px solid var(--line);border-radius:8px;padding:12px 14px;margin-bottom:10px}
.mb-article summary{cursor:pointer;font-weight:700;color:var(--ink)}
.mb-article details p{margin:8px 0 0}
.mb-foot{margin-top:40px;padding:22px 0;border-top:1px solid var(--line);font-size:13px;color:var(--ink-3)}
.mb-foot-in{max-width:1120px;margin:0 auto;padding:0 20px;display:flex;justify-content:space-between;gap:14px;flex-wrap:wrap}
@media(max-width:880px){
  .mb-sim-grid,.mb-panel-grid,.mb-cards-3,.mb-guides-list,.mb-price-grid{grid-template-columns:minmax(0,1fr)}
  .mb-kpi-4{grid-template-columns:repeat(2,minmax(0,1fr))}
  .mb-links{display:none}
}
@media(max-width:420px){
  .mb-nav-in{padding:10px 12px}
  .mb-wrap{padding:0 14px}
  .mb-sheet{padding:14px}
  .mb-btn{padding:0 11px;font-size:13px}
  .mb-brand{font-size:15.5px}
  .mb-tab{padding:6px 10px;font-size:13px}
}
`;

function layout({ lang, title, desc, path, body, script = '', jsonLd = '' }) {
  const isZh = lang === 'zh';
  const altLang = isZh ? 'en' : 'zh';
  const altPath = isZh ? (path.replace(/^\/zh/, '') || '/') : (path === '/' ? '/zh' : `/zh${path}`);
  const base = isZh ? '/zh' : '';
  return `<!doctype html>
<html lang="${isZh ? 'zh-CN' : 'en'}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(title)}</title>
<meta name="description" content="${escapeHtml(desc)}">
<link rel="canonical" href="${SITE.origin}${path}">
<link rel="alternate" hreflang="${lang}" href="${SITE.origin}${path}">
<link rel="alternate" hreflang="${altLang}" href="${SITE.origin}${altPath}">
<link rel="icon" type="image/png" href="/assets/favicon-64.png">
<link rel="apple-touch-icon" href="/assets/apple-touch-icon.png">
<style>${CSS}</style>
${jsonLd ? `<script type="application/ld+json">${jsonLd}</script>` : ''}
</head>
<body>
<header class="mb-nav">
  <div class="mb-nav-in">
    <a class="mb-brand" href="${base || '/'}"><img src="/assets/favicon-64.png" alt="MixBoxBench"><span>MixBoxBench</span></a>
    <nav class="mb-links">
      <a href="${base}/app">${isZh ? '工作台' : 'Workbench'}</a>
      <a href="${base}/guides">${isZh ? '指南' : 'Guides'}</a>
      <a href="${base}/pricing">${isZh ? '定价 ($19)' : 'Pricing ($19)'}</a>
    </nav>
    <div class="mb-nav-actions">
      <a class="mb-btn mb-btn-sm" href="${altPath}">${isZh ? 'EN' : '中文'}</a>
      <button class="mb-btn mb-btn-sm" id="top-login" type="button" data-auth-login>${isZh ? '登录' : 'Sign in'}</button>
      <a class="mb-btn mb-btn-sm mb-btn-sage" href="${base}/app">${isZh ? '打开工具' : 'Open App'}</a>
    </div>
  </div>
</header>
<main>${body}</main>
<footer class="mb-foot">
  <div class="mb-foot-in">
    <span>${isZh ? '仅作礼盒搭配规划与毛利估算参考，不构成财务审计、食品安全或定价政策意见。' : 'Assortment planning & margin estimate only — not accounting, food-safety, or pricing-policy advice.'}</span>
    <span><a href="${base}/privacy">${isZh ? '隐私政策' : 'Privacy'}</a> · <a href="${base}/terms">${isZh ? '服务条款' : 'Terms'}</a> · <a href="mailto:${SITE.email}">${SITE.email}</a></span>
  </div>
</footer>
<script type="module" src="/src/login.js"></script>
${script}
</body>
</html>`;
}

export function renderLanding(lang, guides) {
  const isZh = lang === 'zh';
  const base = isZh ? '/zh' : '';
  const presetBtns = BOX_PRESETS.map((p, i) =>
    `<button type="button" class="mb-chip${i === 0 ? ' is-active' : ''}" data-preset="${p.id}">${isZh ? p.labelZh : p.labelEn}</button>`,
  ).join('');
  const guideCards = guides.map((g) => `
    <a class="mb-guide-item" href="${base}/guides/${g.slug}">
      <h3>${escapeHtml(isZh ? g.titleZh : g.titleEn)}</h3>
      <p>${escapeHtml(isZh ? g.descZh : g.descEn)}</p>
    </a>`).join('');

  const body = `
<div class="mb-wrap">
  <section class="mb-hero-center">
    <span class="mb-eyebrow">${isZh ? '纯浏览器测算 · 拒绝按年续费 · $19 一次买断' : 'Browser RAM only · Zero renewals · $19 once'}</span>
    <h1>${isZh ? '上线自选混搭礼盒前，先压测最差毛利' : 'Stress-test build-your-own box margins before launch'}</h1>
    <p class="mb-lead">${isZh
      ? '专为咖啡烘焙、手工皂、精酿饮料与礼品盒品牌设计。实时模拟买家全挑高成本单品时的底线利润与快递限重，核查 5,000 行选品 CSV，导出不足 2 KB 的零脚本礼盒说明卡。'
      : 'Built for specialty coffee, soap, beverage, and DTC gift-box brands. Stress-test worst-case high-COGS buyer picks, verify parcel weight caps, audit 5,000 assortment SKUs, and export <2 KB HTML box cards.'}</p>
    <div class="mb-cta-row">
      <a class="mb-btn mb-btn-primary" href="${base}/app">${isZh ? '打开免费工作台 →' : 'Open Free Workbench →'}</a>
      <a class="mb-btn" href="${base}/pricing">${isZh ? '定价 ($19 买断)' : 'Pricing ($19 once)'}</a>
    </div>
    <div class="mb-presets">${presetBtns}</div>
  </section>

  <section class="mb-sheet" id="mb-hero-sim">
    <div class="mb-sheet-head">
      <span class="mb-sheet-title">${isZh ? '实时礼盒槽位托盘与最差毛利压力测试' : 'Interactive Slot-Tray & Worst-Case Margin Simulator'}</span>
      <span class="mb-pill mb-pill-ok" id="h-status">READY</span>
    </div>
    <div class="mb-tray" id="h-tray"></div>
    <div class="mb-sim-grid">
      <div id="h-items"></div>
      <div class="mb-kpi-grid">
        <div class="mb-kpi"><div class="mb-kpi-lbl">${isZh ? '平均假设毛利' : 'Avg Margin'}</div><div class="mb-kpi-val" id="h-avg-margin">0%</div></div>
        <div class="mb-kpi"><div class="mb-kpi-lbl">${isZh ? '最差组合毛利' : 'Worst-Case %'}</div><div class="mb-kpi-val mb-kpi-val-accent" id="h-worst-margin">0%</div></div>
        <div class="mb-kpi"><div class="mb-kpi-lbl">${isZh ? '最差净毛利' : 'Worst Profit'}</div><div class="mb-kpi-val" id="h-worst-profit">$0</div></div>
        <div class="mb-kpi"><div class="mb-kpi-lbl">${isZh ? '当前总重 / 限重' : 'Box Weight'}</div><div class="mb-kpi-val" id="h-weight">0 oz</div></div>
      </div>
    </div>
  </section>

  <section class="mb-sec">
    <h2>${isZh ? '把混搭礼盒的隐蔽亏本漏洞提前堵在上线前' : 'Catch silent margin leaks before shoppers fill your box'}</h2>
    <p class="mb-sec-sub">${isZh ? '平均成本看似盈利，一旦买家全部塞满高价款就会倒贴运费。全部计算都在浏览器本地完成。' : 'Average COGS looks healthy until a buyer fills every slot with your priciest reserve SKU. Runs strictly inside browser memory.'}</p>
    <div class="mb-cards-3">
      <div class="mb-card">
        <h3>${isZh ? 'MX01–MX10 十项礼盒核查' : 'MX01–MX10 Box Checks'}</h3>
        <p>${isZh ? '验证槽位范围、底线利润、高价款限选上限、最重组合快递超重风险与免责提示完整性。' : 'Validate slot counts, 20% worst-case margin floor, per-SKU caps on expensive items, weight limits, and notice tags.'}</p>
      </div>
      <div class="mb-card">
        <h3>${isZh ? '5,000 行选品 CSV 批量防错' : '5,000-Row CSV Auditor'}</h3>
        <p>${isZh ? '本地审查重复编号、负成本、未限选高价款、超重单品与公式风险，导出 UTF-8 BOM 安全表格。' : 'Spot duplicate SKUs, missing costs, uncapped premium items, overweight picks, and formula risks locally.'}</p>
      </div>
      <div class="mb-card">
        <h3>${isZh ? '不足 2 KB 零脚本礼盒说明卡' : '<2 KB Zero-JS Box Card'}</h3>
        <p>${isZh ? '生成轻量静态 HTML 规格卡直嵌商品页与批发报价邮件，不影响手机端首屏加载速度。' : 'Embed crisp static HTML assortment summaries on product pages and wholesale quotes with zero external JS.'}</p>
      </div>
    </div>
  </section>

  <section class="mb-sec">
    <div class="mb-savings-strip">
      <div>
        <strong>${isZh ? '10 家门店三年最高省 $2,651' : 'Save up to $2,651 over 3 years across 10 stores'}</strong>
        <p>${isZh ? '同类年付插件每年 $79–$89/店；MixBoxBench 专业版仅 $19 一次买断（使用 WELCOME25 实付 $14.25）。' : 'Recurring mix-and-match plugins cost $79–$89/yr per store. MixBoxBench Pro is $19 once ($14.25 w/ WELCOME25).'}</p>
      </div>
      <a class="mb-btn mb-btn-primary" href="${base}/pricing">${isZh ? '查看价格对比' : 'Compare 3-Year Cost'}</a>
    </div>
  </section>

  <section class="mb-sec">
    <h2>${isZh ? '自选混搭礼盒运营与成本指南' : 'Mix-and-Match Box Planning Guides'}</h2>
    <p class="mb-sec-sub">${isZh ? '涵盖最差组合压测、限选策略、限重计算与插件费用比较。' : 'Actionable references covering worst-case COGS stress tests, per-SKU caps, parcel weight sizing, and plugin costs.'}</p>
    <div class="mb-guides-list">${guideCards}</div>
  </section>
</div>`;

  return layout({
    lang,
    title: isZh ? 'MixBoxBench — 自选混搭礼盒毛利压力测试与 5,000 行选品审核工具' : 'MixBoxBench — Build-Your-Own Box Margin Stress-Test & CSV Auditor',
    desc: isZh
      ? '在浏览器本地模拟自选礼盒最差高成本组合毛利、快递限重、5,000 行 CSV 审核与低于 2 KB 零脚本礼盒说明卡，$19 一次买断。'
      : 'Stress-test worst-case mix-and-match box margins, per-SKU caps, weight limits, and 5,000-row assortment CSVs locally. $19 once.',
    path: base || '/',
    body,
    script: '<script type="module" src="/src/landing.js"></script>',
  });
}

export function renderApp(lang) {
  const isZh = lang === 'zh';
  const base = isZh ? '/zh' : '';
  const presetBtns = BOX_PRESETS.map((p, i) =>
    `<button type="button" class="mb-chip${i === 0 ? ' is-active' : ''}" data-st-preset="${p.id}">${isZh ? p.labelZh : p.labelEn}</button>`,
  ).join('');

  const body = `
<div class="mb-wrap" id="mb-studio">
  <div class="mb-studio-head">
    <h1>${isZh ? '自选混搭礼盒压测与审核工作台' : 'Mix-and-Match Box Stress-Test Workbench'}</h1>
    <div class="mb-nav-actions">
      <span class="mb-pill mb-pill-warn" id="st-tier-chip">${isZh ? '免费预览 · 20 行上限' : 'Free · 20-row cap'}</span>
      <button class="mb-btn mb-btn-sm" type="button" data-auth-login>${isZh ? '登录' : 'Sign in'}</button>
    </div>
  </div>
  <div class="mb-tabs">
    <button type="button" class="mb-tab is-active" data-tab="tray">${isZh ? '1. 槽位与压测' : '1. Tray & Stress Test'}</button>
    <button type="button" class="mb-tab" data-tab="qa">${isZh ? '2. MX01–MX10 与成本' : '2. MX01–MX10 & Cost'}</button>
    <button type="button" class="mb-tab" data-tab="csv">${isZh ? '3. CSV 批量审核' : '3. CSV Audit'}</button>
    <button type="button" class="mb-tab" data-tab="card">${isZh ? '4. 礼盒卡与分享' : '4. Card HTML & Share'}</button>
  </div>

  <div data-panel="tray">
    <div class="mb-presets mb-presets-left" style="margin-bottom:14px">${presetBtns}</div>
    <div class="mb-panel-grid">
      <div class="mb-sheet">
        <div class="mb-sheet-head"><span class="mb-sheet-title">${isZh ? '礼盒定价与容器上限' : 'Box Price & Container Limits'}</span></div>
        <div class="mb-form-grid">
          <div class="mb-field"><label for="in-price">${isZh ? '整盒售价 ($)' : 'Box Price ($)'}</label><input id="in-price" type="number" step="0.5" value="78"></div>
          <div class="mb-field"><label for="in-ship">${isZh ? '包材加运费 ($)' : 'Pack & Ship ($)'}</label><input id="in-ship" type="number" step="0.5" value="11"></div>
          <div class="mb-field"><label for="in-slots">${isZh ? '槽位件数' : 'Slot Count'}</label><input id="in-slots" type="number" min="2" value="6"></div>
          <div class="mb-field"><label for="in-weight">${isZh ? '限重 (oz)' : 'Max Weight (oz)'}</label><input id="in-weight" type="number" step="1" value="76"></div>
        </div>
        <label style="display:flex;align-items:center;gap:8px;font-size:13.5px;margin:6px 0 0;cursor:pointer">
          <input id="in-disclaimer" type="checkbox" checked>
          <span>${isZh ? '导出礼盒卡附加规划估算提示' : 'Attach planning estimate disclaimer'}</span>
        </label>
        <div class="mb-table-wrap" style="margin-top:16px">
          <table class="mb-tbl">
            <thead><tr><th>${isZh ? '单品' : 'Item'}</th><th class="mb-num">${isZh ? '成本 $' : 'COGS $'}</th><th class="mb-num">${isZh ? '重量 oz' : 'Wt oz'}</th><th class="mb-num">${isZh ? '限选' : 'Cap'}</th></tr></thead>
            <tbody id="st-items-tbody"></tbody>
          </table>
        </div>
      </div>
      <div class="mb-sheet">
        <div class="mb-sheet-head">
          <span class="mb-sheet-title">${isZh ? '槽位视图与最差组合结论' : 'Slot Tray & Worst-Case Verdict'}</span>
          <span class="mb-pill mb-pill-ok" id="st-verdict">STRESS SAFE</span>
        </div>
        <div class="mb-tray" id="st-tray"></div>
        <div class="mb-kpi-4">
          <div class="mb-kpi"><div class="mb-kpi-lbl">${isZh ? '平均毛利' : 'Avg %'}</div><div class="mb-kpi-val" id="st-avg-m">0%</div></div>
          <div class="mb-kpi"><div class="mb-kpi-lbl">${isZh ? '最差毛利' : 'Worst %'}</div><div class="mb-kpi-val mb-kpi-val-accent" id="st-worst-m">0%</div></div>
          <div class="mb-kpi"><div class="mb-kpi-lbl">${isZh ? '最差利润' : 'Worst $'}</div><div class="mb-kpi-val" id="st-worst-p">$0</div></div>
          <div class="mb-kpi"><div class="mb-kpi-lbl">${isZh ? '保 25% 建议价' : 'Min 25% Price'}</div><div class="mb-kpi-val" id="st-min-p">$0</div></div>
        </div>
        <div class="mb-kpi" style="margin-bottom:10px">
          <div class="mb-kpi-lbl">${isZh ? '最差高成本买家组合' : 'Worst-Case High-COGS Pick'}</div>
          <div id="st-picks" style="margin-top:4px;font-size:13.5px;font-weight:600;color:var(--ink)"></div>
        </div>
        <div class="mb-kpi">
          <div class="mb-kpi-lbl">${isZh ? '最重组合重量 / 限重' : 'Heaviest Pick vs Cap'}</div>
          <div class="mb-kpi-val" id="st-worst-wt" style="font-size:17px">0 oz</div>
        </div>
      </div>
    </div>
  </div>

  <div data-panel="qa" hidden>
    <div class="mb-sheet" style="margin-bottom:18px">
      <div class="mb-sheet-head">
        <span class="mb-sheet-title">${isZh ? 'MX01–MX10 混搭礼盒十项核查' : 'MX01–MX10 Mix-and-Match Checks'}</span>
        <span class="mb-pill mb-pill-ok" id="st-qa-score">0/10</span>
      </div>
      <div id="st-qa-list"></div>
    </div>
    <div class="mb-sheet">
      <div class="mb-sheet-head"><span class="mb-sheet-title">${isZh ? '4×4 多门店三年插件费用对比矩阵' : '4×4 Three-Year Plugin Cost Matrix'}</span></div>
      <div class="mb-table-wrap">
        <table class="mb-tbl">
          <thead><tr><th>${isZh ? '方案' : 'Product'}</th><th>${isZh ? '标价' : 'Rate'}</th><th class="mb-num">1 Store</th><th class="mb-num">3 Stores</th><th class="mb-num">5 Stores</th><th class="mb-num">10 Stores</th></tr></thead>
          <tbody id="st-cost-tbody"></tbody>
        </table>
      </div>
    </div>
  </div>

  <div data-panel="csv" hidden>
    <div class="mb-sheet">
      <div class="mb-sheet-head">
        <span class="mb-sheet-title">${isZh ? '选品单品 CSV 审核（最高 5,000 行）' : 'Eligible-Item CSV Audit (up to 5,000 rows)'}</span>
        <button class="mb-btn mb-btn-sm mb-btn-primary" id="btn-export-safe" type="button">${isZh ? '导出安全 CSV' : 'Export Safe CSV'}</button>
      </div>
      <div class="mb-nav-actions" style="margin-bottom:10px">
        <label class="mb-btn mb-btn-sm" style="cursor:pointer">${isZh ? '上传本地 CSV' : 'Upload Local CSV'}<input id="csv-file" type="file" accept=".csv,text/csv" hidden></label>
        <button class="mb-btn mb-btn-sm" id="btn-load-clean" type="button">${isZh ? '加载干净示例' : 'Load Clean Sample'}</button>
        <button class="mb-btn mb-btn-sm" id="btn-load-issue" type="button">${isZh ? '加载问题示例' : 'Load Issue Demo'}</button>
      </div>
      <textarea class="mb-textarea" id="csv-input" aria-label="Assortment CSV input"></textarea>
      <div class="mb-kpi-4" style="margin-top:14px">
        <div class="mb-kpi"><div class="mb-kpi-lbl">${isZh ? '已审行数' : 'Rows'}</div><div class="mb-kpi-val" id="csv-total">0</div></div>
        <div class="mb-kpi"><div class="mb-kpi-lbl">${isZh ? '异常行数' : 'Issues'}</div><div class="mb-kpi-val" id="csv-issues">0</div></div>
        <div class="mb-kpi"><div class="mb-kpi-lbl">${isZh ? '公式风险' : 'Formula'}</div><div class="mb-kpi-val" id="csv-formula">0</div></div>
        <div class="mb-kpi"><div class="mb-kpi-lbl">${isZh ? '干净占比' : 'Clean %'}</div><div class="mb-kpi-val" id="csv-clean">100%</div></div>
      </div>
      <div class="mb-table-wrap">
        <table class="mb-tbl">
          <thead><tr><th class="mb-num">#</th><th>SKU</th><th>${isZh ? '名称' : 'Item'}</th><th class="mb-num">${isZh ? '成本 $' : 'COGS'}</th><th class="mb-num">${isZh ? '限选' : 'Cap'}</th><th>${isZh ? '标签' : 'Flags'}</th></tr></thead>
          <tbody id="csv-tbody"></tbody>
        </table>
      </div>
    </div>
  </div>

  <div data-panel="card" hidden>
    <div class="mb-sheet mb-sheet-flush">
      <div class="mb-sheet-head">
        <span class="mb-sheet-title">${isZh ? '零脚本 HTML 礼盒规格说明卡' : 'Zero-JS Assortment Box Card HTML'}</span>
        <span class="mb-pill mb-pill-warn" id="card-bytes">0 B</span>
      </div>
      <div class="mb-pay-strip">
        <span>${isZh ? '预览已开放。$19 一次买断（使用 WELCOME25 实付 $14.25）解锁复制 HTML、5,000 行导出与 90 天简报。' : 'Preview unlocked. Pay $19 once ($14.25 w/ WELCOME25) for HTML copy, 5,000-row exports & 90-day shares.'}</span>
        <button class="mb-btn mb-btn-sm mb-btn-primary" type="button" data-checkout-pro>${isZh ? '购买专业版 ($19)' : 'Buy Pro ($19)'}</button>
      </div>
      <div class="mb-field" style="max-width:420px"><label for="in-card-title">${isZh ? '礼盒卡标题' : 'Card Title'}</label><input id="in-card-title" type="text" value="Build Your 6-Bag Coffee Box"></div>
      <div class="mb-preview-tint" id="card-preview"></div>
      <textarea class="mb-textarea" id="card-code" readonly aria-label="Zero-JS HTML snippet"></textarea>
      <div class="mb-nav-actions" style="margin-top:12px">
        <button class="mb-btn mb-btn-sage" id="btn-copy-card" type="button">${isZh ? '复制礼盒卡 HTML' : 'Copy Card HTML'}</button>
        <button class="mb-btn" id="btn-dl-json" type="button">${isZh ? '下载 JSON 规格' : 'Download JSON'}</button>
        <button class="mb-btn" id="btn-create-share" type="button">${isZh ? '生成 90 天简报链接' : 'Create 90-Day Share'}</button>
      </div>
      <p id="share-result" hidden style="margin:12px 0 0;font-family:var(--mono);font-size:13px;word-break:break-all"></p>
    </div>
  </div>
</div>`;

  return layout({
    lang,
    title: isZh ? 'MixBoxBench 工作台 — 礼盒毛利压测与 5,000 行选品审核' : 'MixBoxBench Workbench — Box Stress-Test & 5,000-Row CSV Audit',
    desc: isZh ? '纯浏览器四页签混搭礼盒工作台，支持最差组合毛利压测、MX01–MX10 检查、5,000 行审核与零脚本礼盒卡。' : 'Browser-local four-tab mix-and-match box workbench with MX01–MX10 checks, CSV auditing, and <2 KB HTML cards.',
    path: `${base}/app`,
    body,
    script: '<script type="module" src="/src/studio.js"></script>',
  });
}

export function renderPricing(lang) {
  const isZh = lang === 'zh';
  const base = isZh ? '/zh' : '';
  const rows = buildCostMatrix().map((row, idx) =>
    `<tr class="${idx === 3 ? 'mb-cost-best' : ''}"><td><strong>${escapeHtml(row.name)}</strong></td><td>${escapeHtml(row.priceLabel)}</td>${row.totals.map((v) => `<td class="mb-num">$${v.toLocaleString('en-US')}</td>`).join('')}</tr>`,
  ).join('');
  const body = `
<div class="mb-wrap">
  <div style="text-align:center;padding:34px 0 10px">
    <span class="mb-eyebrow">${isZh ? '拒绝按店按年续费 · 14 天无理由退款' : 'Zero annual renewals · 14-day refund'}</span>
    <h1 style="margin:0 0 10px;font-size:34px;letter-spacing:-.02em">${isZh ? '一次买断 $19，永久护航混搭礼盒利润' : 'One-time $19 license for every assortment box'}</h1>
    <p class="mb-lead">${isZh ? '结账使用优惠码 WELCOME25 立减 25%，实付 $14.25。' : 'Apply promo code WELCOME25 at checkout to pay $14.25 once.'}</p>
  </div>
  <div class="mb-price-grid">
    <div class="mb-card">
      <h3>${isZh ? '免费预览版' : 'Free Preview'}</h3>
      <div class="mb-price-num">$0</div>
      <ul>
        <li>${isZh ? '三套咖啡、手工皂与苏打预设互动模拟' : 'All 3 coffee, soap & craft soda box presets'}</li>
        <li>${isZh ? 'MX01–MX10 十项礼盒规范检查' : 'MX01–MX10 live stress-test checks'}</li>
        <li>${isZh ? '前 20 行本地 CSV 审核与规格卡预览' : '20-row local CSV audit & card preview'}</li>
      </ul>
      <a class="mb-btn" href="${base}/app">${isZh ? '立即免费体验' : 'Launch Free Workbench'}</a>
    </div>
    <div class="mb-card" style="border-color:var(--accent)">
      <h3>MixBoxBench Pro</h3>
      <div class="mb-price-num">$19 <span style="font-size:15px;font-weight:600;color:var(--ink-3)">${isZh ? '一次买断' : 'once'}</span></div>
      <ul>
        <li>${isZh ? '最多 5,000 行选品 CSV 批量防错审核' : 'Up to 5,000-row assortment CSV auditing'}</li>
        <li>${isZh ? '导出防公式安全 UTF-8 BOM 表格' : 'Formula-safe UTF-8 BOM CSV export'}</li>
        <li>${isZh ? '复制零脚本 HTML 礼盒卡、JSON 与 90 天简报' : 'Copy <2 KB HTML card, JSON & 90-day shares'}</li>
      </ul>
      <div class="mb-nav-actions">
        <button class="mb-btn mb-btn-primary" id="btn-upgrade-pro" type="button" data-checkout-pro>${isZh ? '立即买断 ($19)' : 'Buy Pro ($19 once)'}</button>
        <button class="mb-btn" type="button" data-auth-login>${isZh ? 'Google 登录' : 'Google sign-in'}</button>
      </div>
    </div>
  </div>
  <div class="mb-sheet" style="max-width:860px;margin:10px auto 30px">
    <div class="mb-sheet-head"><span class="mb-sheet-title">${isZh ? '与主流年付插件三年费用对比' : '3-Year Cost vs Annual WooCommerce Plugins'}</span></div>
    <div class="mb-table-wrap">
      <table class="mb-tbl">
        <thead><tr><th>${isZh ? '产品' : 'Product'}</th><th>${isZh ? '计费' : 'Rate'}</th><th class="mb-num">1 Store</th><th class="mb-num">3 Stores</th><th class="mb-num">5 Stores</th><th class="mb-num">10 Stores</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
  </div>
</div>`;
  return layout({
    lang,
    title: isZh ? 'MixBoxBench 定价 — $19 一次买断（WELCOME25 实付 $14.25）' : 'MixBoxBench Pricing — $19 One-Time ($14.25 w/ WELCOME25)',
    desc: isZh ? '一次买断 $19 解锁 5,000 行选品 CSV 审核、安全导出与零脚本 HTML 礼盒说明卡。' : 'One-time $19 unlock for 5,000-row mix-and-match CSV auditing, safe exports, and <2 KB HTML box cards.',
    path: `${base}/pricing`,
    body,
  });
}

export function renderGuidesIndex(lang, guides) {
  const isZh = lang === 'zh';
  const base = isZh ? '/zh' : '';
  const items = guides.map((g) => `
    <a class="mb-guide-item" href="${base}/guides/${g.slug}">
      <h3>${escapeHtml(isZh ? g.titleZh : g.titleEn)}</h3>
      <p>${escapeHtml(isZh ? g.descZh : g.descEn)}</p>
    </a>`).join('');
  return layout({
    lang,
    title: isZh ? 'MixBoxBench 指南 — 自选混搭礼盒定价与风控手册' : 'MixBoxBench Guides — Assortment Margin & Weight Controls',
    desc: isZh ? '5 篇双语深度指南，涵盖最差毛利压测、单品限选上限、快递限重与插件成本对比。' : 'Five in-depth bilingual guides covering worst-case margin tests, per-SKU caps, parcel weight sizing, and plugin costs.',
    path: `${base}/guides`,
    body: `<div class="mb-wrap"><section class="mb-sec"><h1 style="margin:0 0 8px">${isZh ? '混搭礼盒运营与风控指南' : 'Mix-and-Match Box Engineering Guides'}</h1><p class="mb-sec-sub">${isZh ? '每篇均含实测对比表格、引用来源与双语常见问答。' : 'Every guide ships with structured tables, citations, and bilingual FAQ answers.'}</p><div class="mb-guides-list">${items}</div></section></div>`,
  });
}

export function renderGuide(lang, guide) {
  const isZh = lang === 'zh';
  const base = isZh ? '/zh' : '';
  const title = isZh ? guide.titleZh : guide.titleEn;
  const desc = isZh ? guide.descZh : guide.descEn;
  const htmlBody = isZh ? guide.htmlZh : guide.htmlEn;
  const faqs = isZh ? guide.faqsZh : guide.faqsEn;
  const faqHtml = faqs.map(([q, a]) => `<details><summary>${escapeHtml(q)}</summary><p>${escapeHtml(a)}</p></details>`).join('');
  const jsonLd = JSON.stringify([
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: title,
      description: desc,
      author: { '@type': 'Organization', name: 'MixBoxBench' },
      publisher: { '@type': 'Organization', name: 'MixBoxBench' },
      mainEntityOfPage: `${SITE.origin}${base}/guides/${guide.slug}`,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    },
  ]);
  return layout({
    lang,
    title: `${title} — MixBoxBench`,
    desc,
    path: `${base}/guides/${guide.slug}`,
    jsonLd,
    body: `<article class="mb-article"><h1>${escapeHtml(title)}</h1><p>${escapeHtml(desc)}</p>${htmlBody}<h2>${isZh ? '常见问题' : 'Frequently Asked Questions'}</h2>${faqHtml}<p style="margin-top:26px"><a class="mb-btn mb-btn-primary" href="${base}/app">${isZh ? '在 MixBoxBench 中实测 →' : 'Try this in MixBoxBench →'}</a></p></article>`,
  });
}

export function renderLegal(lang, kind) {
  const isZh = lang === 'zh';
  const base = isZh ? '/zh' : '';
  const isPriv = kind === 'privacy';
  const title = isPriv ? (isZh ? '隐私政策' : 'Privacy Policy') : (isZh ? '服务条款' : 'Terms of Service');
  const body = isPriv
    ? `<div class="mb-article"><h1>${title}</h1><p>${isZh
      ? '全部混搭礼盒毛利压测、重量计算与 5,000 行 CSV 审核均在您的浏览器本地内存中完成，单品成本表格不会上传服务器。仅在您主动创建 90 天只读简报链接时，我们才会存储账号哈希值与经过脱敏的礼盒摘要，并支持随时撤回。'
      : 'All margin stress tests, weight calculations, and 5,000-row CSV audits execute strictly inside your browser memory. We store an account hash and redacted box summary only when you explicitly create a 90-day revocable share link.'}</p></div>`
    : `<div class="mb-article"><h1>${title}</h1><p>${isZh
      ? 'MixBoxBench 仅作礼盒搭配规划、毛利估算与表格格式检查参考，不构成财务审计、食品安全、承运资费承诺或定价法律意见。专业版为 $19 一次买断，支持 14 天退款。'
      : 'MixBoxBench provides assortment planning, margin estimates, and CSV format checks for reference only. It is not accounting, food-safety, carrier-rate guarantee, or legal advice. Pro is $19 one-time with a 14-day refund window.'}</p></div>`;
  return layout({ lang, title: `${title} — MixBoxBench`, desc: title, path: `${base}/${kind}`, body });
}

export function renderShareView(lang) {
  const isZh = lang === 'zh';
  const base = isZh ? '/zh' : '';
  const script = `<script type="module">
const out = document.getElementById('share-view');
const t = new URLSearchParams(location.search).get('t') || '';
if (!t) { out.textContent = '${isZh ? '缺少简报令牌。' : 'Missing share token.'}'; }
else {
  fetch('/api/shares/view?t=' + encodeURIComponent(t)).then(r => r.json()).then(d => {
    if (!d.ok) { out.textContent = '${isZh ? '简报链接无效或已撤回。' : 'Share link is invalid, expired, or revoked.'}'; return; }
    const p = d.payload || {};
    out.innerHTML = '<h2>' + d.title + '</h2><p>${isZh ? '平均毛利' : 'Avg Margin'}: <strong>' + (p.avgMarginPct ?? 0) + '%</strong> · ${isZh ? '最差组合毛利' : 'Worst-Case Margin'}: <strong>' + (p.worstMarginPct ?? 0) + '%</strong></p>';
  }).catch(() => { out.textContent = '${isZh ? '加载失败。' : 'Failed to load brief.'}'; });
}
</script>`;
  return layout({
    lang,
    title: isZh ? 'MixBoxBench 90 天只读礼盒简报' : 'MixBoxBench 90-Day Box Brief',
    desc: isZh ? '只读脱敏礼盒压力测试简报。' : 'Read-only redacted mix-and-match box stress-test brief.',
    path: `${base}/share`,
    body: `<div class="mb-wrap"><section class="mb-sec"><div class="mb-sheet" id="share-view">${isZh ? '正在读取简报…' : 'Loading box brief…'}</div></section></div>`,
    script,
  });
}
