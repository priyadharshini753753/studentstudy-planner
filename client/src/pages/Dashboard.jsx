import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { apiRequest } from "../utils/api.js";
import { getTodayString } from "../utils/time.js";
import ProgressSummary from "../components/ProgressSummary.jsx";
import SessionCard from "../components/SessionCard.jsx";

function Dashboard() {
  const { token, logout } = useAuth();
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  // `now` re-renders the dashboard every 30s so Due Now / Overdue labels stay current
  const [now, setNow] = useState(new Date());

  const loadSessions = useCallback(async () => {
    try {
      const data = await apiRequest("/sessions", { token });
      setSessions(data);
      setError("");
    } catch (err) {
      if (err.status === 401) {
        logout(); // token expired or invalid
        return;
      }
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [token, logout]);

  useEffect(() => {
    loadSessions();
  }, [loadSessions]);

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 30000);
    return () => clearInterval(timer);
  }, []);

  const handleToggle = async (id) => {
    try {
      const updated = await apiRequest(`/sessions/${id}/status`, { method: "PATCH", token });
      setSessions((prev) => prev.map((s) => (s._id === id ? updated : s)));
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this study session?")) return;
    try {
      await apiRequest(`/sessions/${id}`, { method: "DELETE", token });
      setSessions((prev) => prev.filter((s) => s._id !== id));
    } catch (err) {
      setError(err.message);
    }
  };

  const today = getTodayString(now);
  const todaySessions = sessions.filter((s) => s.studyDate === today);
  const overdueEarlier = sessions.filter((s) => s.studyDate < today && s.status === "Pending");

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Dashboard</h1>
          <p className="muted">{now.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}</p>
        </div>
        <Link className="btn" to="/sessions/new">
          + Add Session
        </Link>
      </div>

      {error && <p className="alert alert-error">{error}</p>}

      {loading ? (
        <p className="muted">Loading your sessions...</p>
      ) : (
        <>
          <ProgressSummary sessions={todaySessions} />

          <h2 className="section-title">Today's Sessions</h2>
          {todaySessions.length === 0 ? (
            <p className="card empty">No sessions planned for today. Add one to get started!</p>
          ) : (
            todaySessions.map((s) => (
              <SessionCard key={s._id} session={s} now={now} onToggle={handleToggle} onDelete={handleDelete} />
            ))
          )}

          {overdueEarlier.length > 0 && (
            <>
              <h2 className="section-title">Overdue from earlier days</h2>
              {overdueEarlier.map((s) => (
                <SessionCard key={s._id} session={s} now={now} onToggle={handleToggle} onDelete={handleDelete} />
              ))}
            </>
          )}
        </>
      )}
    </div>
  );
}

export default Dashboard;
