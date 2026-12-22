type Props = {
  /** Live HH:MM */
  time: string
  onClick: () => void
  /** Clock-in in progress: pressed look, no further clicks. */
  loading?: boolean
}

/** Desktop clock-in: the live time inside a green ring; the whole circle is the button. */
export function ClockButton({ time, onClick, loading = false }: Props) {
  return (
    <div className="clock">
      <button
        type="button"
        className={`clock-btn ${loading ? 'is-loading' : ''}`.trim()}
        dir="ltr"
        aria-label={`${time}, דווח כניסה`}
        aria-busy={loading || undefined}
        disabled={loading}
        onClick={onClick}
      >
        {time}
        <svg className="clock-ring" viewBox="57 57 286 286" fill="none" stroke="currentColor" strokeWidth="10" aria-hidden="true" focusable="false">
          <circle cx="200" cy="200" r="138" />
        </svg>
      </button>
    </div>
  )
}
