const Job = require('../models/jobModel');
const mongoose = require('mongoose');

const createJobController = async (req, res) => {
    const { company, title, salary, location } = req.body;
    if (!company || !title || !salary || !location) {
        return res.status(400).send({
            success: false,
            message: 'Please provide all fields'
        });
    }
    req.body.createdBy = req.user.userId;
    const job = await Job.create(req.body);
    res.status(201).json({
        success: true,
        message: 'Job Created Successfully',
        job
    });
};

const getAllJobsController = async (req, res) => {
    const { status, search, sort } = req.query;
    
    // Condition for searching filters
    const queryObject = {
        createdBy: req.user.userId
    };

    // Logic for filters
    if (status && status !== 'all') {
        queryObject.status = status;
    }
    if (search) {
        queryObject.title = { $regex: search, $options: 'i' };
    }

    let result = Job.find(queryObject);

    // Sorting
    if (sort === 'latest') {
        result = result.sort('-createdAt');
    }
    if (sort === 'oldest') {
        result = result.sort('createdAt');
    }
    if (sort === 'a-z') {
        result = result.sort('title');
    }
    if (sort === 'z-a') {
        result = result.sort('-title');
    }

    const jobs = await result;

    res.status(200).json({
        success: true,
        totalJobs: jobs.length,
        jobs
    });
};

const updateJobController = async (req, res) => {
    const { id } = req.params;
    const { company, title, salary, location } = req.body;

    // Validation
    if (!company || !title || !salary || !location) {
        return res.status(400).send({
            success: false,
            message: 'Please provide all fields'
        });
    }

    // Find job
    const job = await Job.findOne({ _id: id });
    if (!job) {
        return res.status(404).send({
            success: false,
            message: `No job found with this ID ${id}`
        });
    }

    // Auth check
    if (req.user.userId !== job.createdBy.toString()) {
        return res.status(401).send({
            success: false,
            message: 'You are not authorized to update this job'
        });
    }

    const updateJob = await Job.findOneAndUpdate({ _id: id }, req.body, {
        new: true,
        runValidators: true
    });

    res.status(200).json({
        success: true,
        message: 'Job Updated Successfully',
        updateJob
    });
};

const deleteJobController = async (req, res) => {
    const { id } = req.params;

    // Find job
    const job = await Job.findOne({ _id: id });
    if (!job) {
        return res.status(404).send({
            success: false,
            message: `No job found with this ID ${id}`
        });
    }

    // Auth check
    if (req.user.userId !== job.createdBy.toString()) {
        return res.status(401).send({
            success: false,
            message: 'You are not authorized to delete this job'
        });
    }

    await job.deleteOne();
    res.status(200).json({
        success: true,
        message: 'Job Deleted Successfully'
    });
};

const getStatsController = async (req, res) => {
    const stats = await Job.aggregate([
        {
            $match: {
                createdBy: new mongoose.Types.ObjectId(req.user.userId)
            }
        },
        {
            $group: {
                _id: '$status',
                count: { $sum: 1 }
            }
        }
    ]);

    const defaultStats = {
        pending: 0,
        interview: 0,
        reject: 0
    };

    stats.forEach(stat => {
        defaultStats[stat._id] = stat.count;
    });

    res.status(200).json({
        success: true,
        defaultStats
    });
};

module.exports = {
    createJobController,
    getAllJobsController,
    updateJobController,
    deleteJobController,
    getStatsController
};
