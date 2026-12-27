# MixBoxBench

MixBoxBench 是面向精品咖啡、手工皂、精酿饮品与独立站礼盒品牌的纯浏览器自选混搭礼盒最差毛利压力测试、单品限选上限、快递限重核查与低于 2 KB 零脚本 HTML 规格卡生成工具。

全部槽位模拟、最差组合计算、MX01–MX10 检查与最多 5,000 行选品 CSV 审核均在浏览器本地内存中运行，不上传供应商成本底表，也不拖慢店铺商品页加载速度。

## 核心功能

- **可视化槽位托盘与最差毛利压测**：内置精品咖啡 6 袋、手工皂 8 块与精酿苏打 12 罐三套预设，实时对比平均毛利与“买家全挑高成本单品”底线利润。
- **MX01–MX10 十项礼盒规范核验**：检查槽位合法性、底线 20% 毛利、高价款限选上限、最重组合快递限重、静态卡体积低于 2 KB 及无公式风险。
- **最多 5,000 行选品 CSV 批量审核**：标记 `DUPLICATE_SKU`、`HIGH_COGS_UNCAPPED`、`NEGATIVE_OR_ZERO_COGS`、`WEIGHT_EXCEEDS_CAP`、`CAP_EXCEEDS_BOX`、`MISSING_FIELD` 与 `FORMULA_RISK`，导出带 UTF-8 BOM 的单引号防公式安全文件。
- **低于 2 KB 零脚本 HTML 礼盒卡**：使用 `.mbc` 精简局部样式直嵌商品页与批发报价邮件，支持 JSON 规格下载及 90 天可撤回脱敏简报链接。

## 定价与边界声明

- 免费预览：三套礼盒预设模拟、十项核查、前 20 行本地 CSV 审核与礼盒卡预览。
- 专业版（MixBoxBench Pro）：**$19 一次买断**（叠加 `WELCOME25` 实付 **$14.25**），通过 Dodo Payments 结算，支持 14 天退款。
- 边界声明：仅作礼盒搭配规划与毛利估算参考，不构成财务审计、食品安全或定价政策意见。

## 本地测试与构建

```bash
node --test tests/calculations.test.mjs
node scripts/build.mjs
```
