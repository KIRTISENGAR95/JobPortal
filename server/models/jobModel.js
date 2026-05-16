const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema({
    company: {
        type: String,
        required: [true, 'Please provide company name']
    },
    title: {
        type: String,
        required: [true, 'Please provide job title']
    },
    location: {
        type: String,
        required: [true, 'Please provide job location'],
        default: 'India'
    },
    salary: {
        type: Number,
        required: [true, 'Please provide salary']
    },
    status: {
        type: String,
        enum: ['pending', 'reject', 'interview'],
        default: 'pending'
    },
    createdBy: {
        type: mongoose.Types.ObjectId,
        ref: 'User'
    }
}, { timestamps: true });

module.exports = mongoose.model('Job', jobSchema);
