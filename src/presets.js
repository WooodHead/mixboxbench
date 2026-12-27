/**
 * MixBoxBench 三套真实自选礼盒预设（咖啡豆 6 袋、手工皂 8 块、精酿苏打 12 罐）与示例表格。
 */
export const BOX_PRESETS = [
  {
    id: 'coffee-6',
    labelEn: 'Coffee Roaster 6-Pack',
    labelZh: '精品咖啡 6 袋礼盒',
    config: {
      title: 'Build Your 6-Bag Coffee Box',
      minSlots: 6,
      maxSlots: 6,
      boxPrice: 78,
      packShipCost: 11,
      maxWeightOz: 76,
    },
    items: [
      { sku: 'COF-ETH-YIR', name: 'Ethiopia Yirgacheffe', unitCogs: 8.4, weightOz: 12, perBoxCap: 2, qty: 1 },
      { sku: 'COF-COL-HUI', name: 'Colombia Huila', unitCogs: 6.2, weightOz: 12, perBoxCap: 4, qty: 2 },
      { sku: 'COF-GUA-ANT', name: 'Guatemala Antigua', unitCogs: 6.5, weightOz: 12, perBoxCap: 4, qty: 1 },
      { sku: 'COF-BRA-SAN', name: 'Brazil Santos Roast', unitCogs: 5.1, weightOz: 12, perBoxCap: 6, qty: 1 },
      { sku: 'COF-PAN-GES', name: 'Panama Gesha Reserve', unitCogs: 11.8, weightOz: 12, perBoxCap: 1, qty: 1 },
    ],
  },
  {
    id: 'soap-8',
    labelEn: 'Artisan Soap 8-Bar Box',
    labelZh: '手工皂 8 块礼盒',
    config: {
      title: 'Custom 8-Bar Botanical Soap Box',
      minSlots: 8,
      maxSlots: 8,
      boxPrice: 54,
      packShipCost: 8.5,
      maxWeightOz: 44,
    },
    items: [
      { sku: 'SOP-LAV-OAT', name: 'Lavender Oat Bar', unitCogs: 2.1, weightOz: 4.5, perBoxCap: 8, qty: 2 },
      { sku: 'SOP-CED-CHR', name: 'Cedar Charcoal Bar', unitCogs: 2.8, weightOz: 5.0, perBoxCap: 4, qty: 2 },
      { sku: 'SOP-EUC-MNT', name: 'Eucalyptus Mint Bar', unitCogs: 2.4, weightOz: 4.5, perBoxCap: 6, qty: 2 },
      { sku: 'SOP-RSW-CLY', name: 'Rosewood Clay Reserve', unitCogs: 4.2, weightOz: 5.5, perBoxCap: 2, qty: 1 },
      { sku: 'SOP-CIT-SHB', name: 'Citrus Shea Bar', unitCogs: 2.2, weightOz: 4.5, perBoxCap: 8, qty: 1 },
    ],
  },
  {
    id: 'soda-12',
    labelEn: 'Craft Soda 12-Can Pack',
    labelZh: '精酿苏打 12 罐混装',
    config: {
      title: 'Build Your 12-Can Craft Case',
      minSlots: 12,
      maxSlots: 12,
      boxPrice: 42,
      packShipCost: 11.5,
      maxWeightOz: 162,
    },
    items: [
      { sku: 'SDA-YUZ-GNG', name: 'Yuzu Ginger Fizz', unitCogs: 1.45, weightOz: 13.0, perBoxCap: 6, qty: 3 },
      { sku: 'SDA-BLD-ORG', name: 'Blood Orange Tonic', unitCogs: 1.15, weightOz: 12.8, perBoxCap: 12, qty: 3 },
      { sku: 'SDA-HIB-LME', name: 'Hibiscus Lime Spritz', unitCogs: 1.25, weightOz: 12.8, perBoxCap: 8, qty: 3 },
      { sku: 'SDA-SAF-COL', name: 'Saffron Cola Reserve', unitCogs: 1.95, weightOz: 13.4, perBoxCap: 2, qty: 2 },
      { sku: 'SDA-GRN-TEA', name: 'Matcha Mint Soda', unitCogs: 1.35, weightOz: 12.8, perBoxCap: 8, qty: 1 },
    ],
  },
];

export const CLEAN_BOX_CSV = `sku,name,unit_cogs,weight_oz,per_box_cap,active
COF-ETH-YIR,Ethiopia Yirgacheffe,8.40,12,2,yes
COF-COL-HUI,Colombia Huila,6.20,12,4,yes
COF-GUA-ANT,Guatemala Antigua,6.50,12,4,yes
COF-BRA-SAN,Brazil Santos Roast,5.10,12,6,yes
COF-PAN-GES,Panama Gesha Reserve,11.80,12,1,yes`;

export const ISSUE_BOX_CSV = `sku,name,unit_cogs,weight_oz,per_box_cap,active
COF-ETH-YIR,Ethiopia Yirgacheffe,8.40,12,2,yes
COF-ETH-YIR,Ethiopia Duplicate,8.40,12,2,yes
COF-PAN-GES,Panama Gesha Reserve,11.80,12,0,yes
COF-BAD-NEG,Mystery Blend,-2.00,12,4,yes
COF-HEV-TIN,Collector Tin Roast,9.20,24,8,yes
,Blank SKU Item,5.50,12,4,yes
=CMD('risk'),Injected Label,6.00,12,2,yes`;
