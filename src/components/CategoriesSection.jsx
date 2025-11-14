function CategoriesSection({ cuisines }) {
  return (
    <section className="section">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Pick a craving</p>
          <h2>Top categories near you</h2>
        </div>
        <button className="ghost-btn" type="button">
          See all
        </button>
      </div>
      <div className="categories-grid">
        {cuisines.map((item) => (
          <div key={item.name} className="category-card" style={{ background: item.color }}>
            <p className="category-name">{item.name}</p>
            <p className="category-count">{item.count}+ options</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default CategoriesSection

