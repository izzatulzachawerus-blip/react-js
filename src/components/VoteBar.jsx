
function VoteBar({ votesA, votesB }) {
  const total = votesA + votesB;

  const percentageA =
    total === 0 ? 50 : (votesA / total) * 100;

  const percentageB = 100 - percentageA;

  return (
    <div
      className="vote-bar"
      role="progressbar"
      aria-label="Perbandingan jumlah vote"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(percentageA)}
    >
      <div
        className="vote-bar-a"
        style={{ width: `${percentageA}%` }}
      />

      <div
        className="vote-bar-b"
        style={{ width: `${percentageB}%` }}
      />
    </div>
  );
}

export default VoteBar;
