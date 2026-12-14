function VoteSummary({ total, leaders, onReset }) {
  let result;

  if (total === 0) {
    result = "Belum ada suara";
  } else if (leaders.length > 1) {
    result = "Seri!";
  } else {
    result = `${leaders[0].name} — Tertinggi`;
  }

  return (
    <section className="vote-summary">
      <div>
        <p className="summary-label">Total seluruh suara</p>
        <strong className="summary-total">{total}</strong>
      </div>
      <div className="summary-result">
        <span className="summary-label">Hasil sementara</span>
        <strong>{result}</strong>
      </div>
      <button type="button" className="reset-button" onClick={onReset} disabled={total === 0}>
        Reset Vote
      </button>
    </section>
  );
}

export default VoteSummary;
