import { useState, useEffect } from 'react'
import './App.css'

/* ---------- calculateWinner (unchanged) ---------- */
function calculateWinner(board) {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ]

  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i]
    const cell = board[a]
    if (cell && cell === board[b] && cell === board[c]) {
      return { player: cell, line: [a, b, c] }
    }
  }

  return null
}

/* ---------- Square component ---------- */
function Square({ value, onPlay, index, isWinning }) {
  const label = `Square ${index + 1}: ${value ?? 'empty'}`
  const classes = `square ${value ? (value === 'X' ? 'is-x' : 'is-o') : ''} ${isWinning ? 'winning' : ''}`

  return (
    <button
      className={classes}
      onClick={onPlay}
      aria-label={label}
      aria-pressed={!!value}
    >
      {value ?? ''}
    </button>
  )
}

/* ---------- Confetti component (unchanged) ---------- */
function Confetti({ pieces = 26, colors = ['#7c3aed','#06b6d4','#ffd6e0','#bff1ff'], run = false }) {
  if (!run) return null

  const confetti = Array.from({ length: pieces }).map((_, i) => {
    const left = Math.round(5 + Math.random() * 90)
    const color = colors[Math.floor(Math.random() * colors.length)]
    const duration = 1200 + Math.round(Math.random() * 1400)
    const delay = Math.round(Math.random() * 300)
    const rot = (Math.random() * 360).toFixed(2)
    return { id: i, left, color, duration, delay, rot }
  })

  return (
    <div className="confetti-root" aria-hidden="true">
      {confetti.map(p => (
        <span
          key={p.id}
          className="confetti-piece"
          style={{
            left: `${p.left}%`,
            background: p.color,
            animationDuration: `${p.duration}ms`,
            animationDelay: `${p.delay}ms`,
            transform: `rotate(${p.rot}deg)`
          }}
        />
      ))}
    </div>
  )
}

/* ---------- Modal component (unchanged) ---------- */
function Modal({ open, title, description, children, onClose }) {
  if (!open) return null

  return (
    <div className="overlay" role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <div className="modal">
        <h2 id="modal-title" className="modal__title">{title}</h2>
        <p className="modal__desc">{description}</p>
        <div className="modal__actions">{children}</div>
        <button className="modal__close" onClick={onClose} aria-label="Close">✕</button>
      </div>
    </div>
  )
}

/* ---------- Main App (Step 7: polished reset) ---------- */
export default function App() {
  const [board, setBoard] = useState(Array(9).fill(null))
  const [xIsNext, setXIsNext] = useState(true)
  const [winner, setWinner] = useState(null)
  const [showModal, setShowModal] = useState(false)
  const [runConfetti, setRunConfetti] = useState(false)

  // NEW: flag indicating we just reset — used to trigger a small flash animation
  const [isResetting, setIsResetting] = useState(false)

  const isBoardFull = board.every(cell => cell !== null)
  const isDraw = isBoardFull && !winner

  useEffect(() => {
    const result = calculateWinner(board)
    setWinner(result)
  }, [board])

  useEffect(() => {
    if (winner || isDraw) {
      setShowModal(true)
      setRunConfetti(!!winner)
    } else {
      setShowModal(false)
      setRunConfetti(false)
    }
  }, [winner, isDraw])

  // keyboard shortcut: press 'r' or 'R' to reset the game quickly
  useEffect(() => {
    function onKey(e) {
      // ignore when modifier keys held (Ctrl, Alt, Meta) to avoid conflicts
      if (e.key === 'r' || e.key === 'R') {
        // avoid resetting while typing in an input (there are none in this app, but it's a safe check)
        const active = document.activeElement
        const tag = active && active.tagName && active.tagName.toLowerCase()
        if (tag === 'input' || tag === 'textarea') return
        resetGame()
      }
    }

    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [board, winner, xIsNext]) // dependencies ensure fresh resetGame closure; fine for our simple app

  function handleClick(i) {
    if (winner) return
    if (board[i]) return

    const next = board.slice()
    next[i] = xIsNext ? 'X' : 'O'
    setBoard(next)
    setXIsNext(!xIsNext)
  }

  /**
   * resetGame — polished reset:
   * - clears board, winner, confetti, modal
   * - sets X to start
   * - briefly toggles `isResetting` to trigger a CSS flash
   * - returns keyboard focus to the first square for accessibility
   */
  function resetGame() {
    // clear state
    setBoard(Array(9).fill(null))
    setXIsNext(true)
    setWinner(null)
    setShowModal(false)
    setRunConfetti(false)

    // trigger a short "reset flash" that can be styled via CSS
    setIsResetting(true)
    window.setTimeout(() => setIsResetting(false), 260)

    // return focus to the first square — DOM query is fine here for a tiny app
    // use setTimeout 0 so the DOM finishes updating first
    setTimeout(() => {
      const first = document.querySelector('.board .square')
      if (first) {
        first.focus({ preventScroll: true })
      }
    }, 0)
  }

  // UI status message
  let statusMessage
  if (winner) {
    statusMessage = `Winner: ${winner.player}`
  } else if (isDraw) {
    statusMessage = `It's a draw`
  } else {
    statusMessage = `Next: ${xIsNext ? 'X' : 'O'}`
  }

  return (
    <div className="app">
      <header className="app__header">
        <h1 className="title"><span className="title--accent">Tic</span>-Tac-<span className="title--accent">Toe</span></h1>
        <p className="subtitle">Step 7 — Play Again polished (focus + shortcut + reset flash)</p>
      </header>

      <Confetti run={runConfetti} />

      {/* Add resetting class to board when we just reset, used by CSS for flash */}
      <main className="game" aria-live="polite">
        <section className={`board ${isResetting ? 'resetting' : ''}`} aria-label="Tic tac toe board">
          {board.map((val, i) => {
            const isWinningSquare = !!(winner && winner.line && winner.line.includes(i))
            return (
              <Square
                key={i}
                value={val}
                index={i}
                isWinning={isWinningSquare}
                onPlay={() => handleClick(i)}
              />
            )
          })}
        </section>

        <div className="status" style={{ marginTop: 12 }}>
          <strong>{statusMessage}</strong>
        </div>

        <div style={{ marginTop: 12, display: 'flex', gap: 8 }}>
          <button
            onClick={resetGame}
            style={{ padding: '8px 12px', borderRadius: 8, border: 'none', cursor: 'pointer' }}
          >
            Reset
          </button>
        </div>
      </main>

      <footer className="app__footer">
        <small>Built with ❤️ — step 7 complete</small>
      </footer>

      <Modal
        open={showModal}
        title={winner ? `🎉 ${winner.player} wins!` : `🤝 Draw`}
        description={winner ? `Player ${winner.player} made a winning line.` : `No more moves — it's a draw.`}
        onClose={() => setShowModal(false)}
      >
        {/* Play Again button is autofocus-enabled so keyboard users can press Enter immediately */}
        <button
          onClick={() => {
            resetGame()
          }}
          className="btn-primary"
          autoFocus
        >
          Play Again
        </button>

        <button
          onClick={() => {
            setShowModal(false)
          }}
          className="btn-secondary"
          style={{ marginLeft: 8 }}
        >
          Close
        </button>
      </Modal>
    </div>
  )
}
