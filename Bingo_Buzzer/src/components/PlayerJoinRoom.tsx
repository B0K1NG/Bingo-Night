type PlayerJoinRoomProps = {
  value: string
  onChange: (value: string) => void
  onJoin: (name: string) => void
}

export default function PlayerJoinRoom({
  value,
  onChange,
  onJoin,
}: PlayerJoinRoomProps) {
  return (
    <main className="player__container player-card">
      <div className="player-card__brand" aria-hidden="true">🎄</div>
      <div className="player-card__heading">
        <span className="eyebrow">Prisijungimas</span>
        <h1>Komandos informacija</h1>
        <p>Pasirinkite vardą, kuriuo jūsų komanda švęs pergalę.</p>
      </div>

      <form
        className="player-card__form"
        onSubmit={(event) => {
          event.preventDefault()
          onJoin(value)
        }}
      >
        <label htmlFor="player-name">Komandos pavadinimas</label>
        <input
          id="player-name"
          type="text"
          placeholder="Įveskite komandos pavadinimą"
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />

        <button type="submit">Prisijungti prie kambario</button>
      </form>
    </main>
  )
}