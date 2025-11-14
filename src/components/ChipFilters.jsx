function ChipFilters({ filters }) {
  return (
    <section className="chip-row">
      {filters.map((filter) => (
        <button key={filter} className="chip" type="button">
          {filter}
        </button>
      ))}
    </section>
  )
}

export default ChipFilters

