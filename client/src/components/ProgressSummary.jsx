// Props: sessions = today's sessions
function ProgressSummary({ sessions }) {
  const total = sessions.length;
  const completed = sessions.filter((s) => s.status === "Completed");
  const completedMinutes = completed.reduce((sum, s) => sum + s.duration, 0);
  const percent = total === 0 ? 0 : Math.round((completed.length / total) * 100);

  return (
    <section className="card progress" aria-label="Today's progress">
      <h2>Today's Progress</h2>
      <div className="progress-stats">
        <div className="stat">
          <span className="stat-number">
            {completed.length} / {total}
          </span>
          <span className="stat-label">Sessions completed</span>
        </div>
        <div className="stat">
          <span className="stat-number">{completedMinutes}</span>
          <span className="stat-label">Minutes completed</span>
        </div>
        <div className="stat">
          <span className="stat-number">{percent}%</span>
          <span className="stat-label">Done</span>
        </div>
      </div>
      <div className="progress-bar" role="progressbar" aria-valuenow={percent} aria-valuemin="0" aria-valuemax="100">
        <div className="progress-fill" style={{ width: `${percent}%` }} />
      </div>
    </section>
  );
}

export default ProgressSummary;
