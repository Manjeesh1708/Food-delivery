function SearchPanel({ value, onChange }) {
  return (
    <section className="search-panel">
      <div>
        <p className="eyebrow">Search anything</p>
        <h2>Find restaurants or dishes</h2>
      </div>
      <div className="search-field">
        <input
          type="text"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder='Try “biryani”, “dessert”, or “Paneer Tikka”'
        />
        {value && (
          <button className="ghost-btn small" type="button" onClick={() => onChange('')}>
            Clear
          </button>
        )}
      </div>
    </section>
  )
}

export default SearchPanel

