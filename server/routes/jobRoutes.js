const express = require('express');
const { createJobController, getAllJobsController, updateJobController, deleteJobController, getStatsController } = require('../controllers/jobController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

// Routes
// CREATE JOB || POST
router.post('/create-job', authMiddleware, createJobController);

// GET JOBS || GET
router.get('/get-job', authMiddleware, getAllJobsController);

// UPDATE JOBS || PATCH
router.patch('/update-job/:id', authMiddleware, updateJobController);

// DELETE JOBS || DELETE
router.delete('/delete-job/:id', authMiddleware, deleteJobController);

// STATS || GET
router.get('/stats', authMiddleware, getStatsController);

module.exports = router;
