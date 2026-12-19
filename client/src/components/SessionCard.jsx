import { Link } from "react-router-dom";
import { formatDate, formatTime, getReminderState } from "../utils/time.js";

// Props: session, now (Date), onToggle(id), onDelete(id)
function SessionCard({ session, now, onToggle, onDelete }) {
  const state = getReminderState(session, now);
  const stateClass = state.toLowerCase().replace(" ", "-");
  const isCompleted = session.status === "Completed";

  return (
    <article className={`card session ${stateClass}`}>
      <div className="session-main">
        <div className="session-title">
          <h3>{session.subject}</h3>
          {(state === "Due Now" || state === "Overdue") && (
            <span className={`badge badge-${stateClass}`}>{state}</span>
          )}
          {isCompleted && <span className="badge badge-completed">Completed</span>}
        </div>
        <p className="topic">{session.topic}</p>
        <p className="meta">
          {formatDate(session.studyDate)} &middot; Reminder {formatTime(session.reminderTime)} &middot;{" "}
          {session.duration} min
        </p>
      </div>
      <div className="session-actions">
        <button className="btn btn-small" onClick={() => onToggle(session._id)}>
          {isCompleted ? "Mark Pending" : "Mark Completed"}
        </button>
        <Link className="btn btn-small btn-outline" to={`/sessions/${session._id}/edit`}>
          Edit
        </Link>
        <button className="btn btn-small btn-danger" onClick={() => onDelete(session._id)}>
          Delete
        </button>
      </div>
    </article>
  );
}

export default SessionCard;
