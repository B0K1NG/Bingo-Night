import { QRCodeCanvas } from 'qrcode.react'

type Player = {
  id: string
  name: string
  emoji: string
}

type Reaction = {
  id: number
  emoji: string
  left: number
}

type HostLobbyProps = {
  roomName: string
  roomId: string
  onDelete: () => void
  players: Player[]
  buzzList: Player[]
  onReset: () => void
  reactions: Reaction[]
  gameStarted: boolean
  onStartGame: () => void
}

export default function HostLobby({
  roomName,
  roomId,
  onDelete,
  players,
  buzzList,
  onReset,
  reactions,
  gameStarted,
  onStartGame,
}: HostLobbyProps) {

  const baseUrl = import.meta.env.VITE_FRONTEND_URL ?? window.location.origin
  const joinUrl = `${baseUrl}/play?room=${roomId}`

  return (
    <main className={`host__room ${gameStarted ? 'host__room--game' : ''}`}>
      <header className='host__room-header'>
        <div>
          <span className="eyebrow">Kalėdinis bingo</span>
          <h1>{roomName}</h1>
        </div>
        <span className="host__room-code">Kambarys · {roomId}</span>
      </header>

      {!gameStarted && (
        <section className="lobby-grid">
          <div className="qr-card">
            <div className="qr-card__frame">
              <QRCodeCanvas value={joinUrl} size={210} />
            </div>
            <div className="qr-card__copy">
              <span>Nuskaitykite prisijungimui</span>
              <strong>{joinUrl}</strong>
            </div>
          </div>

          <div className="lobby-panel">
            <div className="lobby-panel__header">
              <div>
                <span className="eyebrow">Dalyviai</span>
                <h2>Komandos</h2>
              </div>
              <span className="player-count">{players.length}</span>
            </div>

            <div className="host__joined-players">
              {players.length === 0 ? (
                <div className="empty-state">
                  Laukiama žaidėjų...
                </div>
              ) : (
                players.map((p) => (
                  <div className="player-row" key={p.id}>
                    <span className="player-row__avatar">{p.emoji}</span>
                    <span className="player-row__name">{p.name}</span>
                    <span className="player-row__status">Prisijungė</span>
                  </div>
                ))
              )}
            </div>

            <div className='host__room-buttons'>
              <button className="button button--primary" onClick={onStartGame}>
                Pradėti muzikinį bingo
              </button>
              <button className="button button--danger" onClick={onDelete}>
                Ištrinti kambarį
              </button>
            </div>
          </div>
        </section>
      )}

      {gameStarted && (
        <section className="game-stage">
          <div className="game-stage__title">
            <span className="eyebrow">Gyvas rezultatas</span>
            <h2>Bingo lentelė</h2>
          </div>
          <div className='host__leaderboard'>
            {buzzList.length === 0 ? (
              <div className="leaderboard-empty">Pirmasis šaukimas laukia... 🎄</div>
            ) : (
              buzzList.map((p, i) => (
                <div className={`leaderboard-row ${i === 0 ? 'leaderboard-row--winner' : ''}`} key={p.id}>
                  <span className="leaderboard-row__rank">#{i + 1}</span>
                  <span className="leaderboard-row__emoji">{p.emoji}</span>
                  <span className="leaderboard-row__name">{p.name}</span>
                  {i === 0 && <span className="leaderboard-row__badge">Lyderis</span>}
                </div>
              ))
            )}
            <button className="button button--primary host__leaderboard-btn" onClick={onReset}>
              Išvalyti rezultatus
            </button>
          </div>
        </section>
      )}

      <div className="reaction-layer">
        {reactions.map((r) => (
          <span
            key={r.id}
            className="floating-emoji"
            style={{ left: `${r.left}vw` }}>
            {r.emoji}
          </span>
        ))}
      </div>
    </main>
  )
}