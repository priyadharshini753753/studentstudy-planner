import { useState } from "react";

const emptyForm = {
  subject: "",
  topic: "",
  studyDate: "",
  duration: "",
  reminderTime: "",
  status: "Pending",
};

function validate(values) {
  const errors = {};
  if (!values.subject.trim()) errors.subject = "Subject is required";
  if (!values.topic.trim()) errors.topic = "Topic is required";
  if (!values.studyDate) errors.studyDate = "Study date is required";
  if (values.duration === "" || values.duration === null) {
    errors.duration = "Duration is required";
  } else if (!Number.isFinite(Number(values.duration)) || Number(values.duration) <= 0) {
    errors.duration = "Duration must be greater than 0";
  }
  if (!values.reminderTime) errors.reminderTime = "Reminder time is required";
  return errors;
}

// Props: initialValues (optional), onSubmit(values), submitLabel, serverError
function SessionForm({ initialValues, onSubmit, submitLabel, serverError, submitting }) {
  const [values, setValues] = useState({ ...emptyForm, ...initialValues });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) return;
    onSubmit({
      ...values,
      subject: values.subject.trim(),
      topic: values.topic.trim(),
      duration: Number(values.duration),
    });
  };

  return (
    <form className="card form" onSubmit={handleSubmit} noValidate>
      {serverError && <p className="alert alert-error">{serverError}</p>}

      <label>
        Subject
        <input name="subject" value={values.subject} onChange={handleChange} placeholder="e.g. Mathematics" />
        {errors.subject && <span className="field-error">{errors.subject}</span>}
      </label>

      <label>
        Topic
        <input name="topic" value={values.topic} onChange={handleChange} placeholder="e.g. Integration by parts" />
        {errors.topic && <span className="field-error">{errors.topic}</span>}
      </label>

      <div className="row">
        <label>
          Study Date
          <input type="date" name="studyDate" value={values.studyDate} onChange={handleChange} />
          {errors.studyDate && <span className="field-error">{errors.studyDate}</span>}
        </label>

        <label>
          Reminder Time
          <input type="time" name="reminderTime" value={values.reminderTime} onChange={handleChange} />
          {errors.reminderTime && <span className="field-error">{errors.reminderTime}</span>}
        </label>
      </div>

      <div className="row">
        <label>
          Duration (minutes)
          <input type="number" name="duration" min="1" value={values.duration} onChange={handleChange} />
          {errors.duration && <span className="field-error">{errors.duration}</span>}
        </label>

        <label>
          Status
          <select name="status" value={values.status} onChange={handleChange}>
            <option value="Pending">Pending</option>
            <option value="Completed">Completed</option>
          </select>
        </label>
      </div>

      <button className="btn" type="submit" disabled={submitting}>
        {submitting ? "Saving..." : submitLabel}
      </button>
    </form>
  );
}

export default SessionForm;
