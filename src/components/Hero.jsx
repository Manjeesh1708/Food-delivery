function Hero({ highlights }) {
  return (
    <header className="hero">
      <nav className="nav">
        <div className="brand">
          <span className="brand-icon">🍽️</span>
          <div>
            <p className="brand-name">QwikBite</p>
            <p className="brand-city">Deliver to Koramangala, BLR</p>
          </div>
        </div>
        <div className="nav-actions">
          <button className="ghost-btn">Login</button>
          <button className="primary-btn">Order now</button>
        </div>
      </nav>

      <div className="hero-content">
        <div>
          <p className="eyebrow">Trusted by millions</p>
          <h1>Crave it. Tap it. Relish it.</h1>
          <p className="subtitle">
            Discover the fastest way to get your favourite meals from iconic restaurants around you.
          </p>

          <div className="search-card">
            <div>
              <p className="label">Enter delivery location</p>
              <input type="text" placeholder='Try "HSR Layout"' />
            </div>
            <button className="primary-btn">Find food</button>
          </div>

          <div className="hero-highlights">
            {highlights.map((item) => (
              <div key={item.label}>
                <p className="value">{item.value}</p>
                <p className="label">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="hero-visual">
          <div className="bubble bubble-lg" />
          <div className="bubble bubble-md" />
          <div className="bubble bubble-sm" />
          <div className="hero-card">
            <p className="badge">Live order</p>
            <h3>Street Stories</h3>
            <p>Paneer Tikka Wrap • 12 mins away</p>
            <div className="progress">
              <span />
            </div>
            <p className="eta">Driver arrives in 6 mins</p>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Hero

