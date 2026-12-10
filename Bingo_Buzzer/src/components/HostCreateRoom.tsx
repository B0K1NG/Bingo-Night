type HostCreateRoomProps = {
  value: string
  onChange: (value: string) => void
  onCreate: () => void
}

export default function HostCreateRoom({
  value,
  onChange,
  onCreate,
}: HostCreateRoomProps) {
  return (
    <main className="host__container create-card">
      <div className="create-card__brand" aria-hidden="true">
        <span className="create-card__sparkle">✦</span>
        <span className="create-card__bell">🔔</span>
        <span className="create-card__sparkle">✦</span>
      </div>

      <div className="create-card__heading">
        <span className="eyebrow">Kalėdinis bingo vakaras</span>
        <h1>Sukurti kambarį</h1>
        <p>Surink komandas ir pradėkite šventinį rungtynių etapą.</p>
      </div>

      <form
        className="host__inputs"
        onSubmit={(event) => {
          event.preventDefault()
          onCreate()
        }}
      >
        <label htmlFor="room-name">Kambario pavadinimas</label>
        <input
          id="room-name"
          type="text"
          placeholder="Pvz., Kalėdinė komanda"
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />

        <button type="submit">
          <span>Sukurti kambarį</span>
          <span aria-hidden="true">→</span>
        </button>
      </form>
    </main>
  )
}