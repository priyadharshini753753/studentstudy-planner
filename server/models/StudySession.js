const mongoose = require("mongoose");

const studySessionSchema = new mongoose.Schema(
  {
    subject: {
      type: String,
      required: [true, "Subject is required"],
      trim: true,
    },
    topic: {
      type: String,
      required: [true, "Topic is required"],
      trim: true,
    },
    // Stored as "YYYY-MM-DD" text so "today" comparisons never shift with time zones
    studyDate: {
      type: String,
      required: [true, "Study date is required"],
      match: [/^\d{4}-\d{2}-\d{2}$/, "Study date must be in YYYY-MM-DD format"],
    },
    duration: {
      type: Number,
      required: [true, "Duration is required"],
      min: [1, "Duration must be greater than 0"],
    },
    // Stored as "HH:mm" (24 hour)
    reminderTime: {
      type: String,
      required: [true, "Reminder time is required"],
      match: [/^([01]\d|2[0-3]):[0-5]\d$/, "Reminder time must be in HH:mm format"],
    },
    status: {
      type: String,
      enum: {
        values: ["Pending", "Completed"],
        message: "Status must be Pending or Completed",
      },
      default: "Pending",
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("StudySession", studySessionSchema);
