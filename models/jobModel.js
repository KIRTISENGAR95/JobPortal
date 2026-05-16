import mongoose from 'mongoose';

const jobSchema = new mongoose.Schema(
    {
        company: {
            type: String,
            required: [true, 'Company name is required'],
        },
        title: {
            type: String,
            required: [true, 'Job title is required'],
        },
        location: {
            type: String,
            required: [true, 'Location is required'],
            default: 'India',
        },
        salary: {
            type: Number,
            default: 0,
        },
        status: {
            type: String,
            enum: ['pending', 'interview', 'reject'],
            default: 'pending',
        },
        createdBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: [true, 'Created By is required'],
        },
    },
    { timestamps: true }
);

export default mongoose.model('Job', jobSchema);
