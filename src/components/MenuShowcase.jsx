function MenuShowcase({ collections, onAdd }) {
  return (
    <section className="section menu-section">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Freshly curated</p>
          <h2>Chef-crafted picks</h2>
        </div>
        <button className="ghost-btn" type="button">
          View full menu
        </button>
      </div>
      <div className="menu-grid">
        {collections.map((collection) => (
          <article key={collection.title} className="menu-card">
            <div className="menu-card-header" style={{ background: collection.accent }}>
              <span className="menu-icon">{collection.icon}</span>
              <div>
                <p className="menu-title">{collection.title}</p>
                <p className="menu-subtitle">{collection.items.length} handpicked dishes</p>
              </div>
            </div>
            <div className="menu-items">
              {collection.items.map((item) => (
                <div key={item.id} className="menu-item">
                  <div>
                    <p className="menu-item-name">
                      {item.name} {item.tag && <span className="menu-item-tag">{item.tag}</span>}
                    </p>
                    <p className="menu-item-desc">{item.description}</p>
                  </div>
                  <div className="menu-item-action">
                    <p className="price">₹{item.price}</p>
                    <button className="add-btn" type="button" onClick={() => onAdd(item)}>
                      Add
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default MenuShowcase

