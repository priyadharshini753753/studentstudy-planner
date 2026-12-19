const express = require("express");
const {
  getSessions,
  getSession,
  createSession,
  updateSession,
  toggleStatus,
  deleteSession,
} = require("../controllers/sessionController");
const protect = require("../middleware/auth");

const router = express.Router();

// Every study session route requires a logged-in user
router.use(protect);

router.route("/").get(getSessions).post(createSession);
router.patch("/:id/status", toggleStatus);
router.route("/:id").get(getSession).put(updateSession).delete(deleteSession);

module.exports = router;
