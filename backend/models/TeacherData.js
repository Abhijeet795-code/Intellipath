// backend/models/TeacherData.js
const mongoose = require('mongoose');

// Subdocument schema for individual assignments
const AssignmentSchema = new mongoose.Schema({
    id: { type: String, required: true },
    name: { type: String, required: true },
    course: { type: String, required: true },
    maxMarks: { type: Number, required: true },
    grades: {
        type: Map,
        of: Number, // The value will be a number (the score)
        default: {}
    }
});

// Subdocument schema for students in the roster
const StudentSchema = new mongoose.Schema({
    id: { type: String, required: true },
    name: { type: String, required: true },
    course: { type: String, required: true, default: 'Unassigned' }
});

// Main schema for all of a teacher's data
const TeacherDataSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User', // Links to the main User model
        required: true,
        unique: true
    },
    students: [StudentSchema],
    assignments: [AssignmentSchema],
    schedule: { type: Object, default: {} },
    attendanceRecords: { type: Object, default: {} },
    playlists: [{
      name: { type: String },
      videos: [{
          title: { type: String },
          url: { type: String },
          file: {
              name: String,
              type: String,
              size: Number,
              dataUrl: String
          }
      }]
  }]
});

module.exports = mongoose.model('TeacherData', TeacherDataSchema);