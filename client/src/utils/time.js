const pad = (n) => String(n).padStart(2, "0");

// Today's date in the user's local time zone as "YYYY-MM-DD"
export function getTodayString(now = new Date()) {
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

// Current local time as minutes since midnight
export function getMinutesNow(now = new Date()) {
  return now.getHours() * 60 + now.getMinutes();
}

// "HH:mm" -> minutes since midnight
export function timeToMinutes(time) {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
}

// "14:30" -> "2:30 PM"
export function formatTime(time) {
  const [h, m] = time.split(":").map(Number);
  const suffix = h >= 12 ? "PM" : "AM";
  const hour = h % 12 === 0 ? 12 : h % 12;
  return `${hour}:${pad(m)} ${suffix}`;
}

// "2026-12-19" -> "19 Dec 2026"
export function formatDate(dateString) {
  const [y, m, d] = dateString.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

/*
 * Reminder label for a session:
 *  - Completed sessions have no reminder label.
 *  - Pending, study date before today          -> "Overdue"
 *  - Pending, today, study slot already ended  -> "Overdue"
 *    (reminder time + duration has passed)
 *  - Pending, today, reminder time has arrived -> "Due Now"
 *  - Otherwise                                 -> "Upcoming"
 */
export function getReminderState(session, now = new Date()) {
  if (session.status === "Completed") return "Completed";

  const today = getTodayString(now);
  if (session.studyDate < today) return "Overdue";
  if (session.studyDate > today) return "Upcoming";

  const nowMin = getMinutesNow(now);
  const start = timeToMinutes(session.reminderTime);

  if (nowMin >= start + session.duration) return "Overdue";
  if (nowMin >= start) return "Due Now";
  return "Upcoming";
}
