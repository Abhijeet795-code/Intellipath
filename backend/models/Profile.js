const mongoose = require('mongoose');

const ProfileSchema = new mongoose.Schema({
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
    gradeLevel: {
        type: String
    },
    age: {
        type: Number
    },
    location: {
        type: String
    },
    education: {
        type: String
    },
    avatarUrl: {
        type: String,
        default: ''
    }
});

module.exports = mongoose.model('Profile', ProfileSchema);