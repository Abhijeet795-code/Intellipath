const mongoose = require('mongoose');
const Schema = mongoose.Schema;

// Sub-schema for individual grades within a subject
const GradeSchema = new Schema({
  testName: { type: String },
  grade: { type: Number },
});

// Sub-schema for daily attendance records
const AttendanceRecordSchema = new Schema({
  date: { type: String },
  status: { type: String, enum: ['present', 'absent'] },
});

// Sub-schema for each subject
const SubjectSchema = new Schema({
  name: { type: String, required: true },
  grades: [GradeSchema],
  attendance: { type: Number, default: 0 },
  dailyAttendance: [AttendanceRecordSchema],
});

// Main schema for all academic details
const AcademicDetailsSchema = new Schema({
  user: {
    type: Schema.Types.ObjectId,
    ref: 'user', // This links the details to a specific user
    required: true,
    unique: true
  },
  collegeName: {
    type: String,
  },
  major: {
    type: String,
  },
  graduationYear: {
    type: Number,
  },
  subjects: [SubjectSchema],
});

module.exports = mongoose.model('academicDetails', AcademicDetailsSchema);
