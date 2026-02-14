const express = require('express');
const protect = require('../middleware/authMiddleware');
const authorize = require('../middleware/roleMiddleware');


const router = express.Router();
const { applyJob, trackApplication, updateStatus } = require('../controllers/applicationController');

router.post('/apply/:jobId', protect, authorize('applicant'), applyJob);
router.get('/track', protect, authorize('applicant'), trackApplication);
router.put('/update/:id', protect, authorize('employer'), updateStatus);

module.exports = router;