import express from 'express';
import {
    createJobController,
    deleteJobController,
    getAllJobsController,
    getStatsController,
    updateJobController,
} from '../controllers/jobController.js';
import { authMiddleware } from '../middelwares/authMiddleware.js';

const router = express.Router();

// All job routes are protected
router.use(authMiddleware);

router.post('/create-job', createJobController);
router.get('/get-job', getAllJobsController);
router.patch('/update-job/:id', updateJobController);
router.delete('/delete-job/:id', deleteJobController);
router.get('/stats', getStatsController);

export default router;
