
function VoteSummary({ total, leaders, onReset }) {
  return (
    <div className="vote-summary">
      <h3>Total Vote: {total}</h3>

      {total === 0 ? (
        <p>Belum ada vote.</p>
      ) : leaders.length > 1 ? (
        <p className="tie-message">🤝 Seri!</p>
      ) : (
        <p className="winner-message">
          🏆 Tertinggi: <strong>{leaders[0].name}</strong>
        </p>
      )}

      <button onClick={onReset} disabled={total === 0}>
        ↻ Reset Vote
      </button>
    </div>
  );
}

export default VoteSummary;
