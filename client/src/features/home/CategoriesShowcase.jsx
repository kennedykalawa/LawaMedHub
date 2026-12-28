import { ArrowRight } from '../../shared/icons.jsx';

export function CategoriesShowcase({ categories = [], onSelectCategory }) {
  return (
    <section>
      <div className="section-header">
        <div>
          <h2 style={{ fontSize: '1.6rem' }}>Medical Supply Categories</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem' }}>
            Explore hospital-grade equipment and daily clinical consumables.
          </p>
        </div>
      </div>

      <div className="categories-grid">
        {categories.map((cat) => (
          <button
            key={cat.id || cat.slug}
            type="button"
            className="category-tile"
            onClick={() => onSelectCategory(cat.slug)}
          >
            <strong style={{ display: 'block', fontSize: '1.02rem', color: 'var(--brand-blue)' }}>
              {cat.name}
            </strong>
            <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', margin: '8px 0 12px' }}>
              {cat.description || 'Certified clinical supplies'}
            </p>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '0.84rem', fontWeight: 700, color: 'var(--brand-green-dark)' }}>
              View products <ArrowRight size={15} />
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
