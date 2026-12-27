export default {
  slug: 'bulk-5000-row-assortment-sku-csv-audit-and-zero-js-box-card-guide',
  titleEn: 'Bulk 5,000-Row Assortment SKU CSV Audit & Zero-JS Box Card Guide',
  titleZh: '5,000 行自选礼盒选品 CSV 审核与零脚本规格卡实操指南',
  descEn: 'Audit 5,000 mix-and-match SKUs locally for duplicates, uncapped reserves, negative COGS, overweight items, and formula risks—then export <2 KB HTML.',
  descZh: '在浏览器本地审查最多 5,000 行自选礼盒单品表格，排查重复、高价未限选、负成本与公式风险，导出不足 2 KB 静态规格卡。',
  htmlEn: `
<p>Seasonal assortment launches fail quietly inside spreadsheets long before shoppers click “Add to Box”. When a food, beauty, or beverage merchandiser merges vendor price sheets from four co-packers into one 3,000-row CSV, small errors hide effortlessly: duplicate SKU IDs, a reserve edition left with <code>per_box_cap = 0</code>, a discontinued flavor entered with <code>-2.00</code> credit COGS, an oversized holiday tin weighing 24 oz, or a distributor comment starting with <code>=CMD</code>.</p>
<p>With browser-local <a href="https://developer.mozilla.org/en-US/docs/Web/API/FileReader" target="_blank" rel="noopener">FileReader parsing</a> and strict <a href="https://datatracker.ietf.org/doc/html/rfc4180" target="_blank" rel="noopener">RFC 4180 CSV rules</a>, your team can scrub up to 5,000 eligible assortment items directly in RAM—zero cost-sheet uploads to external servers, complete <a href="https://owasp.org/www-community/attacks/CSV_Injection" target="_blank" rel="noopener">OWASP CSV Injection defense</a>, and a crisp sub-2 KB zero-JS HTML box card built for fast <a href="https://web.dev/articles/top-cwv" target="_blank" rel="noopener">Core Web Vitals</a>.</p>

<h2>Six-Column Assortment CSV Schema</h2>
<table>
<thead><tr><th>Column Name</th><th>Required</th><th>Accepted Format</th><th>Example Value</th><th>Audit Benefit</th></tr></thead>
<tbody>
<tr><td><code>sku</code></td><td>Yes</td><td>Unique uppercase ID</td><td><code>COF-PAN-GES</code></td><td>Catches duplicates cleanly</td></tr>
<tr><td><code>name</code></td><td>Yes</td><td>Customer-facing flavor/item name</td><td><code>Panama Gesha Reserve</code></td><td>Populates HTML card directly</td></tr>
<tr><td><code>unit_cogs</code></td><td>Yes</td><td>Positive decimal USD</td><td><code>11.80</code></td><td>Drives greedy worst-case test</td></tr>
<tr><td><code>weight_oz</code></td><td>Yes</td><td>Positive decimal oz</td><td><code>12.0</code></td><td>Prevents postage tier spikes</td></tr>
<tr><td><code>per_box_cap</code></td><td>Optional</td><td>Integer ≥ 0 (<code>0</code> = uncapped)</td><td><code>1</code></td><td>Guards reserve COGS &amp; stock</td></tr>
<tr><td><code>active</code></td><td>Optional</td><td><code>yes</code> / <code>no</code></td><td><code>yes</code></td><td>Tracks seasonal eligibility</td></tr>
</tbody>
</table>

<h2>Seven Automated CSV Flags Decoded</h2>
<table>
<thead><tr><th>Flag Code</th><th>Exact Trigger</th><th>Operational Risk</th><th>Immediate Fix</th></tr></thead>
<tbody>
<tr><td><code>FORMULA_RISK</code></td><td>Cell starts with <code>=</code>, <code>+</code>, <code>-</code>, <code>@</code></td><td>Unsafe spreadsheet execution</td><td>Export safe CSV (single-quoted)</td></tr>
<tr><td><code>MISSING_FIELD</code></td><td>Blank SKU, name, COGS, or weight</td><td>Broken math or blank labels</td><td>Fill verified supplier data</td></tr>
<tr><td><code>DUPLICATE_SKU</code></td><td>Repeated SKU (case-insensitive)</td><td>Conflicting costs or caps</td><td>Keep one authoritative row</td></tr>
<tr><td><code>NEGATIVE_OR_ZERO_COGS</code></td><td><code>unit_cogs ≤ 0</code></td><td>Hides true worst-case cost</td><td>Replace with landed unit COGS</td></tr>
<tr><td><code>CAP_EXCEEDS_BOX</code></td><td><code>per_box_cap &gt; max_slots</code></td><td>Typo or broken limit logic</td><td>Clamp cap ≤ box capacity</td></tr>
<tr><td><code>HIGH_COGS_UNCAPPED</code></td><td>Expensive item with cap 0 or ≥ max</td><td>Margin loss on all-reserve pick</td><td>Set cap 1–2 on premium SKUs</td></tr>
<tr><td><code>WEIGHT_EXCEEDS_CAP</code></td><td>Heavy SKU × slots blows cap × 1.4</td><td>Surprise carrier surcharges</td><td>Cap heavy item or move out</td></tr>
</tbody>
</table>

<h2>Anatomy of a Sub-2 KB Zero-JS Box Specification Card</h2>
<p>Shoppers appreciate seeing box size, flat price, weight limit, and per-SKU caps right inside the product description before clicking into a customizer step. By shipping a single scoped <code>&lt;style&gt;</code> block under <code>.mbc</code>, a 5-SKU summary card lands around 900–1,200 bytes—zero external scripts, zero theme CSS bleed, and instant first paint inside Shopify, WooCommerce, BigCommerce, or wholesale quote emails (adhering to <a href="https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html" target="_blank" rel="noopener">OWASP XSS escaping guidelines</a> and <a href="https://www.ftc.gov/business-guidance/resources/advertising-faqs-guide-small-business" target="_blank" rel="noopener">honest merchandising disclosures</a>).</p>
<table>
<thead><tr><th>Card Element</th><th>Approx. Bytes</th><th>Purpose</th><th>Safety Check</th></tr></thead>
<tbody>
<tr><td>Container + scoped <code>.mbc</code> CSS</td><td>~330 B</td><td>Borders, fonts &amp; numeric alignment</td><td>Zero global selectors</td></tr>
<tr><td>Box title &amp; capacity subtitle</td><td>~85 B</td><td>Shows slot count, price &amp; oz cap</td><td>HTML entity escaped</td></tr>
<tr><td>5–6 flavor limit rows</td><td>~420 B</td><td>Name, max cap, unit weight</td><td>No script/event tags</td></tr>
<tr><td>Planning notice line</td><td>~80 B</td><td>Marks card as reference summary</td><td>Checked by MX10</td></tr>
</tbody>
</table>

<h2>Worked Case Study: Holiday Sampler Launch Audit</h2>
<p>A specialty roaster and pantry brand prepared a 1,850-row holiday SKU list covering coffees, teas, honey jars, and chocolate bars for three WooCommerce box promotions. Uploading the CSV to MixBoxBench Tab 3 uncovered 19 duplicate SKUs across supplier tabs, 4 discontinued tins entered with $0 COGS, 27 premium items accidentally left uncapped, 11 heavy glass jars triggering weight warnings, and 1 cell containing a pasted <code>=SUM</code> formula. Fixing those items in fourteen minutes prevented both negative-margin boxes and broken Excel downloads across the fulfillment warehouse, saving far more than the $19 one-time license while keeping annual plugin bills comparison-tested against <a href="https://woocommerce.com/products/woocommerce-mix-and-match-products" target="_blank" rel="noopener">Mix and Match Products</a> and <a href="https://woocommerce.com/products/custom-mix-match-product-boxes" target="_blank" rel="noopener">Custom Mix &amp; Match Boxes</a>.</p>

<h2>Common Batch Import Mistakes in Assortment Spreadsheets</h2>
<p>Catalog teams preparing quarterly mix-and-match launches repeatedly hit five avoidable spreadsheet glitches before uploading clean data into live stores:</p>
<ul>
<li><strong>Currency symbols mixed inside numeric columns:</strong> Entries like <code>"$8.40 USD"</code> instead of pure numeric <code>8.40</code> fail CSV number parsing silently and distort worst-case stress-test sums.</li>
<li><strong>Hidden unit mismatch between grams and ounces:</strong> Combining a <code>340</code>-gram European coffee bag with <code>12</code>-ounce domestic bags triggers massive weight-cap distortion across the entire box.</li>
<li><strong>Trailing spaces inside SKU codes:</strong> <code>"COF-ETH-YIR "</code> and <code>"COF-ETH-YIR"</code> bypass naive duplicate checks inside Excel, causing split inventory records during fulfillment.</li>
<li><strong>Comma decimal formatting from European locales:</strong> Writing <code>"8,40"</code> inside unquoted CSV cells shifts every subsequent column right by one field and corrupts <code>per_box_cap</code> completely.</li>
<li><strong>Pasted raw notes carrying leading formula characters:</strong> Distributor remarks starting with <code>=</code>, <code>+</code>, <code>-</code>, or <code>@</code> create spreadsheet injection hazards when shared across accounting and purchasing teams.</li>
</ul>
<p>Catching all five classes locally inside browser memory takes under two minutes per batch and preserves vendor confidentiality completely—zero raw wholesale cost sheets ever touch third-party clouds.</p>
<h2>How to Prepare Clean Vendor Cost Exports Every Quarter</h2>
<p>Great CSV hygiene starts upstream when requesting spreadsheets from co-packers, roasters, or contract manufacturers. Send each vendor a concise one-line template specifying exact headers (<code>sku,name,unit_cogs,weight_oz,per_box_cap,active</code>), pure decimal numbers without currency signs, consistent ounce units across all sizes, and explicit integer caps on limited runs. Ask suppliers to note packaging weight changes separately whenever switching from glass jars to aluminum pouches or updating corrugated box thickness. Running every incoming file through Tab 3 before updating live store costs guarantees seasonal price shifts never sneak into fixed-price boxes undetected.</p>
<h2>Archiving 90-Day Revocable Approval Briefs</h2>
<p>Launching a holiday assortment usually involves at least three stakeholders: the merchandiser setting flavor options, the finance lead confirming worst-case margin floors, and the fulfillment lead checking parcel weight brackets. Instead of passing raw wholesale cost spreadsheets back and forth in email threads, click <strong>Create 90-Day Share</strong> in Tab 4 after passing all MX01–MX10 checks. Teammates receive a clean read-only summary displaying average margin, worst-case margin, and box limits—without exposing raw supplier files—and you can revoke the link instantly the moment the campaign closes.</p>
<h2>Why Clean Zero-JS Cards Outperform Screenshots</h2>
<p>Some shops paste PNG screenshots of spreadsheet tables directly onto product pages to explain mix-and-match rules. Screenshots blur badly on high-DPI phones, hide all text from search crawlers, and require opening design software whenever one flavor cap changes. A sub-2 KB scoped HTML card stays razor-sharp at every zoom level, loads instantaneously on weak cellular connections, and updates in five seconds directly inside MixBoxBench Tab 4.</p>
<h2>Five-Step Pre-Launch Release Gate</h2>
<table>
<thead><tr><th>Step</th><th>Requirement</th><th>Verified Where</th></tr></thead>
<tbody>
<tr><td>1</td><td>Clean row ratio reaches 100% (or reviewed)</td><td>Tab 3 KPI counter</td></tr>
<tr><td>2</td><td>MX01–MX10 shows 10/10 green checks</td><td>Tab 2 audit checklist</td></tr>
<tr><td>3</td><td>Zero-JS HTML card under 2,048 bytes</td><td>Tab 4 byte counter pill</td></tr>
<tr><td>4</td><td>Archive safe UTF-8 BOM CSV + JSON spec</td><td>Local dated release folder</td></tr>
<tr><td>5</td><td>Send 90-day revocable brief for sign-off</td><td>Tab 4 share generator</td></tr>
</tbody>
</table>
<p><strong>Operational boundary:</strong> All audits and HTML snippets exported by MixBoxBench serve as catalog planning estimates only, not formal accounting, food-safety, carrier-rate guarantee, or legal advice.</p>
`,
  htmlZh: `
<p>季节性混搭礼盒翻车，往往早在买家点击“加入礼盒”之前就已经埋在表格里了。当食品、美妆或饮料运营把四家代工厂发来的价格表合并成一份 3,000 行的选品 CSV 时，小错误非常容易混进去：重复商品编号、把限量款单盒上限误填为 0、停产商品成本写成负数、重型礼盒铁罐没有单独标注、或者供应商备注栏里夹带以 <code>=CMD</code> 开头的危险公式。</p>
<p>借助浏览器本地的 <a href="https://developer.mozilla.org/en-US/docs/Web/API/FileReader" target="_blank" rel="noopener">文件读取接口</a> 与严格的 <a href="https://datatracker.ietf.org/doc/html/rfc4180" target="_blank" rel="noopener">RFC 4180 标准</a>，团队无需把成本底表上传到任何外部服务器，就能在本地一次性审核最多 5,000 行可选单品，同时完成 <a href="https://owasp.org/www-community/attacks/CSV_Injection" target="_blank" rel="noopener">OWASP CSV 防公式转义</a> 并生成利于 <a href="https://web.dev/articles/top-cwv" target="_blank" rel="noopener">核心网页性能</a> 的不足 2 KB 零脚本礼盒说明卡。</p>

<h2>六列选品 CSV 标准格式表</h2>
<table>
<thead><tr><th>列名</th><th>是否必填</th><th>推荐格式</th><th>示例值</th><th>审核价值</th></tr></thead>
<tbody>
<tr><td><code>sku</code></td><td>必填</td><td>唯一大写编号</td><td><code>COF-PAN-GES</code></td><td>精准查出重复项</td></tr>
<tr><td><code>name</code></td><td>必填</td><td>面向买家的口味或商品名</td><td><code>Panama Gesha Reserve</code></td><td>直接用于生成静态说明卡</td></tr>
<tr><td><code>unit_cogs</code></td><td>必填</td><td>大于 0 的单位成本</td><td><code>11.80</code></td><td>驱动最差组合压测</td></tr>
<tr><td><code>weight_oz</code></td><td>必填</td><td>大于 0 的单件盎司重</td><td><code>12.0</code></td><td>提前拦截快递超重跳档</td></tr>
<tr><td><code>per_box_cap</code></td><td>选填</td><td>整数（0 代表不限）</td><td><code>1</code></td><td>保护稀缺库存与毛利底线</td></tr>
<tr><td><code>active</code></td><td>选填</td><td><code>yes</code> / <code>no</code></td><td><code>yes</code></td><td>标记季节性可售状态</td></tr>
</tbody>
</table>

<h2>七大自动问题标签说明</h2>
<table>
<thead><tr><th>标签代码</th><th>触发条件</th><th>业务风险</th><th>修复动作</th></tr></thead>
<tbody>
<tr><td><code>FORMULA_RISK</code></td><td>单元格以 <code>=</code>、<code>+</code>、<code>-</code>、<code>@</code> 开头</td><td>打开表格触发异常公式</td><td>导出单引号转义安全表</td></tr>
<tr><td><code>MISSING_FIELD</code></td><td>编号、名称、成本或重量为空</td><td>计算失真或卡片缺字</td><td>补齐供应商核实数据</td></tr>
<tr><td><code>DUPLICATE_SKU</code></td><td>编号重复（忽略大小写）</td><td>成本与限选规则冲突</td><td>仅保留唯一权威记录</td></tr>
<tr><td><code>NEGATIVE_OR_ZERO_COGS</code></td><td>成本小于或等于 0</td><td>掩盖真实亏本风险</td><td>填回含税到仓单位成本</td></tr>
<tr><td><code>CAP_EXCEEDS_BOX</code></td><td>单品上限大于礼盒容量</td><td>手误录入或规则失效</td><td>修正为不高于槽位上限</td></tr>
<tr><td><code>HIGH_COGS_UNCAPPED</code></td><td>高成本单品未设合理上限</td><td>全选高价款导致倒亏</td><td>收紧限选为每盒 1–2 件</td></tr>
<tr><td><code>WEIGHT_EXCEEDS_CAP</code></td><td>重货装满明显超出限重线</td><td>触发快递高额附加费</td><td>限选或移出平价礼盒</td></tr>
</tbody>
</table>

<h2>不足 2 KB 零脚本礼盒说明卡结构</h2>
<p>买家在动手搭配礼盒前，最希望一眼看清“共选几件、一口价多少、总限重多少、哪些限量款最多选几件”。采用 <code>.mbc</code> 局部样式前缀后，包含 5 至 6 款核心单品限选规则的说明卡总体积约 900 至 1,200 字节——没有外部脚本、不会污染店铺原有样式，可直接粘贴进商品页和批发邮件（符合 <a href="https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html" target="_blank" rel="noopener">OWASP 跨站脚本转义规范</a> 与 <a href="https://www.ftc.gov/business-guidance/resources/advertising-faqs-guide-small-business" target="_blank" rel="noopener">清晰促销规则披露指引</a>）。</p>
<table>
<thead><tr><th>卡片组成部分</th><th>约占字节</th><th>展示作用</th><th>安全核验</th></tr></thead>
<tbody>
<tr><td>容器与 <code>.mbc</code> 局部样式</td><td>约 330 B</td><td>边框、字体与靠右数字</td><td>无全局样式选择器</td></tr>
<tr><td>标题与容量副标题</td><td>约 85 B</td><td>件数、售价与限重一目了然</td><td>特殊字符实体转义</td></tr>
<tr><td>5–6 行限选与重量</td><td>约 420 B</td><td>名称、最多可选数、单重</td><td>无脚本与事件属性</td></tr>
<tr><td>规划参考提示行</td><td>约 80 B</td><td>标明仅作估算参考</td><td>由 MX10 检查项守卫</td></tr>
</tbody>
</table>

<h2>实战案例：年终礼品季 1,850 行选品表排雷</h2>
<p>一家综合咖啡与食品礼盒品牌为三个年终混搭活动准备了一张 1,850 行单品总表。上传工作台第三页签后，14 分钟内就查出 19 个重复编号、4 款填成 0 成本的停产铁罐、27 款忘记设限选的高价单品、11 款偏重玻璃罐以及 1 个误粘进来的 <code>=SUM</code> 公式单元格。提前清零这些隐患，既避开了亏损促销，也免去了多门店重复续费 <a href="https://woocommerce.com/products/woocommerce-mix-and-match-products" target="_blank" rel="noopener">Mix and Match Products</a> 与 <a href="https://woocommerce.com/products/custom-mix-match-product-boxes" target="_blank" rel="noopener">Custom Mix &amp; Match Boxes</a> 的年度开销。</p>

<h2>整理选品表时最常见的五类格式失误</h2>
<p>每季度筹备礼盒上新时，运营表格里最容易出现五种隐蔽失误：第一，成本列混写了货币符号或文字（如写成 <code>$8.40 USD</code> 而非纯数字），导致计算跳过该行；第二，克与盎司单位混用，让一盒 340 克的咖啡被误判成 340 盎司；第三，编号尾部带多余空格，逃过了普通查重；第四，欧洲供应商使用逗号作小数点导致后面整列错位；第五，备注栏夹带公式前缀字符带来表格安全风险。在浏览器本地先扫一遍，两分钟就能全部发现。</p>
<h2>每季度向供应商要表时的实用模板要求</h2>
<p>源头表越整齐，审核越省心。建议给合作代工厂或烘焙供应商发一份固定六列表头模板，并提前约定四点：金额只填纯数字不带币种符号、重量统一换算成盎司、限量批次明确标注每盒上限、包材材质或厚度变更单独附注说明。每次收到新表先放进第三页签跑一遍审核，即可第一时间拦住涨价或重量变化引发的亏损风险。</p>
<h2>用 90 天只读简报替代邮件来回传成本表</h2>
<p>推出节日混搭礼盒通常涉及选品、财务和仓库三方确认。过去大家习惯把整份包含底价的表格在群里传来传去，既容易版本混淆又存在泄密隐患。现在只需在第四页签点击生成 90 天只读脱敏简报链接，主管打开即可核验平均毛利、最差毛利与礼盒限重，活动结束后还能随时一键撤回失效。</p>
<h2>为什么静态 HTML 卡片优于截图说明</h2>
<p>部分店铺喜欢把规则表截成图片贴进商品页，但图片在手机高分屏上容易发虚、搜索引擎也读不到里面的文字，改一个限选数字还得重新做图。不到 2 KB 的零脚本 HTML 礼盒卡在任何屏幕上都清晰锐利，加载几乎零耗时，改动规则只需五秒重新复制粘贴即可生效。</p>
<h2>上线前五步放行清单</h2>
<table>
<thead><tr><th>步骤</th><th>放行要求</th><th>核验位置</th></tr></thead>
<tbody>
<tr><td>1</td><td>表格异常行清零或逐项复核完毕</td><td>第三页签统计卡</td></tr>
<tr><td>2</td><td>MX01–MX10 十项检查全部绿灯</td><td>第二页签清单</td></tr>
<tr><td>3</td><td>零脚本 HTML 卡体积小于 2,048 字节</td><td>第四页签字节徽章</td></tr>
<tr><td>4</td><td>本地留存安全 CSV 与 JSON 规格</td><td>按日期归档目录</td></tr>
<tr><td>5</td><td>生成 90 天只读简报供团队确认</td><td>第四页签分享按钮</td></tr>
</tbody>
</table>
<p><strong>使用边界说明：</strong>本工具审核结果与导出卡片仅作礼盒搭配规划参考，不构成财务审计、食品安全、承运资费承诺或法律意见。</p>
`,
  faqsEn: [
    ['What happens if my spreadsheet has more than 5,000 assortment rows?', 'MixBoxBench audits up to 5,000 rows per batch cleanly inside browser RAM; split larger catalogs by box line or category.'],
    ['Are formulas escaped in safe CSV exports automatically?', 'Yes. Cells starting with =, +, -, @, tab, or carriage return receive a protective leading single quote plus a UTF-8 BOM header.'],
    ['Can I paste directly from Google Sheets or Excel into Tab 3?', 'Yes, or save as UTF-8 CSV and select the local file using the Upload Local CSV button.'],
    ['Does the generated HTML box card expose internal unit COGS?', 'No. renderBoxCardHtml prints customer-facing titles, caps, and weights only—never your private wholesale unit_cogs.'],
    ['Is the HTML card safe to paste into WooCommerce and Shopify descriptions?', 'Yes. All selectors are scoped under .mbc, all text is HTML-escaped, and zero script tags are emitted.'],
    ['How long do shared summary links stay active?', 'Pro share links remain valid for 90 days and can be revoked anytime from your account.'],
  ],
  faqsZh: [
    ['选品表超过 5,000 行怎么办？', '单批支持最多 5,000 行流畅运行；更大的总表可按礼盒系列或品类拆分成多批分别审核。'],
    ['导出的安全 CSV 会自动处理公式风险字符吗？', '会。凡以 =、+、-、@ 等字符开头的单元格都会前置单引号保护，并附带 UTF-8 BOM 编码头。'],
    ['可以直接从电子表格复制粘贴到第三页签吗？', '可以，也支持直接点击上传本地 CSV 文件进行快速解析。'],
    ['生成的静态 HTML 礼盒卡会泄露内部采购成本吗？', '不会。卡片只输出面向买家的名称、限选件数与单件重量，绝不包含内部 unit_cogs 成本数据。'],
    ['直接粘贴进 Shopify 或 WooCommerce 商品描述安全吗？', '安全。样式全部限定在 .mbc 前缀内，全部字段经过转义且不含任何脚本标签。'],
    ['90 天只读简报链接可以提前撤回吗？', '可以。专业版生成的简报链接有效期为 90 天，支持随时通过账号接口撤回失效。'],
  ],
};
