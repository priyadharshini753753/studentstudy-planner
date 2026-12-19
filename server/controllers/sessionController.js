const StudySession = require("../models/StudySession");

// Only these fields may be set by the client (prevents setting `user` directly)
const pickFields = (body) => {
  const { subject, topic, studyDate, duration, reminderTime, status } = body;
  const data = { subject, topic, studyDate, duration, reminderTime, status };
  Object.keys(data).forEach((key) => data[key] === undefined && delete data[key]);
  return data;
};

// GET /api/sessions            -> all of the logged-in user's sessions
// GET /api/sessions?date=YYYY-MM-DD -> sessions for one date
exports.getSessions = async (req, res, next) => {
  try {
    const filter = { user: req.user._id };
    if (req.query.date) filter.studyDate = req.query.date;

    const sessions = await StudySession.find(filter).sort({ studyDate: 1, reminderTime: 1 });
    res.json(sessions);
  } catch (error) {
    next(error);
  }
};

// GET /api/sessions/:id
exports.getSession = async (req, res, next) => {
  try {
    const session = await StudySession.findOne({ _id: req.params.id, user: req.user._id });
    if (!session) return res.status(404).json({ message: "Session not found" });
    res.json(session);
  } catch (error) {
    next(error);
  }
};

// POST /api/sessions
exports.createSession = async (req, res, next) => {
  try {
    const session = await StudySession.create({ ...pickFields(req.body), user: req.user._id });
    res.status(201).json(session);
  } catch (error) {
    next(error);
  }
};

// PUT /api/sessions/:id
exports.updateSession = async (req, res, next) => {
  try {
    const session = await StudySession.findOne({ _id: req.params.id, user: req.user._id });
    if (!session) return res.status(404).json({ message: "Session not found" });

    Object.assign(session, pickFields(req.body));
    await session.save(); // runs validators
    res.json(session);
  } catch (error) {
    next(error);
  }
};

// PATCH /api/sessions/:id/status  -> toggle Pending <-> Completed
exports.toggleStatus = async (req, res, next) => {
  try {
    const session = await StudySession.findOne({ _id: req.params.id, user: req.user._id });
    if (!session) return res.status(404).json({ message: "Session not found" });

    session.status = session.status === "Completed" ? "Pending" : "Completed";
    await session.save();
    res.json(session);
  } catch (error) {
    next(error);
  }
};

// DELETE /api/sessions/:id
exports.deleteSession = async (req, res, next) => {
  try {
    const session = await StudySession.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!session) return res.status(404).json({ message: "Session not found" });
    res.json({ message: "Session deleted" });
  } catch (error) {
    next(error);
  }
};
