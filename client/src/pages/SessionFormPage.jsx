import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { apiRequest } from "../utils/api.js";
import { getTodayString } from "../utils/time.js";
import SessionForm from "../components/SessionForm.jsx";

// Handles both /sessions/new (add) and /sessions/:id/edit (edit)
function SessionFormPage() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const { token } = useAuth();
  const navigate = useNavigate();

  const [initialValues, setInitialValues] = useState(isEdit ? null : { studyDate: getTodayString() });
  const [loading, setLoading] = useState(isEdit);
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!isEdit) return;
    const loadSession = async () => {
      try {
        const s = await apiRequest(`/sessions/${id}`, { token });
        setInitialValues({
          subject: s.subject,
          topic: s.topic,
          studyDate: s.studyDate,
          duration: s.duration,
          reminderTime: s.reminderTime,
          status: s.status,
        });
      } catch (err) {
        setServerError(err.message);
      } finally {
        setLoading(false);
      }
    };
    loadSession();
  }, [id, isEdit, token]);

  const handleSubmit = async (values) => {
    setServerError("");
    setSubmitting(true);
    try {
      await apiRequest(isEdit ? `/sessions/${id}` : "/sessions", {
        method: isEdit ? "PUT" : "POST",
        body: values,
        token,
      });
      navigate("/dashboard");
    } catch (err) {
      setServerError(err.message);
      setSubmitting(false);
    }
  };

  if (loading) return <p className="muted">Loading session...</p>;
  if (isEdit && !initialValues) return <p className="alert alert-error">{serverError || "Session not found"}</p>;

  return (
    <div className="auth-page">
      <div style={{ width: "100%", maxWidth: 560 }}>
        <h1>{isEdit ? "Edit Study Session" : "Add Study Session"}</h1>
        <SessionForm
          initialValues={initialValues}
          onSubmit={handleSubmit}
          submitLabel={isEdit ? "Save Changes" : "Add Session"}
          serverError={serverError}
          submitting={submitting}
        />
      </div>
    </div>
  );
}

export default SessionFormPage;
