function RestaurantGrid({ restaurants }) {
  return (
    <section className="section">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Trending this week</p>
          <h2>Popular restaurants in Koramangala</h2>
        </div>
        <div className="sort-pill">
          <span>Sort by</span>
          <strong>Delivery time</strong>
        </div>
      </div>

      <div className="restaurant-grid">
        {restaurants.map((restaurant) => (
          <article key={restaurant.name} className="restaurant-card">
            {restaurant.promoted && <span className="promoted">Promoted</span>}
            <div className="restaurant-photo">
              <img src={restaurant.image} alt={restaurant.name} loading="lazy" />
              {restaurant.isPro && <span className="pro-tag">PRO</span>}
            </div>
            <div className="restaurant-info">
              <div className="title-row">
                <h3>{restaurant.name}</h3>
                <span className="rating">★ {restaurant.rating}</span>
              </div>
              <p className="meta">{restaurant.cuisine}</p>
              <p className="meta">
                {restaurant.deliveryTime} • {restaurant.priceForTwo} • {restaurant.distance}
              </p>
              <p className="offer">{restaurant.offer}</p>
              <div className="dish-chips">
                {restaurant.signatureDishes.map((dish) => (
                  <span key={dish}>{dish}</span>
                ))}
              </div>
            </div>
          </article>
        ))}

        {restaurants.length === 0 && (
          <div className="empty-state">
            <p className="eyebrow">No matches</p>
            <p>Try a different keyword or explore categories above.</p>
          </div>
        )}
      </div>
    </section>
  )
}

export default RestaurantGrid

