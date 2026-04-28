// backend/models/TeacherProfile.js
const mongoose = require('mongoose');

const TeacherProfileSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
        unique: true
    },
    fullName: {
        type: String,
        required: true
    },
    qualifications: {
        type: String,
        default: ''
    },
    subjectsTaught: {
        type: [String], // An array of strings
        default: []
    },
    yearsExperience: {
        type: Number,
        default: 0
    },
    bio: {
        type: String,
        default: ''
    },
    youtubeLink: {
        type: String,
        default: ''
    },
    avatarUrl: {
        type: String,
        default: ''
    }
});

module.exports = mongoose.model('TeacherProfile', TeacherProfileSchema);