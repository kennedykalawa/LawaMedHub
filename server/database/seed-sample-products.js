import { pool } from '../src/shared/config/db.js';

const SAMPLE_PRODUCTS = [
  {
    categorySlug: 'diagnostic-equipment',
    sku: 'MON-500',
    name: 'Multiparameter Patient Monitor (5-Param)',
    slug: 'multiparameter-patient-monitor-mon-500',
    description: '12.1-inch clinical monitor for ECG, SpO2, NIBP, Resp, and Temp.',
    certification: 'CE, ISO 13485',
    price: 85000,
    discountPrice: 78500,
    stockQty: 12,
    handlingType: 'FREIGHT',
    isFeatured: true,
  },
  {
    categorySlug: 'diagnostic-equipment',
    sku: 'POX-100',
    name: 'Fingertip Pulse Oximeter OLED',
    slug: 'fingertip-pulse-oximeter-pox-100',
    description: 'Accurate SpO2 and pulse rate monitor for clinics and triage.',
    certification: 'CE, FDA',
    price: 3500,
    discountPrice: 2950,
    stockQty: 80,
    handlingType: 'STANDARD',
    isFeatured: true,
  },
  {
    categorySlug: 'laboratory-reagents',
    sku: 'REA-210',
    name: 'Automated Hematology Reagent Pack',
    slug: 'automated-hematology-reagent-pack-rea-210',
    description: 'Cold-chain stabilized hematology analyzer reagent set.',
    certification: 'ISO 13485',
    price: 18500,
    discountPrice: null,
    stockQty: 25,
    handlingType: 'COLD_CHAIN',
    isFeatured: true,
  },
];

async function seedSamples() {
  for (const item of SAMPLE_PRODUCTS) {
    const cat = await pool.query(`SELECT id FROM categories WHERE slug = $1`, [item.categorySlug]);
    const categoryId = cat.rows[0]?.id || null;
    await pool.query(
      `INSERT INTO products (
        category_id, sku, name, slug, description, certification,
        price, discount_price, stock_qty, handling_type, is_featured
      ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11)
      ON CONFLICT (sku) DO NOTHING`,
      [
        categoryId,
        item.sku,
        item.name,
        item.slug,
        item.description,
        item.certification,
        item.price,
        item.discountPrice,
        item.stockQty,
        item.handlingType,
        item.isFeatured,
      ]
    );
  }
  console.log('Seeded sample medical products.');
  await pool.end();
}

seedSamples().catch((err) => {
  console.error('Failed to seed sample products:', err);
  process.exit(1);
});
