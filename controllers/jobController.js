import mongoose from 'mongoose';
import jobModel from '../models/jobModel.js';

// CREATE JOB
export const createJobController = async (req, res) => {
    try {
        const { company, title, location, salary, status } = req.body;

        if (!company || !title) {
            return res.status(400).json({
                success: false,
                message: 'Company and Title are required',
            });
        }

        const job = await jobModel.create({
            company,
            title,
            location,
            salary,
            status,
            createdBy: req.user.id,
        });

        res.status(201).json({
            success: true,
            message: 'Job created successfully',
            job,
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: 'Error creating job',
            error: error.message,
        });
    }
};

// GET ALL JOBS (with search, filter, sort)
export const getAllJobsController = async (req, res) => {
    try {
        const { search, status, sort } = req.query;

        // Query object - only show jobs of this user
        const queryObject = { createdBy: req.user.id };

        // Filter by status
        if (status && status !== 'all') {
            queryObject.status = status;
        }

        // Search by title
        if (search) {
            queryObject.title = { $regex: search, $options: 'i' };
        }

        let jobsQuery = jobModel.find(queryObject);

        // Sorting
        if (sort === 'latest') {
            jobsQuery = jobsQuery.sort('-createdAt');
        } else if (sort === 'oldest') {
            jobsQuery = jobsQuery.sort('createdAt');
        } else if (sort === 'a-z') {
            jobsQuery = jobsQuery.sort('title');
        } else if (sort === 'z-a') {
            jobsQuery = jobsQuery.sort('-title');
        } else {
            jobsQuery = jobsQuery.sort('-createdAt');
        }

        const jobs = await jobsQuery;

        res.status(200).json({
            success: true,
            totalJobs: jobs.length,
            jobs,
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: 'Error fetching jobs',
            error: error.message,
        });
    }
};

// UPDATE JOB
export const updateJobController = async (req, res) => {
    try {
        const { id } = req.params;
        const { company, title, location, salary, status } = req.body;

        const job = await jobModel.findById(id);

        if (!job) {
            return res.status(404).json({ success: false, message: 'Job not found' });
        }

        // Only owner can update
        if (job.createdBy.toString() !== req.user.id) {
            return res.status(403).json({ success: false, message: 'Not authorized to update this job' });
        }

        const updatedJob = await jobModel.findByIdAndUpdate(
            id,
            { company, title, location, salary, status },
            { new: true, runValidators: true }
        );

        res.status(200).json({
            success: true,
            message: 'Job updated successfully',
            job: updatedJob,
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: 'Error updating job',
            error: error.message,
        });
    }
};

// DELETE JOB
export const deleteJobController = async (req, res) => {
    try {
        const { id } = req.params;

        const job = await jobModel.findById(id);

        if (!job) {
            return res.status(404).json({ success: false, message: 'Job not found' });
        }

        // Only owner can delete
        if (job.createdBy.toString() !== req.user.id) {
            return res.status(403).json({ success: false, message: 'Not authorized to delete this job' });
        }

        await jobModel.findByIdAndDelete(id);

        res.status(200).json({
            success: true,
            message: 'Job deleted successfully',
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: 'Error deleting job',
            error: error.message,
        });
    }
};

// GET STATS (for dashboard)
export const getStatsController = async (req, res) => {
    try {
        const stats = await jobModel.aggregate([
            { $match: { createdBy: new mongoose.Types.ObjectId(req.user.id) } },
            {
                $group: {
                    _id: '$status',
                    count: { $sum: 1 },
                },
            },
        ]);

        const defaultStats = {
            pending: 0,
            interview: 0,
            reject: 0,
        };

        stats.forEach((item) => {
            defaultStats[item._id] = item.count;
        });

        // Monthly applications (last 6 months)
        const monthlyApplications = await jobModel.aggregate([
            { $match: { createdBy: new mongoose.Types.ObjectId(req.user.id) } },
            {
                $group: {
                    _id: {
                        year: { $year: '$createdAt' },
                        month: { $month: '$createdAt' },
                    },
                    count: { $sum: 1 },
                },
            },
            { $sort: { '_id.year': -1, '_id.month': -1 } },
            { $limit: 6 },
        ]);

        res.status(200).json({
            success: true,
            defaultStats,
            monthlyApplications,
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: 'Error fetching stats',
            error: error.message,
        });
    }
};
