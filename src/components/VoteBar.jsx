function VoteBar({ votesA, votesB }) {
  const total = votesA + votesB;
  const percentA = total === 0 ? 50 : (votesA / total) * 100;
  const percentB = 100 - percentA;

  return (
    <section className="vote-bar-section" aria-label="Perbandingan suara">
      <div className="vote-bar-labels">
        <span>Ahmad <strong>{percentA.toFixed(0)}%</strong></span>
        <span><strong>{percentB.toFixed(0)}%</strong> Zaid</span>
      </div>
      <div
        className="vote-bar"
        role="progressbar"
        aria-label="Persentase suara Ahmad"
        aria-valuemin="0"
        aria-valuemax="100"
        aria-valuenow={Math.round(percentA)}
      >
        <div className="vote-bar-a" style={{ width: `${percentA}%` }} />
        <div className="vote-bar-b" style={{ width: `${percentB}%` }} />
      </div>
      <div className="vote-bar-legend">
        <span><i className="legend-blue" /> Ahmad</span>
        <span><i className="legend-yellow" /> Zaid</span>
      </div>
    </section>
  );
}

export default VoteBar;
