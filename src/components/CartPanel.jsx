function CartPanel({ items, subtotal, onQuantityChange }) {
  const hasItems = items.length > 0

  return (
    <section className="cart-panel">
      <div>
        <p className="eyebrow">Your cart</p>
        <h2>Ready to checkout</h2>
      </div>
      {!hasItems && <p className="empty-cart">Add items from curated menus to see them here.</p>}

      {hasItems && (
        <>
          <div className="cart-items">
            {items.map((item) => (
              <div key={item.id} className="cart-item">
                <div>
                  <p className="cart-item-name">{item.name}</p>
                  <p className="cart-item-meta">{item.category}</p>
                </div>
                <div className="cart-actions">
                  <button
                    className="quantity-btn"
                    type="button"
                    onClick={() => onQuantityChange(item.id, -1)}
                  >
                    −
                  </button>
                  <span>{item.quantity}</span>
                  <button
                    className="quantity-btn"
                    type="button"
                    onClick={() => onQuantityChange(item.id, 1)}
                  >
                    +
                  </button>
                  <p className="price">₹{item.price * item.quantity}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="cart-summary">
            <div>
              <p className="label">Subtotal</p>
              <p className="cart-total">₹{subtotal}</p>
            </div>
            <button className="primary-btn wide" type="button">
              Go to checkout
            </button>
          </div>
        </>
      )}
    </section>
  )
}

export default CartPanel

