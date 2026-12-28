import { Search } from '../../shared/icons.jsx';

export function FilterBar({ categories = [], filters, onChange }) {
  const update = (patch) => onChange({ ...filters, ...patch });

  return (
    <section className="filter-bar glass-surface">
      <div className="category-pills">
        <button
          type="button"
          className={`cat-pill ${!filters.category ? 'active' : ''}`}
          onClick={() => update({ category: '' })}
        >
          All Equipment
        </button>
        {categories.map((cat) => (
          <button
            key={cat.id || cat.slug}
            type="button"
            className={`cat-pill ${filters.category === cat.slug ? 'active' : ''}`}
            onClick={() => update({ category: cat.slug })}
          >
            {cat.name}
          </button>
        ))}
      </div>

      <div className="filter-controls">
        <div style={{ position: 'relative' }}>
          <Search
            size={16}
            color="var(--text-muted)"
            style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }}
          />
          <input
            className="field-input"
            style={{ paddingLeft: '36px' }}
            placeholder="Search equipment, SKU, or model..."
            value={filters.search}
            onChange={(e) => update({ search: e.target.value })}
          />
        </div>

        <input
          className="field-input"
          placeholder="Certification (e.g. CE, ISO)"
          value={filters.certification}
          onChange={(e) => update({ certification: e.target.value })}
        />

        <input
          type="number"
          min="0"
          className="field-input"
          placeholder="Min KSh"
          value={filters.minPrice}
          onChange={(e) => update({ minPrice: e.target.value })}
        />

        <input
          type="number"
          min="0"
          className="field-input"
          placeholder="Max KSh"
          value={filters.maxPrice}
          onChange={(e) => update({ maxPrice: e.target.value })}
        />

        <select
          className="field-input"
          value={filters.sort}
          onChange={(e) => update({ sort: e.target.value })}
        >
          <option value="newest">Sort: Newest</option>
          <option value="featured">Sort: Featured</option>
          <option value="price_asc">Price: Low to High</option>
          <option value="price_desc">Price: High to Low</option>
        </select>
      </div>
    </section>
  );
}
